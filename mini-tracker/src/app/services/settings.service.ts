import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root',
})
export class SettingsService {
  private readonly nameKey = 'user_name';

  async getUserName(): Promise<string> {
    const { value } = await Preferences.get({ key: this.nameKey });
    return value ?? '';
  }

  async setUserName(name: string): Promise<void> {
    await Preferences.set({
      key: this.nameKey,
      value: (name ?? '').trim(),
    });
  }

  async clearUserName(): Promise<void> {
    await Preferences.remove({ key: this.nameKey });
  }
}
