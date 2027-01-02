import manifest from '../generated/responsive-images.json';

export interface ResponsiveImageSpec {
  src: keyof typeof manifest;
  sizes: string;
}

// Preload and image markup must use exactly the same candidates and sizes.
export function getResponsiveImage({ src, sizes }: ResponsiveImageSpec) {
  const image = manifest[src];
  const srcset = [...image.variants.map(v => `${v.src} ${v.width}w`), `${src} ${image.width}w`].join(', ');
  return { src, sizes, srcset, width: image.width, height: image.height };
}
