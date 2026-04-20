export type Role = 'admin' | 'mechanic' | 'employee';
export type ReportStatus = 'Open' | 'In Progress' | 'Closed';
export type ReportType = 'Service' | 'Repair' | 'Note';

export type Vehicle = {
  id: string;
  equipment_name: string;
  unit_number: string;
  current_mileage: number | null;
  current_hours: number | null;
  next_oil_change: number | null;
  active: boolean;
};

export type Report = {
  id: string;
  vehicle_id: string;
  title: string;
  type: ReportType;
  status: ReportStatus;
  description: string;
  submitted_by_name: string;
  submitted_at: string;
  closed_at: string | null;
  mileage: number | null;
  hours: number | null;
  photo_url: string | null;
  closing_notes: string | null;
};

export type Profile = {
  id: string;
  full_name: string;
  role: Role;
};
