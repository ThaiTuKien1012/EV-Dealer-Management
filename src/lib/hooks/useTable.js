import { useState, useMemo } from 'react'

/**
 * Custom hook for table functionality: sorting, filtering, pagination
 */
export function useTable(data = [], options = {}) {
  const {
    initialSort = null,
    initialPageSize = 10,
    initialPage = 1,
  } = options

  const [sortConfig, setSortConfig] = useState(initialSort)
  const [filters, setFilters] = useState({})
  const [currentPage, setCurrentPage] = useState(initialPage)
  const [pageSize, setPageSize] = useState(initialPageSize)
  const [selectedRows, setSelectedRows] = useState([])

  // Sorting
  const sortedData = useMemo(() => {
    if (!sortConfig) return data

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key]
      const bValue = b[sortConfig.key]

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1
      }
      return 0
    })
  }, [data, sortConfig])

  // Filtering
  const filteredData = useMemo(() => {
    return sortedData.filter((row) => {
      return Object.entries(filters).every(([key, value]) => {
        if (!value) return true
        const rowValue = String(row[key] || '').toLowerCase()
        return rowValue.includes(String(value).toLowerCase())
      })
    })
  }, [sortedData, filters])

  // Pagination
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    const end = start + pageSize
    return filteredData.slice(start, end)
  }, [filteredData, currentPage, pageSize])

  const totalPages = Math.ceil(filteredData.length / pageSize)

  // Sort handler
  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev?.key === key) {
        if (prev.direction === 'asc') {
          return { key, direction: 'desc' }
        }
        return null
      }
      return { key, direction: 'asc' }
    })
    setCurrentPage(1)
  }

  // Filter handler
  const handleFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }))
    setCurrentPage(1)
  }

  // Clear filters
  const clearFilters = () => {
    setFilters({})
    setCurrentPage(1)
  }

  // Pagination handlers
  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)))
  }

  const nextPage = () => goToPage(currentPage + 1)
  const prevPage = () => goToPage(currentPage - 1)

  // Selection handlers
  const toggleRowSelection = (rowId) => {
    setSelectedRows((prev) =>
      prev.includes(rowId)
        ? prev.filter((id) => id !== rowId)
        : [...prev, rowId]
    )
  }

  const toggleAllSelection = () => {
    if (selectedRows.length === paginatedData.length) {
      setSelectedRows([])
    } else {
      setSelectedRows(paginatedData.map((row) => row.id))
    }
  }

  // Export to CSV
  const exportToCSV = (filename = 'export.csv') => {
    const headers = Object.keys(filteredData[0] || {})
    const csvContent = [
      headers.join(','),
      ...filteredData.map((row) =>
        headers.map((header) => `"${row[header] || ''}"`).join(',')
      ),
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return {
    data: paginatedData,
    sortedData: filteredData,
    sortConfig,
    filters,
    currentPage,
    pageSize,
    totalPages,
    totalItems: filteredData.length,
    selectedRows,
    handleSort,
    handleFilter,
    clearFilters,
    setPageSize,
    goToPage,
    nextPage,
    prevPage,
    toggleRowSelection,
    toggleAllSelection,
    exportToCSV,
  }
}

