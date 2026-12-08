export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectImage {
  path?: string | null;
  url?: string | null;
}

export interface Project {
  slug: string;
  name: string;
  short_description: string;
  long_description: string;
  tech_stack: string[];
  live_url: string | null;
  github_url: string | null;
  image: ProjectImage;
  category: string;
  year?: string;
  role?: string;
  platform?: string;
  highlight?: string;
  folder?: string;
  links?: ProjectLink[];
  note?: string;
  team?: string;
}

export interface Owner {
  name: string;
  role: string;
  location: string;
  email: string;
  bio: string;
  website: string;
  website_github: string;
  links: {
    linkedin: string;
    behance: string;
    youtube: string;
  };
  tools: string[];
  cv: string;
  portrait: string;
}