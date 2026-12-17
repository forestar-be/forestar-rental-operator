export interface MachineRentalAddon {
  addonName: string;
  price: number;
  category: string;
  price_type: string;
  quantity: number;
}

export interface MachineRental {
  id: string;
  machineRentedId: string;
  rentalDate: string | null;
  returnDate: string | null;
  clientFirstName: string;
  clientLastName: string;
  clientEmail: string;
  clientPhone: string;
  clientAddress: string;
  clientPostal: string;
  clientCity: string;
  /** Fiche client reliée (FORESTAR-248) ; son numéro s'imprime sur le contrat (FORESTAR-249). */
  clientId?: number | null;
  status: 'PENDING_APPROVAL' | 'PAYMENT_PENDING' | 'PAID' | 'CANCELLED';
  paymentAmount?: number | null;
  paymentDueAt?: Date | null;
  cancellationDueAt?: Date | null;
  structuredCommunication?: string | null;
  paidAt?: Date | null;
  cancelledAt?: Date | null;
  guests: string[];
  with_shipping: boolean;
  depositToPay: boolean;
  finalTermsPdfId?: string;
  createdAt: Date;
  addons?: MachineRentalAddon[];
}

export interface MachineRentalWithMachineRented extends MachineRental {
  machineRented: MachineRentedWithoutRental;
  totalPrice?: number;
}

export type MachineRentalToCreate = Omit<
  MachineRental,
  | 'id'
  | 'machineRentedId'
  | 'status'
  | 'paymentAmount'
  | 'paymentDueAt'
  | 'cancellationDueAt'
  | 'structuredCommunication'
  | 'paidAt'
  | 'cancelledAt'
>;

export interface MaintenanceHistory {
  id?: string;
  performedAt: Date;
  notes: string;
}

export interface MachineRented {
  id: string;
  name: string;
  maintenance_type: 'BY_DAY' | 'BY_NB_RENTAL';
  nb_day_before_maintenance: number | null;
  nb_rental_before_maintenance: number | null;
  last_maintenance_date: Date | null;
  next_maintenance: Date | null;
  machineRentals: MachineRental[];
  price_per_day: number;
  guests: string[];
  parts: MachineRentedPart[];
  maintenanceHistories: MaintenanceHistory[];
  deposit: number;
  forbiddenRentalDays: string[];
  operatingHours: number | null;
  fuelLevel: number | null;
  lastMeasurementUpdate: Date | null;
  lastMeasurementUser: string | null;
}

export type MachineRentedWithoutRental = Omit<MachineRented, 'machineRentals'>;

export interface MachineRentedWithImage extends MachineRented {
  imageUrl: string;
}

export type MachineRentedSimpleWithImage = Omit<
  MachineRentedWithImage,
  'machineRentals' | 'maintenanceHistories' | 'parts'
>;

export type MachineRentedCreated = Omit<
  MachineRented,
  | 'id'
  | 'next_maintenance'
  | 'machineRentals'
  | 'last_maintenance_date'
  | 'maintenanceHistories'
  | 'parts'
  | 'forbiddenRentalDays'
>;

export type MachineRentedUpdatedData = Partial<MachineRented>;

export interface MachineRentedPart {
  partName: string;
}

export interface ConfigElement {
  key: string;
  value: string;
}

export enum RentalTermType {
  TITLE = 'TITLE',
  SUBTITLE = 'SUBTITLE',
  SUBTITLE2 = 'SUBTITLE2',
  PARAGRAPH = 'PARAGRAPH',
}

export interface RentalTerm {
  id: number;
  content: string;
  type: RentalTermType;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}
