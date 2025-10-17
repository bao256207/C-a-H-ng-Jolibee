"use client"

import { useState } from "react"

const products = [
  {
    id: 1,
    name: "Gà Rán Đặc Biệt",
    category: "Món Chính",
    price: "₫299.000",
    image: "/crispy-golden-fried-chicken-jollibee-style.jpg",
    description: "Gà rán giòn huyền thoại với gia vị bí mật độc đáo",
    rating: 4.9,
  },
  {
    id: 2,
    name: "Mì Palabok Lễ Hội",
    category: "Món Chính",
    price: "₫249.000",
    image: "/palabok-fiesta-noodles-with-shrimp-sauce.jpg",
    description: "Mì gạo cao cấp với nước sốt tôm đậm đà và topping phong phú",
    rating: 4.8,
  },
  {
    id: 3,
    name: "Mì Ý Jollibee",
    category: "Món Chính",
    price: "₫199.000",
    image: "/spaghetti-with-sweet-sauce-and-meat.jpg",
    description: "Mì Ý ngọt và mặn với nước sốt thịt cao cấp",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Combo Gà Rán Vui Vẻ",
    category: "Combo Ăn",
    price: "₫349.000",
    image: "/fried-chicken-with-rice-and-gravy-combo.jpg",
    description: "Gà rán giòn kèm cơm, nước sốt và nước uống",
    rating: 4.9,
  },
  {
    id: 5,
    name: "Bánh Nước Cốt Dừa Đào Xoài",
    category: "Tráng Miệng",
    price: "₫89.000",
    image: "/peach-mango-pie-dessert.jpg",
    description: "Bánh nước cốt dừa đào xoài đặc trưng ngon tuyệt vời",
    rating: 4.8,
  },
  {
    id: 6,
    name: "Cà Phê Đá Cao Cấp",
    category: "Đồ Uống",
    price: "₫79.000",
    image: "/premium-iced-coffee.jpg",
    description: "Cà phê đá cao cấp với hương vị mịn màng",
    rating: 4.6,
  },
]

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState("Tất Cả")
  const categories = ["Tất Cả", "Món Chính", "Combo Ăn", "Tráng Miệng", "Đồ Uống"]

  const filtered = selectedCategory === "Tất Cả" ? products : products.filter((p) => p.category === selectedCategory)

  return (
    <section id="menu" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4 text-balance">
            Thực Đơn Cao Cấp
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Những món ăn được chế biến tỉ mỉ từ nguyên liệu tốt nhất
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-card text-foreground border border-border hover:border-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="bg-card rounded-xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden bg-muted">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  {product.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-foreground mb-2">{product.name}</h3>
                <p className="text-foreground/70 text-sm mb-4">{product.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-primary">{product.price}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-500">⭐</span>
                    <span className="font-semibold text-foreground">{product.rating}</span>
                  </div>
                </div>

                <button className="w-full btn-primary">Thêm Vào Đơn</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
