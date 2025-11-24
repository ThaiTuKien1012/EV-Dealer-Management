import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import Modal from './Modal'

export default function ImageGallery({ images = [], className = '' }) {
  const [selectedIndex, setSelectedIndex] = useState(null)

  const nextImage = () => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % images.length))
  }

  const prevImage = () => {
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + images.length) % images.length))
  }

  return (
    <>
      <div className={`grid grid-cols-3 gap-2 ${className}`}>
        {images.map((image, index) => (
          <motion.img
            key={index}
            src={image}
            alt={`Gallery ${index + 1}`}
            onClick={() => setSelectedIndex(index)}
            whileHover={{ scale: 1.05 }}
            className="w-full h-24 object-cover rounded-lg cursor-pointer border border-gray-200 dark:border-gray-700"
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <Modal
            isOpen={true}
            onClose={() => setSelectedIndex(null)}
            size="full"
            className="bg-black/90"
          >
            <div className="relative h-full flex items-center justify-center">
              <button
                onClick={() => setSelectedIndex(null)}
                className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
              >
                <X size={24} />
              </button>
              <button
                onClick={prevImage}
                className="absolute left-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
              >
                <ChevronLeft size={24} />
              </button>
              <motion.img
                key={selectedIndex}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                src={images[selectedIndex]}
                alt={`Gallery ${selectedIndex + 1}`}
                className="max-w-full max-h-full object-contain"
              />
              <button
                onClick={nextImage}
                className="absolute right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
              >
                <ChevronRight size={24} />
              </button>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
                {selectedIndex + 1} / {images.length}
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </>
  )
}

