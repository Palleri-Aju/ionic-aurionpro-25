import { Component, inject } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';
import { logLC } from '../../../core/utils/lifecycle-logger';

@Component({
  standalone: true,
  selector: 'app-tab1',
  imports: [IonicModule, RouterModule],
  templateUrl: './tab1.page.html',
})
export class Tab1Page {
  private router = inject(Router);

  constructor() { logLC('Tab1', 'constructor'); }
  ngOnInit()   { logLC('Tab1', 'ngOnInit'); }
  ngOnDestroy(){ logLC('Tab1', 'ngOnDestroy'); }
  ionViewWillEnter() { logLC('Tab1', 'ionViewWillEnter'); }
  ionViewDidEnter()  { logLC('Tab1', 'ionViewDidEnter'); }
  ionViewWillLeave() { logLC('Tab1', 'ionViewWillLeave'); }
  ionViewDidLeave()  { logLC('Tab1', 'ionViewDidLeave'); }

  openDetails() {
    this.router.navigate(['/details', 99], { state: { from: 'tab1' } });
  }
}
