import { useState, useEffect, useRef } from 'react';
import { FiSearch } from 'react-icons/fi';
import LoadingSpinner from './LoadingSpinner';

const SearchInput = ({
  onChange,
  onSearch,
  results = [],
  onSelect,
  placeholder = 'Search...',
  disabled = false,
  loading = false,
}) => {
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onChange && onChange(value);
    onSearch && onSearch(value);
    setShowResults(value.length > 0);
  };

  const handleSelect = (item) => {
    setQuery(item.name || item.label || '');
    setShowResults(false);
    onSelect && onSelect(item);
  };

  return (
    <div className="relative w-full" ref={wrapperRef}>
      <div className="relative">
        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
        />
        {loading && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <LoadingSpinner size="sm" />
          </div>
        )}
      </div>
      
      {showResults && results.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {results.map((item, index) => (
            <div
              key={item.id || index}
              onClick={() => handleSelect(item)}
              className="px-4 py-2 hover:bg-blue-50 cursor-pointer transition-colors"
            >
              {item.name || item.label || item}
            </div>
          ))}
        </div>
      )}
      
      {showResults && query.length > 0 && results.length === 0 && !loading && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-4 text-center text-gray-500">
          No results found
        </div>
      )}
    </div>
  );
};

export default SearchInput;

