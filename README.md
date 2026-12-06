# Открытка первокурсника — Демо для GitHub Pages

Простой сайт из 3 файлов (`index.html`, `style.css`, `script.js`) без сборки и `npm`.

## Как задеплоить на GitHub Pages
1. Создай новый публичный репозиторий на GitHub (например, `postcard-demo`).
2. Запушь эту папку:
   ```bash
   git init
   git add .
   git commit -m "feat: freshman postcard"
   git branch -M main
   git remote add origin https://github.com/<ТВОЙ_НИК>/postcard-demo.git
   git push -u origin main
   ```
3. Зайди в репозиторий → **Settings** → **Pages**.
4. Выбери **Source: Deploy from a branch**, **Branch: `main` / `/ (root)`** → **Save**.
5. Через минуту открытка откроется по ссылке `https://<ТВОЙ_НИК>.github.io/postcard-demo/`.

## Что поменять вживую на мастер-классе
В [`index.html`](index.html) найди комментарий `<!-- 👇 Поменяй прямо на мастер-классе -->`, впиши текст из зала и сделай `git commit` + `git push`.
