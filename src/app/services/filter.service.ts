// import { Injectable } from "@angular/core";
// import { environment } from "../../environments/environment";
// import CryptoJS from 'crypto-js';

// @Injectable({
//   providedIn: 'root'
// })
// export class FilterService {
//   // private encryptionKey = environment.FILTER_ENCRYPTION_KEY; // Change this to a strong key

//   // saveFilters(storageKey: string, filters: any, useSessionStorage = false) {
//   //   const storage = useSessionStorage ? sessionStorage : localStorage;
//   //   const encryptedData = CryptoJS.AES.encrypt(JSON.stringify(filters), this.encryptionKey).toString();
//   //   storage.setItem(storageKey, encryptedData);
//   // }

//   // loadFilters<T>(storageKey: string, defaultFilters: T, useSessionStorage = false): T {
//   //   const storage = useSessionStorage ? sessionStorage : localStorage;
//   //   const encryptedData = storage.getItem(storageKey);

//   //   if (encryptedData) {
//   //     try {
//   //       const bytes = CryptoJS.AES.decrypt(encryptedData, this.encryptionKey);
//   //       const decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
//   //       return decryptedData as T;

//   //     } catch (error) {
//   //       console.error('Error decrypting filters:', error);
//   //       return defaultFilters; // Fallback to default if decryption fails
//   //     }
//   //   }
//   //   return defaultFilters;
//   // }
// }
