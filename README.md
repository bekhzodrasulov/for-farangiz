# Зимнее приглашение (Next.js)

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Своя музыка
1. Положи mp3 в папку `public/music/`, например `public/music/song.mp3` (лучше до 5 МБ, чтобы грузилось быстро).
2. В `lib/config.js` впиши `song: '/music/song.mp3'`.
3. Громкость — `volume` (0–1). Песня стартует по нажатию «Да» и играет по кругу, кнопка 🔊 в углу её выключает.

## Что менять
- `lib/config.js` — твой Telegram (`tg`), имена (`names`), язык по умолчанию (`lang`).
- `lib/i18n.js` — все тексты, варианты еды / занятий / мест на RU, UZ, EN.
- `lib/music.js` — мелодия (`MEL`) и темп (`B`, меньше = быстрее).
- `components/Pics.jsx` — котики, `components/Santa.jsx` — Дед Мороз с оленями.
- `app/globals.css` — цвета (`:root`) и вся вёрстка.

## Ссылки для двоих
`https://твой-сайт/#wife` и `https://твой-сайт/#girlfriend`.
Язык добавляется через дефис: `#wife-uz`, `#girlfriend-en`.

## Выложить в интернет
Самый простой способ — Vercel: залей папку на GitHub, импортируй репозиторий на vercel.com, нажми Deploy.
