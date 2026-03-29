import { supabase } from '@/lib/supabase'
import ProductCard from '@/components/ProductCard'

async function getProducts(category) {
  let query = supabase
    .from('products')
    .select('*')
    .eq('is_available', true)
    .order('created_at', { ascending: false })

  if (category && category !== 'all') {
    query = query.eq('category', category)
  }

  const { data, error } = await query
  if (error) return []
  return data
}

export default async function ShopPage({ searchParams }) {
  const category = searchParams?.category || 'all'
  const products = await getProducts(category)

  const categories = ['all', 'sweets', 'snacks', 'drinks', 'gifts', 'other']

  return (
    <div className="min-h-screen bg-[#FFFAF3]">

      {/* Header */}
      <div className="bg-[#FDF6EC] border-b border-[#E8D5B7] px-4 py-12 text-center">
        <h1 className="text-4xl font-bold text-[#5C3D2E] mb-2">Our Products</h1>
        <p className="text-[#7A5C4F]">Everything made fresh, just for you</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">

        {/* Category Filter */}
        <div className="flex gap-3 flex-wrap mb-10">
          {categories.map(cat => (
            <a
              key={cat}
              href={`/shop?category=${cat}`}
              className={`px-5 py-2 rounded-full font-medium capitalize border transition-colors ${
                category === cat
                  ? 'bg-[#5C3D2E] text-white border-[#5C3D2E]'
                  : 'bg-white text-[#5C3D2E] border-[#E8D5B7] hover:border-[#5C3D2E]'
              }`}
            >
              {cat === 'all' ? '🧺 All' : cat}
            </a>
          ))}
        </div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-6xl mb-4">🫙</p>
            <p className="text-[#7A5C4F] text-lg">No products in this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}