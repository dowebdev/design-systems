# Fonts

This system uses **Pretendard** (Korean + Latin sans-serif) as the body family, replacing AdminLTE's default Source Sans Pro per the brand override. Font Awesome 6 Free (Solid + Brands) provides iconography.

## Files
- `Pretendard-Thin.otf` (100)
- `Pretendard-ExtraLight.otf` (200)
- `Pretendard-Light.otf` (300)
- `Pretendard-Regular.otf` (400)
- `Pretendard-Medium.otf` (500)
- `Pretendard-SemiBold.otf` (600)
- `Pretendard-Bold.otf` (700)
- `Pretendard-ExtraBold.otf` (800)
- `Pretendard-Black.otf` (900)

## Loading

`fonts.css` registers all nine Pretendard weights via `@font-face` and imports the locally-vendored Font Awesome (`fontawesome.css` + `fa-*.woff2`). No CDN, works offline. Import once from your HTML:

```html
<link rel="stylesheet" href="fonts/fonts.css">
```
