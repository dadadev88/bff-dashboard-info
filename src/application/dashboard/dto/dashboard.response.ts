import { Weather } from "../../../domain/weather/weather.entity";
import { Crypto } from "../../../domain/crypto/crypto.entity";

export interface DashboardResponse {
  weather: Weather | null;
  crypto: Crypto | null;
}