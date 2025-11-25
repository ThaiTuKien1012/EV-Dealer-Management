// Test Drives Service
// Handles all test drive booking-related data operations

import { mockTestDriveBookings } from '../data/mockData';

/**
 * Fetch all test drive bookings
 * @param {Object} filters - Optional filters (status, date, location)
 * @returns {Promise<Array>} List of bookings
 */
export const fetchTestDriveBookings = async (filters = {}) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  let bookings = [...mockTestDriveBookings];

  if (filters.status) {
    bookings = bookings.filter(b => b.status.toLowerCase() === filters.status.toLowerCase());
  }

  if (filters.date) {
    bookings = bookings.filter(b => b.date === filters.date);
  }

  if (filters.location) {
    bookings = bookings.filter(b => b.location === filters.location);
  }

  return Promise.resolve(bookings);
};

/**
 * Get booking by ID
 * @param {string} id - Booking ID
 * @returns {Promise<Object|null>} Booking object or null
 */
export const getBookingById = async (id) => {
  await new Promise((resolve) => setTimeout(resolve, 100));
  const booking = mockTestDriveBookings.find(b => b.id === id);
  return Promise.resolve(booking || null);
};

/**
 * Create a new test drive booking
 * @param {Object} bookingData - Booking data
 * @returns {Promise<Object>} Created booking
 */
export const createTestDriveBooking = async (bookingData) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const newBooking = {
    ...bookingData,
    id: `TD-${String(mockTestDriveBookings.length + 1).padStart(3, '0')}`,
    status: bookingData.status || 'Confirmed',
    createdAt: new Date().toISOString(),
  };
  mockTestDriveBookings.push(newBooking);
  return Promise.resolve(newBooking);
};

/**
 * Update a booking
 * @param {string} id - Booking ID
 * @param {Object} updates - Booking updates
 * @returns {Promise<Object|null>} Updated booking or null
 */
export const updateTestDriveBooking = async (id, updates) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const index = mockTestDriveBookings.findIndex(b => b.id === id);
  if (index !== -1) {
    mockTestDriveBookings[index] = { ...mockTestDriveBookings[index], ...updates };
    return Promise.resolve(mockTestDriveBookings[index]);
  }
  return Promise.resolve(null);
};

/**
 * Delete a booking
 * @param {string} id - Booking ID
 * @returns {Promise<boolean>} Success status
 */
export const deleteTestDriveBooking = async (id) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const index = mockTestDriveBookings.findIndex(b => b.id === id);
  if (index !== -1) {
    mockTestDriveBookings.splice(index, 1);
    return Promise.resolve(true);
  }
  return Promise.resolve(false);
};

/**
 * Get bookings for a specific date range (for calendar view)
 * @param {string} startDate - Start date (YYYY-MM-DD)
 * @param {string} endDate - End date (YYYY-MM-DD)
 * @returns {Promise<Array>} List of bookings in date range
 */
export const getBookingsByDateRange = async (startDate, endDate) => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  const bookings = mockTestDriveBookings.filter(b => {
    return b.date >= startDate && b.date <= endDate;
  });
  return Promise.resolve(bookings);
};

