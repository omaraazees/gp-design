# Gilroy

Gilroy is a licensed font, so the files live in a private repo, `great-ponton-fonts`, linked here as `gilroy/`. With access to it, run this in the repo root:

```bash
git submodule update --init shared/fonts/gilroy
```

No access? Ask the design team, or put your licensed `gilroy-500.otf` (Medium), `gilroy-600.otf` (SemiBold) and `gilroy-700.otf` (Bold) in `shared/fonts/gilroy/`.

Without the files the pages fall back to Plus Jakarta Sans if it is installed, then to the system font. Line breaks and heights will differ, and the build and `/preview` warn about it.
