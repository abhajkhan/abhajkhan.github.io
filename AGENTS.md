# Project architecture
- Keep shared navigation and the page frame in `SiteLayout`; routes render inside it so navigation stays consistent and accessible throughout the site.
- Resolve portfolio illustrations through `portfolioAssets` so local preview can load hosted artwork while deployed builds use same-origin asset paths.