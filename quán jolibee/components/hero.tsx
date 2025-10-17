export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/luxury-jollibee-restaurant-interior-with-red-and-g.jpg" alt="Nhà Hàng Jollibee" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/45"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6 inline-block">
          <span className="text-secondary font-semibold text-sm tracking-widest uppercase">
            Chào Mừng Đến Với Sự Xuất Sắc
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 text-balance leading-tight">
          Trải Nghiệm Ẩm Thực Jollibee 5 Sao
        </h1>

        <p className="text-xl sm:text-2xl text-white/90 mb-8 text-balance max-w-2xl mx-auto">
          Khám phá nhà hàng Jollibee cao cấp tại Việt Nam, nơi truyền thống gặp gỡ sáng tạo trong mỗi món ăn
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn-primary text-lg">Đặt Bàn Ngay</button>
          <button className="px-6 py-3 bg-white/20 text-white rounded-lg font-semibold hover:bg-white/30 transition-all duration-300 backdrop-blur-sm border border-white/30 text-lg">
            Xem Thực Đơn
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
