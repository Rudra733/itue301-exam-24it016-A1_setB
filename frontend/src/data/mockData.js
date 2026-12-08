export const ALLOWED_TIME_SLOTS = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
];

export const MOCK_DOCTORS = [
  {
    _id: 'doc-1',
    name: 'Dr. Aarav Mehta',
    specialization: 'Cardiology',
    consultationFee: 500,
    isAvailable: true,
  },
  {
    _id: 'doc-2',
    name: 'Dr. Priya Sharma',
    specialization: 'Dermatology',
    consultationFee: 600,
    isAvailable: true,
  },
  {
    _id: 'doc-3',
    name: 'Dr. Vikram Patel',
    specialization: 'Orthopedics',
    consultationFee: 750,
    isAvailable: true,
  },
  {
    _id: 'doc-4',
    name: 'Dr. Neha Joshi',
    specialization: 'Pediatrics',
    consultationFee: 450,
    isAvailable: true,
  },
];

export const INITIAL_APPOINTMENTS = [
  {
    appointmentNo: 'MS-1001',
    doctorName: 'Dr. Aarav Mehta',
    date: '2026-12-10',
    timeSlot: '09:30',
    visitType: 'video',
    status: 'booked',
    fee: 400,
  },
  {
    appointmentNo: 'MS-1002',
    doctorName: 'Dr. Priya Sharma',
    date: '2026-12-11',
    timeSlot: '10:30',
    visitType: 'in-person',
    status: 'checked-in',
    fee: 600,
  },
  {
    appointmentNo: 'MS-1003',
    doctorName: 'Dr. Vikram Patel',
    date: '2026-12-12',
    timeSlot: '11:00',
    visitType: 'in-person',
    status: 'in-consultation',
    fee: 750,
  },
  {
    appointmentNo: 'MS-1004',
    doctorName: 'Dr. Neha Joshi',
    date: '2026-12-09',
    timeSlot: '12:00',
    visitType: 'video',
    status: 'completed',
    fee: 360,
  },
  {
    appointmentNo: 'MS-1005',
    doctorName: 'Dr. Aarav Mehta',
    date: '2026-12-08',
    timeSlot: '09:00',
    visitType: 'in-person',
    status: 'cancelled',
    fee: 500,
  },
];

const APPOINTMENTS_KEY = 'medislot_appointments';

export function loadAppointments() {
  try {
    const raw = localStorage.getItem(APPOINTMENTS_KEY);
    return raw ? JSON.parse(raw) : INITIAL_APPOINTMENTS;
  } catch {
    return INITIAL_APPOINTMENTS;
  }
}

export function saveAppointments(list) {
  localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(list));
}
