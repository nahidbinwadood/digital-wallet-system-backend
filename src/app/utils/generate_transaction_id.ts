import { randomBytes } from 'crypto';

export const generateTransactionId = (id: string) => {
  return `TXID_${id.slice(0, 9)}${randomBytes(8).toString('hex')}`;
};
