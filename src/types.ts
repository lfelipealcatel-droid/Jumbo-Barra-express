import { Type } from "@google/genai";

export interface Pier {
  id: string;
  name: string;
  type: 'origin' | 'destination';
  location: string;
}

export interface Ticket {
  id: string;
  code: string;
  origin: string;
  destination: string;
  date: string;
  time: string;
  passengers: number;
  type: 'mensalista' | 'avulso';
  status: 'confirmado' | 'check-in' | 'embarque' | 'expirado';
}

export const ORIGIN_PIERS: Pier[] = [
  { id: '1', name: 'Arroio Pavuna', type: 'origin', location: 'Barra Olímpica' },
  { id: '2', name: 'Vila Militar', type: 'origin', location: 'Barra Olímpica' },
  { id: '3', name: 'Parque Olímpico', type: 'origin', location: 'Barra Olímpica' },
  { id: '4', name: 'Salvador Allende', type: 'origin', location: 'Barra Olímpica' },
];

export const DESTINATION_PIERS: Pier[] = [
  { id: '5', name: 'Píer Praia Barra (Posto 2)', type: 'destination', location: 'Praia da Barra' },
  { id: '6', name: 'Píer Praia Pepê', type: 'destination', location: 'Praia da Barra' },
  { id: '7', name: 'Píer Jardim Oceânico', type: 'destination', location: 'Praia da Barra' },
];

export const TIME_SLOTS = [
  '07:00', '08:00', '09:00', '10:00', '11:00', '12:00',
  '14:00', '15:00', '16:00', '17:00', '18:00', '20:00'
];
