export interface Founder {
  id: number;
  name: string;
  titles: string;
  profession: string;
  education: string;
  about: string;
  profile_image: string;
}

export interface Category {
  id: number;
  title: string;
  description: string;
  cover_image: string;
  content: string;
  display_order: number;
}

export interface Blog {
  id: number;
  title: string;
  content: string;
  image: string;
  category_id: number | null;
  is_founder_blog: number;
  created_at: string;
}

export interface SocialLink {
  id: number;
  platform: string;
  value: string;
  icon: string;
}

export interface Media {
  id: number;
  filename: string;
  url: string;
  created_at: string;
}
