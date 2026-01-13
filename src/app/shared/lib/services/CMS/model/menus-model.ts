interface ImageMeta {
  aspectRatio: number | null;
  height: number;
  width: number;
  type: string;
}

interface Image {
  url: string;
  disk: string;
  meta: ImageMeta;
}

interface CustomFields {
  [key: string]: any;
}

interface MenuItem {
  title: string;
  url: string | undefined;
  image?: Image;
  custom_fields?: CustomFields;
  children?: MenuItem[];
}

export interface MenuData {
  id: string;
  name: string;
  tag: string;
  menu_items: MenuItem[];
}
