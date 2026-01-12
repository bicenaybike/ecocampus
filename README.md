# EcoCampus - Fullstack Web ve Mobil Uygulama Projesi

Bu proje, YMH3007 Fullstack Web ve Mobil Uygulama Geliştirme dersi final projesi kapsamında geliştirilmiştir.

## Proje Yapısı

ecocampus/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── mobile/
│   ├── App.js
│   ├── src/
│   └── package.json
│
└── README.md

## Kullanılan Teknolojiler

- Backend: Node.js, Express.js
- Veritabanı: PostgreSQL
- Frontend (Web): React + Vite
- Mobil: React Native (Expo)
- Kimlik Doğrulama: JWT
- Şifre Güvenliği: Bcrypt

## Kurulum ve Çalıştırma

### Backend
cd backend
npm install
npm run dev

.env dosyası içerisinde veritabanı bağlantı bilgileri tanımlanmalıdır.

### Frontend(Web)
cd frontend 
npm install
npm run dev

### Mobil(Expo)
cd mobile
npm install
npx expo start

## Notlar

 node_modules klasörleri projeye dahil edilmemiştir.
  .env dosyası güvenlik nedeniyle paylaşılmamıştır.