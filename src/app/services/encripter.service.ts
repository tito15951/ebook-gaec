import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';

@Injectable({
    providedIn: 'root'
  })
export class EncripterService {

  private secretKey: string = 'v6BxKuDoLon9vG8E5sfH29BAzaP3CkQSs1qNBav16Wk';
  private readonly storageKey = 'progreso-ebook-v1';

  saveObject(data: any): void {
    const jsonString = JSON.stringify(data);
    const encryptedData = CryptoJS.AES.encrypt(jsonString, this.secretKey).toString();
    localStorage.setItem(this.storageKey, encryptedData);
  }

  getObject(): any {
    const encryptedData = localStorage.getItem(this.storageKey);
    if (encryptedData) {
      try {
        const bytes = CryptoJS.AES.decrypt(encryptedData, this.secretKey);
        const decryptedData = bytes.toString(CryptoJS.enc.Utf8);
        return JSON.parse(decryptedData);
      } catch {
        localStorage.removeItem(this.storageKey);
      }
    }
    return null;
  }

  deleteObject(){
    localStorage.removeItem(this.storageKey);
  }
}
