import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navigation } from "@/components/Navigation";
import { ProjectDetail } from "@/components/ProjectDetail";
import { Footer } from "@/components/Footer";
import { getProjectBySlug, projects } from "@/lib/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamic = "force-static";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const project = getProjectBySlug(resolvedParams.slug);
  
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.name,
    description: project.short_description,
    openGraph: {
      title: project.name,
      description: project.short_description,
      images: project.image?.url ? [project.image.url] : [],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: project.name,
      description: project.short_description,
      images: project.image?.url ? [project.image.url] : [],
    },
  };
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({ params }: Props) {
  const resolvedParams = await params;
  const project = getProjectBySlug(resolvedParams.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-1 pt-20">
        <ProjectDetail project={project} />
      </main>
      <Footer />
    </div>
  );
}