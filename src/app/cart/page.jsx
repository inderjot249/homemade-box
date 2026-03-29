'use client'

import Link from 'next/link'
import { useCartStore } from '@/lib/store'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'

export default function CartPage() {
  const { items, removeItem, updateQty, getTotal } = useCartStore()

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FFFAF3] flex flex-col items-center justify-center text-center px-4">
        <p className="text-8xl mb-6">🧺</p>
        <h2 className="text-3xl font-bold text-[#5C3D2E] mb-3">Your cart is empty</h2>
        <p className="text-[#7A5C4F] mb-8">Looks like you haven't added anything yet.</p>
        <Link
          href="/shop"
          className="bg-[#5C3D2E] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#A0522D] transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FFFAF3]">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-[#5C3D2E] mb-10">Your Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Cart Items */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {items.map(item => (
              <div key={item.id} className="bg-[#FDF6EC] border border-[#E8D5B7] rounded-2xl p-4 flex gap-4 items-center">

                {/* Image */}
                <div className="w-20 h-20 bg-[#F0E0C8] rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                  {item.images?.[0]
                    ? <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover rounded-xl" />
                    : '🧺'
                  }
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h3 className="font-bold text-[#5C3D2E] text-lg">{item.name}</h3>
                  <p className="text-[#A0522D] font-semibold">₹{item.price}</p>
                </div>

                {/* Qty Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => item.qty === 1 ? removeItem(item.id) : updateQty(item.id, item.qty - 1)}
                    className="w-8 h-8 rounded-full border border-[#E8D5B7] flex items-center justify-center hover:bg-[#F0E0C8] transition-colors"
                  >
                    <Minus className="w-4 h-4 text-[#5C3D2E]" />
                  </button>
                  <span className="w-8 text-center font-bold text-[#5C3D2E]">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    className="w-8 h-8 rounded-full border border-[#E8D5B7] flex items-center justify-center hover:bg-[#F0E0C8] transition-colors"
                  >
                    <Plus className="w-4 h-4 text-[#5C3D2E]" />
                  </button>
                </div>

                {/* Subtotal */}
                <div className="text-right ml-2">
                  <p className="font-bold text-[#5C3D2E]">₹{(item.price * item.qty).toFixed(2)}</p>
                </div>

                {/* Remove */}
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-400 hover:text-red-600 transition-colors ml-2"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-[#FDF6EC] border border-[#E8D5B7] rounded-2xl p-6 h-fit sticky top-24">
            <h2 className="text-xl font-bold text-[#5C3D2E] mb-6">Order Summary</h2>

            <div className="flex justify-between text-[#7A5C4F] mb-3">
              <span>Subtotal</span>
              <span>₹{getTotal().toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[#7A5C4F] mb-3">
              <span>Delivery</span>
              <span className="text-green-600 font-medium">Free</span>
            </div>
            <div className="border-t border-[#E8D5B7] my-4" />
            <div className="flex justify-between font-bold text-[#5C3D2E] text-xl mb-6">
              <span>Total</span>
              <span>₹{getTotal().toFixed(2)}</span>
            </div>

            <Link
              href="/checkout"
              className="w-full bg-[#5C3D2E] text-white py-4 rounded-full font-semibold text-lg hover:bg-[#A0522D] transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              Proceed to Checkout
            </Link>

            <Link
              href="/shop"
              className="w-full text-center text-[#5C3D2E] mt-4 block hover:text-[#A0522D] transition-colors"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}