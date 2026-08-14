export type Locale = "uz" | "en" | "ru";

export type ProjectStatus = "planned" | "under_construction" | "completed";

export interface Category {
  id: string;
  slug: string;
  name_uz: string;
  name_en: string;
  name_ru: string;
  icon: string | null;
  sort_order: number;
}

export interface Project {
  id: string;
  slug: string;
  category_id: string | null;
  title_uz: string;
  title_en: string;
  title_ru: string;
  description_uz: string | null;
  description_en: string | null;
  description_ru: string | null;
  status: ProjectStatus;
  completion_percent: number;
  price_from: number | null;
  area: number | null;
  floors: number | null;
  address: string | null;
  district: string | null;
  latitude: number | null;
  longitude: number | null;
  completion_date: string | null;
  construction_company: string | null;
  cover_image: string | null;
  featured: boolean;
  is_popular: boolean;
  views: number;
  created_at: string;
  category?: Category | null;
}

export interface ProjectImage {
  id: string;
  project_id: string;
  url: string;
  caption_uz: string | null;
  caption_en: string | null;
  caption_ru: string | null;
  type: string;
  sort_order: number;
}

export interface ProjectVideo {
  id: string;
  project_id: string;
  url: string;
  title_uz: string | null;
  title_en: string | null;
  title_ru: string | null;
  type: string;
  sort_order: number;
}

export interface ProjectDocument {
  id: string;
  project_id: string;
  url: string;
  title_uz: string | null;
  title_en: string | null;
  title_ru: string | null;
  sort_order: number;
}

export interface ProjectTimelineItem {
  id: string;
  project_id: string;
  date: string;
  title_uz: string;
  title_en: string;
  title_ru: string;
  description_uz: string | null;
  description_en: string | null;
  description_ru: string | null;
  percent_at_time: number;
  sort_order: number;
}

export interface NewsCategory {
  id: string;
  slug: string;
  name_uz: string;
  name_en: string;
  name_ru: string;
  sort_order: number;
}

export interface NewsArticle {
  id: string;
  slug: string;
  category_id: string | null;
  title_uz: string;
  title_en: string;
  title_ru: string;
  excerpt_uz: string | null;
  excerpt_en: string | null;
  excerpt_ru: string | null;
  content_uz: string | null;
  content_en: string | null;
  content_ru: string | null;
  cover_image: string | null;
  is_trending: boolean;
  views: number;
  likes: number;
  published_at: string;
  category?: NewsCategory | null;
}

export interface Partner {
  id: string;
  name: string;
  logo: string | null;
  website: string | null;
  sort_order: number;
}

export interface Testimonial {
  id: string;
  author: string;
  role_uz: string | null;
  role_en: string | null;
  role_ru: string | null;
  avatar: string | null;
  quote_uz: string;
  quote_en: string;
  quote_ru: string;
  rating: number;
  sort_order: number;
}

export interface SiteSettings {
  id: number;
  site_title_uz: string;
  site_title_en: string;
  site_title_ru: string;
  tagline_uz: string | null;
  tagline_en: string | null;
  tagline_ru: string | null;
  phone: string | null;
  email: string | null;
  address_uz: string | null;
  address_en: string | null;
  address_ru: string | null;
  working_hours: string | null;
  facebook: string | null;
  instagram: string | null;
  telegram: string | null;
  youtube: string | null;
}
