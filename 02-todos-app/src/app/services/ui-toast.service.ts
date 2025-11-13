import { inject, Injectable } from "@angular/core";
import { ToastController } from "@ionic/angular";

@Injectable({providedIn:'root'})
export class UIService{
    private toastCtrl = inject(ToastController);

    async toast(message:string,duration = 1500, color: 'success'|'primary'|'danger'| 'warning' | 'medium' ='success' ){
        const newToast = await this.toastCtrl.create({
            message,duration,position:'bottom',color});
        await newToast.present();
    }
}