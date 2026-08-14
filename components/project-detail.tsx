"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Maximize,
  Building,
  Calendar,
  HardHat,
  DollarSign,
  CheckCircle2,
  Clock,
  Printer,
  Share2,
  Heart,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GallerySlider } from "@/components/gallery-slider";
import { useLanguage } from "@/components/language-provider";
import { localizedField, statusLabel } from "@/lib/i18n";
import type {
  Project,
  ProjectImage,
  ProjectVideo,
  ProjectDocument,
  ProjectTimelineItem,
  Locale,
} from "@/lib/types";
import { cn } from "@/lib/utils";

const statusColors: Record<string, string> = {
  planned: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  under_construction: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  completed: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
};

const statusIcons: Record<string, React.ElementType> = {
  planned: Clock,
  under_construction: HardHat,
  completed: CheckCircle2,
};

export function ProjectDetail({
  project,
  images,
  videos,
  documents,
  timeline,
}: {
  project: Project;
  images: ProjectImage[];
  videos: ProjectVideo[];
  documents: ProjectDocument[];
  timeline: ProjectTimelineItem[];
}) {
  const { locale, t } = useLanguage();
  const [favorite, setFavorite] = useState(false);

  const title = localizedField(
    project as unknown as Record<string, unknown>,
    "title",
    locale,
  );
  const description = localizedField(
    project as unknown as Record<string, unknown>,
    "description",
    locale,
  );
  const StatusIcon = statusIcons[project.status] || Clock;

  const galleryImages = images.filter((i) => i.type === "gallery");
  const droneImages = images.filter((i) => i.type === "drone");
  const beforeImages = images.filter((i) => i.type === "before");
  const afterImages = images.filter((i) => i.type === "after");
  const view360 = images.filter((i) => i.type === "360");

  const stats = [
    {
      icon: DollarSign,
      label: t("project.price"),
      value: project.price_from
        ? `$${project.price_from.toLocaleString()}`
        : "—",
    },
    {
      icon: Maximize,
      label: t("project.area"),
      value: project.area
        ? `${project.area.toLocaleString()} ${t("common.sqm")}`
        : "—",
    },
    {
      icon: Building,
      label: t("project.floors"),
      value: project.floors || "—",
    },
    {
      icon: Calendar,
      label: t("project.completion"),
      value: project.completion_date
        ? new Date(project.completion_date).toLocaleDateString()
        : "—",
    },
    {
      icon: HardHat,
      label: t("project.company"),
      value: project.construction_company || "—",
    },
    {
      icon: MapPin,
      label: t("project.location"),
      value: project.district || project.address || "—",
    },
  ];

  const handleShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url: window.location.href });
      } catch {}
    } else if (typeof navigator !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="pt-20 lg:pt-24">
      {/* Cover */}
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img
          src={project.cover_image || ""}
          alt={title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="absolute inset-0 flex items-end">
          <div className="container-lux pb-10 text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge className={cn("border", statusColors[project.status])}>
                  <StatusIcon className="h-3 w-3 mr-1" />
                  {statusLabel(locale, project.status)}
                </Badge>
                {project.category && (
                  <Badge
                    variant="secondary"
                    className="bg-white/10 text-white border-white/20"
                  >
                    {localizedField(
                      project.category as unknown as Record<string, unknown>,
                      "name",
                      locale,
                    )}
                  </Badge>
                )}
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-balance">
                {title}
              </h1>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container-lux py-12">
        {/* Action bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 no-print">
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <Printer className="h-4 w-4" />
              {t("project.print")}
            </Button>
            <Button variant="outline" size="sm" onClick={handleShare}>
              <Share2 className="h-4 w-4" />
              {t("project.share")}
            </Button>
            <Button
              variant={favorite ? "default" : "outline"}
              size="sm"
              onClick={() => setFavorite(!favorite)}
            >
              <Heart className={cn("h-4 w-4", favorite && "fill-current")} />
              {t("project.favorite")}
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div>
              <p className="text-base text-foreground/80 leading-relaxed">
                {description}
              </p>
            </div>

            {/* Progress */}
            <div className="card-lux p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-lg font-semibold">
                  {t("project.progress")}
                </h3>
                <span className="font-display text-2xl font-bold gradient-text">
                  {project.completion_percent}%
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${project.completion_percent}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-royal via-accent to-emerald"
                />
              </div>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="gallery" className="w-full">
              <TabsList className="flex flex-wrap h-auto gap-1 bg-muted/50 p-1">
                <TabsTrigger value="gallery" className="text-xs sm:text-sm">
                  {t("project.gallery")}
                </TabsTrigger>
                {droneImages.length > 0 && (
                  <TabsTrigger value="drone" className="text-xs sm:text-sm">
                    {t("project.drone")}
                  </TabsTrigger>
                )}
                {(beforeImages.length > 0 || afterImages.length > 0) && (
                  <TabsTrigger
                    value="beforeafter"
                    className="text-xs sm:text-sm"
                  >
                    {t("project.beforeAfter")}
                  </TabsTrigger>
                )}
                {timeline.length > 0 && (
                  <TabsTrigger value="timeline" className="text-xs sm:text-sm">
                    {t("project.timeline")}
                  </TabsTrigger>
                )}
                {view360.length > 0 && (
                  <TabsTrigger value="360" className="text-xs sm:text-sm">
                    {t("project.view360")}
                  </TabsTrigger>
                )}
              </TabsList>

              <TabsContent value="gallery" className="mt-4">
                <GallerySlider images={galleryImages} />
              </TabsContent>
              {droneImages.length > 0 && (
                <TabsContent value="drone" className="mt-4">
                  <GallerySlider images={droneImages} />
                </TabsContent>
              )}
              {(beforeImages.length > 0 || afterImages.length > 0) && (
                <TabsContent value="beforeafter" className="mt-4">
                  <BeforeAfter before={beforeImages} after={afterImages} />
                </TabsContent>
              )}
              {timeline.length > 0 && (
                <TabsContent value="timeline" className="mt-4">
                  <TimelineView timeline={timeline} locale={locale} />
                </TabsContent>
              )}
              {view360.length > 0 && (
                <TabsContent value="360" className="mt-4">
                  <GallerySlider images={view360} />
                </TabsContent>
              )}
            </Tabs>

            {/* Videos */}
            {videos.length > 0 && (
              <div>
                <h3 className="font-display text-xl font-semibold mb-4">
                  {t("project.videos")}
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {videos.map((v) => (
                    <div key={v.id} className="card-lux overflow-hidden">
                      <div className="aspect-video bg-muted flex items-center justify-center">
                        <video controls className="w-full h-full" src={v.url}>
                          {localizedField(
                            v as unknown as Record<string, unknown>,
                            "title",
                            locale,
                          )}
                        </video>
                      </div>
                      <p className="p-3 text-sm font-medium">
                        {localizedField(
                          v as unknown as Record<string, unknown>,
                          "title",
                          locale,
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Documents */}
            {documents.length > 0 && (
              <div>
                <h3 className="font-display text-xl font-semibold mb-4">
                  {t("project.documents")}
                </h3>
                <div className="space-y-2">
                  {documents.map((d) => (
                    <a
                      key={d.id}
                      href={d.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between card-lux p-4 hover:bg-accent/5"
                    >
                      <span className="text-sm font-medium">
                        {localizedField(
                          d as unknown as Record<string, unknown>,
                          "title",
                          locale,
                        )}
                      </span>
                      <span className="text-xs text-primary">Download</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="card-lux p-6">
              <h3 className="font-display text-lg font-semibold mb-4">
                {t("project.status")}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                      <s.icon className="h-3.5 w-3.5" />
                      {s.label}
                    </div>
                    <p className="text-sm font-semibold">{s.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            {project.latitude && project.longitude && (
              <div className="card-lux p-6">
                <h3 className="font-display text-lg font-semibold mb-4">
                  {t("project.map")}
                </h3>
                <div className="aspect-square rounded-xl overflow-hidden bg-muted relative">
                  <iframe
                    title="Location map"
                    src={`https://www.openstreetmap.org/export/embed.html?marker=${project.latitude},${project.longitude}&bbox=${project.longitude - 0.01},${project.latitude - 0.01},${project.longitude + 0.01},${project.latitude + 0.01}`}
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
                <a
                  href={`https://www.openstreetmap.org/?mlat=${project.latitude}&mlon=${project.longitude}#map=15/${project.latitude}/${project.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block text-center text-sm text-primary hover:underline"
                >
                  Open in full map
                </a>
              </div>
            )}

            {/* Inquiry form */}
            <InquiryForm projectId={project.id} />
          </div>
        </div>
      </div>
    </div>
  );
}

function BeforeAfter({
  before,
  after,
}: {
  before: ProjectImage[];
  after: ProjectImage[];
}) {
  const { locale, t } = useLanguage();
  const pairs = Math.min(before.length, after.length);
  if (pairs === 0)
    return (
      <p className="text-sm text-muted-foreground">
        No before/after images available.
      </p>
    );
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {Array.from({ length: pairs }).map((_, i) => (
        <div key={i} className="grid grid-cols-2 gap-2">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Before</p>
            <div className="relative aspect-square rounded-xl overflow-hidden">
              <img
                src={before[i].url}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">After</p>
            <div className="relative aspect-square rounded-xl overflow-hidden">
              <img
                src={after[i].url}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function TimelineView({
  timeline,
  locale,
}: {
  timeline: ProjectTimelineItem[];
  locale: Locale;
}) {
  return (
    <div className="relative pl-8">
      <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-royal to-emerald" />
      {timeline.map((item, i) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="relative mb-6"
        >
          <div className="absolute -left-8 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-royal to-emerald ring-4 ring-background">
            <span className="h-2 w-2 rounded-full bg-white" />
          </div>
          <div className="card-lux p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-muted-foreground">
                {new Date(item.date).toLocaleDateString("en-US")}
              </span>
              <span className="text-xs font-bold gradient-text">
                {item.percent_at_time}%
              </span>
            </div>
            <h4 className="font-semibold text-sm">
              {localizedField(
                item as unknown as Record<string, unknown>,
                "title",
                locale,
              )}
            </h4>
            <p className="text-xs text-muted-foreground mt-1">
              {localizedField(
                item as unknown as Record<string, unknown>,
                "description",
                locale,
              )}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function InquiryForm({ projectId }: { projectId: string }) {
  const { t } = useLanguage();
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          project_id: projectId,
          subject: "Project Inquiry",
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="card-lux p-6 text-center">
        <CheckCircle2 className="h-10 w-10 text-emerald mx-auto mb-3" />
        <p className="font-semibold text-sm">{t("contact.success")}</p>
      </div>
    );
  }

  return (
    <div className="card-lux p-6">
      <h3 className="font-display text-lg font-semibold mb-4">
        {t("project.inquire")}
      </h3>
      <form onSubmit={onSubmit} className="space-y-3">
        <input
          type="text"
          placeholder={t("contact.name")}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          maxLength={200}
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <input
          type="email"
          placeholder={t("contact.email")}
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <input
          type="tel"
          placeholder={t("contact.phone")}
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <textarea
          placeholder={t("contact.message")}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
          maxLength={5000}
          rows={3}
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
        />
        {status === "error" && (
          <p className="text-xs text-destructive">{t("contact.error")}</p>
        )}
        <Button
          type="submit"
          disabled={status === "loading"}
          className="w-full"
          size="sm"
        >
          {status === "loading" ? t("contact.sending") : t("contact.send")}
        </Button>
      </form>
    </div>
  );
}
