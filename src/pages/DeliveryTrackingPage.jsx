import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import Button from '../components/ui/Button';
import Modal from '../components/Modal';
import DataTable from '../components/ui/DataTable';
import StatusBadge from '../components/ui/badge/StatusBadge';
import { FiTruck, FiMapPin, FiClock, FiEye } from 'react-icons/fi';
import { fadeInVariants } from '../lib/animations';

const DeliveryTrackingPage = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedDelivery, setSelectedDelivery] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');

  const mockDeliveries = [
    { id: 'ORD-001', vehicle: 'Tesla Model 3', vin: '5YJ3E1EA1KF123456', location: 'Dealership A', status: 'In Transit', pickupDate: '2024-01-15', estimatedDelivery: '2024-01-20', actualDelivery: null, driver: 'John Driver', lastUpdate: '2 hours ago' },
    { id: 'ORD-002', vehicle: 'Tesla Model Y', vin: '5YJ3E1EA2KF789012', location: 'Dealership B', status: 'Delivered', pickupDate: '2024-01-10', estimatedDelivery: '2024-01-15', actualDelivery: '2024-01-14', driver: 'Jane Driver', lastUpdate: '1 day ago' },
  ];

  useEffect(() => {
    if (deliveries.length === 0) {
      setDeliveries(mockDeliveries);
    }
  }, []);

  const filteredDeliveries = useMemo(() => {
    return deliveries.filter(d => statusFilter === 'all' || d.status.toLowerCase().replace(' ', '') === statusFilter.toLowerCase());
  }, [deliveries, statusFilter]);

  const columns = [
    { key: 'id', label: 'Mã đơn', sortable: true },
    { key: 'vehicle', label: 'Xe & VIN', sortable: true, render: (_, row) => (
      <div>
        <p className="font-semibold">{row.vehicle}</p>
        <p className="text-xs text-gray-500">{row.vin}</p>
      </div>
    )},
    { key: 'location', label: 'Địa điểm giao', sortable: true },
    {
      key: 'status',
      label: 'Trạng thái',
      render: (value) => {
        const statusMap = { 'Pending': 'pending', 'In Transit': 'confirmed', 'Delivered': 'delivered', 'Delayed': 'cancelled' };
        return <StatusBadge status={statusMap[value] || 'pending'}>{value}</StatusBadge>;
      },
    },
    { key: 'pickupDate', label: 'Ngày lấy', sortable: true },
    { key: 'estimatedDelivery', label: 'Dự kiến giao', sortable: true },
    { key: 'actualDelivery', label: 'Thực tế giao', sortable: true, render: (v) => v || '-' },
    { key: 'driver', label: 'Tài xế', sortable: true },
    { key: 'lastUpdate', label: 'Cập nhật cuối', sortable: true },
    {
      key: 'actions',
      label: 'Thao tác',
      render: (_, row) => (
        <button onClick={() => { setSelectedDelivery(row); setIsDetailModalOpen(true); }} className="p-1 text-blue-600 hover:bg-blue-50 rounded">
          <FiEye size={18} />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tracking Giao Hàng</h1>
          <p className="text-gray-600 mt-1">Theo dõi trạng thái giao hàng xe</p>
        </div>
        <div className="flex gap-2">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2 border rounded-lg">
            <option value="all">Tất cả</option>
            <option value="pending">Chờ giao</option>
            <option value="intransit">Đang giao</option>
            <option value="delivered">Đã giao</option>
            <option value="delayed">Trễ</option>
          </select>
        </div>
      </motion.div>

      <Card>
        <DataTable columns={columns} data={filteredDeliveries} exportable />
      </Card>

      <Modal isOpen={isDetailModalOpen} onClose={() => setIsDetailModalOpen(false)} title={`Chi tiết Giao Hàng - ${selectedDelivery?.id}`} size="lg">
        {selectedDelivery && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-sm text-gray-600">Mã đơn</p><p className="font-semibold">{selectedDelivery.id}</p></div>
              <div><p className="text-sm text-gray-600">Xe</p><p className="font-semibold">{selectedDelivery.vehicle}</p></div>
              <div><p className="text-sm text-gray-600">VIN</p><p className="font-semibold">{selectedDelivery.vin}</p></div>
              <div><p className="text-sm text-gray-600">Trạng thái</p><StatusBadge status={selectedDelivery.status.toLowerCase().replace(' ', '')}>{selectedDelivery.status}</StatusBadge></div>
              <div><p className="text-sm text-gray-600">Địa điểm</p><p className="font-semibold">{selectedDelivery.location}</p></div>
              <div><p className="text-sm text-gray-600">Tài xế</p><p className="font-semibold">{selectedDelivery.driver}</p></div>
            </div>
            <div className="border-t pt-4">
              <h4 className="font-semibold mb-2">Timeline</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-sm">Đã lấy hàng: {selectedDelivery.pickupDate}</span>
                </div>
                {selectedDelivery.status === 'In Transit' && (
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <span className="text-sm">Đang vận chuyển - Cập nhật: {selectedDelivery.lastUpdate}</span>
                  </div>
                )}
                {selectedDelivery.status === 'Delivered' && (
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-sm">Đã giao: {selectedDelivery.actualDelivery}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default DeliveryTrackingPage;

