import type { Metadata } from 'next'
import './globals.css'
import { NavigationMenu, NavigationMenuList, NavigationMenuItem } from '@/components/ui/navigation-menu'
import Link from 'next/link'
import { Crown } from 'lucide-react'
import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { ProfileDropdown } from '@/components/ui/profile-dropdown'
import { useEffect, useState } from 'react'

export const metadata: Metadata = {
  title: 'Crown Studio AI',
  description: 'Create, design, and rule your AI kingdom in style.',
  generator: 'v0.dev',
}

function GoldenSparkles() {
  return (
    <svg width="100vw" height="100vh" className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
      {[...Array(30)].map((_, i) => (
        <circle
          key={i}
          cx={Math.random() * window.innerWidth}
          cy={Math.random() * window.innerHeight}
          r={Math.random() * 2 + 1}
          fill="#ffe066"
          opacity={Math.random() * 0.5 + 0.2}
        />
      ))}
    </svg>
  )
}
function FloatingCrowns() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none">
      {[...Array(5)].map((_, i) => (
        <Crown
          key={i}
          className="absolute animate-float"
          style={{
            left: `${Math.random() * 90}%`,
            top: `${Math.random() * 90}%`,
            opacity: 0.15 + Math.random() * 0.15,
            width: 32 + Math.random() * 32,
            height: 32 + Math.random() * 32,
            color: '#ffe066',
            filter: 'blur(0.5px)',
            animationDuration: `${6 + Math.random() * 6}s`,
          }}
        />
      ))}
    </div>
  )
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/'
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Fetch user info (mock/demo)
    setUser({ name: 'Royal User', plan: 'elite', avatar: '/placeholder-user.jpg' })
  }, [])

  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-[#1a1333] via-[#2d2250] to-[#1a1333] min-h-screen font-serif overflow-x-hidden">
        {/* Sparkles and floating crowns background */}
        <div className="pointer-events-none fixed inset-0 z-0">
          <GoldenSparkles />
          <FloatingCrowns />
        </div>
        <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-2xl border-b border-yellow-400/30 shadow-2xl animate-fade-in-down">
          <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="relative flex items-center">
                <Crown className="w-8 h-8 text-yellow-400 drop-shadow-glow animate-crown-glow" />
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-300 rounded-full blur-lg opacity-70 animate-pulse" />
              </span>
              <span className="text-3xl font-extrabold text-yellow-200 tracking-tight drop-shadow-lg group-hover:text-yellow-400 transition-colors duration-300">Crown Studio AI</span>
            </Link>
            <div className="flex items-center gap-4">
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <Link href="/editor" className="px-5 py-2 text-white hover:text-yellow-300 font-semibold text-lg rounded-xl transition-all duration-300 hover:bg-yellow-400/10">Editor</Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <Link href="/pricing" className="px-5 py-2 text-yellow-300 hover:text-yellow-100 font-semibold text-lg rounded-xl transition-all duration-300 hover:bg-yellow-400/20">Pricing</Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <Link href="/auth/signin" className="px-5 py-2 text-white hover:text-yellow-300 font-semibold text-lg rounded-xl transition-all duration-300 hover:bg-yellow-400/10">Sign In</Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <Link href="/auth/signup" className="px-5 py-2 text-white hover:text-yellow-300 font-semibold text-lg rounded-xl transition-all duration-300 hover:bg-yellow-400/10">Sign Up</Link>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
              <ProfileDropdown user={user} />
            </div>
          </div>
        </nav>
        <AnimatePresence mode="wait">
          <motion.main
            key={pathname}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -32 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="pt-28 pb-10 px-2 md:px-0 max-w-7xl mx-auto w-full min-h-[calc(100vh-7rem)] transition-all duration-500 animate-fade-in-up"
          >
            <div className="rounded-3xl bg-gradient-to-br from-yellow-100/5 via-yellow-200/5 to-yellow-100/0 shadow-xl p-4 md:p-10 min-h-[60vh] border border-yellow-400/10 animate-gradient-move">
              {children}
            </div>
          </motion.main>
        </AnimatePresence>
        <style jsx global>{`
          @keyframes crown-glow {
            0%, 100% { filter: drop-shadow(0 0 12px #ffe066); }
            50% { filter: drop-shadow(0 0 32px #ffd700); }
          }
          .animate-crown-glow {
            animation: crown-glow 2s infinite;
          }
          @keyframes fade-in-down {
            from { opacity: 0; transform: translateY(-24px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in-down {
            animation: fade-in-down 1s cubic-bezier(0.4,0,0.2,1);
          }
          @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(24px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in-up {
            animation: fade-in-up 1s cubic-bezier(0.4,0,0.2,1);
          }
          @keyframes gradient-move {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-gradient-move {
            background-size: 200% 200%;
            animation: gradient-move 8s ease-in-out infinite;
          }
          .drop-shadow-glow {
            filter: drop-shadow(0 0 8px #ffe066);
          }
        `}</style>
      </body>
    </html>
  )
}
