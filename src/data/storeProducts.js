import maiImage from '../assets/images/hero-mai.png'

const names = [
  'Mai Giảo Thủ Đức - Dáng Long Thăng',
  'Mai Bonsai Mini - Trực Quân Tử',
  'Mai Cổ Thụ - Dáng Huyền Phong',
  'Mai Giảo Bà Tri - Dáng Bay',
  'Mai Bonsai Nghệ Thuật An Nhơn',
  'Mai Bonsai Nghệ Thuật Tán Mây',
  'Mai Bonsai Nghệ Thuật Song Long',
  'Mai Bonsai Nghệ Thuật Hoàng Gia',
  'Mai Bonsai Nghệ Thuật Tài Lộc',
  'Mai Bonsai Nghệ Thuật Thanh Phong',
  'Mai Bonsai Nghệ Thuật Cổ Gốc',
  'Mai Bonsai Nghệ Thuật Đón Xuân',
  'Mai Bonsai Nghệ Thuật Vượng Khí',
  'Mai Bonsai Nghệ Thuật Long Vân',
  'Mai Bonsai Nghệ Thuật Kim Hoa',
  'Mai Bonsai Nghệ Thuật Phú Quý',
  'Mai Bonsai Nghệ Thuật Nhất Chi',
  'Mai Bonsai Nghệ Thuật Bình An',
  'Mai Bonsai Nghệ Thuật Xuân Phát',
  'Mai Bonsai Nghệ Thuật Đại Cát',
  'Mai Bonsai Nghệ Thuật Lộc Biếc',
  'Mai Bonsai Nghệ Thuật Tường Minh',
  'Mai Bonsai Nghệ Thuật Hưng Thịnh',
  'Mai Bonsai Nghệ Thuật Độc Bản',
]

const shapes = ['Dáng Trực', 'Dáng Huyền', 'Dáng Hoành', 'Dáng Quái']
const flowers = ['Mai Giảo', 'Mai Cúc']
const prices = [
  12500000, 4800000, 26000000, 8600000, 8500000, 6600000, 7700000, 8800000,
  9900000, 10000000, 11111111, 12121212, 13333333, 14444444, 15555555,
  16666666, 17777777, 18888888, 19999999, 20202020, 21500000, 22800000,
  24600000, 28500000,
]

export const storeProducts = names.map((name, index) => ({
  id: `store-mai-${index + 1}`,
  name,
  category: index % 5 === 2 ? 'Mai cổ thụ' : index % 4 === 1 ? 'Mai mini' : 'Mai bonsai',
  price: prices[index],
  status: index % 6 === 0 ? 'Đặt trước' : 'Còn hàng',
  isBestPrice: index % 5 === 1,
  isFeatured: index < 4,
  shape: shapes[index % shapes.length],
  flower: flowers[index % flowers.length],
  age: index % 3 === 0 ? '7-10 năm' : index % 3 === 1 ? '3-5 năm' : 'Trên 10 năm',
  size: index % 3 === 0 ? 'Lớn' : index % 3 === 1 ? 'Mini' : 'Trung',
  image: maiImage,
  gallery: [maiImage, maiImage],
  summary: 'Tuyệt tác mai vàng Bình Định được tuyển chọn, dáng gọn, nụ đều và phù hợp trưng Tết.',
  description:
    'Cây mai vàng Bình Định được chăm dưỡng kỹ tại vườn, có dáng thế rõ, tán cân đối và nụ phân bố đều. Ảnh hiện là ảnh minh họa, bạn có thể thay bằng ảnh thật trong data sản phẩm.',
  specs: {
    'Dáng cây': shapes[index % shapes.length],
    'Loại hoa': flowers[index % flowers.length],
    'Độ tuổi': index % 3 === 0 ? '7-10 năm' : index % 3 === 1 ? '3-5 năm' : 'Trên 10 năm',
    'Kích thước': index % 3 === 0 ? 'Lớn' : index % 3 === 1 ? 'Mini' : 'Trung',
  },
  tags: [shapes[index % shapes.length], flowers[index % flowers.length], index % 5 === 1 ? 'Giá tốt' : 'Tuyển chọn'],
}))
