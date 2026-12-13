import type { ProductItem } from './types';

const photo = (id: string, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
export const hero = [
  { title: 'Tĩnh lặng trong từng đường nét', label: 'PHÒNG TẮM', image: photo('photo-1600607687939-ce8a6c25118c') },
  { title: 'Chạm vào vẻ đẹp tự nhiên', label: 'VẬT LIỆU', image: photo('photo-1600210492486-724fe5c67fb0') },
  { title: 'Bền vững cùng thời gian', label: 'SÂN VƯỜN', image: photo('photo-1600566753086-00f18fb6b3ea') },
  { title: 'Ấm áp từ vân gỗ', label: 'KHÔNG GIAN SỐNG', image: photo('photo-1600607687920-4e2a09cf159d') },
];
export const collections = [
  { title: 'GẠCH LÁT NỀN', slug: 'gach-lat-nen', image: photo('photo-1600607687939-ce8a6c25118c') },
  { title: 'GẠCH ỐP TƯỜNG', slug: 'gach-op-tuong', image: photo('photo-1600210492486-724fe5c67fb0') },
  { title: 'GẠCH LÁT SÂN', slug: 'gach-lat-san', image: photo('photo-1600566753086-00f18fb6b3ea') },
  { title: 'GẠCH TRANG TRÍ', slug: 'gach-trang-tri', image: photo('photo-1600607687920-4e2a09cf159d') },
];
const productImages = ['photo-1600607687939-ce8a6c25118c','photo-1600210492486-724fe5c67fb0','photo-1600566753086-00f18fb6b3ea','photo-1600607687920-4e2a09cf159d','photo-1600607687644-c7171b42498f','photo-1600566753190-17f0baa2a6c3','photo-1600607687939-ce8a6c25118c','photo-1600210492486-724fe5c67fb0'];
export const products: ProductItem[] = productImages.map((img, i) => ({ id: i + 1, name: ['CALACATTA GOLD','TRAVERTINO IVORY','SANDSTONE GREY','OAK NATURAL','STATUARIO WHITE','LIMESTONE BEIGE','ONYX PEARL','CONCRETE ASH'][i], slug: `lux-${i + 1}`, sizeLabel: ['60x120','80x260','60x60','120x120'][i % 4], sku: `LC-${260 + i}`, image: photo(img, 800), categoryLabel: ['Gạch lát nền','Gạch ốp tường','Gạch lát sân','Gạch trang trí'][i % 4], patternType: ['Vân đá Marble','Travertine','Sandstone','Vân gỗ'][i % 4] }));
export const projects = [
  { title: 'SANCTUARY', slug: 'sanctuary-vung-tau', location: 'Vũng Tàu', image: photo('photo-1600607687939-ce8a6c25118c'), summary: 'Chất liệu tự nhiên mở ra nhịp sống nghỉ dưỡng bên biển.' },
  { title: 'KHÁCH SẠN THE LEAF', slug: 'the-leaf-da-lat', location: 'Đà Lạt', image: photo('photo-1600210492486-724fe5c67fb0'), summary: 'Sự giao thoa tinh tế giữa kiến trúc đương đại và thiên nhiên.' },
  { title: 'BIỆT THỰ BÁN CỔ ĐIỂN', slug: 'biet-thu-can-gio', location: 'Cần Giờ', image: photo('photo-1600566753086-00f18fb6b3ea'), summary: 'Vân đá thanh lịch tạo nên dấu ấn riêng cho không gian.' },
];
export const posts = [
  { title: 'Chọn gạch khổ lớn cho không gian hiện đại', slug: 'chon-gach-kho-lon', image: photo('photo-1600607687920-4e2a09cf159d'), excerpt: 'Tỷ lệ, đường ron và cách ánh sáng làm nổi bật vẻ đẹp vật liệu.' },
  { title: 'Travertine: vẻ đẹp vượt thời gian', slug: 've-dep-travertine', image: photo('photo-1600607687644-c7171b42498f'), excerpt: 'Khám phá bề mặt giàu chiều sâu cho những không gian sống tinh tế.' },
  { title: 'Bí quyết chọn gạch lát sân chống trơn', slug: 'gach-san-chong-tron', image: photo('photo-1600566753190-17f0baa2a6c3'), excerpt: 'Cân bằng an toàn, độ bền và thẩm mỹ trong thiết kế ngoại thất.' },
];
export const questions = [
  ['Gạch men Hoàng Nhân có nguồn gốc từ đâu?', 'Sản phẩm được tuyển chọn từ các nhà máy uy tín tại Việt Nam và quốc tế. Mỗi dòng đều có thông tin xuất xứ và thông số kỹ thuật rõ ràng tại showroom.'],
  ['Có chính sách giá cho nhà thầu không?', 'Hoàng Nhân có chính sách hợp tác linh hoạt theo quy mô dự án. Đội ngũ tư vấn sẽ gửi báo giá và hỗ trợ mẫu vật liệu phù hợp.'],
  ['Gạch khổ lớn phù hợp với diện tích nào?', 'Gạch khổ lớn tạo cảm giác liền mạch cho phòng khách, sảnh và các không gian mở. Kỹ thuật viên sẽ khảo sát để đề xuất quy cách tối ưu.'],
  ['Làm sao chọn bề mặt chống trơn?', 'Khu vực ngoài trời và phòng tắm nên ưu tiên bề mặt nhám có độ ma sát phù hợp. Hãy mang bản vẽ để được tư vấn theo điều kiện sử dụng.'],
  ['Showroom có sẵn mẫu thực tế không?', 'Các showroom trưng bày đa dạng vân đá, vân gỗ và nhiều kích thước. Bạn có thể xem phối cảnh và cảm nhận bề mặt trước khi chọn.'],
  ['Hoàng Nhân có hỗ trợ tính định mức?', 'Có. Đội ngũ kỹ thuật hỗ trợ tính diện tích, hao hụt và số lượng thùng dựa trên mặt bằng công trình.'],
  ['Thời gian giao hàng như thế nào?', 'Thời gian phụ thuộc vào mã hàng và địa điểm giao. Nhân viên sẽ xác nhận tồn kho và lịch giao cụ thể trong báo giá.'],
  ['Có thể nhận mẫu gạch tại nhà không?', 'Hãy liên hệ hotline để kiểm tra chương trình gửi mẫu theo khu vực và dòng sản phẩm bạn đang quan tâm.'],
];
export const pillars = [
  { title: 'GẠCH ĐẸP', text: 'Dẫn đầu xu hướng vân Marble, Travertine, Sandstone và Onyx.', image: photo('photo-1600607687939-ce8a6c25118c') },
  { title: 'CHẤT LƯỢNG', text: 'Chất lượng hoàn thiện vượt trội, bền đẹp theo năm tháng.', image: photo('photo-1600210492486-724fe5c67fb0') },
  { title: 'CÔNG NGHỆ', text: 'Bề mặt kháng khuẩn, ion âm và hạn chế bám bẩn.', image: photo('photo-1600566753086-00f18fb6b3ea') },
  { title: 'GIÁ TỐT', text: 'Nhập khẩu trực tiếp, giá cạnh tranh và minh bạch.', image: photo('photo-1600607687920-4e2a09cf159d') },
];
