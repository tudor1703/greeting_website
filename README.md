# Romantic Gift — website de felicitare digitală

Website premium realizat cu Next.js 16, React 19, TypeScript, Tailwind CSS și Framer Motion.

## Pornire locală

```bash
npm install
npm run dev
```

Deschide `http://localhost:3000`.

## Personalizare

Editează doar `data/gift.json` pentru:

- numele destinatarului și expeditorului;
- titluri și mesaje;
- data începerii relației;
- timeline;
- cele 10 motive;
- scrisoare;
- fotografii și muzică;
- culorile principale.

Înlocuiește imaginile din `public/images/` și păstrează căile din JSON sau actualizează-le. Adaugă melodia în `public/music/our-song.mp3`. Browserul nu pornește audio automat; utilizatorul apasă butonul Play.

## Publicare pe Vercel

1. Încarcă proiectul într-un repository GitHub.
2. Importă repository-ul în Vercel.
3. Framework preset: Next.js.
4. Deploy.
5. Actualizează `metadataBase` din `app/layout.tsx` cu domeniul final.

## Observații

- Imaginile incluse sunt placeholdere SVG, pentru ca proiectul să funcționeze imediat.
- Butonul „Descarcă fotografiile” conține momentan un mesaj demonstrativ. Poate fi conectat la o arhivă ZIP.
- QR code-ul preia automat URL-ul paginii publicate.
- Pentru Open Graph, înlocuiește `public/images/og-image.svg` cu o imagine 1200×630.
