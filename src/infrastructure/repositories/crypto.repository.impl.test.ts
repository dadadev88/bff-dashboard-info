import { CryptoRepositoryImpl } from './crypto.repository.impl';
import { CryptoInstrumentResponse, InstrumentData } from '../../application/crypto/http/crypto-instrument-response';
import { Crypto } from '../../domain/crypto/crypto.entity';

describe('CryptoRepositoryImpl', () => {
  let repository: CryptoRepositoryImpl;

  beforeEach(() => {
    repository = new CryptoRepositoryImpl();
    jest.spyOn(global, 'fetch').mockClear();
  });

  it('should return a crypto entity on successful fetch', async () => {
    const mockInstrumentData: InstrumentData = {
      INSTRUMENT: 'BTC-USD',
      BASE: 'Bitcoin',
      QUOTE: 'USD',
      PRICE: 50000,
      LIFETIME_VOLUME: 1000000000,
      LIFETIME_CHANGE_PERCENTAGE: 5,
    } as InstrumentData;

    const mockApiResponse: CryptoInstrumentResponse = {
      Data: {
        'BTC-USD': mockInstrumentData,
      },
      Err: ''
    };

    const expectedCrypto: Crypto = {
      id: 'BTC-USD',
      name: 'Bitcoin',
      symbol: 'USD',
      price: 50000,
      marketCap: 1000000000,
      change24h: 5,
    };

    (fetch as jest.Mock).mockResolvedValue({
      json: jest.fn().mockResolvedValue(mockApiResponse),
    });

    const result = await repository.getByName('btc');

    expect(result).toEqual(expectedCrypto);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('should return null when fetch fails', async () => {
    (fetch as jest.Mock).mockRejectedValue(new Error('Network error'));

    const result = await repository.getByName('btc');

    expect(result).toBeNull();
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('should return null when api returns an error', async () => {
    const mockApiResponse = {
      Data: {},
      Err: 'Invalid instrument'
    };

    (fetch as jest.Mock).mockResolvedValue({
      json: jest.fn().mockResolvedValue(mockApiResponse),
    });

    const result = await repository.getByName('btc');

    expect(result).toBeNull();
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});
