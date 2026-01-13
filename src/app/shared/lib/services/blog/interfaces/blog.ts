export interface BlogPost {
  annotation: string;
  annotation_html: string;
  author_id: string;
  content: string;
  content_html: string;
  custom_fields: {
    type: 'custom-field';
    fields: {
      id: string;
      tag: 'sub_title';
      value: string;
    };
  }[];
  content_blocks: {
    key: string;
    layout: string;
    attributes: {
      image?: {
        url: string;
      } | null;
      text?: string;
      title?: string;
    };
  }[];
  created_at: string;
  feature_image?: {
    disk: string;
    meta: {
      aspectRatio: number | null;
      height: number;
      type: string;
      width: number;
    };
    url: string;
  };
  feature_mobile_image: {
    disk: string;
    meta: {
      aspectRatio: number | null;
      height: number;
      type: string;
      width: number;
    };
    url: string;
  };
  id: string;
  latest_news: boolean;
  meta: {
    canonical_url: string | null;
    meta_description: string | null;
    meta_title: string | null;
    og_description: string | null;
    og_image?: string | null;
    og_title: string | null;
    og_url: string | null;
    robots_follow: string;
    robots_index: string;
  } | null;
  pinned: boolean;
  published_at: string;
  reading_time: string | null;
  slug: string;
  sorted_at: string;
  thumbnail_image: {
    disk: string;
    meta: {
      aspectRatio: number | null;
      height: number;
      type: string;
      width: number;
    };
    url: string;
  };
  blog_categories: BlogCategory[] | [];
  title: string;
  updated_at: string;
}

export interface BlogNewsData {
  author?: { name?: string };
  categories?: Array<BlogCategory> | null;
  content?: string;
  content_html?: string;
  excerpt?: string;
  id?: number;
  pinned?: boolean;
  post_url?: string;
  products?: Array<BlogTag>;
  published?: boolean;
  published_at?: string;
  slug?: string;
  tags?: Array<BlogTag>;
  thumb_image_url?: string;
  title?: string;
}
export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  description_html: string;
  meta: {
    meta_title: string | null;
    meta_description: string | null;
    canonical_url: string | null;
    robots_index: string;
    robots_follow: string;
    og_title: string | null;
    og_description: string | null;
    og_image?: {
      url?: string;
      path?: string;
      disk: string;
    };
    og_url: string | null;
  } | null;
  nest_left: number;
  nest_right: number;
  parent_id: string | null;
  sorted_at: string;
  created_at: string;
  updated_at: string;
}

export interface BlogTag {
  description?: string;
  slug?: string;
  title?: string;
}
