import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { logLC } from '../../core/utils/lifecycle-logger';

@Component({
  standalone: true,
  selector: 'app-settings',
  imports: [IonicModule, RouterModule],
  templateUrl: './settings.page.html',
})
export class SettingsPage {
  constructor() { logLC('Settings', 'constructor'); }
  ngOnInit()   { logLC('Settings', 'ngOnInit'); }
  ngOnDestroy(){ logLC('Settings', 'ngOnDestroy'); }
  ionViewWillEnter() { logLC('Settings', 'ionViewWillEnter'); }
  ionViewDidEnter()  { logLC('Settings', 'ionViewDidEnter'); }
  ionViewWillLeave() { logLC('Settings', 'ionViewWillLeave'); }
  ionViewDidLeave()  { logLC('Settings', 'ionViewDidLeave'); }
}
