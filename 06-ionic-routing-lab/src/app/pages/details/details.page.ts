import { Component, inject } from '@angular/core';
import { IonicModule, NavController } from '@ionic/angular';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { logLC } from '../../core/utils/lifecycle-logger';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-details',
  imports: [IonicModule, RouterModule, CommonModule],
  templateUrl: './details.page.html',
})
export class DetailsPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private nav = inject(NavController);

  id = this.route.snapshot.paramMap.get('id');
  fromState = history.state?.from ?? '(none)';

  constructor() { logLC('Details', 'constructor'); }
  ngOnInit()   { logLC('Details', 'ngOnInit'); }
  ngOnDestroy(){ logLC('Details', 'ngOnDestroy'); }

  ionViewWillEnter() { logLC('Details', 'ionViewWillEnter'); }
  ionViewDidEnter()  { logLC('Details', 'ionViewDidEnter'); }
  ionViewWillLeave() { logLC('Details', 'ionViewWillLeave'); }
  ionViewDidLeave()  { logLC('Details', 'ionViewDidLeave'); }

  goBack() {
  if (history.length > 1) {
    this.nav.back();
  } else {
    this.router.navigateByUrl('/list', { replaceUrl: true });
  }
}
}
