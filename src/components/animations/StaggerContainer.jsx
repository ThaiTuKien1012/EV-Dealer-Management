import { motion } from 'framer-motion'
import { staggerContainer } from '../../lib/animations'

export default function StaggerContainer({ children, className = '' }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {children}
    </motion.div>
  )
}

