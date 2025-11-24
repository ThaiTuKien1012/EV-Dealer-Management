import SkeletonLoader from './SkeletonLoader'

export default function SkeletonCard() {
  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 space-y-4">
      <SkeletonLoader height="200px" rounded="lg" />
      <SkeletonLoader height="1.5rem" width="60%" />
      <SkeletonLoader height="1rem" width="80%" />
      <SkeletonLoader height="1rem" width="40%" />
    </div>
  )
}

