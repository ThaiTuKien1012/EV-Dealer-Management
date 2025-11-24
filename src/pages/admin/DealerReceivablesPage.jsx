import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import Card from '../../components/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/Modal';
import DataTable from '../../components/ui/DataTable';
import Input from '../../components/ui/Input';
import StatusBadge from '../../components/ui/badge/StatusBadge';
import { FiDollarSign, FiAlertCircle, FiSend } from 'react-icons/fi';
import { fadeInVariants, staggerContainer, staggerItem } from '../../lib/animations';

const DealerReceivablesPage = () => {
  const [receivables, setReceivables] = useState([]);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedReceivable, setSelectedReceivable] = useState(null);

  const mockReceivables = [
    { id: 'INV-001', dealership: 'Dealership A', amount: 50000, dueDate: '2024-01-20', daysOverdue: 5, status: 'Overdue' },
    { id: 'INV-002', dealership: 'Dealership B', amount: 75000, dueDate: '2024-02-15', daysOverdue: 0, status: 'Current' },
    { id: 'INV-003', dealership: 'Dealership C', amount: 30000, dueDate: '2023-12-10', daysOverdue: 45, status: 'Overdue' },
  ];

  useEffect(() => {
    if (receivables.length === 0) {
      setReceivables(mockReceivables);
    }
  }, []);

  const summary = useMemo(() => {
    const totalOutstanding = receivables.reduce((sum, r) => sum + (r.status !== 'Paid' ? r.amount : 0), 0);
    const overdueAmount = receivables.filter(r => r.status === 'Overdue').reduce((sum, r) => sum + r.amount, 0);
    const avgDays = receivables.length > 0 ? receivables.reduce((sum, r) => sum + r.daysOverdue, 0) / receivables.length : 0;
    return { totalOutstanding, overdueAmount, avgDays };
  }, [receivables]);

  const columns = [
    { key: 'id', label: 'Hóa đơn', sortable: true },
    { key: 'dealership', label: 'Đại lý', sortable: true },
    { key: 'amount', label: 'Số tiền', sortable: true, render: (v) => <span className="font-semibold">${v?.toLocaleString()}</span> },
    { key: 'dueDate', label: 'Hạn thanh toán', sortable: true },
    {
      key: 'daysOverdue',
      label: 'Quá hạn (ngày)',
      sortable: true,
      render: (value) => value > 0 ? <span className="text-red-600 font-semibold">{value}</span> : <span className="text-gray-600">0</span>,
    },
    {
      key: 'status',
      label: 'Trạng thái',
      render: (value) => {
        const statusMap = { Current: 'confirmed', Overdue: 'cancelled', Paid: 'delivered' };
        return <StatusBadge status={statusMap[value] || 'pending'}>{value}</StatusBadge>;
      },
    },
    {
      key: 'actions',
      label: 'Thao tác',
      render: (_, row) => (
        <div className="flex gap-2">
          <button onClick={() => { setSelectedReceivable(row); setIsPaymentModalOpen(true); }} className="p-1 text-green-600 hover:bg-green-50 rounded">
            <FiDollarSign size={18} />
          </button>
          <button className="p-1 text-blue-600 hover:bg-blue-50 rounded">
            <FiSend size={18} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-gray-900">Công Nợ Đại Lý</h1>
        <p className="text-gray-600 mt-1">Quản lý công nợ từ đại lý</p>
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div variants={staggerItem}>
          <Card>
            <p className="text-sm text-gray-600 mb-1">Tổng công nợ</p>
            <p className="text-2xl font-bold text-gray-900">${summary.totalOutstanding.toLocaleString()}</p>
          </Card>
        </motion.div>
        <motion.div variants={staggerItem}>
          <Card>
            <p className="text-sm text-gray-600 mb-1">Quá hạn</p>
            <p className="text-2xl font-bold text-red-600">${summary.overdueAmount.toLocaleString()}</p>
          </Card>
        </motion.div>
        <motion.div variants={staggerItem}>
          <Card>
            <p className="text-sm text-gray-600 mb-1">Trung bình quá hạn</p>
            <p className="text-2xl font-bold text-gray-900">{summary.avgDays.toFixed(0)} ngày</p>
          </Card>
        </motion.div>
        <motion.div variants={staggerItem}>
          <Card>
            <p className="text-sm text-gray-600 mb-1">Tỷ lệ thu hồi</p>
            <p className="text-2xl font-bold text-green-600">85%</p>
          </Card>
        </motion.div>
      </motion.div>

      <Card>
        <DataTable columns={columns} data={receivables} exportable />
      </Card>

      <Modal isOpen={isPaymentModalOpen} onClose={() => { setIsPaymentModalOpen(false); setSelectedReceivable(null); }} title="Ghi nhận Thanh toán" size="md">
        {selectedReceivable && (
          <div className="space-y-4">
            <div><p className="text-sm text-gray-600">Hóa đơn</p><p className="font-semibold">{selectedReceivable.id}</p></div>
            <div><p className="text-sm text-gray-600">Đại lý</p><p className="font-semibold">{selectedReceivable.dealership}</p></div>
            <div><p className="text-sm text-gray-600">Số tiền</p><p className="font-semibold">${selectedReceivable.amount?.toLocaleString()}</p></div>
            <Input label="Số tiền thanh toán ($)" type="number" />
            <Input label="Phương thức" type="text" placeholder="Chuyển khoản, Tiền mặt..." />
            <Input label="Ngày thanh toán" type="date" />
            <Input label="Số tham chiếu" type="text" placeholder="Từ ngân hàng/receipt" />
            <div className="flex gap-3 justify-end pt-4 border-t">
              <Button variant="outline" onClick={() => { setIsPaymentModalOpen(false); setSelectedReceivable(null); }}>Hủy</Button>
              <Button variant="primary">Ghi nhận</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default DealerReceivablesPage;

