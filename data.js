/**
 * ============================================================
 *  DATA.JS – Cấu hình dữ liệu sản phẩm mắm truyền thống
 *  Chỉnh sửa tại đây để: thêm loại mắm, đổi giá, đổi ảnh
 * ============================================================
 */

// ---- Thông tin liên hệ chung ----
const CONTACT = {
  phone: "0943743329",
  zaloLink: "https://zalo.me/0943743329",
  facebookLink: "https://www.facebook.com/share/1dcJhhW1wo/?mibextid=wwXIfr",
};

// ---- Danh sách sản phẩm ----
// Mỗi sản phẩm gồm:
//   id       : mã nội bộ (dùng để build link Zalo)
//   name     : tên hiển thị trên thẻ
//   price    : giá (số nguyên, đơn vị đồng)
//   image    : đường dẫn ảnh (đặt ảnh trong thư mục assets/)
//   badge    : nhãn nổi bật (để trống "" nếu không dùng)
//   desc     : mô tả ngắn hiển thị trên thẻ
//   detail   : danh sách gạch đầu dòng đặc điểm nổi bật
const PRODUCTS = [
  {
    id: "mam-100",
    name: "Mắm Ngon",
    price: 100000,
    image: "assets/mam-100.jpg",
    badge: "",
    desc: "Vị đậm đà vừa miệng, dùng chấm sống hoặc nêm nếm hằng ngày.",
    detail: [
      "Truyền thống nhà làm, không hóa chất",
      "Thích hợp chấm rau, kho cá, nêm canh",
      "Hương vị quen thuộc bữa cơm gia đình",
    ],
  },
  {
    id: "mam-110",
    name: "Mắm Ngon Cốt Đậm",
    price: 110000,
    image: "assets/mam-110.jpg",
    badge: "Phổ biến",
    desc: "Cốt đậm hơn, thơm dậy mùi cá tự nhiên, ăn ngon hơn loại 100k.",
    detail: [
      "Cốt đậm đà, thơm nức mũi",
      "Mùi cá tự nhiên không pha tạp",
      "Nêm ít, nêm đậm – tiết kiệm hơn",
    ],
  },
  {
    id: "mam-nhi-120",
    name: "Mắm Nhỉ",
    price: 120000,
    image: "assets/mam-nhi-120.jpg",
    badge: "Ngon nhất",
    desc: "Dòng ngon nhất, cốt nhỉ tinh túy, vị thanh ngọt hậu sâu đặc trưng.",
    detail: [
      "Nhỉ cốt tinh túy – không pha loãng",
      "Thanh ngọt tự nhiên, hậu vị sâu",
      "Đúng chất mắm ông bà xưa để dành",
    ],
  },
];
