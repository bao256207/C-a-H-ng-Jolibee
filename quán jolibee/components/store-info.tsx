export default function StoreInfo() {
  return (
    <section id="store" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4 text-balance">
            Cửa Hàng Cao Cấp Của Chúng Tôi
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Nằm tại trung tâm thành phố, nhà hàng Jollibee 5 sao mang đến trải nghiệm ẩm thực không thể quên
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img src="/elegant-jollibee-restaurant-dining-area-with-moder.jpg" alt="Không Gian Cửa Hàng" className="w-full h-full object-cover" />
          </div>

          {/* Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-serif font-bold text-primary mb-2">⭐ Xuất Sắc 5 Sao</h3>
              <p className="text-foreground/80 text-lg">
                Được công nhận là nhà hàng Jollibee cao cấp nhất với dịch vụ xuất sắc và nguyên liệu chất lượng cao
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-serif font-bold text-primary mb-2">📍 Địa Điểm</h3>
              <p className="text-foreground/80 text-lg">
                Số 123 Đường Cao Cấp, Quận 1
                <br />
                Thành Phố Hồ Chí Minh
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-serif font-bold text-primary mb-2">🕐 Giờ Mở Cửa</h3>
              <p className="text-foreground/80 text-lg">
                Thứ Hai - Chủ Nhật: 10:00 - 23:00
                <br />
                Sự Kiện Riêng: Có Sẵn Theo Yêu Cầu
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-serif font-bold text-primary mb-2">📞 Liên Hệ</h3>
              <p className="text-foreground/80 text-lg">
                Điện Thoại: +84 (28) 3456-7890
                <br />
                Email: premium@jollibee.vn
              </p>
            </div>

            <button className="btn-primary text-lg w-full sm:w-auto">Xem Chỉ Đường</button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {[
            { icon: "🍽️", title: "Ẩm Thực Cao Cấp", desc: "Không gian sang trọng và dịch vụ tuyệt vời" },
            {
              icon: "👨‍🍳",
              title: "Đầu Bếp Chuyên Nghiệp",
              desc: "Những bậc thầy nấu ăn với kinh nghiệm hàng chục năm",
            },
            { icon: "🏆", title: "Giải Thưởng Quốc Tế", desc: "Nhiều giải thưởng và công nhận từ các tổ chức uy tín" },
          ].map((feature, i) => (
            <div
              key={i}
              className="bg-card p-8 rounded-xl border border-border hover:shadow-lg transition-all duration-300"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h4 className="text-xl font-serif font-bold text-foreground mb-2">{feature.title}</h4>
              <p className="text-foreground/70">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
