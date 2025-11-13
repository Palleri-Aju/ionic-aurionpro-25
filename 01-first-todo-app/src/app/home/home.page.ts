import { Component, ViewChild } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonAccordionGroup, IonAccordion, IonItem, IonLabel, IonButton } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import * as icons from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone:true,
  imports: [ IonAccordionGroup, IonAccordion, IonItem, IonLabel, IonButton, IonHeader, IonToolbar, IonTitle, IonContent],
})
export class HomePage {
  @ViewChild('accordionGroup', { static: true }) accordionGroup!: IonAccordionGroup;

  constructor() {
    addIcons({ ...icons });
  }

  toggleAccordion = () => {
    const nativeEl = this.accordionGroup;
    if (nativeEl.value === 'second') {
      nativeEl.value = undefined;
    } else {
      nativeEl.value = 'second';
    }
  };
}
