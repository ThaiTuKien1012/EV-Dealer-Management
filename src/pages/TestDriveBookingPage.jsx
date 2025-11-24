import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Button from '../components/ui/Button';
import Modal from '../components/Modal';
import DataTable from '../components/ui/DataTable';
import Input from '../components/ui/Input';
import Textarea from '../components/Textarea';
import Select from '../components/Select';
import StatusBadge from '../components/ui/badge/StatusBadge';
import { FiCalendar, FiClock, FiMapPin, FiUser, FiCheck, FiX } from 'react-icons/fi';
import { fadeInVariants } from '../lib/animations';

const TestDriveBookingPage = () => {
  const { currentUser } = useAuth();
  const [view, setView] = useState('list'); // 'list' or 'calendar'
  const [bookings, setBookings] = useState([]);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [step, setStep] = useState(1);

  const mockVehicles = [
    { id: 1, model: 'Tesla Model 3', image: 'https://via.placeholder.com/300x200?text=Tesla+Model+3', range: '400 km', power: '250 kW' },
    { id: 2, model: 'Tesla Model Y', image: 'https://via.placeholder.com/300x200?text=Tesla+Model+Y', range: '480 km', power: '350 kW' },
  ];

  const mockBookings = [
    { id: 'TD-001', customerName: 'John Doe', vehicle: 'Tesla Model 3', date: '2024-01-20', time: '09:00-10:00', location: 'Dealership A', status: 'Confirmed' },
    { id: 'TD-002', customerName: 'Jane Smith', vehicle: 'Tesla Model Y', date: '2024-01-20', time: '14:00-15:00', location: 'Dealership A', status: 'Completed' },
  ];

  useEffect(() => {
    if (bookings.length === 0) {
      setBookings(mockBookings);
    }
  }, []);

  const timeSlots = ['09:00-10:00', '10:00-11:00', '11:00-12:00', '14:00-15:00', '15:00-16:00', '16:00-17:00'];

  const columns = [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'date', label: 'Ngày', sortable: true },
    { key: 'time', label: 'Giờ', sortable: true },
    { key: 'customerName', label: 'Khách hàng', sortable: true },
    { key: 'vehicle', label: 'Xe', sortable: true },
    { key: 'location', label: 'Địa điểm', sortable: true },
    {
      key: 'status',
      label: 'Trạng thái',
      render: (value) => {
        const statusMap = { Confirmed: 'confirmed', Completed: 'delivered', Cancelled: 'cancelled', 'No-show': 'cancelled' };
        return <StatusBadge status={statusMap[value] || 'pending'}>{value}</StatusBadge>;
      },
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Lịch Hẹn Lái Thử</h1>
          <p className="text-gray-600 mt-1">Quản lý lịch hẹn lái thử xe</p>
        </div>
        <div className="flex gap-2">
          <Button variant={view === 'list' ? 'primary' : 'outline'} onClick={() => setView('list')}>
            Danh sách
          </Button>
          <Button variant={view === 'calendar' ? 'primary' : 'outline'} onClick={() => setView('calendar')}>
            Lịch
          </Button>
          <Button variant="primary" onClick={() => setIsBookingModalOpen(true)} icon={<FiCalendar />} iconPosition="left">
            Đặt lịch mới
          </Button>
        </div>
      </motion.div>

      {view === 'list' ? (
        <Card>
          <DataTable columns={columns} data={bookings} />
        </Card>
      ) : (
        <Card>
          <div className="text-center py-12 text-gray-500">
            Calendar view - Coming soon
          </div>
        </Card>
      )}

      <Modal isOpen={isBookingModalOpen} onClose={() => { setIsBookingModalOpen(false); setStep(1); }} title="Đặt Lịch Lái Thử" size="lg">
        <div className="space-y-6">
          {step === 1 && (
            <div>
              <h3 className="font-semibold mb-4">Bước 1: Chọn Xe</h3>
              <div className="grid grid-cols-2 gap-4">
                {mockVehicles.map(vehicle => (
                  <Card key={vehicle.id} className="cursor-pointer hover:shadow-lg" onClick={() => { setSelectedVehicle(vehicle); setStep(2); }}>
                    <img src={vehicle.image} alt={vehicle.model} className="w-full h-32 object-cover rounded-lg mb-2" />
                    <h4 className="font-semibold">{vehicle.model}</h4>
                    <p className="text-sm text-gray-600">Range: {vehicle.range} | Power: {vehicle.power}</p>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className="font-semibold mb-4">Bước 2: Chọn Ngày & Giờ</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Ngày</label>
                  <Input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} min={new Date().toISOString().split('T')[0]} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Giờ</label>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map(slot => (
                      <button
                        key={slot}
                        onClick={() => setSelectedTime(slot)}
                        className={`p-3 border rounded-lg ${selectedTime === slot ? 'border-blue-600 bg-blue-50' : 'border-gray-300'}`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(1)}>Quay lại</Button>
                  <Button variant="primary" onClick={() => setStep(3)} disabled={!selectedDate || !selectedTime}>
                    Tiếp theo
                  </Button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 className="font-semibold mb-4">Bước 3: Thông tin cá nhân</h3>
              <div className="space-y-4">
                <Input label="Họ tên *" required />
                <Input label="Email *" type="email" required />
                <Input label="Số điện thoại *" required />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Địa điểm</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition">
                    <option value="Dealership A">Dealership A</option>
                    <option value="Dealership B">Dealership B</option>
                  </select>
                </div>
                <Textarea label="Yêu cầu đặc biệt" rows={3} />
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(2)}>Quay lại</Button>
                  <Button variant="primary" onClick={() => { alert('Đặt lịch thành công!'); setIsBookingModalOpen(false); setStep(1); }}>
                    Xác nhận
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default TestDriveBookingPage;

