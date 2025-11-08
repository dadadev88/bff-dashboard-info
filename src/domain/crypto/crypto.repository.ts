import { Crypto } from './crypto.entity';

export interface CryptoRepository {
  getByName(name: string): Promise<Crypto | null>;
}
