import { supabase } from '@/lib/supabase'
import AddToCartButton from '@/components/AddToCartButton'
import { notFound } from 'next/navigation'

async function getProduct(id) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single()
  if (error || !data) return null
  return data
}

export default async function ProductPage({ params }) {
  const { id } = await params
  const product = await getProduct(id)
  if (!product) notFound()

  return (
    <div className="min-h-screen bg-[#FFFAF3]">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Image */}
          <div className="bg-[#FDF6EC] rounded-3xl border border-[#E8D5B7] h-96 flex items-center justify-center text-8xl">
            {product.images?.[0]
              ? <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover rounded-3xl" />
              : '🧺'
            }
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <span className="text-[#A0522D] font-medium uppercase tracking-widest text-sm mb-3">
              {product.category}
            </span>
            <h1 className="text-4xl font-bold text-[#5C3D2E] mb-4">
              {product.name}
            </h1>
            <p className="text-[#7A5C4F] text-lg leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className="flex gap-2 flex-wrap mb-6">
                {product.tags.map(tag => (
                  <span key={tag} className="bg-[#F0E0C8] text-[#5C3D2E] px-3 py-1 rounded-full text-sm">
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <div className="flex items-center gap-4 mb-6">
              <span className="text-4xl font-bold text-[#5C3D2E]">₹{product.price}</span>
              {product.stock < 10 && product.stock > 0 && (
                <span className="text-orange-500 text-sm font-medium">
                  Only {product.stock} left!
                </span>
              )}
              {product.stock === 0 && (
                <span className="text-red-500 text-sm font-medium">Out of stock</span>
              )}
            </div>

            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </div>
  )
}