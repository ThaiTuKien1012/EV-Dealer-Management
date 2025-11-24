import { motion } from 'framer-motion'
import { Heart, Star } from 'lucide-react'
import { cn } from '../../lib/utils'
import { cardHoverVariants } from '../../lib/animations'
import Badge from '../ui/badge/Badge'

export default function VehicleCard({
  vehicle,
  onCardClick,
  onWishlistToggle,
  isWishlisted = false,
}) {
  return (
    <motion.div
      variants={cardHoverVariants}
      whileHover="hover"
      className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md cursor-pointer border border-gray-200 dark:border-gray-700"
      onClick={onCardClick}
    >
      <div className="relative h-48 bg-gray-200 dark:bg-gray-700">
        {vehicle.image ? (
          <img
            src={vehicle.image}
            alt={vehicle.model}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.stopPropagation()
            onWishlistToggle?.()
          }}
          className={cn(
            'absolute top-2 right-2 p-2 rounded-full bg-white/90 dark:bg-gray-800/90 shadow-md',
            isWishlisted && 'text-red-500'
          )}
        >
          <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
        </motion.button>
        {vehicle.stock !== undefined && (
          <div className="absolute bottom-2 left-2">
            <Badge
              variant={vehicle.stock > 5 ? 'success' : vehicle.stock > 0 ? 'warning' : 'error'}
            >
              Stock: {vehicle.stock}
            </Badge>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-1">
          {vehicle.model}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
          {vehicle.variant}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
            ${vehicle.price?.toLocaleString()}
          </span>
          {vehicle.rating && (
            <div className="flex items-center space-x-1">
              <Star size={16} className="text-yellow-400 fill-yellow-400" />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {vehicle.rating}
              </span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

