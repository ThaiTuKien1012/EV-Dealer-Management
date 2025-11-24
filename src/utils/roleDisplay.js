// Helper function to get display name for roles
export const getRoleDisplayName = (role) => {
  const roleMap = {
    'Admin': 'EVM Admin',
    'Manager': 'Dealer Manager',
    'Staff': 'Dealer Staff',
  };
  return roleMap[role] || role;
};

