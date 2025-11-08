import { Crypto } from "../../domain/crypto/crypto.entity";
import { InstrumentData } from "./http/crypto-instrument-response";

export class CryptoMapper {
  static toDomain(weather: InstrumentData): Crypto {
    return {
      id: weather.INSTRUMENT,
      name: weather.BASE,
      symbol: weather.QUOTE,
      price: Number(weather.PRICE.toFixed(2)),
      marketCap: Number(weather.LIFETIME_VOLUME.toFixed(2)),
      change24h: Number(weather.LIFETIME_CHANGE_PERCENTAGE.toFixed(2))
    };
  }
}
