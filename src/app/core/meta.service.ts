import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export interface PageMetadata {
  title: string;
  description: string;
  image?: string;
  url?: string;
  keywords?: string;
  type?: string;
  author?: string;
  siteName?: string;
}

@Injectable({ providedIn: 'root' })
export class MetaService {
  private defaultMetadata: Partial<PageMetadata> = {
    siteName: 'Tamitos',
    type: 'website',
  };

  constructor(private meta: Meta, private title: Title) {}

  updateMetaTags(metadata: PageMetadata): void {
    const fullMetadata = { ...this.defaultMetadata, ...metadata };

    // Set title
    this.title.setTitle(fullMetadata.title);

    // Basic meta tags
    this.meta.updateTag({
      name: 'description',
      content: fullMetadata.description,
    });

    if (fullMetadata.keywords) {
      this.meta.updateTag({ name: 'keywords', content: fullMetadata.keywords });
    }

    if (fullMetadata.author) {
      this.meta.updateTag({ name: 'author', content: fullMetadata.author });
    }

    // Open Graph tags
    this.meta.updateTag({ property: 'og:title', content: fullMetadata.title });
    this.meta.updateTag({
      property: 'og:description',
      content: fullMetadata.description,
    });
    this.meta.updateTag({
      property: 'og:type',
      content: fullMetadata.type || 'website',
    });

    if (fullMetadata.siteName) {
      this.meta.updateTag({
        property: 'og:site_name',
        content: fullMetadata.siteName,
      });
    }

    if (fullMetadata.image) {
      this.meta.updateTag({
        property: 'og:image',
        content: fullMetadata.image,
      });
      this.meta.updateTag({
        property: 'og:image:alt',
        content: fullMetadata.title,
      });
    }

    if (fullMetadata.url) {
      this.meta.updateTag({ property: 'og:url', content: fullMetadata.url });
    }

    // Twitter Card tags
    this.meta.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    this.meta.updateTag({ name: 'twitter:title', content: fullMetadata.title });
    this.meta.updateTag({
      name: 'twitter:description',
      content: fullMetadata.description,
    });

    if (fullMetadata.image) {
      this.meta.updateTag({
        name: 'twitter:image',
        content: fullMetadata.image,
      });
      this.meta.updateTag({
        name: 'twitter:image:alt',
        content: fullMetadata.title,
      });
    }
  }

  updateTitle(title: string): void {
    this.title.setTitle(title);
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ name: 'twitter:title', content: title });
  }

  updateDescription(description: string): void {
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ name: 'twitter:description', content: description });
  }

  setDefaultMetadata(metadata: Partial<PageMetadata>): void {
    this.defaultMetadata = { ...this.defaultMetadata, ...metadata };
  }

  removeMetaTags(): void {
    this.meta.removeTag("name='description'");
    this.meta.removeTag("name='keywords'");
    this.meta.removeTag("name='author'");
    this.meta.removeTag("property='og:title'");
    this.meta.removeTag("property='og:description'");
    this.meta.removeTag("property='og:image'");
    this.meta.removeTag("property='og:image:alt'");
    this.meta.removeTag("property='og:url'");
    this.meta.removeTag("property='og:type'");
    this.meta.removeTag("property='og:site_name'");
    this.meta.removeTag("name='twitter:card'");
    this.meta.removeTag("name='twitter:title'");
    this.meta.removeTag("name='twitter:description'");
    this.meta.removeTag("name='twitter:image'");
    this.meta.removeTag("name='twitter:image:alt'");
  }
}
