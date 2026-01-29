
export interface KPIData {
  label: string;
  value: string | number;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: string;
  color: string;
}

export interface Prediction {
  time: string;
  predictedCount: number;
  confidence: number;
  status: 'low' | 'moderate' | 'high' | 'critical';
}

export interface Alert {
  id: string;
  type: 'congestion' | 'parking' | 'weather' | 'entry';
  severity: 'low' | 'medium' | 'high';
  message: string;
  timestamp: string;
  recommendation: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  status: 'Success' | 'Pending' | 'Warning';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
