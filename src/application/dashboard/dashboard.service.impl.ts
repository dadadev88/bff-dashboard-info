import { CryptoRepository } from "../../domain/crypto/crypto.repository";
import { WeatherRepository } from "../../domain/weather/weather.repository";
import { DashboardResponse } from "./dto/dashboard.response";
import { DashboardService } from "./dashboard.service";

export default class DashboardServiceImpl implements DashboardService {

  constructor(
    private weatherRepository: WeatherRepository,
    private cryptoRepository: CryptoRepository
  ) { }

  async getDashboard(city: string, cryptoName: string): Promise<DashboardResponse> {
    const weather = await this.weatherRepository.getWeatherByCity(city);
    const crypto = await this.cryptoRepository.getByName(cryptoName);

    return { weather, crypto };
  }
}