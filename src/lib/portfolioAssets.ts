// const previewOrigin = "https://id-preview--38afdd32-38e3-4197-bad6-108b7d8230fd.lovable.app";

const assetPath = (path: string) => path
//   import.meta.env.DEV ? new URL(path, previewOrigin).toString() : path;

export const portfolioAssets = {
  closeup: assetPath("/abhaj-closeup.jpg"),
  fullPortrait: assetPath("/abhaj-full-portrait.jpg"),
};