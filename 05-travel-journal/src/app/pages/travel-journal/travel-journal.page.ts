import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonIcon,
  IonItem,
  IonLabel,
  IonTextarea,
  IonList,
  IonThumbnail,
  IonImg,
  IonText,
  IonBadge,
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { camera, shareSocial, locate, trash } from 'ionicons/icons';

import { TravelJournalService } from '../../services/travel-journal.service';
import { TravelEntry } from '../../models/travel-entry.model';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-travel-journal',
  templateUrl: './travel-journal.page.html',
  styleUrls: ['./travel-journal.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonIcon,
    IonItem,
    IonLabel,
    IonTextarea,
    IonList,
    IonThumbnail,
    IonImg,
    IonText,
    IonBadge,
  ],
})
export class TravelJournalPage implements OnInit, OnDestroy {
  readonly vm = inject(TravelJournalService);

  constructor() {
    addIcons({ camera, shareSocial, locate, trash });
  }

  async ngOnInit() {
    await this.vm.init();
  }

  async ngOnDestroy() {
    await this.vm.destroy();
  }

  trackById(_index: number, item: TravelEntry) {
    return item.id;
  }
}
