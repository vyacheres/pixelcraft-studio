# PixelCraft Studio

## Ссылки

- Репозиторий: https://github.com/vyacheres/pixelcraft-studio
- GitHub Pages: https://vyacheres.github.io/pixelcraft-studio/PexelCraftStudio.html

## Структура проекта

```
PixelCraft Studio/
  data/
    services.json
    portfolio.json
    blog.json
  src/
    types.ts
    load-json.ts
    cookies.ts
    settings.ts
    anim.ts
    filters.ts
    render.ts
    main.ts
    services.ts
    blog.ts
    contact-form.ts
  dist/
  Pictures/
  PexelCraftStudio.html
  portfolio.html
  blog.html
  contacts.html
  style.css
  package.json
  tsconfig.json
```

## Технологии

- HTML, CSS
- TypeScript
- fetch + async/await
- localStorage
- cookies
- anime.js

## Запуск

```
npm install
npm run build
python -m http.server 8765
```

Открыть: http://127.0.0.1:8765/PexelCraftStudio.html
