import { Cormorant_Garamond, Inter } from 'next/font/google'
import Header from './components/Header'
import Footer from './components/Footer'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-cormorant',
})

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
})

export const metadata = {
  title: 'Просвет — кофейня и пекарня',
  description: 'Кофейня и пекарня Просвет. Свежий хлеб, кофе и выпечка каждый день с 8:00 до 21:00.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
