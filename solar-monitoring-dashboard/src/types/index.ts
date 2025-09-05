// Solar panel and monitoring system types
export interface SolarPanel {
  id: string;
  name: string;
  capacity: number; // in watts
  location: {
    latitude: number;
    longitude: number;
  };
  installationDate: Date;
  status: 'active' | 'maintenance' | 'offline';
}

export interface EnergyData {
  id: string;
  panelId: string;
  timestamp: Date;
  powerOutput: number; // current power in watts
  voltage: number;
  current: number;
  temperature: number; // panel temperature in celsius
  efficiency: number; // percentage
}

export interface WeatherData {
  timestamp: Date;
  temperature: number; // ambient temperature in celsius
  humidity: number; // percentage
  irradiance: number; // solar irradiance in W/m²
  windSpeed: number; // in m/s
  cloudCover: number; // percentage
}

export interface DashboardMetrics {
  totalPanels: number;
  activePanels: number;
  totalCapacity: number;
  currentOutput: number;
  dailyGeneration: number;
  monthlyGeneration: number;
  efficiency: number;
  co2Saved: number; // in kg
}