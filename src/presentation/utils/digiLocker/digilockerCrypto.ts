// src/utils/crypto/digilockerCrypto.ts

// import CryptoJS from 'crypto-js';
import CryptoJS from 'crypto-js';

export const encryptAES = (plainText: string, password: string) => {
  try {
    return CryptoJS.AES.encrypt(plainText, password).toString();
  } catch (error) {
    const originalRandom = CryptoJS.lib.WordArray.random;
    try {
      // Fallback: use Math.random-based entropy if native crypto is unavailable.
      CryptoJS.lib.WordArray.random = (nBytes: number) => {
        const words = [];
        for (let i = 0; i < nBytes; i += 4) {
          words.push((Math.random() * 0x100000000) | 0);
        }
        return CryptoJS.lib.WordArray.create(words, nBytes);
      };
      return CryptoJS.AES.encrypt(plainText, password).toString();
    } finally {
      CryptoJS.lib.WordArray.random = originalRandom;
    }
  }
};

export const decryptAES = (cipherText: string, password: string) => {
  const bytes = CryptoJS.AES.decrypt(cipherText, password);
  return bytes.toString(CryptoJS.enc.Utf8);
};
