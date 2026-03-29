'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function AccountPage() {
  const [orders, setOrders] = useState([])
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) { router.push('/auth'); return }
      setUser(data.user)
      fetchOrders(data.user.id)
    })
  }, [])

  async function fetchOrders(userId) {
    const { data } = await supabase
      .from('orders')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    setOrders(data || [])
    setLoading(false)
  }

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-blue-100 text-blue-700',
    shipped: 'bg-purple-100 text-purple-700',
    delivered: 'bg-green-100 text-green-700',
  }

  if (loading) return (
    <div className="min-h-screen bg-[#FFFAF3] flex items-center justify-center">
      <p className="text-[#7A5C4F]">Loading your orders...</p>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#FFFAF3]">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-[#5C3D2E] mb-2">My Orders</h1>
        <p className="text-[#7A5C4F] mb-10">{user?.email}</p>

        {orders.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-6xl mb-4">🧺</p>
            <p className="text-[#7A5C4F] text-lg">No orders yet.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {orders.map(order => (
              <div key={order.id} className="bg-[#FDF6EC] border border-[#E8D5B7] rounded-2xl p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-[#7A5C4F] text-sm">
                      {new Date(order.created_at).toLocaleDateString('en-IN', {
                        day: 'numeric', month: 'long', year: 'numeric'
                      })}
                    </p>
                    <p className="font-bold text-[#5C3D2E] text-xl mt-1">₹{order.total}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {order.items?.map((item, i) => (
                    <span key={i} className="bg-[#F0E0C8] text-[#5C3D2E] px-3 py-1 rounded-full text-sm">
                      {item.name} × {item.qty}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}