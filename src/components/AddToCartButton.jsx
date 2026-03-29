'use client'

import { ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/lib/store'
import { useRouter } from 'next/navigation'

export default function AddToCartButton({ product }) {
  const addItem = useCartStore(state => state.addItem)
  const router = useRouter()

  if (product.stock === 0) {
    return (
      <button disabled className="bg-gray-200 text-gray-500 px-8 py-4 rounded-full font-semibold text-lg cursor-not-allowed w-full">
        Out of Stock
      </button>
    )
  }

  return (
    <div className="flex gap-3">
      <button
        onClick={() => addItem(product)}
        className="flex-1 bg-[#5C3D2E] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#A0522D] transition-colors flex items-center justify-center gap-2"
      >
        <ShoppingBag className="w-5 h-5" />
        Add to Cart
      </button>
      <button
        onClick={() => { addItem(product); router.push('/cart') }}
        className="flex-1 border-2 border-[#5C3D2E] text-[#5C3D2E] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#FDF6EC] transition-colors"
      >
        Buy Now
      </button>
    </div>
  )
}