import { useScrollPosition } from '../../hooks/useScrollPosition'
import { ArrowUp } from 'lucide-react'

export default function ScrollToTop() {
  const scrollY = useScrollPosition()

  const handleClick = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <button
      onClick={handleClick}
      className={`fixed bottom-20 right-4 md:bottom-8 md:right-8 z-40 w-12 h-12 rounded-full bg-primary-500 text-white flex items-center justify-center shadow-lg transition-all duration-300 hover:bg-primary-600 ${
        scrollY > 300 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
      aria-label="맨 위로"
    >
      <ArrowUp size={20} />
    </button>
  )
}
