import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { logLC } from '../../core/utils/lifecycle-logger';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [IonicModule, RouterModule],
  templateUrl: './home.page.html',
})
export class HomePage {
  constructor() { logLC('Home', 'constructor'); }
  ngOnInit()   { logLC('Home', 'ngOnInit'); }
  ngOnDestroy(){ logLC('Home', 'ngOnDestroy'); }

  ionViewWillEnter() { logLC('Home', 'ionViewWillEnter'); }
  ionViewDidEnter()  { logLC('Home', 'ionViewDidEnter'); }
  ionViewWillLeave() { logLC('Home', 'ionViewWillLeave'); }
  ionViewDidLeave()  { logLC('Home', 'ionViewDidLeave'); }
}
