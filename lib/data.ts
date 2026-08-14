import { supabase } from "@/lib/supabase";
import type {
  Project,
  Category,
  NewsArticle,
  NewsCategory,
  Partner,
  Testimonial,
  SiteSettings,
  ProjectImage,
  ProjectVideo,
  ProjectDocument,
  ProjectTimelineItem,
} from "@/lib/types";

const fallbackCategories: Category[] = [
  {
    id: "residential",
    slug: "residential",
    name_uz: "Uy-joy",
    name_en: "Residential",
    name_ru: "Жилой",
    icon: null,
    sort_order: 1,
  },
  {
    id: "commercial",
    slug: "commercial",
    name_uz: "Tijorat",
    name_en: "Commercial",
    name_ru: "Коммерческий",
    icon: null,
    sort_order: 2,
  },
];

const fallbackProjects: Project[] = [
  {
    id: "project-1",
    slug: "central-park-tower",
    category_id: "residential",
    title_uz: "Central Park Tower",
    title_en: "Central Park Tower",
    title_ru: "Central Park Tower",
    description_uz:
      "Yangi zamonaviy kvartira va ofis binosi markaziy park yonida.",
    description_en:
      "A modern residential and office tower next to the central park.",
    description_ru:
      "Современный жилой и офисный комплекс рядом с центральным парком.",
    status: "under_construction",
    completion_percent: 65,
    price_from: 120000,
    area: 85,
    floors: 32,
    address: "Central District, New Uzbekistan",
    district: "City Center",
    latitude: null,
    longitude: null,
    completion_date: "2026-12-31",
    construction_company: "UzBuild Group",
    cover_image:
      "https://images.pexels.com/photos/4393913/pexels-photo-4393913.jpeg?auto=compress&cs=tinysrgb&w=1200",
    featured: true,
    is_popular: true,
    views: 1523,
    created_at: new Date().toISOString(),
    category: fallbackCategories[0],
  },
  {
    id: "project-2",
    slug: "riverfront-residence",
    category_id: "residential",
    title_uz: "Riverfront Residence",
    title_en: "Riverfront Residence",
    title_ru: "Riverfront Residence",
    description_uz: "Daryo bo‘yida qulay va hashamatli yashash maydoni.",
    description_en:
      "A luxurious riverfront living destination with premium amenities.",
    description_ru:
      "Роскошный жилой комплекс на берегу реки с премиальными удобствами.",
    status: "planned",
    completion_percent: 35,
    price_from: 98000,
    area: 70,
    floors: 24,
    address: "Riverside Avenue",
    district: "Waterfront",
    latitude: null,
    longitude: null,
    completion_date: "2027-06-15",
    construction_company: "UzBuild Group",
    cover_image:
      "https://images.pexels.com/photos/4393918/pexels-photo-4393918.jpeg?auto=compress&cs=tinysrgb&w=1200",
    featured: false,
    is_popular: true,
    views: 980,
    created_at: new Date().toISOString(),
    category: fallbackCategories[0],
  },
  {
    id: "project-3",
    slug: "business-hub-plaza",
    category_id: "commercial",
    title_uz: "Business Hub Plaza",
    title_en: "Business Hub Plaza",
    title_ru: "Business Hub Plaza",
    description_uz: "Zamonaviy tijorat markazi kichik biznes va ofislar uchun.",
    description_en: "A modern business plaza tailored for offices and retail.",
    description_ru:
      "Современный коммерческий центр для офисов и розничной торговли.",
    status: "completed",
    completion_percent: 100,
    price_from: 175000,
    area: 110,
    floors: 20,
    address: "Commerce Street 12",
    district: "Business Park",
    latitude: null,
    longitude: null,
    completion_date: "2025-09-01",
    construction_company: "CityBuild Group",
    cover_image:
      "https://images.pexels.com/photos/373965/pexels-photo-373965.jpeg?auto=compress&cs=tinysrgb&w=1200",
    featured: true,
    is_popular: false,
    views: 2140,
    created_at: new Date().toISOString(),
    category: fallbackCategories[1],
  },
];

const fallbackProjectImages: ProjectImage[] = [
  {
    id: "img-1",
    project_id: "project-1",
    url: "https://images.pexels.com/photos/4393948/pexels-photo-4393948.jpeg?auto=compress&cs=tinysrgb&w=1200",
    caption_uz: "Yashash xonasi",
    caption_en: "Living area",
    caption_ru: "Гостиная",
    type: "gallery",
    sort_order: 1,
  },
  {
    id: "img-2",
    project_id: "project-1",
    url: "https://images.pexels.com/photos/4393915/pexels-photo-4393915.jpeg?auto=compress&cs=tinysrgb&w=1200",
    caption_uz: "Tashqi ko‘rinish",
    caption_en: "Exterior view",
    caption_ru: "Внешний вид",
    type: "drone",
    sort_order: 2,
  },
  {
    id: "img-3",
    project_id: "project-1",
    url: "https://images.pexels.com/photos/4393914/pexels-photo-4393914.jpeg?auto=compress&cs=tinysrgb&w=1200",
    caption_uz: "Dron tasviri",
    caption_en: "Drone shot",
    caption_ru: "Съемка дроном",
    type: "360",
    sort_order: 3,
  },
  {
    id: "img-4",
    project_id: "project-2",
    url: "https://images.pexels.com/photos/373912/pexels-photo-373912.jpeg?auto=compress&cs=tinysrgb&w=1200",
    caption_uz: "Interyer",
    caption_en: "Interior",
    caption_ru: "Интерьер",
    type: "gallery",
    sort_order: 1,
  },
  {
    id: "img-5",
    project_id: "project-3",
    url: "https://images.pexels.com/photos/373965/pexels-photo-373965.jpeg?auto=compress&cs=tinysrgb&w=1200",
    caption_uz: "Ofis binosi",
    caption_en: "Office building",
    caption_ru: "Офисное здание",
    type: "gallery",
    sort_order: 1,
  },
];

const fallbackNewsCategories: NewsCategory[] = [
  {
    id: "news-1",
    slug: "development",
    name_uz: "Rivojlanish",
    name_en: "Development",
    name_ru: "Развитие",
    sort_order: 1,
  },
  {
    id: "news-2",
    slug: "architecture",
    name_uz: "Arxitektura",
    name_en: "Architecture",
    name_ru: "Архитектура",
    sort_order: 2,
  },
  {
    id: "news-3",
    slug: "hotels",
    name_uz: "Mehmonxonalar",
    name_en: "Hotels",
    name_ru: "Отели",
    sort_order: 3,
  },
];

const fallbackNewsArticles: NewsArticle[] = [
  {
    id: "news-article-1",
    slug: "new-district-launch",
    category_id: "news-1",
    title_uz: "Yangi tuman ishga tushdi",
    title_en: "New district launches",
    title_ru: "Новый район открыт",
    excerpt_uz: "Yangi tuman infratuzilmasi va uy-joy loyihalari boshlanmoqda.",
    excerpt_en:
      "The new district infrastructure and housing projects are underway.",
    excerpt_ru: "В новом районе начинаются проекты инфраструктуры и жилья.",
    content_uz:
      "Yangi tuman keng ko‘lamli infratuzilmaga ega bo‘lib, zamonaviy loyihalarni taqdim etadi.",
    content_en:
      "The new district offers large-scale infrastructure and modern development projects.",
    content_ru:
      "Новый район предлагает масштабную инфраструктуру и современные проекты.",
    cover_image:
      "https://images.pexels.com/photos/4393916/pexels-photo-4393916.jpeg?auto=compress&cs=tinysrgb&w=1200",
    is_trending: true,
    views: 324,
    likes: 56,
    published_at: new Date().toISOString(),
    category: fallbackNewsCategories[0],
  },
  {
    id: "news-article-2",
    slug: "smart-city-architecture",
    category_id: "news-2",
    title_uz: "Smart shahar arxitekturasi",
    title_en: "Smart city architecture",
    title_ru: "Архитектура умного города",
    excerpt_uz: "Zamonaviy arxitektura va ekologik yechimlar birlashtiriladi.",
    excerpt_en:
      "Modern architecture and eco solutions are combined in the new smart city.",
    excerpt_ru:
      "Современная архитектура и экологические решения объединены в новом умном городе.",
    content_uz:
      "Yangi loyihalarda energiya tejamkor va raqamli boshqaruv tizimlari mavjud.",
    content_en:
      "The projects include energy-efficient systems and digital management.",
    content_ru:
      "Проекты включают энергоэффективные системы и цифровое управление.",
    cover_image:
      "https://images.pexels.com/photos/4393142/pexels-photo-4393142.jpeg?auto=compress&cs=tinysrgb&w=1200",
    is_trending: false,
    views: 210,
    likes: 29,
    published_at: new Date().toISOString(),
    category: fallbackNewsCategories[1],
  },
  {
    id: "news-article-3",
    slug: "luxury-hotel-launch",
    category_id: "news-3",
    title_uz: "Luks mehmonxona ochildi",
    title_en: "Luxury hotel opens",
    title_ru: "Открытие роскошного отеля",
    excerpt_uz: "Yangi hududda yangi, zamonaviy mehmonxona xizmatga tayyor.",
    excerpt_en: "A new luxury hotel is now open in the new district.",
    excerpt_ru: "В новом районе открыт новый роскошный отель.",
    content_uz:
      "Mehmonxona eng so‘nggi qulayliklar va ajoyib shahar manzaralari bilan taqdim etiladi.",
    content_en: "The hotel offers premium amenities and stunning city views.",
    content_ru:
      "Отель предлагает премиальные удобства и великолепные виды на город.",
    cover_image:
      "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1200",
    is_trending: true,
    views: 410,
    likes: 78,
    published_at: new Date().toISOString(),
    category: fallbackNewsCategories[2],
  },
];

const fallbackPartners: Partner[] = [
  {
    id: "partner-1",
    name: "UzBuild",
    logo: null,
    website: "https://example.com",
    sort_order: 1,
  },
  {
    id: "partner-2",
    name: "City Developers",
    logo: null,
    website: "https://example.com",
    sort_order: 2,
  },
];

const fallbackTestimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    author: "Ali Vahob",
    role_uz: "Investor",
    role_en: "Investor",
    role_ru: "Инвестор",
    avatar: null,
    quote_uz: "Loyihalar juda sifatli va ishonchli.",
    quote_en: "The projects are high-quality and reliable.",
    quote_ru: "Проекты качественные и надежные.",
    rating: 5,
    sort_order: 1,
  },
];

const fallbackSiteSettings: SiteSettings = {
  id: 1,
  site_title_uz: "Yangi Oʻzbekiston",
  site_title_en: "New Uzbekistan",
  site_title_ru: "Новый Узбекистан",
  tagline_uz: "Kelajakdagi shahar",
  tagline_en: "A future city vision",
  tagline_ru: "Город будущего",
  phone: "+998 71 000 0000",
  email: "info@example.com",
  address_uz: "Toshkent sh.",
  address_en: "Tashkent City",
  address_ru: "г. Ташкент",
  working_hours: "Mon-Fri 9:00-18:00",
  facebook: null,
  instagram: null,
  telegram: null,
  youtube: null,
};

export async function getCategories(): Promise<Category[]> {
  if (!supabase) return fallbackCategories;
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order");
  if (error || !data) return fallbackCategories;
  return data as Category[];
}

export async function getProjects(opts?: {
  featured?: boolean;
  popular?: boolean;
  limit?: number;
  categorySlug?: string;
  status?: string;
  orderBy?: string;
  ascending?: boolean;
}): Promise<Project[]> {
  if (!supabase) {
    let result = [...fallbackProjects];
    if (opts?.featured) result = result.filter((project) => project.featured);
    if (opts?.popular) result = result.filter((project) => project.is_popular);
    if (opts?.categorySlug)
      result = result.filter(
        (project) => project.category?.slug === opts.categorySlug,
      );
    if (opts?.status)
      result = result.filter((project) => project.status === opts.status);
    const orderCol = opts?.orderBy || "created_at";
    const ascending = opts?.ascending ?? false;
    result = [...result].sort((a, b) => {
      const aValue = (a as any)[orderCol];
      const bValue = (b as any)[orderCol];
      if (aValue < bValue) return ascending ? -1 : 1;
      if (aValue > bValue) return ascending ? 1 : -1;
      return 0;
    });
    if (opts?.limit) result = result.slice(0, opts.limit);
    return result;
  }

  let query = supabase.from("projects").select("*, category:categories(*)");
  if (opts?.featured) query = query.eq("featured", true);
  if (opts?.popular) query = query.eq("is_popular", true);
  if (opts?.categorySlug) {
    const { data: cat } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", opts.categorySlug)
      .maybeSingle();
    if (cat) query = query.eq("category_id", cat.id);
  }
  if (opts?.status) query = query.eq("status", opts.status);
  const orderCol = opts?.orderBy || "created_at";
  const ascending = opts?.ascending ?? false;
  query = query.order(orderCol, { ascending });
  if (opts?.limit) query = query.limit(opts.limit);
  const { data, error } = await query;
  if (error || !data) return [];
  return data as Project[];
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  if (!supabase) {
    return fallbackProjects.find((project) => project.slug === slug) ?? null;
  }
  const { data, error } = await supabase
    .from("projects")
    .select("*, category:categories(*)")
    .eq("slug", slug)
    .maybeSingle();
  if (error || !data) return null;
  return data as Project;
}

export async function getProjectImages(
  projectId: string,
): Promise<ProjectImage[]> {
  if (!supabase) {
    return fallbackProjectImages
      .filter((image) => image.project_id === projectId)
      .sort((a, b) => a.sort_order - b.sort_order);
  }
  const { data, error } = await supabase
    .from("project_images")
    .select("*")
    .eq("project_id", projectId)
    .order("sort_order");
  if (error || !data) return [];
  return data as ProjectImage[];
}

export async function getProjectVideos(
  projectId: string,
): Promise<ProjectVideo[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("project_videos")
    .select("*")
    .eq("project_id", projectId)
    .order("sort_order");
  if (error || !data) return [];
  return data as ProjectVideo[];
}

export async function getProjectDocuments(
  projectId: string,
): Promise<ProjectDocument[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("project_documents")
    .select("*")
    .eq("project_id", projectId)
    .order("sort_order");
  if (error || !data) return [];
  return data as ProjectDocument[];
}

export async function getProjectTimeline(
  projectId: string,
): Promise<ProjectTimelineItem[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("project_timeline")
    .select("*")
    .eq("project_id", projectId)
    .order("sort_order");
  if (error || !data) return [];
  return data as ProjectTimelineItem[];
}

export async function getNewsCategories(): Promise<NewsCategory[]> {
  if (!supabase) return fallbackNewsCategories;
  const { data, error } = await supabase
    .from("news_categories")
    .select("*")
    .order("sort_order");
  if (error || !data) return fallbackNewsCategories;
  return data as NewsCategory[];
}

export async function getNews(opts?: {
  trending?: boolean;
  limit?: number;
  categorySlug?: string;
}): Promise<NewsArticle[]> {
  if (!supabase) {
    let result = [...fallbackNewsArticles];
    if (opts?.trending)
      result = result.filter((article) => article.is_trending);
    if (opts?.categorySlug)
      result = result.filter(
        (article) => article.category?.slug === opts.categorySlug,
      );
    result = result.sort(
      (a, b) =>
        new Date(b.published_at).getTime() - new Date(a.published_at).getTime(),
    );
    if (opts?.limit) result = result.slice(0, opts.limit);
    return result;
  }

  let query = supabase.from("news").select("*, category:news_categories(*)");
  if (opts?.trending) query = query.eq("is_trending", true);
  if (opts?.categorySlug) {
    const { data: cat } = await supabase
      .from("news_categories")
      .select("id")
      .eq("slug", opts.categorySlug)
      .maybeSingle();
    if (cat) query = query.eq("category_id", cat.id);
  }
  query = query.order("published_at", { ascending: false });
  if (opts?.limit) query = query.limit(opts.limit);
  const { data, error } = await query;
  if (error || !data) return [];
  return data as NewsArticle[];
}

export async function getNewsBySlug(slug: string): Promise<NewsArticle | null> {
  if (!supabase) {
    return (
      fallbackNewsArticles.find((article) => article.slug === slug) ?? null
    );
  }
  const { data, error } = await supabase
    .from("news")
    .select("*, category:news_categories(*)")
    .eq("slug", slug)
    .maybeSingle();
  if (error || !data) return null;
  return data as NewsArticle;
}

export async function getPartners(): Promise<Partner[]> {
  if (!supabase) return fallbackPartners;
  const { data, error } = await supabase
    .from("partners")
    .select("*")
    .order("sort_order");
  if (error || !data) return [];
  return data as Partner[];
}

export async function getTestimonials(): Promise<Testimonial[]> {
  if (!supabase) return fallbackTestimonials;
  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .order("sort_order");
  if (error || !data) return [];
  return data as Testimonial[];
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  if (!supabase) return fallbackSiteSettings;
  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();
  if (error || !data) return null;
  return data as SiteSettings;
}

export async function getAllGalleryImages(): Promise<ProjectImage[]> {
  if (!supabase) return fallbackProjectImages;
  const { data, error } = await supabase
    .from("project_images")
    .select("*")
    .order("sort_order");
  if (error || !data) return [];
  return data as ProjectImage[];
}

export async function incrementProjectViews(slug: string): Promise<void> {
  if (!supabase) return;
  try {
    const { data } = await supabase
      .from("projects")
      .select("views")
      .eq("slug", slug)
      .maybeSingle();
    if (data) {
      await supabase
        .from("projects")
        .update({ views: (data.views || 0) + 1 })
        .eq("slug", slug);
    }
  } catch {
    // non-critical
  }
}
