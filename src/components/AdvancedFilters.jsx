import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import Select from './ui/Select'
import Checkbox from './ui/Checkbox'
import Button from './ui/Button'
import { cn } from '../lib/utils'

export default function AdvancedFilters({
  filters,
  onFilterChange,
  onClearAll,
  className = '',
}) {
  const [isOpen, setIsOpen] = useState(false)

  const activeFiltersCount = Object.values(filters).filter((v) => v && v !== '').length

  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
        </h3>
        {activeFiltersCount > 0 && (
          <Button variant="ghost" size="sm" onClick={onClearAll}>
            Clear All
          </Button>
        )}
      </div>

      <div className="space-y-4">
        {/* Status Filter */}
        {filters.status && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Status
            </label>
            <Select
              value={filters.status}
              onChange={(e) => onFilterChange('status', e.target.value)}
            >
              <option value="">All</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </Select>
          </div>
        )}

        {/* Date Range */}
        {filters.dateFrom && filters.dateTo && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                From
              </label>
              <input
                type="date"
                value={filters.dateFrom}
                onChange={(e) => onFilterChange('dateFrom', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-800 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                To
              </label>
              <input
                type="date"
                value={filters.dateTo}
                onChange={(e) => onFilterChange('dateTo', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-800 dark:text-white"
              />
            </div>
          </div>
        )}

        {/* Dealership Filter */}
        {filters.dealership && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Dealership
            </label>
            <Select
              value={filters.dealership}
              onChange={(e) => onFilterChange('dealership', e.target.value)}
            >
              <option value="">All</option>
              <option value="Dealership A">Dealership A</option>
              <option value="Dealership B">Dealership B</option>
              <option value="Dealership C">Dealership C</option>
            </Select>
          </div>
        )}
      </div>

      {/* Active Filter Chips */}
      {activeFiltersCount > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {Object.entries(filters).map(([key, value]) => {
            if (!value || value === '') return null
            return (
              <motion.div
                key={key}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="flex items-center space-x-2 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded-full text-sm"
              >
                <span>
                  {key}: {value}
                </span>
                <button
                  onClick={() => onFilterChange(key, '')}
                  className="hover:opacity-70"
                >
                  <X size={14} />
                </button>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}

