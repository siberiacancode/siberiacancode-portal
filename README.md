# SiberiaCanCode

Лендинг и документация на Next.js App Router, Fumadocs MDX и Tailwind CSS. Проект собирается отдельно от репозиториев библиотек. Для разработки использовались Node.js 24 и pnpm 11.

## Локальный запуск

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Русский лендинг открывается на [localhost:3000](http://localhost:3000/), английский на [/en/](http://localhost:3000/en/). Обе версии ведут в общую [англоязычную документацию](http://localhost:3000/docs/).

## Статическая сборка

```sh
pnpm typecheck
pnpm build
python3 -m http.server 4317 --directory out
```

В каталог `out/` попадают HTML, стили, ресурсы и индекс поиска `search.json`. Для публикации разместите содержимое `out/` в корне статического хостинга с поддержкой `index.html` в подкаталогах.

## Публикация на GitHub Pages

Workflow [deploy.yaml](.github/workflows/deploy.yaml) запускается при каждом push в `main`. Он устанавливает зависимости с Node.js 24 и версией pnpm из `package.json`, выполняет `pnpm build` и публикует содержимое `out/`. Добавлять `out/` в Git не нужно.

1. Создайте репозиторий сайта на GitHub. В **Settings → Pages → Build and deployment → Source** выберите **GitHub Actions**.
2. Для адреса `siberiacancode.dev` укажите его в **Settings → Pages → Custom domain** и [настройте DNS](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). После выпуска сертификата включите **Enforce HTTPS**.
3. Отправьте исходники вместе с `.github/workflows/deploy.yaml` в ветку `main`. В **Actions → Deploy site to GitHub Pages** проверьте результат. Для ручного запуска выберите **Run workflow**.

Сайт использует ссылки от корня домена. Без собственного домена для аккаунта `siberiacancode` используйте репозиторий `siberiacancode.github.io` и замените `SITE_URL` в `lib/site.ts` на `https://siberiacancode.github.io`. Публикация в подкаталоге `/<имя-репозитория>/` потребует адаптации путей.

## Документация

- Адреса пакетов в `lib/catalog.ts` используют лендинг, шапка, футер, каталог документации, поиск и переключатель пакетов. React Use и Mock Config Server открываются сразу на своих сайтах.
- Каждый локальный пакет имеет свою папку внутри `content/docs/`. Стартовая страница хранится в `index.mdx`, порядок страниц и группы меню в `meta.json`. Сборка создаёт маршруты по пути файла.
- В Google reCAPTCHA переключатель Framework открывает Overview, Core, React или Vue. Перенесённый раздел Framework находится в корне `content/docs/google-recaptcha`. Подразделы Core, React и Vue сохранили структуру оригинала.
- Примеры reCAPTCHA загружают внешний виджет Google после нажатия кнопки. Используется публичный тестовый ключ исходного проекта.
- Главы Apicraft и Fetches основаны на руководствах из репозитория `core`. Примеры Fetches уточнены по коду библиотеки. Руководство Webcam основано на README и типах `@webcam/react` 1.1.1.

### Добавление пакета

1. Добавьте запись в `PACKAGES` в `lib/catalog.ts`. Для внешней документации укажите полный HTTPS-адрес. Для локальной используйте `/docs/<id>/`.
2. Добавьте логотип в `public/symbols.svg` и фоновую графику карточки в `public/<id>.webp`.
3. Для локальной документации создайте `content/docs/<id>/index.mdx` и `meta.json` по примеру Fetches. Укажите папку в `content/docs/meta.json`. Добавьте адрес репозитория в `PageLinks` в `components/Documentation.tsx`.
4. Проверьте проект командами `pnpm typecheck` и `pnpm build`.

## Оформление

- `app/tokens.css` задаёт палитру обеих тем, шрифты и размеры шапки.
- `app/global.css` связывает токены сайта с Fumadocs. Стили документации находятся в `app/docs.css`, стили лендинга в `app/site.css`.
- `components/Header.tsx` управляет общей навигацией, темой и поиском. Сочетания Ctrl+K и ⌘K открывают поиск.
- Карточка React Use запрашивает звёзды GitHub и скачивания npm за 30 завершённых дней. При недоступности API остаются данные из `components/Usage.tsx`.

## Превью и ссылки

Домен `https://siberiacancode.dev` задаётся в `lib/site.ts`. Обе локализации главной используют изображения из `public/social/`. Для каждой статьи сборка создаёт изображение `/og/docs/<путь>.png` с логотипом, заголовком и описанием, а также текстовую версию `/markdown/docs/<путь>.md`. В статическую сборку входят `sitemap.xml`, `robots.txt` и `manifest.webmanifest`.

В шапке статьи **Copy page** копирует Markdown. Меню рядом позволяет скопировать ссылку или промпт и открыть статью в Markdown. При выборе внешнего ассистента в его адрес передаётся промпт со ссылкой на опубликованный Markdown.

## Блог

На главной под тремя последними статьями расположен ряд из трёх видео. В меню и в архиве блога статьи чередуются с роликами канала @siberiacancode. В архиве доступны до 12 последних роликов с превью. В меню фильтр «Видео» показывает три последних ролика. При запуске `pnpm build` скрипт `scripts/videos.mjs` обновляет `lib/videos.json` и обложки в `public/videos/`. При каждой сборке скрипт заново получает первый абзац описания каждого ролика с YouTube, пропуская строки со ссылками и таймкодами. Если запрос завершился ошибкой, скрипт использует сохранённое описание. Если YouTube недоступен или формат страницы изменился, остаётся сохранённая подборка. Для обновления в режиме разработки запустите `node scripts/videos.mjs`.

Архивы доступны по адресам `/blog/` и `/en/blog/`. Полные статьи на английском открываются на `/en/blog/<slug>/`. Лента RSS находится на `/blog/rss.xml`.

Для новой статьи создайте файл `content/blog/<slug>.mdx` с полями `title`, `description`, `titleRu`, `descriptionRu` и `date` в формате YYYY-MM-DD. В `logo` укажите идентификатор значка из `public/symbols.svg` или `pets` для дракона. Сборка обновит поиск, RSS, карту сайта и превью для соцсетей.

Для установки пакета используйте блок кода с языком `package-install` и командой `npm install <package>`. Fumadocs подготовит варианты для npm, pnpm, Yarn и Bun. Иконки взяты из Simple Icons.
# siberiacancode-portal
