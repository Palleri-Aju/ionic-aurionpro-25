import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { logLC } from '../../../core/utils/lifecycle-logger';

@Component({
  standalone: true,
  selector: 'app-tab2',
  imports: [IonicModule, RouterModule],
  templateUrl: './tab2.page.html',
})
export class Tab2Page {
  constructor() { logLC('Tab2', 'constructor'); }
  ngOnInit()   { logLC('Tab2', 'ngOnInit'); }
  ngOnDestroy(){ logLC('Tab2', 'ngOnDestroy'); }
  ionViewWillEnter() { logLC('Tab2', 'ionViewWillEnter'); }
  ionViewDidEnter()  { logLC('Tab2', 'ionViewDidEnter'); }
  ionViewWillLeave() { logLC('Tab2', 'ionViewWillLeave'); }
  ionViewDidLeave()  { logLC('Tab2', 'ionViewDidLeave'); }
}
