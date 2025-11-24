import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Card from './Card';
import Button from './ui/Button';
import Input from './ui/Input';
import { FiSearch, FiX, FiDownload, FiShare2, FiCheck, FiX as FiXIcon, FiMail, FiCalendar } from 'react-icons/fi';
import { staggerContainer, staggerItem } from '../lib/animations';
import { cn } from '../lib/utils';

const CompareVehiclesTab = ({ vehicles = [] }) => {
  const navigate = useNavigate();
  const [selectedVehicles, setSelectedVehicles] = useState([]);
  const [searchQueries, setSearchQueries] = useState(['', '', '', '']);
  const [searchResults, setSearchResults] = useState([[], [], [], []]);

  // Enrich vehicles with additional fields if missing
  const enrichedVehicles = useMemo(() => {
    return vehicles.map(vehicle => ({
      ...vehicle,
      length: vehicle.length || 'N/A',
      width: vehicle.width || 'N/A',
      height: vehicle.height || 'N/A',
      wheelbase: vehicle.wheelbase || 'N/A',
      weight: vehicle.weight || 'N/A',
      seats: vehicle.seats || 5,
      transmission: vehicle.transmission || 'Single Speed',
      efficiency: vehicle.efficiency || 'N/A',
      interior: vehicle.interior || 'Standard',
      features: vehicle.features || [],
      warranty: vehicle.warranty || 'Standard',
      image: vehicle.image || 'https://via.placeholder.com/300x200?text=' + encodeURIComponent(vehicle.model),
    }));
  }, [vehicles]);

  const handleSearch = (index, query) => {
    const newQueries = [...searchQueries];
    newQueries[index] = query;
    setSearchQueries(newQueries);

    if (query.length > 0) {
      const results = enrichedVehicles.filter(vehicle =>
        vehicle.model.toLowerCase().includes(query.toLowerCase()) ||
        vehicle.variant.toLowerCase().includes(query.toLowerCase())
      );
      const newResults = [...searchResults];
      newResults[index] = results;
      setSearchResults(newResults);
    } else {
      const newResults = [...searchResults];
      newResults[index] = [];
      setSearchResults(newResults);
    }
  };

  const handleSelectVehicle = (index, vehicle) => {
    const newSelected = [...selectedVehicles];
    newSelected[index] = vehicle;
    setSelectedVehicles(newSelected);
    
    // Clear search
    const newQueries = [...searchQueries];
    newQueries[index] = '';
    setSearchQueries(newQueries);
    
    const newResults = [...searchResults];
    newResults[index] = [];
    setSearchResults(newResults);
  };

  const handleRemoveVehicle = (index) => {
    const newSelected = [...selectedVehicles];
    newSelected[index] = null;
    setSelectedVehicles(newSelected);
  };

  const handleClearAll = () => {
    setSelectedVehicles([]);
    setSearchQueries(['', '', '', '']);
    setSearchResults([[], [], [], []]);
  };

  const allFeatures = useMemo(() => {
    const featuresSet = new Set();
    selectedVehicles.forEach(vehicle => {
      if (vehicle?.features && Array.isArray(vehicle.features)) {
        vehicle.features.forEach(f => featuresSet.add(f));
      }
    });
    return Array.from(featuresSet);
  }, [selectedVehicles]);

  const comparisonRows = [
    { category: 'Hình ảnh', key: 'image', type: 'image' },
    { category: 'Model', key: 'model', type: 'text' },
    { category: 'Variant', key: 'variant', type: 'text' },
    { category: 'Giá', key: 'price', type: 'price' },
    { category: 'Động cơ', key: 'engine', type: 'text' },
    { category: 'Công suất', key: 'power', type: 'text' },
    { category: 'Dung lượng pin', key: 'battery', type: 'text' },
    { category: 'Quãng đường', key: 'range', type: 'text' },
    { category: 'Gia tốc (0-100 km/h)', key: 'acceleration', type: 'text' },
    { category: 'Chiều dài', key: 'length', type: 'text' },
    { category: 'Chiều rộng', key: 'width', type: 'text' },
    { category: 'Chiều cao', key: 'height', type: 'text' },
    { category: 'Trục cơ sở', key: 'wheelbase', type: 'text' },
    { category: 'Khối lượng', key: 'weight', type: 'text' },
    { category: 'Chỗ ngồi', key: 'seats', type: 'text' },
    { category: 'Hộp số', key: 'transmission', type: 'text' },
    { category: 'Hiệu suất', key: 'efficiency', type: 'text' },
    { category: 'Nội thất', key: 'interior', type: 'text' },
    { category: 'Bảo hành', key: 'warranty', type: 'text' },
  ];

  const renderCellValue = (vehicle, row) => {
    if (!vehicle) return '-';
    
    if (row.type === 'image') {
      return (
        <img 
          src={vehicle.image || 'https://via.placeholder.com/200x150?text=No+Image'} 
          alt={vehicle.model}
          className="w-full h-32 object-cover rounded-lg"
        />
      );
    }
    
    if (row.type === 'price') {
      return (
        <span className="font-bold text-blue-600 text-lg">
          ${vehicle.price?.toLocaleString()}
        </span>
      );
    }
    
    return vehicle[row.key] || '-';
  };

  const selectedCount = selectedVehicles.filter(v => v !== null && v !== undefined).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-6 text-white shadow-lg"
      >
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold mb-2">So Sánh Xe</h2>
            <p className="text-blue-100">Chọn 2-4 xe để so sánh thông số kỹ thuật, giá, tính năng</p>
          </div>
          {selectedCount > 0 && (
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="outline"
                onClick={handleClearAll}
                className="border-white text-white hover:bg-white/20"
              >
                <FiX className="mr-2" />
                Xóa tất cả
              </Button>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Vehicle Selection Section */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {[0, 1, 2, 3].map((index) => (
          <motion.div key={index} variants={staggerItem}>
            <Card className="relative">
              {selectedVehicles[index] ? (
                <div className="space-y-3">
                  <div className="relative">
                    <img
                      src={selectedVehicles[index].image || 'https://via.placeholder.com/300x200'}
                      alt={selectedVehicles[index].model}
                      className="w-full h-40 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => handleRemoveVehicle(index)}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                    >
                      <FiX size={18} />
                    </button>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">{selectedVehicles[index].model}</h3>
                    <p className="text-sm text-gray-600">{selectedVehicles[index].variant}</p>
                    <p className="text-blue-600 font-semibold mt-1">
                      ${selectedVehicles[index].price?.toLocaleString()}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="relative">
                    <Input
                      type="text"
                      placeholder="Chọn xe để so sánh..."
                      value={searchQueries[index]}
                      onChange={(e) => handleSearch(index, e.target.value)}
                      icon={<FiSearch size={18} />}
                      iconPosition="left"
                    />
                    {searchResults[index].length > 0 && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                        {searchResults[index].map((vehicle) => (
                          <button
                            key={vehicle.id}
                            onClick={() => handleSelectVehicle(index, vehicle)}
                            className="w-full text-left px-4 py-3 hover:bg-blue-50 transition-colors border-b border-gray-100 last:border-b-0"
                          >
                            <div className="font-semibold text-gray-900">{vehicle.model}</div>
                            <div className="text-sm text-gray-600">{vehicle.variant}</div>
                            <div className="text-sm text-blue-600 font-medium">
                              ${vehicle.price?.toLocaleString()}
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="h-40 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                    <div className="text-center">
                      <FiSearch size={32} className="mx-auto mb-2" />
                      <p className="text-sm">Chọn xe</p>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Comparison Table */}
      {selectedCount >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">Bảng So Sánh Chi Tiết</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <FiDownload className="mr-2" />
                  Tải PDF
                </Button>
                <Button variant="outline" size="sm">
                  <FiShare2 className="mr-2" />
                  Chia sẻ
                </Button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b-2 border-gray-200">
                    <th className="text-left p-4 font-semibold text-gray-700 sticky left-0 bg-gray-50 z-10 min-w-[200px]">
                      Thông số
                    </th>
                    {selectedVehicles.map((vehicle, index) => (
                      vehicle && (
                        <th
                          key={index}
                          className="text-center p-4 font-semibold text-gray-700 bg-blue-50 min-w-[250px]"
                        >
                          {vehicle.model}
                        </th>
                      )
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, rowIndex) => (
                    <motion.tr
                      key={row.key}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: rowIndex * 0.05 }}
                      className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                    >
                      <td className="p-4 font-medium text-gray-700 sticky left-0 bg-white z-10">
                        {row.category}
                      </td>
                      {selectedVehicles.map((vehicle, colIndex) => (
                        vehicle && (
                          <td
                            key={colIndex}
                            className={cn(
                              'p-4 text-center',
                              colIndex % 2 === 0 ? 'bg-blue-50/30' : 'bg-white'
                            )}
                          >
                            {renderCellValue(vehicle, row)}
                          </td>
                        )
                      ))}
                    </motion.tr>
                  ))}
                  
                  {/* Features Row */}
                  {allFeatures.length > 0 && (
                    <tr className="border-b-2 border-gray-300">
                      <td className="p-4 font-medium text-gray-700 sticky left-0 bg-white z-10">
                        Tính năng
                      </td>
                      {selectedVehicles.map((vehicle, colIndex) => (
                        vehicle && (
                          <td
                            key={colIndex}
                            className={cn(
                              'p-4',
                              colIndex % 2 === 0 ? 'bg-blue-50/30' : 'bg-white'
                            )}
                          >
                            <div className="space-y-2">
                              {allFeatures.map((feature) => (
                                <div key={feature} className="flex items-center justify-center gap-2">
                                  {vehicle.features?.includes(feature) ? (
                                    <FiCheck className="text-green-600" size={18} />
                                  ) : (
                                    <FiXIcon className="text-gray-400" size={18} />
                                  )}
                                  <span className="text-sm">{feature}</span>
                                </div>
                              ))}
                            </div>
                          </td>
                        )
                      ))}
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Action Buttons (Sticky Bottom) */}
      {selectedCount >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky bottom-0 bg-white border-t border-gray-200 p-4 rounded-t-xl shadow-lg"
        >
          <div className="flex flex-wrap gap-3 justify-center">
            {selectedVehicles.map((vehicle, index) => (
              vehicle && (
                <div key={index} className="flex gap-2">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => navigate(`/vehicles`)}
                  >
                    <FiMail className="mr-2" />
                    Liên hệ {vehicle.model}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate('/quotations')}
                  >
                    Yêu cầu Báo Giá
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate('/test-drive')}
                  >
                    <FiCalendar className="mr-2" />
                    Đặt Lịch Lái Thử
                  </Button>
                </div>
              )
            ))}
          </div>
        </motion.div>
      )}

      {/* Empty State */}
      {selectedCount < 2 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <p className="text-gray-500 text-lg">
            Vui lòng chọn ít nhất 2 xe để bắt đầu so sánh
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default CompareVehiclesTab;

