import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Button from '../components/ui/Button';
import Modal from '../components/Modal';
import DataTable from '../components/ui/DataTable';
import Input from '../components/ui/Input';
import Textarea from '../components/Textarea';
import StatusBadge from '../components/ui/badge/StatusBadge';
import { FiPlus, FiEdit, FiMessageSquare, FiAlertCircle } from 'react-icons/fi';
import { fadeInVariants } from '../lib/animations';

const FeedbackComplaintPage = () => {
  const { currentUser } = useAuth();
  const [feedbacks, setFeedbacks] = useState([]);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  const mockFeedbacks = [
    { id: 'FB-001', type: 'Complaint', category: 'Service', subject: 'Poor service quality', customerName: 'John Doe', priority: 'High', status: 'Open', createdDate: '2024-01-15', assignedTo: 'Staff 1' },
    { id: 'FB-002', type: 'Feedback', category: 'Quality', subject: 'Great product', customerName: 'Jane Smith', priority: 'Low', status: 'Resolved', createdDate: '2024-01-10', assignedTo: 'Staff 2' },
  ];

  useEffect(() => {
    if (feedbacks.length === 0) {
      setFeedbacks(mockFeedbacks);
    }
  }, []);

  const filteredFeedbacks = useMemo(() => {
    return feedbacks.filter((f) => {
      const matchesStatus = statusFilter === 'all' || f.status.toLowerCase() === statusFilter.toLowerCase();
      const matchesType = typeFilter === 'all' || f.type.toLowerCase() === typeFilter.toLowerCase();
      return matchesStatus && matchesType;
    });
  }, [feedbacks, statusFilter, typeFilter]);

  const columns = [
    { key: 'id', label: 'ID', sortable: true },
    {
      key: 'type',
      label: 'Loại',
      render: (value) => (
        <span className={`px-2 py-1 rounded text-xs font-medium ${value === 'Complaint' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
          {value}
        </span>
      ),
    },
    { key: 'category', label: 'Danh mục', sortable: true },
    { key: 'subject', label: 'Tiêu đề', sortable: true },
    { key: 'customerName', label: 'Khách hàng', sortable: true },
    {
      key: 'priority',
      label: 'Ưu tiên',
      render: (value) => {
        const colors = { Low: 'gray', Medium: 'yellow', High: 'orange', Critical: 'red' };
        return <span className={`px-2 py-1 rounded text-xs font-medium bg-${colors[value]}-100 text-${colors[value]}-800`}>{value}</span>;
      },
    },
    {
      key: 'status',
      label: 'Trạng thái',
      render: (value) => {
        const statusMap = { Open: 'pending', 'In Progress': 'confirmed', Resolved: 'delivered', Closed: 'cancelled' };
        return <StatusBadge status={statusMap[value] || 'pending'}>{value}</StatusBadge>;
      },
    },
    { key: 'createdDate', label: 'Ngày tạo', sortable: true },
    { key: 'assignedTo', label: 'Người phụ trách', sortable: true },
  ];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Phản Hồi/Khiếu Nại</h1>
          <p className="text-gray-600 mt-1">Quản lý phản hồi và khiếu nại từ khách hàng</p>
        </div>
        <Button variant="primary" onClick={() => setIsFormModalOpen(true)} icon={<FiPlus />} iconPosition="left">
          Gửi phản hồi
        </Button>
      </motion.div>

      <Card>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
          >
            <option value="all">Tất cả loại</option>
            <option value="feedback">Phản hồi</option>
            <option value="complaint">Khiếu nại</option>
            <option value="suggestion">Đề xuất</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="open">Mở</option>
            <option value="in progress">Đang xử lý</option>
            <option value="resolved">Đã giải quyết</option>
            <option value="closed">Đã đóng</option>
          </select>
        </div>
        <DataTable columns={columns} data={filteredFeedbacks} onRowClick={(row) => { setSelectedFeedback(row); setIsDetailModalOpen(true); }} />
      </Card>

      <Modal isOpen={isFormModalOpen} onClose={() => setIsFormModalOpen(false)} title="Gửi Phản Hồi/Khiếu Nại" size="lg">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Loại *</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" required>
              <option value="Feedback">Phản hồi</option>
              <option value="Complaint">Khiếu nại</option>
              <option value="Suggestion">Đề xuất</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Danh mục *</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" required>
              <option value="Quality">Chất lượng</option>
              <option value="Service">Dịch vụ</option>
              <option value="Delivery">Giao hàng</option>
              <option value="Warranty">Bảo hành</option>
              <option value="Pricing">Giá cả</option>
            </select>
          </div>
          <Input label="Tiêu đề *" required />
          <Textarea label="Mô tả *" rows={5} required />
          <Input label="Họ tên *" required />
          <Input label="Email *" type="email" required />
          <Input label="Số điện thoại *" required />
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => setIsFormModalOpen(false)}>Hủy</Button>
            <Button variant="primary" onClick={() => { alert('Gửi thành công!'); setIsFormModalOpen(false); }}>Gửi</Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={isDetailModalOpen} onClose={() => setIsDetailModalOpen(false)} title={`Chi tiết - ${selectedFeedback?.id}`} size="lg">
        {selectedFeedback && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-sm text-gray-600">Loại</p><p className="font-semibold">{selectedFeedback.type}</p></div>
              <div><p className="text-sm text-gray-600">Trạng thái</p><StatusBadge status={selectedFeedback.status.toLowerCase()}>{selectedFeedback.status}</StatusBadge></div>
              <div><p className="text-sm text-gray-600">Khách hàng</p><p className="font-semibold">{selectedFeedback.customerName}</p></div>
              <div><p className="text-sm text-gray-600">Ưu tiên</p><p className="font-semibold">{selectedFeedback.priority}</p></div>
            </div>
            <div><p className="text-sm text-gray-600">Tiêu đề</p><p className="font-semibold">{selectedFeedback.subject}</p></div>
            <div><p className="text-sm text-gray-600">Mô tả</p><p className="text-gray-900">{selectedFeedback.description || 'N/A'}</p></div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default FeedbackComplaintPage;

