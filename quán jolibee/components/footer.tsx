export default function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-serif font-bold">
                J
              </div>
              <span className="font-serif font-bold text-xl">Jollibee</span>
            </div>
            <p className="text-background/80">Ẩm thực Jollibee cao cấp tại Việt Nam từ năm 2024</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Liên Kết Nhanh</h4>
            <ul className="space-y-2 text-background/80">
              <li>
                <a href="#home" className="hover:text-primary transition-colors">
                  Trang Chủ
                </a>
              </li>
              <li>
                <a href="#store" className="hover:text-primary transition-colors">
                  Cửa Hàng
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-primary transition-colors">
                  Thực Đơn
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition-colors">
                  Liên Hệ
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Giờ Mở Cửa</h4>
            <ul className="space-y-2 text-background/80">
              <li>Thứ Hai - Chủ Nhật</li>
              <li>10:00 - 23:00</li>
              <li className="pt-2">Sự Kiện Riêng</li>
              <li>Có Sẵn Theo Yêu Cầu</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Liên Hệ</h4>
            <ul className="space-y-2 text-background/80">
              <li>📞 +84 (28) 3456-7890</li>
              <li>📧 premium@jollibee.vn</li>
              <li>📍 Số 123 Đường Cao Cấp</li>
              <li>Quận 1, TP.HCM</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-background/70 text-sm">
            <p>&copy; 2025 Jollibee Cao Cấp. Tất cả quyền được bảo lưu.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-primary transition-colors">
                Chính Sách Bảo Mật
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Điều Khoản Dịch Vụ
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Mạng Xã Hội
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
