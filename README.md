# emelyildirimtr.com

Emel Yıldırım'ın portföy sitesi. Next.js (App Router), React ve TypeScript ile yazıldı; Vercel'de yayınlanıyor.

## Çalıştırma

Node.js 20.9 veya üzeri gerekir.

```
npm install
npm run dev
```

Site http://localhost:3000 adresinde açılır.

| Komut | Ne yapar |
| --- | --- |
| `npm run build` | Yayın derlemesi |
| `npm start` | Derlenmiş siteyi çalıştırır |
| `npm run typecheck` | Tip kontrolü |
| `npm test` | İçerik ve adres testleri |

## İletişim formu

Form EmailJS kullanır. `.env.example` dosyasını `.env.local` adıyla kopyalayıp üç değeri doldurun. Aynı değerler Vercel'de Environment Variables bölümünde de tanımlı olmalı. Değerler yoksa form yerine e-posta bilgisi gösterilir.

## İçerik

- `src/content/ui.ts`: sayfa metinleri
- `src/content/projects.ts`: çalışmalar
- `src/content/posts.ts`: yazılar
- `src/content/resume.ts`: CV bilgileri
- `public/cv/`: indirilen CV dosyaları

Türkçe sayfalar kök adreste, İngilizce sayfalar `/en` altındadır. Yayındaki adresler değiştirilmemeli; değişirse `next.config.ts` içinde yönlendirme eklenmeli.
