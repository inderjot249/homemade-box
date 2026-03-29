'use client'

import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/lib/store'

export default function ProductCard({ product }) {
  const addItem = useCartStore(state => state.addItem)

  return (
    <div className="bg-[#FDF6EC] rounded-2xl border border-[#E8D5B7] overflow-hidden hover:shadow-lg transition-shadow group">

      {/* Image */}
      <Link href={`/product/${product.id}`}>
        <div className="w-full h-52 bg-[#F0E0C8] flex items-center justify-center text-6xl">
          {product.images?.[0]
            ? <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
            : '🧺'
          }
        </div>
      </Link>

      {/* Info */}
      <div className="p-4">
        <span className="text-xs text-[#A0522D] font-medium uppercase tracking-wider">
          {product.category}
        </span>
        <Link href={`/product/${product.id}`}>
          <h3 className="text-[#5C3D2E] font-bold text-lg mt-1 mb-1 hover:text-[#A0522D] transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-[#7A5C4F] text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-[#5C3D2E] font-bold text-xl">
            ₹{product.price}
          </span>
          <button
            onClick={() => addItem(product)}
            className="bg-[#5C3D2E] text-white p-2 rounded-full hover:bg-[#A0522D] transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}