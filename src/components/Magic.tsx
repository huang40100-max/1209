import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function TextAnimate({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <motion.div initial={{ opacity: 0, y: 28, filter: 'blur(12px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: .9, ease: 'easeOut' }} className={className}>{children}</motion.div>
}

export function BlurFade({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return <motion.div initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, amount: .15 }} transition={{ duration: .65, delay }} className={className}>{children}</motion.div>
}

export function ShimmerButton({ children, onClick, className = '' }: { children: ReactNode; onClick?: () => void; className?: string }) {
  return <motion.button whileHover={{ scale: 1.035 }} whileTap={{ scale: .97 }} onClick={onClick} className={`shimmer-button ${className}`}>{children}</motion.button>
}

export function Marquee({ children }: { children: ReactNode }) {
  return <div className="marquee-window"><div className="marquee-track">{children}{children}</div></div>
}

export function BentoGrid({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`bento-grid ${className}`}>{children}</div>
}