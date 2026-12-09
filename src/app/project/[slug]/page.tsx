import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { featured } from "../../../data/content";
import { slugify } from "../../../utils/slugify";
import ProjectDetailView from "../../../views/ProjectDetailView";

// Semua halaman detail dibuat statis saat build (SSG)
export const dynamicParams = false;
export const generateStaticParams = () => featured.map((p) => ({ slug: slugify(p.title) }));
const find = (slug: string) => featured.find((p) => slugify(p.title) === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = find((await params).slug);
  if (!p) return {};
  return { title: `${p.title} | Jovan Kirsten Anggata`, description: p.desc.slice(0, 160), alternates: { canonical: `/project/${slugify(p.title)}` } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!find(slug)) notFound();
  return <ProjectDetailView slug={slug} />;
}
