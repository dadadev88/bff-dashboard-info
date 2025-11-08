import { CryptoRepository } from "../../domain/crypto/crypto.repository";
import { Crypto } from "../../domain/crypto/crypto.entity";
import { CryptoMapper } from "../../application/crypto/crypto.mapper";
import { CryptoInstrumentResponse } from "../../application/crypto/http/crypto-instrument-response";

export class CryptoRepositoryImpl implements CryptoRepository {

  async getByName(name: string): Promise<Crypto | null> {
    try {
      const instrument = `${name.toUpperCase()}-USD`;
      const queryStr = `market=coinbase&instruments=${instrument}`;
      const url = `${process.env.CRYPTO_API_URL}/latest/tick?${queryStr}`;
      const response = await fetch(url);
      const data = await response.json() as CryptoInstrumentResponse;
      return CryptoMapper.toDomain(data.Data[instrument]);
    } catch (error) {
      console.error(error);
      return null;
    }
  }

}
