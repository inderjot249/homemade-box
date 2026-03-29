'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const router = useRouter()

  const handleAuth = async () => {
    if (!email || !password) {
      setMessage('Please fill in all fields')
      return
    }
    setLoading(true)
    setMessage('')

    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        setMessage(error.message)
        setLoading(false)
        return
      }
      router.push('/')
    } else {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) {
        setMessage(error.message)
        setLoading(false)
        return
      }
      setMessage('Account created! You can now log in.')
      setIsLogin(true)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#FFFAF3] flex items-center justify-center px-4">
      <div className="bg-[#FDF6EC] border border-[#E8D5B7] rounded-3xl p-10 w-full max-w-md">

        <h1 className="text-3xl font-bold text-[#5C3D2E] mb-2 text-center">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h1>
        <p className="text-[#7A5C4F] text-center mb-8">
          {isLogin ? 'Login to track your orders' : 'Sign up to get started'}
        </p>

        <div className="flex flex-col gap-4 mb-6">
          <div>
            <label className="text-[#5C3D2E] font-medium text-sm mb-1 block">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="w-full bg-white border border-[#E8D5B7] rounded-xl px-4 py-3 text-[#5C3D2E] focus:outline-none focus:border-[#A0522D]"
            />
          </div>
          <div>
            <label className="text-[#5C3D2E] font-medium text-sm mb-1 block">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-white border border-[#E8D5B7] rounded-xl px-4 py-3 text-[#5C3D2E] focus:outline-none focus:border-[#A0522D]"
            />
          </div>
        </div>

        {message && (
          <p className="text-sm text-center mb-4 text-[#A0522D]">{message}</p>
        )}

        <button
          onClick={handleAuth}
          disabled={loading}
          className="w-full bg-[#5C3D2E] text-white py-4 rounded-full font-semibold text-lg hover:bg-[#A0522D] transition-colors disabled:opacity-50 mb-4"
        >
          {loading ? 'Please wait...' : isLogin ? 'Login' : 'Sign Up'}
        </button>

        <p className="text-center text-[#7A5C4F]">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button
            onClick={() => { setIsLogin(!isLogin); setMessage('') }}
            className="text-[#A0522D] font-semibold hover:underline"
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  )
}