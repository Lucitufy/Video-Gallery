export const categories = {
  "freelance": { name: "Freelance", scope: "Commissioned client work.", intro: "Paid editing, promo, brand and commercial assignments." },
  "competition": { name: "Competition", scope: "Contest and festival entries.", intro: "Works made specifically for video contests, documentary challenges or festivals." },
  "personal-projects": { name: "Personal Projects", scope: "Self-initiated work.", intro: "Short films, visual tests and independent storytelling." },
  "video-clipping": { name: "Video Clipping", scope: "Edits from existing footage.", intro: "Highlights, compilations and short-form edits cut from existing footage." },
};
export type ProjectType = keyof typeof categories;
export type Genre = "Filmmaking" | "Documentary" | "Cinematic" | "Video Editing" | "VFX" | "Motion Graphics" | "Commercial" | "Promotional" | "Music Video" | "Video Clipping" | "Montage" | "Visual Experiment";

export interface ProjectRecord {
  id: string; slug: string; title: string; projectType: ProjectType; genres: Genre[];
  description: string; year: number; thumbnail: string; thumbnailAlt: string;
  aspectRatio: "16:9" | "2.39:1" | "4:3" | "1:1" | "9:16";
  videoUrl: string; role: string; placeholder?: boolean;
  responsibilities?: string[]; software?: string[]; duration?: string; projectContext?: string;
  approach?: string; btsMedia?: { src: string; alt: string; caption?: string }[];
  credits?: { name: string; role: string }[]; featured?: boolean;
}

const records: ProjectRecord[] = [
  // Contoh saja. Tidak ikut ke production karena placeholder: true.
  { id: "p1", slug: "contoh", title: "[PLACEHOLDER] Judul proyek", projectType: "freelance", genres: ["Video Editing"],
    description: "Ganti dengan ringkasan faktual.", year: 2026, thumbnail: "/thumbs/placeholder.svg", thumbnailAlt: "Placeholder",
    aspectRatio: "16:9", videoUrl: "", role: "[peran]", placeholder: true },
];

export const projects = records.filter((p) => !(import.meta.env.PROD && p.placeholder));
export const inCategory = (c: ProjectType) => projects.filter((p) => p.projectType === c).sort((a, b) => b.year - a.year);
export const hasDetail = (p: ProjectRecord) =>
  Boolean(p.responsibilities?.length || p.software?.length || p.projectContext || p.approach || p.btsMedia?.length || p.credits?.length);

export function genreCounts(list: ProjectRecord[]) {
  const counts = new Map<string, number>();
  for (const p of list) for (const g of new Set(p.genres)) counts.set(g, (counts.get(g) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
