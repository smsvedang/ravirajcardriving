"use client";

import { useEffect, useMemo, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import {
  defaultSiteSettings,
  normalizeSiteSettings,
  normalizeTestimonials,
  type Feature,
  type SiteSettings,
  type SocialLink,
  type Testimonial,
} from "@/lib/content-schema";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase";

type EditableTestimonial = Testimonial & {
  clientId: string;
};

const inputClassName =
  "w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-yellow-400";
const labelClassName = "mb-2 block text-sm font-semibold text-gray-700";
const cardClassName = "rounded-2xl border border-gray-200 bg-white p-6 shadow-sm";

function toEditableTestimonials(items: Testimonial[]): EditableTestimonial[] {
  return normalizeTestimonials(items).map((item, index) => ({
    ...item,
    clientId: `${item.id ?? "new"}-${index}`,
  }));
}

export default function AdminPage() {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const configured = isSupabaseConfigured();

  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loadingContent, setLoadingContent] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(defaultSiteSettings);
  const [testimonials, setTestimonials] = useState<EditableTestimonial[]>(
    toEditableTestimonials([]),
  );
  const [removedIds, setRemovedIds] = useState<number[]>([]);
  const [status, setStatus] = useState<string>("");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    void supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setAuthLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  useEffect(() => {
    if (!supabase || !session) {
      return;
    }

    void loadContent();
  }, [session, supabase]);

  async function loadContent() {
    if (!supabase) {
      return;
    }

    setLoadingContent(true);
    setError("");
    setStatus("");

    const [{ data: siteData, error: siteError }, { data: testimonialData, error: testimonialError }] =
      await Promise.all([
        supabase.from("site_settings").select("content").eq("id", 1).maybeSingle(),
        supabase
          .from("testimonials")
          .select("id, name, text, rating")
          .order("display_order", { ascending: true })
          .order("id", { ascending: true }),
      ]);

    if (siteError) {
      setError(siteError.message);
    } else {
      setSiteSettings(normalizeSiteSettings((siteData?.content as Partial<SiteSettings>) ?? null));
    }

    if (testimonialError) {
      setError((current) => current || testimonialError.message);
    } else {
      setTestimonials(toEditableTestimonials(testimonialData ?? []));
    }

    setRemovedIds([]);
    setLoadingContent(false);
  }

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!supabase) {
      return;
    }

    setError("");
    setStatus("Signing in...");

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setStatus("");
      setError(signInError.message);
      return;
    }

    setStatus("Signed in successfully.");
    setPassword("");
  }

  async function handleLogout() {
    if (!supabase) {
      return;
    }

    await supabase.auth.signOut();
    setSession(null);
    setStatus("Signed out.");
  }

  function updateSetting<K extends keyof SiteSettings>(
    key: K,
    value: SiteSettings[K],
  ) {
    setSiteSettings((current) => ({ ...current, [key]: value }));
  }

  function updateFeature(index: number, key: keyof Feature, value: string) {
    setSiteSettings((current) => ({
      ...current,
      features: current.features.map((feature, featureIndex) =>
        featureIndex === index ? { ...feature, [key]: value } : feature,
      ),
    }));
  }

  function updateSocialLink(index: number, key: keyof SocialLink, value: string) {
    setSiteSettings((current) => ({
      ...current,
      socialLinks: current.socialLinks.map((link, linkIndex) =>
        linkIndex === index ? { ...link, [key]: value } : link,
      ),
    }));
  }

  function addSocialLink() {
    setSiteSettings((current) => ({
      ...current,
      socialLinks: [
        ...current.socialLinks,
        { label: "YouTube", url: "https://youtube.com/" },
      ],
    }));
  }

  function removeSocialLink(index: number) {
    setSiteSettings((current) => ({
      ...current,
      socialLinks: current.socialLinks.filter((_, linkIndex) => linkIndex !== index),
    }));
  }

  function addFeature() {
    setSiteSettings((current) => ({
      ...current,
      features: [
        ...current.features,
        { icon: "✨", title: "New feature", description: "Describe this feature" },
      ],
    }));
  }

  function removeFeature(index: number) {
    setSiteSettings((current) => ({
      ...current,
      features: current.features.filter((_, featureIndex) => featureIndex !== index),
    }));
  }

  function updateTestimonial(
    clientId: string,
    key: keyof Testimonial,
    value: string | number,
  ) {
    setTestimonials((current) =>
      current.map((item) =>
        item.clientId === clientId ? { ...item, [key]: value } : item,
      ),
    );
  }

  function addTestimonial() {
    setTestimonials((current) => [
      ...current,
      {
        clientId: `new-${crypto.randomUUID()}`,
        name: "New student",
        text: "Add their feedback here.",
        rating: 5,
      },
    ]);
  }

  function removeTestimonial(clientId: string) {
    setTestimonials((current) => {
      const item = current.find((testimonial) => testimonial.clientId === clientId);
      if (item?.id) {
        setRemovedIds((ids) => [...ids, item.id as number]);
      }

      return current.filter((testimonial) => testimonial.clientId !== clientId);
    });
  }

  async function handleSave() {
    if (!supabase) {
      return;
    }

    setError("");
    setStatus("Saving changes...");

    const { error: siteError } = await supabase.from("site_settings").upsert(
      {
        id: 1,
        content: normalizeSiteSettings(siteSettings),
      },
      { onConflict: "id" },
    );

    if (siteError) {
      setStatus("");
      setError(siteError.message);
      return;
    }

    if (removedIds.length) {
      const { error: deleteError } = await supabase
        .from("testimonials")
        .delete()
        .in("id", removedIds);

      if (deleteError) {
        setStatus("");
        setError(deleteError.message);
        return;
      }
    }

    const existingRows = testimonials
      .filter((item) => typeof item.id === "number")
      .map((item, index) => ({
        id: item.id,
        name: item.name.trim(),
        text: item.text.trim(),
        rating: Number(item.rating),
        display_order: index,
      }));

    const newRows = testimonials
      .filter((item) => typeof item.id !== "number")
      .map((item, index) => ({
        name: item.name.trim(),
        text: item.text.trim(),
        rating: Number(item.rating),
        display_order: existingRows.length + index,
      }));

    if (existingRows.length) {
      const { error: updateError } = await supabase
        .from("testimonials")
        .upsert(existingRows, { onConflict: "id" });

      if (updateError) {
        setStatus("");
        setError(updateError.message);
        return;
      }
    }

    if (newRows.length) {
      const { error: insertError } = await supabase.from("testimonials").insert(newRows);

      if (insertError) {
        setStatus("");
        setError(insertError.message);
        return;
      }
    }

    setStatus("Changes saved to Supabase.");
    await loadContent();
  }

  if (!configured) {
    return (
      <main className="min-h-screen bg-gray-100 px-4 py-10">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-xl">
          <h1 className="text-3xl font-black text-black">Supabase setup pending</h1>
          <p className="mt-4 text-gray-700">
            Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>
            in your Vercel and local environment before using this admin panel.
          </p>
          <p className="mt-3 text-gray-700">
            After that, create the tables from <code>supabase/schema.sql</code> and create one
            Auth user in Supabase for admin login.
          </p>
        </div>
      </main>
    );
  }

  if (authLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100">
        <p className="text-lg font-semibold text-gray-700">Loading admin...</p>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="min-h-screen bg-gray-100 px-4 py-10">
        <div className="mx-auto max-w-md rounded-3xl bg-white p-8 shadow-xl">
          <h1 className="text-3xl font-black text-black">Admin Login</h1>
          <p className="mt-3 text-gray-700">
            Sign in with the email and password you create in Supabase Auth.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleLogin}>
            <div>
              <label className={labelClassName} htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                className={inputClassName}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div>
              <label className={labelClassName} htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                className={inputClassName}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>

            {error ? <p className="text-sm text-red-600">{error}</p> : null}
            {status ? <p className="text-sm text-gray-600">{status}</p> : null}

            <button className="w-full rounded-lg bg-black px-4 py-3 text-sm font-bold text-white transition hover:bg-gray-800">
              Sign in
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col gap-4 rounded-3xl bg-black p-6 text-white shadow-xl md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-yellow-300">Supabase CMS</p>
            <h1 className="text-3xl font-black">Raviraj Driving School Admin</h1>
            <p className="mt-2 text-sm text-gray-300">Signed in as {session.user.email}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setSiteSettings(defaultSiteSettings);
                setTestimonials(toEditableTestimonials([]));
                setRemovedIds([]);
              }}
              className="rounded-lg border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:border-yellow-300 hover:text-yellow-300"
            >
              Reset to defaults
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-black transition hover:bg-yellow-300"
            >
              Sign out
            </button>
          </div>
        </div>

        {error ? <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p> : null}
        {status ? <p className="rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">{status}</p> : null}
        {loadingContent ? <p className="text-sm text-gray-600">Refreshing content...</p> : null}

        <section className={cardClassName}>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black text-black">Core Settings</h2>
              <p className="text-sm text-gray-600">These fields control the homepage content.</p>
            </div>
            <button
              type="button"
              onClick={handleSave}
              className="rounded-lg bg-yellow-400 px-5 py-3 text-sm font-black text-black transition hover:bg-yellow-300"
            >
              Save all changes
            </button>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className={labelClassName}>Hero title</label>
              <input className={inputClassName} value={siteSettings.heroTitle} onChange={(event) => updateSetting("heroTitle", event.target.value)} />
            </div>
            <div>
              <label className={labelClassName}>Hero subtitle</label>
              <input className={inputClassName} value={siteSettings.heroSubtitle} onChange={(event) => updateSetting("heroSubtitle", event.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClassName}>Hero description</label>
              <textarea className={`${inputClassName} min-h-24`} value={siteSettings.heroDescription} onChange={(event) => updateSetting("heroDescription", event.target.value)} />
            </div>
            <div>
              <label className={labelClassName}>Price</label>
              <input className={inputClassName} value={siteSettings.price} onChange={(event) => updateSetting("price", event.target.value)} />
            </div>
            <div>
              <label className={labelClassName}>Old price</label>
              <input className={inputClassName} value={siteSettings.oldPrice ?? ""} onChange={(event) => updateSetting("oldPrice", event.target.value)} />
            </div>
            <div>
              <label className={labelClassName}>Currency</label>
              <input className={inputClassName} value={siteSettings.currency} onChange={(event) => updateSetting("currency", event.target.value)} />
            </div>
            <div>
              <label className={labelClassName}>Duration</label>
              <input className={inputClassName} value={siteSettings.duration} onChange={(event) => updateSetting("duration", event.target.value)} />
            </div>
            <div>
              <label className={labelClassName}>Phone</label>
              <input className={inputClassName} value={siteSettings.phone} onChange={(event) => updateSetting("phone", event.target.value)} />
            </div>
            <div>
              <label className={labelClassName}>WhatsApp message</label>
              <input className={inputClassName} value={siteSettings.whatsappMessage} onChange={(event) => updateSetting("whatsappMessage", event.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClassName}>About text</label>
              <textarea className={`${inputClassName} min-h-24`} value={siteSettings.about} onChange={(event) => updateSetting("about", event.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClassName}>Address</label>
              <textarea className={`${inputClassName} min-h-24`} value={siteSettings.address} onChange={(event) => updateSetting("address", event.target.value)} />
            </div>
          </div>
        </section>

        <section className={cardClassName}>
          <div className="mb-6 grid gap-5 md:grid-cols-2">
            <div>
              <label className={labelClassName}>Price notice text</label>
              <textarea className={`${inputClassName} min-h-24`} value={siteSettings.priceNoticeText} onChange={(event) => updateSetting("priceNoticeText", event.target.value)} />
            </div>
            <div className="flex items-center gap-3 self-end rounded-xl bg-gray-50 px-4 py-3">
              <input id="price-notice-enabled" type="checkbox" checked={siteSettings.priceNoticeEnabled} onChange={(event) => updateSetting("priceNoticeEnabled", event.target.checked)} />
              <label htmlFor="price-notice-enabled" className="text-sm font-semibold text-gray-700">
                Show price notice banner
              </label>
            </div>
            <div>
              <label className={labelClassName}>Pricing section title</label>
              <input className={inputClassName} value={siteSettings.pricingTitle} onChange={(event) => updateSetting("pricingTitle", event.target.value)} />
            </div>
            <div>
              <label className={labelClassName}>Pricing section subtitle</label>
              <input className={inputClassName} value={siteSettings.pricingSubtitle} onChange={(event) => updateSetting("pricingSubtitle", event.target.value)} />
            </div>
            <div>
              <label className={labelClassName}>Package name</label>
              <input className={inputClassName} value={siteSettings.pricingPackageName} onChange={(event) => updateSetting("pricingPackageName", event.target.value)} />
            </div>
            <div>
              <label className={labelClassName}>Package description</label>
              <input className={inputClassName} value={siteSettings.pricingDescription} onChange={(event) => updateSetting("pricingDescription", event.target.value)} />
            </div>
          </div>
        </section>

        <section className={cardClassName}>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black text-black">Feature Cards</h2>
              <p className="text-sm text-gray-600">These power the Why Choose Raviraj section and pricing bullets.</p>
            </div>
            <button type="button" onClick={addFeature} className="rounded-lg border border-black px-4 py-2 text-sm font-bold text-black transition hover:bg-black hover:text-white">
              Add feature
            </button>
          </div>

          <div className="mb-6 grid gap-5 md:grid-cols-2">
            <div>
              <label className={labelClassName}>Why Choose title</label>
              <input className={inputClassName} value={siteSettings.whyChooseTitle} onChange={(event) => updateSetting("whyChooseTitle", event.target.value)} />
            </div>
            <div>
              <label className={labelClassName}>Why Choose subtitle</label>
              <input className={inputClassName} value={siteSettings.whyChooseSubtitle} onChange={(event) => updateSetting("whyChooseSubtitle", event.target.value)} />
            </div>
          </div>

          <div className="space-y-4">
            {siteSettings.features.map((feature, index) => (
              <div key={`${feature.title}-${index}`} className="rounded-2xl border border-gray-200 p-4">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-black">Feature {index + 1}</h3>
                  <button type="button" onClick={() => removeFeature(index)} className="text-sm font-semibold text-red-600">
                    Remove
                  </button>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <label className={labelClassName}>Icon</label>
                    <input className={inputClassName} value={feature.icon} onChange={(event) => updateFeature(index, "icon", event.target.value)} />
                  </div>
                  <div>
                    <label className={labelClassName}>Title</label>
                    <input className={inputClassName} value={feature.title} onChange={(event) => updateFeature(index, "title", event.target.value)} />
                  </div>
                  <div>
                    <label className={labelClassName}>Description</label>
                    <textarea className={`${inputClassName} min-h-24`} value={feature.description} onChange={(event) => updateFeature(index, "description", event.target.value)} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={cardClassName}>
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className={labelClassName}>Video title</label>
              <input className={inputClassName} value={siteSettings.videoTitle} onChange={(event) => updateSetting("videoTitle", event.target.value)} />
            </div>
            <div>
              <label className={labelClassName}>Video subtitle</label>
              <input className={inputClassName} value={siteSettings.videoSubtitle} onChange={(event) => updateSetting("videoSubtitle", event.target.value)} />
            </div>
            <div>
              <label className={labelClassName}>Video embed URL</label>
              <input className={inputClassName} value={siteSettings.videoUrl} onChange={(event) => updateSetting("videoUrl", event.target.value)} />
            </div>
            <div>
              <label className={labelClassName}>Video caption</label>
              <input className={inputClassName} value={siteSettings.videoCaption} onChange={(event) => updateSetting("videoCaption", event.target.value)} />
            </div>
            <div>
              <label className={labelClassName}>Location title</label>
              <input className={inputClassName} value={siteSettings.locationTitle} onChange={(event) => updateSetting("locationTitle", event.target.value)} />
            </div>
            <div>
              <label className={labelClassName}>Location subtitle</label>
              <input className={inputClassName} value={siteSettings.locationSubtitle} onChange={(event) => updateSetting("locationSubtitle", event.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClassName}>Map embed URL</label>
              <input className={inputClassName} value={siteSettings.mapEmbedUrl} onChange={(event) => updateSetting("mapEmbedUrl", event.target.value)} />
            </div>
            <div>
              <label className={labelClassName}>CTA title</label>
              <input className={inputClassName} value={siteSettings.ctaTitle} onChange={(event) => updateSetting("ctaTitle", event.target.value)} />
            </div>
            <div>
              <label className={labelClassName}>CTA subtitle</label>
              <input className={inputClassName} value={siteSettings.ctaSubtitle} onChange={(event) => updateSetting("ctaSubtitle", event.target.value)} />
            </div>
          </div>
        </section>

        <section className={cardClassName}>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black text-black">Social Links</h2>
              <p className="text-sm text-gray-600">These appear in the website footer.</p>
            </div>
            <button type="button" onClick={addSocialLink} className="rounded-lg border border-black px-4 py-2 text-sm font-bold text-black transition hover:bg-black hover:text-white">
              Add social
            </button>
          </div>

          <div className="space-y-4">
            {siteSettings.socialLinks.map((social, index) => (
              <div key={`${social.label}-${index}`} className="rounded-2xl border border-gray-200 p-4">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-black">Social {index + 1}</h3>
                  <button type="button" onClick={() => removeSocialLink(index)} className="text-sm font-semibold text-red-600">
                    Remove
                  </button>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className={labelClassName}>Label</label>
                    <input className={inputClassName} value={social.label} onChange={(event) => updateSocialLink(index, "label", event.target.value)} />
                  </div>
                  <div>
                    <label className={labelClassName}>URL</label>
                    <input className={inputClassName} value={social.url} onChange={(event) => updateSocialLink(index, "url", event.target.value)} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={cardClassName}>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black text-black">Testimonials</h2>
              <p className="text-sm text-gray-600">Add, edit, or reorder testimonial content here.</p>
            </div>
            <button type="button" onClick={addTestimonial} className="rounded-lg border border-black px-4 py-2 text-sm font-bold text-black transition hover:bg-black hover:text-white">
              Add testimonial
            </button>
          </div>

          <div className="space-y-4">
            {testimonials.map((testimonial, index) => (
              <div key={testimonial.clientId} className="rounded-2xl border border-gray-200 p-4">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-black">Testimonial {index + 1}</h3>
                  <button type="button" onClick={() => removeTestimonial(testimonial.clientId)} className="text-sm font-semibold text-red-600">
                    Remove
                  </button>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <label className={labelClassName}>Name</label>
                    <input className={inputClassName} value={testimonial.name} onChange={(event) => updateTestimonial(testimonial.clientId, "name", event.target.value)} />
                  </div>
                  <div>
                    <label className={labelClassName}>Rating</label>
                    <input className={inputClassName} type="number" min={1} max={5} value={testimonial.rating} onChange={(event) => updateTestimonial(testimonial.clientId, "rating", Number(event.target.value))} />
                  </div>
                  <div className="md:col-span-3">
                    <label className={labelClassName}>Feedback</label>
                    <textarea className={`${inputClassName} min-h-24`} value={testimonial.text} onChange={(event) => updateTestimonial(testimonial.clientId, "text", event.target.value)} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
