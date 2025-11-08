import request from 'supertest';
import app from '../../index';
import { CryptoRepositoryImpl } from '../repositories/crypto.repository.impl';
import { WeatherRepositoryImpl } from '../repositories/weather.repository.impl';
import { Weather } from '../../domain/weather/weather.entity';
import { Crypto } from '../../domain/crypto/crypto.entity';

jest.mock('../repositories/crypto.repository.impl');
jest.mock('../repositories/weather.repository.impl');

const CryptoRepositoryImplMock = CryptoRepositoryImpl as jest.MockedClass<typeof CryptoRepositoryImpl>;
const WeatherRepositoryImplMock = WeatherRepositoryImpl as jest.MockedClass<typeof WeatherRepositoryImpl>;

describe('Dashboard Router', () => {
  beforeEach(() => {
    CryptoRepositoryImplMock.mockClear();
    WeatherRepositoryImplMock.mockClear();
  });

  it('should return dashboard data on valid request', async () => {
    const weatherMock: Weather = { city: 'Santiago', country: 'CL', temperature: 25, condition: 'Sunny', icon: 'icon_url', humidity: 50, windSpeed: 10, };
    const cryptoMock: Crypto = { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', price: 50000, marketCap: 1000000000, change24h: 5, };

    WeatherRepositoryImplMock.prototype.getWeatherByCity.mockResolvedValue(weatherMock);
    CryptoRepositoryImplMock.prototype.getByName.mockResolvedValue(cryptoMock);

    const response = await request(app)
      .get('/api/v1/dashboard?city=Santiago&crypto=btc');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      weather: weatherMock,
      crypto: cryptoMock,
    });
  });

  it('should return null when weather service fails', async () => {
    const cryptoMock: Crypto = { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', price: 50000, marketCap: 1000000000, change24h: 5, };

    WeatherRepositoryImplMock.prototype.getWeatherByCity.mockResolvedValue(null);
    CryptoRepositoryImplMock.prototype.getByName.mockResolvedValue(cryptoMock);

    const response = await request(app)
      .get('/api/v1/dashboard?city=Santiago&crypto=btc');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      weather: null,
      crypto: cryptoMock,
    });
  });

  it('should return 400 on missing city parameter', async () => {
    const response = await request(app)
      .get('/api/v1/dashboard?crypto=btc');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: ["Parametro ciudad es requerido"] });
  });

  it('should return 400 on missing crypto parameter', async () => {
    const response = await request(app)
      .get('/api/v1/dashboard?city=Santiago');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: ["Parametro crypto es requerido"] });
  });
});
