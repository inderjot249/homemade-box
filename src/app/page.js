import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import ProductCard from '@/components/ProductCard'

async function getFeaturedProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_available', true)
    .limit(4)
  if (error) return []
  return data
}

export default async function Home() {
  const products = await getFeaturedProducts()

  return (
    <div className="min-h-screen">

      {/* Hero Section */}
      <section className="bg-[#FDF6EC] px-4 py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-[#A0522D] font-medium tracking-widest uppercase text-sm mb-4">
            Made with love, delivered fresh
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-[#5C3D2E] leading-tight mb-6">
            Homemade <br />
            <span className="text-[#A0522D]">Goodness</span> <br />
            In Every Box
          </h1>
          <p className="text-[#7A5C4F] text-lg mb-10 max-w-xl mx-auto">
            Handcrafted sweets, snacks & gifts made fresh at home.
            No preservatives. No shortcuts. Just real ingredients and real love.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/shop"
              className="bg-[#5C3D2E] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#A0522D] transition-colors"
            >
              Shop Now
            </Link>
            <Link
              href="/shop"
              className="border-2 border-[#5C3D2E] text-[#5C3D2E] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#FDF6EC] transition-colors"
            >
              See All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="bg-[#FFFAF3] px-4 py-16">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { emoji: '🏠', title: 'Homemade', desc: 'Every product is made fresh at home with handpicked ingredients' },
            { emoji: '🚚', title: 'Fast Delivery', desc: 'Same day or next day delivery within the city' },
            { emoji: '💝', title: 'Made with Love', desc: 'No factory, no bulk production — just small batches done right' },
          ].map((item) => (
            <div key={item.title} className="bg-[#FDF6EC] rounded-2xl p-8 border border-[#E8D5B7]">
              <div className="text-4xl mb-4">{item.emoji}</div>
              <h3 className="text-xl font-bold text-[#5C3D2E] mb-2">{item.title}</h3>
              <p className="text-[#7A5C4F]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-[#FFFAF3] px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#5C3D2E] mb-3">Featured Products</h2>
            <p className="text-[#7A5C4F]">Our most loved items this week</p>
          </div>

          {products.length === 0 ? (
            <p className="text-center text-[#7A5C4F]">No products yet. Add some from the admin panel.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-10">
            <Link
              href="/shop"
              className="bg-[#5C3D2E] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#A0522D] transition-colors"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#5C3D2E] text-[#FDF6EC] px-4 py-10 text-center">
        <p className="text-2xl font-bold mb-2">🧺 The Homemade Box</p>
        <p className="text-[#E8D5B7] mb-4">Fresh. Handmade. Delivered with love.</p>
        <p className="text-[#E8D5B7] text-sm">© 2026 The Homemade Box. All rights reserved.</p>
      </footer>

    </div>
  )
}