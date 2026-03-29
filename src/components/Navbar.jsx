'use client'

import Link from 'next/link'
import { ShoppingBag, Menu, X, User, LogOut } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useCartStore } from '@/lib/store'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [user, setUser] = useState(null)
  const items = useCartStore(state => state.items)
  const totalItems = items.reduce((sum, i) => sum + i.qty, 0)
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <nav className="w-full bg-[#FDF6EC] border-b border-[#E8D5B7] sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-[#5C3D2E] tracking-tight">
          🧺 The Homemade Box
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-[#5C3D2E] hover:text-[#A0522D] font-medium transition-colors">
            Home
          </Link>
          <Link href="/shop" className="text-[#5C3D2E] hover:text-[#A0522D] font-medium transition-colors">
            Shop
          </Link>
          {user && (
            <Link href="/account" className="text-[#5C3D2E] hover:text-[#A0522D] font-medium transition-colors">
              My Orders
            </Link>
          )}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Cart */}
          <Link href="/cart" className="relative">
            <ShoppingBag className="text-[#5C3D2E] w-6 h-6" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#A0522D] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Auth */}
          {user ? (
            <button onClick={handleLogout} className="hidden md:flex items-center gap-2 text-[#5C3D2E] hover:text-[#A0522D] transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          ) : (
            <Link href="/auth" className="hidden md:flex items-center gap-2 bg-[#5C3D2E] text-white px-5 py-2 rounded-full font-medium hover:bg-[#A0522D] transition-colors">
              <User className="w-4 h-4" />
              Login
            </Link>
          )}

          {/* Mobile hamburger */}
          <button className="md:hidden text-[#5C3D2E]" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#FDF6EC] border-t border-[#E8D5B7] px-4 py-4 flex flex-col gap-4">
          <Link href="/" onClick={() => setMenuOpen(false)} className="text-[#5C3D2E] font-medium">Home</Link>
          <Link href="/shop" onClick={() => setMenuOpen(false)} className="text-[#5C3D2E] font-medium">Shop</Link>
          {user ? (
            <>
              <Link href="/account" onClick={() => setMenuOpen(false)} className="text-[#5C3D2E] font-medium">My Orders</Link>
              <button onClick={handleLogout} className="text-left text-red-500 font-medium">Logout</button>
            </>
          ) : (
            <Link href="/auth" onClick={() => setMenuOpen(false)} className="text-[#5C3D2E] font-medium">Login / Sign Up</Link>
          )}
        </div>
      )}
    </nav>
  )
}