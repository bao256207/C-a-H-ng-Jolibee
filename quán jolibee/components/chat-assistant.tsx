"use client"

import { useState, useRef, useEffect } from "react"

interface Message {
  id: string
  text: string
  sender: "user" | "assistant"
  timestamp: Date
}

const quickReplies = ["Giờ mở cửa là mấy giờ?", "Làm sao để đặt bàn?", "Các món đặc biệt là gì?", "Có giao hàng không?"]

const responses: Record<string, string> = {
  hours: "Chúng tôi mở cửa từ Thứ Hai đến Chủ Nhật, 10:00 - 23:00. Chúng tôi cũng nhận đặt sự kiện riêng tư!",
  reservation:
    "Bạn có thể đặt bàn bằng cách gọi cho chúng tôi tại +84 (28) 3456-7890 hoặc truy cập website. Chúng tôi khuyến nghị đặt trước ít nhất 24 giờ.",
  specialties:
    "Các món đặc biệt của chúng tôi bao gồm Gà Rán Đặc Biệt, Mì Palabok Lễ Hội, và Bánh Nước Cốt Dừa Đào Xoài nổi tiếng. Tất cả được chế biến từ nguyên liệu cao cấp!",
  delivery:
    "Có! Chúng tôi cung cấp dịch vụ giao hàng qua các nền tảng lớn. Bạn cũng có thể gọi trực tiếp để đặt hàng giao.",
}

export default function ChatAssistant({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Chào mừng đến với Jollibee Cao Cấp! Tôi có thể giúp bạn điều gì hôm nay? 😊",
      sender: "assistant",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getResponse = (userMessage: string): string => {
    const lower = userMessage.toLowerCase()

    if (lower.includes("giờ") || lower.includes("mở") || lower.includes("cửa")) {
      return responses.hours
    } else if (lower.includes("đặt") || lower.includes("bàn") || lower.includes("reservation")) {
      return responses.reservation
    } else if (lower.includes("đặc") || lower.includes("gợi ý") || lower.includes("tốt")) {
      return responses.specialties
    } else if (lower.includes("giao") || lower.includes("delivery") || lower.includes("order")) {
      return responses.delivery
    } else {
      return "Cảm ơn bạn đã hỏi! Để biết thêm chi tiết, vui lòng gọi cho chúng tôi tại +84 (28) 3456-7890 hoặc email premium@jollibee.vn. Chúng tôi luôn sẵn sàng giúp! 🎉"
    }
  }

  const handleSendMessage = async (text?: string) => {
    const messageText = text || input
    if (!messageText.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getResponse(messageText),
        sender: "assistant",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 500)
  }

  return (
    <div className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-24px)] bg-card rounded-2xl shadow-2xl border border-border flex flex-col z-50 h-[600px] max-h-[80vh]">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4 rounded-t-2xl flex justify-between items-center">
        <div>
          <h3 className="font-serif font-bold text-lg">Trợ Lý Jollibee</h3>
          <p className="text-sm opacity-90">Luôn sẵn sàng giúp bạn</p>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-primary-foreground/20 rounded-lg transition-colors">
          ✕
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-xs px-4 py-2 rounded-lg ${
                msg.sender === "user"
                  ? "bg-primary text-primary-foreground rounded-br-none"
                  : "bg-muted text-foreground rounded-bl-none"
              }`}
            >
              <p className="text-sm">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-muted text-foreground px-4 py-2 rounded-lg rounded-bl-none">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Replies */}
      {messages.length === 1 && (
        <div className="px-4 py-2 space-y-2 border-t border-border">
          {quickReplies.map((reply, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(reply)}
              className="w-full text-left text-sm px-3 py-2 bg-muted hover:bg-muted/80 rounded-lg transition-colors text-foreground"
            >
              {reply}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="border-t border-border p-4 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
          placeholder="Nhập tin nhắn..."
          className="flex-1 px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={isLoading}
          className="btn-primary px-4 py-2 disabled:opacity-50"
        >
          Gửi
        </button>
      </div>
    </div>
  )
}
