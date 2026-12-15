# 6651071012_LAB2 – Thư Viện Sách

## Biến thể cá nhân hóa (MSSV 6651071012)
- S = 6+6+5+1+0+7+1+0+1+2 = **29**
- D = 29 mod 15 = **14** → Thư viện sách (API Open Library)
- F = 12 mod 10 = **2** → Form nhiều bước có validate · Toast thông báo · Responsive breakpoint tùy biến
- C = 6 mod 5 = **1** → Emerald (#059669)

## Chạy dự án
```bash
npm install
npm run dev        # chạy thử
npx tsc --noEmit   # 0 lỗi
npx eslint .       # 0 lỗi, 0 cảnh báo
npm run test       # 7/7 pass
npm run build      # build để deploy
```

## Deploy
Vercel/Netlify: import repo, lệnh build `npm run build`, thư mục `dist`.
(`vercel.json` và `public/_redirects` đã cấu hình sẵn để route /item/:id không bị 404.)

## Đặt tên repo GitHub
`6651071012-lab2-thu-vien-sach`
