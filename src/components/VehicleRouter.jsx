import { useAuth } from '../context/AuthContext';
import VehiclePageAdmin from '../pages/admin/VehiclePageAdmin';
import VehiclePageStaff from '../pages/staff/VehiclePageStaff';

const VehicleRouter = () => {
  const { currentUser } = useAuth();
  const role = currentUser?.role;

  if (role === 'Admin') {
    return <VehiclePageAdmin />;
  } else if (role === 'Manager') {
    return <VehiclePageAdmin />; // Manager can view vehicles
  } else {
    return <VehiclePageStaff />;
  }
};

export default VehicleRouter;

