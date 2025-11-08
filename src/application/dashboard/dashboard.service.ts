import { DashboardResponse } from "./dto/dashboard.response";

export interface DashboardService {
  getDashboard(city: string, crypto: string): Promise<DashboardResponse>;
}