'use client'

import { useState } from 'react'
import { useCartStore } from '@/lib/store'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function CheckoutPage() {
  const { items, getTotal, clearCart } = useCartStore()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    line1: '',
    city: '',
    pincode: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleOrder = async () => {
    if (!form.name || !form.phone || !form.line1 || !form.city || !form.pincode) {
      alert('Please fill in all fields')
      return
    }

    setLoading(true)

    const orderItems = items.map(i => ({
      product_id: i.id,
      name: i.name,
      qty: i.qty,
      price: i.price
    }))

    const { data: { user } } = await supabase.auth.getUser()

const { error } = await supabase.from('orders').insert({
  items: orderItems,
  total: getTotal(),
  address: form,
  status: 'pending',
  payment_id: 'COD',
  user_id: user?.id ?? null
})

    if (error) {
  console.error('Supabase error:', error)
  alert('Something went wrong. Please try again.')
  setLoading(false)
  return
}

clearCart()
window.location.href = '/order-success'

    clearCart()
    router.push('/order-success')
  }

  if (items.length === 0) {
    router.push('/cart')
    return null
  }

  return (
    <div className="min-h-screen bg-[#FFFAF3]">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-[#5C3D2E] mb-10">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Delivery Details */}
          <div>
            <h2 className="text-xl font-bold text-[#5C3D2E] mb-6">Delivery Details</h2>
            <div className="flex flex-col gap-4">
              {[
                { label: 'Full Name', name: 'name', placeholder: 'Inderjot Singh' },
                { label: 'Phone Number', name: 'phone', placeholder: '9876543210' },
                { label: 'Address', name: 'line1', placeholder: 'House no, Street, Area' },
                { label: 'City', name: 'city', placeholder: 'Ludhiana' },
                { label: 'Pincode', name: 'pincode', placeholder: '141001' },
              ].map(field => (
                <div key={field.name}>
                  <label className="text-[#5C3D2E] font-medium text-sm mb-1 block">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    className="w-full bg-[#FDF6EC] border border-[#E8D5B7] rounded-xl px-4 py-3 text-[#5C3D2E] placeholder-[#C4A882] focus:outline-none focus:border-[#A0522D]"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <h2 className="text-xl font-bold text-[#5C3D2E] mb-6">Order Summary</h2>
            <div className="bg-[#FDF6EC] border border-[#E8D5B7] rounded-2xl p-6">

              {/* Items */}
              <div className="flex flex-col gap-3 mb-6">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between text-[#5C3D2E]">
                    <span>{item.name} × {item.qty}</span>
                    <span className="font-semibold">₹{(item.price * item.qty).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#E8D5B7] pt-4 mb-6">
                <div className="flex justify-between text-[#7A5C4F] mb-2">
                  <span>Delivery</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between font-bold text-[#5C3D2E] text-xl">
                  <span>Total</span>
                  <span>₹{getTotal().toFixed(2)}</span>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-[#F0E0C8] rounded-xl p-4 mb-6 flex items-center gap-3">
                <span className="text-2xl">💵</span>
                <div>
                  <p className="font-bold text-[#5C3D2E]">Cash on Delivery</p>
                  <p className="text-[#7A5C4F] text-sm">Pay when your order arrives</p>
                </div>
              </div>

              <button
                onClick={handleOrder}
                disabled={loading}
                className="w-full bg-[#5C3D2E] text-white py-4 rounded-full font-semibold text-lg hover:bg-[#A0522D] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}