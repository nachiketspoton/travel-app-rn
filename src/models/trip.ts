
import { Destination } from './destination';

export interface Trip {
  id: string;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  destinations: Destination[];
}
