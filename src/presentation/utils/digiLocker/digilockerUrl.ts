// digilockerUrl.ts
import {encryptAES} from './digilockerCrypto';

const DIGILOCKER_BASE_URL =
  'https://bpilmobile.bergerindia.com/mccapis/digilocker.html';

export const buildDigilockerUrl = (userDetails: any) => {
  /**
   * 🔹 ALL DATA IS COMING FROM userDetails
   * 🔹 NO params confusion
   */

  const q = {
    customer_id: userDetails?.default_dlr_code || '', // Painter GUID
    customer_name: userDetails?.default_dlr_name || '', // Painter Name
    customer_type: 'Dealer',
    aadhar_validation_yn: 'Y',
    app_name: 'BERGERSHAKTI',

    // Logged-in user identifier
    user_id: userDetails?.UserId || '',
  };

  const secretKey = 'PrnDrb7cNpYZNaV9';

  const encryptedData = encryptAES(JSON.stringify(q), secretKey);
  console.log('this is encryData', encryptedData);

  const query = `q=${encodeURIComponent(encryptedData)}`;
  console.log('this is query', query);

  return {
    digilockerUrl: `${DIGILOCKER_BASE_URL}?${query}`,
    raw: q,
    encryptedData,
  };
};
