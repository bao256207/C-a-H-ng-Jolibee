"use client"

import { useState } from "react"
import Link from "next/link"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg font-serif">
              J
            </div>
            <span className="font-serif font-bold text-xl text-foreground hidden sm:inline">Jollibee</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <Link href="#home" className="text-foreground hover:text-primary transition-colors font-medium">
              Trang Chủ
            </Link>
            <Link href="#store" className="text-foreground hover:text-primary transition-colors font-medium">
              Cửa Hàng
            </Link>
            <Link href="#menu" className="text-foreground hover:text-primary transition-colors font-medium">
              Thực Đơn
            </Link>
            <Link href="#contact" className="text-foreground hover:text-primary transition-colors font-medium">
              Liên Hệ
            </Link>
          </div>

          {/* CTA Button */}
          <button className="hidden sm:block btn-primary">Đặt Bàn Ngay</button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="#home" className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors">
              Trang Chủ
            </Link>
            <Link href="#store" className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors">
              Cửa Hàng
            </Link>
            <Link href="#menu" className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors">
              Thực Đơn
            </Link>
            <Link
              href="#contact"
              className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              Liên Hệ
            </Link>
            <button className="w-full btn-primary mt-2">Đặt Bàn Ngay</button>
          </div>
        )}
      </div>
    </nav>
  )
}
