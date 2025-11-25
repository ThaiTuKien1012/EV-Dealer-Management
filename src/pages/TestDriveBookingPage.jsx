import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import DataTable from '../components/ui/DataTable';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import Select from '../components/ui/Select';
import StatusBadge from '../components/ui/badge/StatusBadge';
import { fetchTestDriveBookings } from '../services/testDrivesService';
import { useToast } from '../components/notifications/ToastProvider';
import { FiCalendar, FiClock, FiMapPin, FiUser, FiCheck, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { fadeInVariants } from '../lib/animations';

const TestDriveBookingPage = () => {
  const { currentUser } = useAuth();
  const { success, error } = useToast();
  const [view, setView] = useState('list'); // 'list' or 'calendar'
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [step, setStep] = useState(1);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const mockVehicles = [
    { id: 1, model: 'Tesla Model 3', image: 'https://via.placeholder.com/300x200?text=Tesla+Model+3', range: '400 km', power: '250 kW' },
    { id: 2, model: 'Tesla Model Y', image: 'https://via.placeholder.com/300x200?text=Tesla+Model+Y', range: '480 km', power: '350 kW' },
  ];

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      setIsLoading(true);
      const data = await fetchTestDriveBookings();
      setBookings(data);
    } catch (err) {
      error('Failed to load bookings');
    } finally {
      setIsLoading(false);
    }
  };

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
          {isLoading ? (
            <div className="p-8 text-center">Loading...</div>
          ) : (
            <DataTable columns={columns} data={bookings} />
          )}
        </Card>
      ) : (
        <CalendarView bookings={bookings} currentMonth={currentMonth} setCurrentMonth={setCurrentMonth} />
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

// Calendar View Component
const CalendarView = ({ bookings, currentMonth, setCurrentMonth }) => {
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getBookingsForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return bookings.filter(b => b.date === dateStr);
  };

  const navigateMonth = (direction) => {
    setCurrentMonth(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + direction);
      return newDate;
    });
  };

  const today = new Date();
  const isToday = (day) => {
    return day === today.getDate() &&
           currentMonth.getMonth() === today.getMonth() &&
           currentMonth.getFullYear() === today.getFullYear();
  };

  return (
    <Card>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={() => navigateMonth(-1)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </h2>
          <button
            onClick={() => navigateMonth(1)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-2">
          {dayNames.map(day => (
            <div key={day} className="text-center text-sm font-semibold text-gray-600 dark:text-gray-400 py-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array(firstDayOfMonth).fill(null).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square"></div>
          ))}
          {Array(daysInMonth).fill(null).map((_, i) => {
            const day = i + 1;
            const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
            const dayBookings = getBookingsForDate(date);
            const isCurrentDay = isToday(day);

            return (
              <div
                key={day}
                className={`aspect-square border border-gray-200 dark:border-gray-700 rounded-lg p-1 ${
                  isCurrentDay ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500' : 'bg-white dark:bg-gray-800'
                }`}
              >
                <div className={`text-sm font-medium mb-1 ${isCurrentDay ? 'text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-300'}`}>
                  {day}
                </div>
                <div className="space-y-1 overflow-y-auto max-h-20">
                  {dayBookings.slice(0, 2).map(booking => (
                    <div
                      key={booking.id}
                      className="text-xs p-1 bg-blue-100 dark:bg-blue-900/30 rounded truncate"
                      title={`${booking.customerName} - ${booking.vehicle} (${booking.time})`}
                    >
                      <div className="font-medium truncate">{booking.customerName}</div>
                      <div className="text-gray-600 dark:text-gray-400 truncate">{booking.time}</div>
                    </div>
                  ))}
                  {dayBookings.length > 2 && (
                    <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
                      +{dayBookings.length - 2} more
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
};

export default TestDriveBookingPage;

