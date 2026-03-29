'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Trash2, Plus, Package, ShoppingBag } from 'lucide-react'

export default function AdminPage() {
  const [tab, setTab] = useState('orders')
  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [newProduct, setNewProduct] = useState({
    name: '', description: '', price: '', category: 'sweets', stock: ''
  })

  useEffect(() => {
    fetchOrders()
    fetchProducts()
  }, [])

  async function fetchOrders() {
    const { data } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
    setOrders(data || [])
    setLoading(false)
  }

  async function fetchProducts() {
    const { data } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })
    setProducts(data || [])
  }

  async function updateOrderStatus(id, status) {
    await supabase.from('orders').update({ status }).eq('id', id)
    fetchOrders()
  }

  async function deleteProduct(id) {
    if (!confirm('Delete this product?')) return
    await supabase.from('products').delete().eq('id', id)
    fetchProducts()
  }

  async function addProduct() {
    if (!newProduct.name || !newProduct.price || !newProduct.stock) {
      alert('Name, price and stock are required')
      return
    }
    const { error } = await supabase.from('products').insert({
      name: newProduct.name,
      description: newProduct.description,
      price: parseFloat(newProduct.price),
      category: newProduct.category,
      stock: parseInt(newProduct.stock),
      is_available: true
    })
    if (error) { alert('Error adding product'); return }
    setNewProduct({ name: '', description: '', price: '', category: 'sweets', stock: '' })
    setShowAddProduct(false)
    fetchProducts()
  }

  async function toggleAvailability(id, current) {
    await supabase.from('products').update({ is_available: !current }).eq('id', id)
    fetchProducts()
  }

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-blue-100 text-blue-700',
    shipped: 'bg-purple-100 text-purple-700',
    delivered: 'bg-green-100 text-green-700',
  }

  return (
    <div className="min-h-screen bg-[#FFFAF3]">
      <div className="max-w-6xl mx-auto px-4 py-10">

        <h1 className="text-4xl font-bold text-[#5C3D2E] mb-8">Admin Dashboard</h1>

        {/* Tabs */}
        <div className="flex gap-3 mb-8">
          {['orders', 'products'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-6 py-3 rounded-full font-semibold capitalize transition-colors ${
                tab === t
                  ? 'bg-[#5C3D2E] text-white'
                  : 'bg-[#FDF6EC] text-[#5C3D2E] border border-[#E8D5B7]'
              }`}
            >
              {t === 'orders' ? <span className="flex items-center gap-2"><ShoppingBag className="w-4 h-4" /> Orders</span>
                : <span className="flex items-center gap-2"><Package className="w-4 h-4" /> Products</span>}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="text-[#7A5C4F]">Loading...</p>
        ) : tab === 'orders' ? (

          /* ORDERS TAB */
          <div className="flex flex-col gap-4">
            {orders.length === 0 ? (
              <p className="text-[#7A5C4F]">No orders yet.</p>
            ) : orders.map(order => (
              <div key={order.id} className="bg-[#FDF6EC] border border-[#E8D5B7] rounded-2xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="font-bold text-[#5C3D2E] text-lg">{order.address?.name}</p>
                    <p className="text-[#7A5C4F] text-sm">{order.address?.phone} · {order.address?.city} {order.address?.pincode}</p>
                    <p className="text-[#7A5C4F] text-sm">{order.address?.line1}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#5C3D2E] text-xl">₹{order.total}</p>
                    <p className="text-[#7A5C4F] text-xs mt-1">
                      {new Date(order.created_at).toLocaleDateString('en-IN', {
                        day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>

                {/* Items */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {order.items?.map((item, i) => (
                    <span key={i} className="bg-[#F0E0C8] text-[#5C3D2E] px-3 py-1 rounded-full text-sm">
                      {item.name} × {item.qty}
                    </span>
                  ))}
                </div>

                {/* Status */}
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                  <select
                    value={order.status}
                    onChange={e => updateOrderStatus(order.id, e.target.value)}
                    className="bg-white border border-[#E8D5B7] rounded-xl px-3 py-2 text-[#5C3D2E] text-sm focus:outline-none"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </div>
              </div>
            ))}
          </div>

        ) : (

          /* PRODUCTS TAB */
          <div>
            <button
              onClick={() => setShowAddProduct(!showAddProduct)}
              className="flex items-center gap-2 bg-[#5C3D2E] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#A0522D] transition-colors mb-6"
            >
              <Plus className="w-5 h-5" />
              Add Product
            </button>

            {/* Add Product Form */}
            {showAddProduct && (
              <div className="bg-[#FDF6EC] border border-[#E8D5B7] rounded-2xl p-6 mb-6">
                <h3 className="font-bold text-[#5C3D2E] text-xl mb-4">New Product</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { label: 'Name', key: 'name', placeholder: 'Chocolate Fudge' },
                    { label: 'Price (₹)', key: 'price', placeholder: '349' },
                    { label: 'Stock', key: 'stock', placeholder: '50' },
                  ].map(f => (
                    <div key={f.key}>
                      <label className="text-[#5C3D2E] font-medium text-sm mb-1 block">{f.label}</label>
                      <input
                        value={newProduct[f.key]}
                        onChange={e => setNewProduct({ ...newProduct, [f.key]: e.target.value })}
                        placeholder={f.placeholder}
                        className="w-full bg-white border border-[#E8D5B7] rounded-xl px-4 py-3 text-[#5C3D2E] focus:outline-none focus:border-[#A0522D]"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="text-[#5C3D2E] font-medium text-sm mb-1 block">Category</label>
                    <select
                      value={newProduct.category}
                      onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}
                      className="w-full bg-white border border-[#E8D5B7] rounded-xl px-4 py-3 text-[#5C3D2E] focus:outline-none"
                    >
                      {['sweets', 'snacks', 'drinks', 'gifts', 'other'].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-[#5C3D2E] font-medium text-sm mb-1 block">Description</label>
                    <textarea
                      value={newProduct.description}
                      onChange={e => setNewProduct({ ...newProduct, description: e.target.value })}
                      placeholder="Describe your product..."
                      rows={3}
                      className="w-full bg-white border border-[#E8D5B7] rounded-xl px-4 py-3 text-[#5C3D2E] focus:outline-none focus:border-[#A0522D] resize-none"
                    />
                  </div>
                </div>
                <button
                  onClick={addProduct}
                  className="mt-4 bg-[#5C3D2E] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#A0522D] transition-colors"
                >
                  Save Product
                </button>
              </div>
            )}

            {/* Products List */}
            <div className="flex flex-col gap-4">
              {products.map(product => (
                <div key={product.id} className="bg-[#FDF6EC] border border-[#E8D5B7] rounded-2xl p-5 flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-bold text-[#5C3D2E] text-lg">{product.name}</h3>
                    <p className="text-[#7A5C4F] text-sm">{product.category} · ₹{product.price} · Stock: {product.stock}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleAvailability(product.id, product.is_available)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        product.is_available
                          ? 'bg-green-100 text-green-700 hover:bg-green-200'
                          : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                      }`}
                    >
                      {product.is_available ? 'Available' : 'Hidden'}
                    </button>
                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="text-red-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}