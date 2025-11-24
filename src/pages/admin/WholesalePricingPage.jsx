import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import Card from '../../components/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/Modal';
import DataTable from '../../components/ui/DataTable';
import Input from '../../components/ui/Input';
import { FiEdit, FiDownload, FiUpload, FiDollarSign } from 'react-icons/fi';
import { fadeInVariants } from '../../lib/animations';

const WholesalePricingPage = () => {
  const [prices, setPrices] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingPrice, setEditingPrice] = useState(null);

  const mockPrices = [
    { id: 1, model: 'Tesla Model 3', retailPrice: 35000, wholesaleBase: 28000, tier1: 27000, tier2: 26000, tier3: 25000, margin: 20, effectiveFrom: '2024-01-01', effectiveTo: '2024-12-31' },
    { id: 2, model: 'Tesla Model Y', retailPrice: 55000, wholesaleBase: 44000, tier1: 43000, tier2: 42000, tier3: 41000, margin: 20, effectiveFrom: '2024-01-01', effectiveTo: '2024-12-31' },
  ];

  useEffect(() => {
    if (prices.length === 0) {
      setPrices(mockPrices);
    }
  }, []);

  const columns = [
    { key: 'model', label: 'Model', sortable: true },
    { key: 'retailPrice', label: 'Giá bán lẻ', sortable: true, render: (v) => `$${v?.toLocaleString()}` },
    { key: 'wholesaleBase', label: 'Giá bán buôn cơ bản', sortable: true, render: (v) => <span className="text-blue-600 font-semibold">${v?.toLocaleString()}</span> },
    { key: 'tier1', label: 'Tier 1 (5-10)', sortable: true, render: (v) => `$${v?.toLocaleString()}` },
    { key: 'tier2', label: 'Tier 2 (11-20)', sortable: true, render: (v) => `$${v?.toLocaleString()}` },
    { key: 'tier3', label: 'Tier 3 (21+)', sortable: true, render: (v) => `$${v?.toLocaleString()}` },
    { key: 'margin', label: 'Margin %', sortable: true, render: (v) => <span className={v < 15 ? 'text-red-600' : v < 20 ? 'text-yellow-600' : 'text-green-600'}>{v}%</span> },
    { key: 'effectiveFrom', label: 'Có hiệu lực từ', sortable: true },
    {
      key: 'actions',
      label: 'Thao tác',
      render: (_, row) => (
        <button onClick={() => { setEditingPrice(row); setIsEditModalOpen(true); }} className="p-1 text-blue-600 hover:bg-blue-50 rounded">
          <FiEdit size={18} />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Giá Bán Buôn</h1>
          <p className="text-gray-600 mt-1">Quản lý giá bán buôn cho đại lý</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" icon={<FiDownload />} iconPosition="left">Xuất Excel</Button>
          <Button variant="outline" icon={<FiUpload />} iconPosition="left">Nhập Excel</Button>
        </div>
      </motion.div>

      <Card>
        <DataTable columns={columns} data={prices} exportable />
      </Card>

      <Modal isOpen={isEditModalOpen} onClose={() => { setIsEditModalOpen(false); setEditingPrice(null); }} title="Chỉnh sửa Giá Bán Buôn" size="lg">
        {editingPrice && (
          <div className="space-y-4">
            <div><p className="text-sm text-gray-600">Model</p><p className="font-semibold">{editingPrice.model}</p></div>
            <div><p className="text-sm text-gray-600">Giá bán lẻ</p><p className="font-semibold">${editingPrice.retailPrice?.toLocaleString()}</p></div>
            <Input label="Giá bán buôn cơ bản ($)" type="number" defaultValue={editingPrice.wholesaleBase} />
            <Input label="Tier 1 - 5-10 units ($)" type="number" defaultValue={editingPrice.tier1} />
            <Input label="Tier 2 - 11-20 units ($)" type="number" defaultValue={editingPrice.tier2} />
            <Input label="Tier 3 - 21+ units ($)" type="number" defaultValue={editingPrice.tier3} />
            <div className="flex gap-3 justify-end pt-4 border-t">
              <Button variant="outline" onClick={() => { setIsEditModalOpen(false); setEditingPrice(null); }}>Hủy</Button>
              <Button variant="primary">Lưu</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default WholesalePricingPage;

