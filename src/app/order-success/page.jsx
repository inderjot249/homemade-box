import Link from 'next/link'

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-[#FFFAF3] flex flex-col items-center justify-center text-center px-4">
      <p className="text-8xl mb-6">🎉</p>
      <h1 className="text-4xl font-bold text-[#5C3D2E] mb-3">Order Placed!</h1>
      <p className="text-[#7A5C4F] text-lg mb-2">Thank you for your order.</p>
      <p className="text-[#7A5C4F] mb-10">We'll prepare it fresh and deliver it soon. 🧺</p>
      <div className="flex gap-4 flex-wrap justify-center">
        <Link
          href="/shop"
          className="bg-[#5C3D2E] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#A0522D] transition-colors"
        >
          Continue Shopping
        </Link>
        <Link
          href="/account"
          className="border-2 border-[#5C3D2E] text-[#5C3D2E] px-8 py-4 rounded-full font-semibold hover:bg-[#FDF6EC] transition-colors"
        >
          View My Orders
        </Link>
      </div>
    </div>
  )
}