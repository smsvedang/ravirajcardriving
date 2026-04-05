import siteJson from "../../public/content/site.json";
import testimonialsJson from "../../public/content/testimonials.json";

export type Feature = {
  icon: string;
  title: string;
  description: string;
};

export type SocialLink = {
  label: string;
  url: string;
};

export type SiteSettings = {
  id?: number;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  price: string;
  maxPrice: string;
  oldPrice?: string;
  currency: string;
  duration: string;
  phone: string;
  whatsappMessage: string;
  about: string;
  address: string;
  features: Feature[];
  priceNoticeEnabled: boolean;
  priceNoticeText: string;
  pricingTitle: string;
  pricingSubtitle: string;
  pricingPackageName: string;
  pricingDescription: string;
  whyChooseTitle: string;
  whyChooseSubtitle: string;
  videoTitle: string;
  videoSubtitle: string;
  videoUrl: string;
  videoCaption: string;
  locationTitle: string;
  locationSubtitle: string;
  mapEmbedUrl: string;
  ctaTitle: string;
  ctaSubtitle: string;
  footerCreditName: string;
  socialLinks: SocialLink[];
};

export type Testimonial = {
  id?: number;
  name: string;
  text: string;
  rating: number;
};

type LegacySiteJson = {
  heroTitle?: string;
  heroSubtitle?: string;
  price?: string;
  maxPrice?: string;
  oldPrice?: string;
  currency?: string;
  duration?: string;
  phone?: string;
  whatsappMessage?: string;
  about?: string;
  address?: string;
  features?: string[];
};

const rawSite = siteJson as LegacySiteJson;
const rawTestimonials = testimonialsJson as Testimonial[];

export const defaultSiteSettings: SiteSettings = {
  id: 1,
  heroTitle: rawSite.heroTitle ?? "Learn Car Driving in 10 Days",
  heroSubtitle: rawSite.heroSubtitle ?? "Affordable, practical, professional training",
  heroDescription:
    rawSite.about ??
    "Get trained by experienced instructors with hands-on road practice. Start your driving journey today!",
  price: rawSite.price ?? "3000",
  maxPrice: rawSite.maxPrice ?? rawSite.price ?? "3000",
  oldPrice: rawSite.oldPrice ?? "2500",
  currency: rawSite.currency ?? "₹",
  duration: rawSite.duration ?? "10 Days",
  phone: rawSite.phone ?? "919755777002",
  whatsappMessage: rawSite.whatsappMessage ?? "Hi, I want to learn driving",
  about:
    rawSite.about ??
    "Experienced trainer with practical training and flexible timings",
  address: rawSite.address ?? "Choudhary Colony, Manasa, Dist-Neemuch, M.P., 458110",
  features: (rawSite.features ?? [
    "10 Days Training",
    "Real Road Practice",
    "Flexible Timings",
    "Experienced Trainer",
    "Affordable Fees",
    "High Success Rate",
  ]).map((feature, index) => ({
    icon: ["⏱️", "🛣️", "⏰", "👨‍🏫", "💰", "📊"][index] ?? "✓",
    title: feature,
    description:
      [
        "Complete basic to intermediate driving skills in just 10 days",
        "Actual road training with hands-on experience",
        "Classes scheduled according to your convenience",
        "Professional instructor with years of teaching experience",
        "Best pricing in the area for quality training",
        "Most of our students pass on their first attempt",
      ][index] ?? feature,
  })),
  priceNoticeEnabled: true,
  priceNoticeText:
    "Due to international fuel price increases, our fees have been revised to ₹3000 from ₹2500. We appreciate your understanding.",
  pricingTitle: "Simple, Transparent Pricing",
  pricingSubtitle: "One plan. That's all you need.",
  pricingPackageName: "COMPLETE PACKAGE",
  pricingDescription: "All-inclusive package",
  whyChooseTitle: "Why Choose Raviraj?",
  whyChooseSubtitle: "We provide the best car driving training in the region",
  videoTitle: "Watch Our Training",
  videoSubtitle: "See what our students are learning",
  videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  videoCaption: "Consider embedding an actual driving lesson or review video here",
  locationTitle: "Find Us",
  locationSubtitle: "Located right in your neighborhood",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3642.1850869200507!2d76.40001431492267!3d24.183333970490713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396f5d2e8e8e8e8d%3A0x8e8e8e8e8e8e8e8e!2sManasa%2C%20Neemuch%2C%20Madhya%20Pradesh%20458110!5e0!3m2!1sen!2sin!4v1234567890",
  ctaTitle: "Ready to Learn Driving?",
  ctaSubtitle:
    "Don't wait. Start your driving course today and join hundreds of satisfied students.",
  footerCreditName: "Vedang Soni",
  socialLinks: [
    {
      label: "Instagram",
      url: "https://instagram.com/",
    },
    {
      label: "Facebook",
      url: "https://facebook.com/",
    },
    {
      label: "YouTube",
      url: "https://youtube.com/",
    },
  ],
};

export const defaultTestimonials: Testimonial[] = rawTestimonials.length
  ? rawTestimonials
  : [
      {
        id: 1,
        name: "Vedang Soni",
        text: "Amazing training! Learned so much in just 10 days. The trainer is very patient and professional.",
        rating: 5,
      },
    ];

export function normalizeSiteSettings(
  input?: Partial<SiteSettings> | null,
): SiteSettings {
  return {
    ...defaultSiteSettings,
    ...input,
    socialLinks:
      input?.socialLinks?.map((link) => ({
        label: link.label?.trim() || "Social",
        url: link.url?.trim() || "https://",
      })) ?? defaultSiteSettings.socialLinks,
    features:
      input?.features?.map((feature, index) => ({
        icon: feature.icon?.trim() || defaultSiteSettings.features[index]?.icon || "✓",
        title: feature.title?.trim() || "Feature",
        description: feature.description?.trim() || feature.title?.trim() || "",
      })) ?? defaultSiteSettings.features,
  };
}

export function normalizeTestimonials(input?: Testimonial[] | null): Testimonial[] {
  if (!input?.length) {
    return defaultTestimonials;
  }

  return input.map((item, index) => ({
    id: item.id ?? index + 1,
    name: item.name?.trim() || "Student",
    text: item.text?.trim() || "",
    rating: Math.max(1, Math.min(5, Number(item.rating) || 5)),
  }));
}
