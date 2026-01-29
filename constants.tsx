
import React from 'react';
import { Users, Car, Zap, ShieldAlert, CloudSun, MapPin, ParkingCircle, Ban, ArrowRightLeft } from 'lucide-react';
import { KPIData, Prediction, Alert, ActivityLog } from './types';

export const INITIAL_KPIS: KPIData[] = [
  { label: 'Current Tourists', value: 12458, change: '+5.2%', trend: 'up', icon: 'Users', color: 'text-blue-400' },
  { label: 'Vehicle Count', value: 3820, change: '+12%', trend: 'up', icon: 'Car', color: 'text-cyan-400' },
  { label: 'Capacity Usage', value: '74%', change: '-2.1%', trend: 'down', icon: 'Zap', color: 'text-emerald-400' },
  { label: 'Risk Level', value: 'Moderate', change: 'Stable', trend: 'neutral', icon: 'ShieldAlert', color: 'text-amber-400' },
  { label: 'Weather (Ooty)', value: '18°C', change: 'Mist', trend: 'neutral', icon: 'CloudSun', color: 'text-indigo-400' },
];

export const MOCK_PREDICTIONS: Prediction[] = [
  { time: '14:00', predictedCount: 14200, confidence: 92, status: 'moderate' },
  { time: '15:00', predictedCount: 16800, confidence: 88, status: 'high' },
  { time: '16:00', predictedCount: 13500, confidence: 85, status: 'moderate' },
  { time: '17:00', predictedCount: 11200, confidence: 82, status: 'low' },
];

export const MOCK_ALERTS: Alert[] = [
  {
    id: '1',
    type: 'congestion',
    severity: 'high',
    message: 'Gridlock detected at Ooty Lake entry gate.',
    timestamp: '13:45',
    recommendation: 'Reduce entry permit issuance by 30% for the next 60 minutes.',
  },
  {
    id: '2',
    type: 'parking',
    severity: 'medium',
    message: 'Charring Cross parking reaching 95% capacity.',
    timestamp: '13:52',
    recommendation: 'Redirect incoming traffic to Botanical Garden overflow lot.',
  },
  {
    id: '3',
    type: 'entry',
    severity: 'low',
    message: 'Entry overload at Gudalur checkpost.',
    timestamp: '13:58',
    recommendation: 'Activate Buffer Zone 2 staging area.',
  },
];

export const MOCK_LOGS: ActivityLog[] = [
  { id: '101', timestamp: '13:30', action: 'Entry reduction -20% applied', user: 'AI_SYSTEM', status: 'Success' },
  { id: '102', timestamp: '13:15', action: 'Route B diversion active', user: 'ADMIN_KUMAR', status: 'Success' },
  { id: '103', timestamp: '12:45', action: 'Parking Lot C opened', user: 'AI_SYSTEM', status: 'Success' },
  { id: '104', timestamp: '12:10', action: 'Weather warning broadcasted', user: 'ADMIN_PRIYA', status: 'Warning' },
];

export const MAP_ZONES = [
  { 
    name: 'Ooty Central', 
    coords: [11.41, 76.70], 
    vehicleCount: 1850, 
    capacity: 2000, 
    level: 'high',
    weather: { temp: '18°C', condition: 'Mist', wind: '12 km/h', humidity: '85%', precip: '10%' }
  },
  { 
    name: 'Coonoor', 
    coords: [11.35, 76.79], 
    vehicleCount: 920, 
    capacity: 1500, 
    level: 'moderate',
    weather: { temp: '20°C', condition: 'Cloudy', wind: '8 km/h', humidity: '70%', precip: '5%' }
  },
  { 
    name: 'Kotagiri', 
    coords: [11.43, 76.88], 
    vehicleCount: 450, 
    capacity: 1200, 
    level: 'low',
    weather: { temp: '22°C', condition: 'Clear', wind: '5 km/h', humidity: '55%', precip: '0%' }
  },
  { 
    name: 'Gudalur', 
    coords: [11.50, 76.49], 
    vehicleCount: 600, 
    capacity: 1000, 
    level: 'moderate',
    weather: { temp: '19°C', condition: 'Rain', wind: '15 km/h', humidity: '90%', precip: '60%' }
  },
];

export const MAP_POINTS = [
  { id: 'g1', type: 'gate', name: 'Lake Entry Gate', status: 'Active', detail: '45 veh/min', coords: [11.408, 76.690], color: 'text-blue-400' },
  { id: 'g2', type: 'gate', name: 'Gudalur Checkpost', status: 'Active', detail: 'Check: 2.1m', coords: [11.500, 76.495], color: 'text-blue-400' },
  { id: 'p1', type: 'parking', name: 'Charring Cross PK', status: 'Critical', detail: '88% Occupied', coords: [11.412, 76.703], color: 'text-amber-400' },
  { id: 'p2', type: 'parking', name: 'Botanical Garden', status: 'Normal', detail: '42% Occupied', coords: [11.418, 76.711], color: 'text-emerald-400' },
];

export const ICON_MAP: Record<string, any> = {
  Users: Users,
  Car: Car,
  Zap: Zap,
  ShieldAlert: ShieldAlert,
  CloudSun: CloudSun,
  MapPin: MapPin,
  ParkingCircle: ParkingCircle,
  Ban: Ban,
  ArrowRightLeft: ArrowRightLeft
};
