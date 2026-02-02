import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

type PinRecord = {
  saltB64: string;
  hashB64: string;
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly pinKey = 'pin_record_v1';
  private loggedIn = false;

  
  isLoggedIn(): boolean {
    return this.loggedIn;
  }

  logout() {
    this.loggedIn = false;
  }

  async hasPin(): Promise<boolean> {
    const { value } = await Preferences.get({ key: this.pinKey });
    return !!value;
  }

  async registerPin(pin: string): Promise<void> {
    const normalized = this.normalizePin(pin);
    if (!this.isValidPin(normalized)) {
      throw new Error('PIN musí mít 4 až 6 číslic.');
    }

    const salt = crypto.getRandomValues(new Uint8Array(16));
    const hash = await this.hashPin(normalized, salt);

    const record: PinRecord = {
      saltB64: this.toBase64(salt),
      hashB64: this.toBase64(hash),
    };

    await Preferences.set({ key: this.pinKey, value: JSON.stringify(record) });
    this.loggedIn = true;
  }

  async login(pin: string): Promise<boolean> {
    const normalized = this.normalizePin(pin);
    const record = await this.getRecord();
    if (!record) return false;

    const salt = this.fromBase64(record.saltB64);
    const storedHash = record.hashB64;

    const computedHash = await this.hashPin(normalized, salt);
    const computedB64 = this.toBase64(computedHash);

    const ok = this.timingSafeEqual(storedHash, computedB64);
    this.loggedIn = ok;
    return ok;
  }

  async changePin(oldPin: string, newPin: string): Promise<boolean> {
    const ok = await this.login(oldPin);
    if (!ok) return false;

    
    await this.registerPin(newPin);
    return true;
  }

 

  private async getRecord(): Promise<PinRecord | null> {
    const { value } = await Preferences.get({ key: this.pinKey });
    if (!value) return null;
    try {
      return JSON.parse(value) as PinRecord;
    } catch {
      return null;
    }
  }

  private normalizePin(pin: string): string {
    return (pin ?? '').trim();
  }

  private isValidPin(pin: string): boolean {
    return /^[0-9]{4,6}$/.test(pin);
  }

  private async hashPin(pin: string, salt: Uint8Array): Promise<Uint8Array> {
    
    const pinBytes = new TextEncoder().encode(pin);
    const data = new Uint8Array(salt.length + pinBytes.length);
    data.set(salt, 0);
    data.set(pinBytes, salt.length);

    const digest = await crypto.subtle.digest('SHA-256', data);
    return new Uint8Array(digest);
  }

  private toBase64(bytes: Uint8Array): string {
    let bin = '';
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin);
  }

  private fromBase64(b64: string): Uint8Array {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  
  private timingSafeEqual(a: string, b: string): boolean {
    if (a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return diff === 0;
  }
}
