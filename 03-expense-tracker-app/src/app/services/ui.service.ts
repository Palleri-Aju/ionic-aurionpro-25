import { Injectable, inject } from '@angular/core';
import { ToastController } from '@ionic/angular';

@Injectable({ providedIn: 'root' })
export class UiService {
  private toastCtrl = inject(ToastController);

  async toast(message: string, duration = 1400, color: 'success'|'primary'|'danger'|'warning'|'medium' = 'success') {
    const t = await this.toastCtrl.create({ message, duration, position: 'bottom', color });
    await t.present();
  }
}
