# 🐟 Website Mắm Truyền Thống Nhà Làm

Trang web tĩnh (HTML/CSS/JS thuần) quảng cáo nước mắm truyền thống nhà làm.  
Không cần backend, không cần database — dễ chỉnh sửa và deploy.

---

## 📂 Cấu trúc thư mục

```
website quảng cáo mắm/
├── index.html          ← Trang chính (bố cục, header, footer)
├── style.css           ← Toàn bộ giao diện (màu sắc, layout, responsive)
├── data.js             ← ⭐ DỮ LIỆU SẢN PHẨM – chỉnh sửa tại đây
├── app.js              ← Logic render thẻ sản phẩm, scroll-top, v.v.
├── vercel.json         ← Cấu hình deploy Vercel
└── assets/             ← Thư mục đặt ảnh chai mắm
    ├── mam-100.jpg     ← Ảnh cho loại 100.000đ
    ├── mam-110.jpg     ← Ảnh cho loại 110.000đ
    └── mam-nhi-120.jpg ← Ảnh cho loại Mắm Nhỉ 120.000đ
```

---

## 🖼️ Thêm ảnh chai mắm

1. Chụp ảnh hoặc chuẩn bị ảnh chai mắm (định dạng `.jpg` hoặc `.png`).
2. Đặt ảnh vào thư mục `assets/`.
3. Đặt tên file đúng như trong `data.js` (ví dụ: `mam-100.jpg`).

> Nếu chưa có ảnh, website sẽ tự hiển thị **khung giữ chỗ** đẹp — không bị lỗi.

---

## ✏️ Chỉnh sửa sản phẩm / giá

Mở file **`data.js`** và sửa mảng `PRODUCTS`:

```js
const PRODUCTS = [
  {
    id: "mam-100",           // mã nội bộ (không dấu, không khoảng trắng)
    name: "Mắm Ngon",        // tên hiển thị
    price: 100000,           // giá (đồng)
    image: "assets/mam-100.jpg",  // đường dẫn ảnh
    badge: "",               // nhãn góc: "Ngon nhất", "Phổ biến", ... hoặc "" để ẩn
    desc: "Mô tả ngắn...",   // mô tả hiển thị trên thẻ
    detail: [                // danh sách đặc điểm (gạch đầu dòng)
      "Điểm đặc biệt 1",
      "Điểm đặc biệt 2",
    ],
  },
  // Thêm sản phẩm mới vào đây...
];
```

---

## 📞 Đổi thông tin liên hệ

Mở **`data.js`**, sửa phần đầu file:

```js
const CONTACT = {
  phone: "0943743329",
  zaloLink: "https://zalo.me/0943743329",
  facebookLink: "https://www.facebook.com/...",
};
```

---

## 🚀 Chạy thử trên máy local

### Cách 1 – Dùng VS Code (đơn giản nhất)
1. Mở thư mục dự án bằng **VS Code**.
2. Cài extension **Live Server**.
3. Click chuột phải vào `index.html` → **"Open with Live Server"**.
4. Trình duyệt tự mở tại `http://127.0.0.1:5500`.

### Cách 2 – Dùng Python (có sẵn trên máy)
```bash
# Mở terminal trong thư mục dự án, rồi chạy:
python -m http.server 8080
# Mở trình duyệt, truy cập: http://localhost:8080
```

### Cách 3 – Dùng Node.js
```bash
npx serve .
# Trình duyệt tự mở tại địa chỉ hiển thị trên terminal
```

> ⚠️ Không nên mở thẳng file `index.html` bằng cách double-click (giao thức `file://`)  
> vì một số trình duyệt sẽ chặn load JavaScript từ file cục bộ.

---

## ☁️ Deploy lên Vercel (miễn phí)

### Cách nhanh nhất – Vercel CLI

```bash
# Bước 1: Cài Vercel CLI (chỉ làm 1 lần)
npm install -g vercel

# Bước 2: Mở terminal trong thư mục dự án
cd "website quảng cáo mắm"

# Bước 3: Deploy
vercel

# Làm theo hướng dẫn trên màn hình → chọn Yes cho các câu hỏi mặc định
# Vercel sẽ trả về URL công khai (vd: https://ten-du-an.vercel.app)
```

### Cách kéo thả – Vercel Dashboard (không cần dòng lệnh)

1. Truy cập [vercel.com](https://vercel.com) → Đăng nhập.
2. Click **"Add New → Project"**.
3. Kéo thả **toàn bộ thư mục** dự án vào trang.
4. Vercel tự nhận file `vercel.json` và deploy — không cần cấu hình thêm.
5. Nhận URL công khai trong vài giây.

---

## 💡 Mẹo nhỏ

- **Đổi font**: Sửa biến `--font-serif` và `--font-sans` trong `style.css`.
- **Đổi màu**: Sửa các biến `--bg-page`, `--accent`, `--bg-header`, v.v. trong `:root { }` của `style.css`.
- **Thêm ảnh banner**: Thêm thẻ `<img>` vào `.site-header` trong `index.html`.
- **Thêm Google Analytics**: Dán thẻ `<script>` của GA vào `<head>` trong `index.html`.
