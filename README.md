# Mai Vang Binh Dinh

Website bán Mai Vàng Bình Định được dựng bằng React, Vite và TailwindCSS.

## Chạy local

```bash
cd /d D:\maivangbd
npm install
npm run dev
```

Mở `http://localhost:5173`.

Trang cửa hàng: `http://localhost:5173/cuahang`.

## Build production

```bash
npm run build
npm run preview
```

## Thay ảnh sản phẩm

Sửa `src/data/products.js`, thay giá trị `image` và `gallery` của từng sản phẩm bằng URL ảnh thật.

## Deploy Vercel

```bash
npm install -g vercel
vercel
vercel --prod
```

Khi Vercel hỏi framework, chọn `Vite`. Build command là `npm run build`, output directory là `dist`.
