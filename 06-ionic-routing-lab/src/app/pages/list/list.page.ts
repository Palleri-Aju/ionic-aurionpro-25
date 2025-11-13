import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { logLC } from '../../core/utils/lifecycle-logger';

@Component({
  standalone: true,
  selector: 'app-list',
  imports: [IonicModule, RouterModule, CommonModule],
  templateUrl: './list.page.html',
})
export class ListPage {
  items = [1,2,3,4,5];

  constructor() { logLC('List', 'constructor'); }
  ngOnInit()   { logLC('List', 'ngOnInit'); }
  ngOnDestroy(){ logLC('List', 'ngOnDestroy'); }

  ionViewWillEnter() { logLC('List', 'ionViewWillEnter'); }
  ionViewDidEnter()  { logLC('List', 'ionViewDidEnter'); }
  ionViewWillLeave() { logLC('List', 'ionViewWillLeave'); }
  ionViewDidLeave()  { logLC('List', 'ionViewDidLeave'); }
}
