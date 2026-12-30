import { motion } from 'framer-motion'
export default function Reveal({ children, delay = 0, className, as = 'div', y = 34 }) {
  const M = motion[as]
  return <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -12% 0px' }} transition={{ duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] }}>{children}</M>
}
