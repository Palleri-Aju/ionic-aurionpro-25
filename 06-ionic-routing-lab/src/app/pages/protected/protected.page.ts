import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { logLC } from '../../core/utils/lifecycle-logger';

@Component({
  standalone: true,
  selector: 'app-protected',
  imports: [IonicModule, RouterModule],
  templateUrl: './protected.page.html',
})
export class ProtectedPage {
  constructor() { logLC('Protected', 'constructor'); }
  ngOnInit()   { logLC('Protected', 'ngOnInit'); }
  ngOnDestroy(){ logLC('Protected', 'ngOnDestroy'); }
  ionViewWillEnter() { logLC('Protected', 'ionViewWillEnter'); }
  ionViewDidEnter()  { logLC('Protected', 'ionViewDidEnter'); }
  ionViewWillLeave() { logLC('Protected', 'ionViewWillLeave'); }
  ionViewDidLeave()  { logLC('Protected', 'ionViewDidLeave'); }
}
