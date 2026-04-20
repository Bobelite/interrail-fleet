import { Profile, Report, Vehicle } from './types';

export const demoProfile: Profile = {
  id: 'demo-user',
  full_name: 'Admin',
  role: 'admin'
};

export const demoVehicles: Vehicle[] = [
  {
    id: 'v1',
    equipment_name: 'Service Truck',
    unit_number: '17',
    current_mileage: 82450,
    current_hours: null,
    next_oil_change: 85000,
    active: true
  },
  {
    id: 'v2',
    equipment_name: 'Skid Steer',
    unit_number: '204',
    current_mileage: null,
    current_hours: 1420,
    next_oil_change: null,
    active: true
  },
  {
    id: 'v3',
    equipment_name: 'Excavator',
    unit_number: '311',
    current_mileage: null,
    current_hours: 3820,
    next_oil_change: null,
    active: true
  }
];

export const demoReports: Report[] = [
  {
    id: 'r1',
    vehicle_id: 'v1',
    title: 'Hydraulic leak on left rear',
    type: 'Repair',
    status: 'Open',
    description: 'Leak under rear axle after running for 20 minutes.',
    submitted_by_name: 'Evan',
    submitted_at: '2026-04-18',
    closed_at: null,
    mileage: 82450,
    hours: null,
    photo_url: null,
    closing_notes: null
  },
  {
    id: 'r2',
    vehicle_id: 'v1',
    title: 'Oil change due soon',
    type: 'Service',
    status: 'In Progress',
    description: 'Sticker says due this week.',
    submitted_by_name: 'Troy',
    submitted_at: '2026-04-16',
    closed_at: null,
    mileage: 82390,
    hours: null,
    photo_url: null,
    closing_notes: null
  },
  {
    id: 'r3',
    vehicle_id: 'v2',
    title: 'Seat torn',
    type: 'Note',
    status: 'Closed',
    description: 'Seat cover is torn but machine still usable.',
    submitted_by_name: 'Mason',
    submitted_at: '2026-03-28',
    closed_at: '2026-04-02',
    mileage: null,
    hours: 1411,
    photo_url: null,
    closing_notes: 'Closed for now. Cosmetic only.'
  }
];
