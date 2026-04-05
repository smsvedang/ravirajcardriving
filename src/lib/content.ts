import {
  defaultSiteSettings,
  defaultTestimonials,
  normalizeSiteSettings,
  normalizeTestimonials,
  type SiteSettings,
  type Testimonial,
} from "@/lib/content-schema";
import { createSupabaseServerClient } from "@/lib/supabase";

export async function getSiteSettings(): Promise<SiteSettings> {
  const supabase = createSupabaseServerClient();

  if (!supabase) {
    return defaultSiteSettings;
  }

  const { data, error } = await supabase
    .from("site_settings")
    .select("content")
    .eq("id", 1)
    .maybeSingle();

  if (error || !data?.content) {
    return defaultSiteSettings;
  }

  return normalizeSiteSettings(data.content as Partial<SiteSettings>);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const supabase = createSupabaseServerClient();

  if (!supabase) {
    return defaultTestimonials;
  }

  const { data, error } = await supabase
    .from("testimonials")
    .select("id, name, text, rating")
    .order("display_order", { ascending: true })
    .order("id", { ascending: true });

  if (error || !data) {
    return defaultTestimonials;
  }

  return normalizeTestimonials(data as Testimonial[]);
}
