const previewOrigin = "https://id-preview--38afdd32-38e3-4197-bad6-108b7d8230fd.lovable.app";

const assetPath = (path: string) =>
  import.meta.env.DEV ? new URL(path, previewOrigin).toString() : path;

export const portfolioAssets = {
  closeup: assetPath("/__l5e/assets-v1/a63a2778-f1bc-4cb2-b96a-0ba193b1ae5b/abhaj-closeup.jpg"),
  fullPortrait: assetPath("/__l5e/assets-v1/963f964a-739c-4b25-a686-30db644e6e69/abhaj-full-portrait.jpg"),
};