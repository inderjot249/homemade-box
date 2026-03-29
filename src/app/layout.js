import { Geist } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'

const geist = Geist({ subsets: ['latin'] })

export const metadata = {
  title: 'The Homemade Box',
  description: 'Fresh homemade & handcrafted products delivered to your door',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geist.className} bg-[#FFFAF3]`}>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  )
}