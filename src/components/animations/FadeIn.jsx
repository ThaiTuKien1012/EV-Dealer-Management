import { motion } from 'framer-motion'
import { fadeInVariants } from '../../lib/animations'

export default function FadeIn({ children, delay = 0, duration = 0.3 }) {
  return (
    <motion.div
      variants={{
        ...fadeInVariants,
        visible: {
          ...fadeInVariants.visible,
          transition: {
            duration,
            delay,
          },
        },
      }}
      initial="hidden"
      animate="visible"
    >
      {children}
    </motion.div>
  )
}

