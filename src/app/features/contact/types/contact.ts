import { Address } from '../../address/types/address';

export interface Contact {
  firstName: string;
  lastName: string;
  address: Address;
  phone: string;
  email: string;
}
