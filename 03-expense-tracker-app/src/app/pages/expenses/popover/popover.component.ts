import { Component, inject, OnInit } from '@angular/core';
import { PopoverController, IonList, IonItem, IonIcon, IonLabel } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { calendarOutline, funnelOutline, globeOutline, timeOutline, todayOutline } from 'ionicons/icons';

export type ExpenseFilter = 'all' | 'today' | 'week' | 'month' | 'older';

@Component({
  selector: 'app-popover',
  templateUrl: './popover.component.html',
  standalone:true,
  styleUrls: ['./popover.component.scss'],
  imports: [IonList, IonItem, IonIcon, IonLabel],
})
export class PopoverComponent {

  private popoverCtrl= inject(PopoverController);

 constructor() {
    addIcons({ funnelOutline, todayOutline, calendarOutline, timeOutline, globeOutline });
  }
  
  select(filter: ExpenseFilter) {
    this.popoverCtrl.dismiss({ filter }, 'confirm');
  }

}
