import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import{ addIcons } from 'ionicons';
import { homeOutline, library, playCircle, pricetagOutline, radio, search, settings, settingsOutline, walletOutline} from 'ionicons/icons';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonTabs, IonTabBar, IonTabButton, IonIcon } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: true,
  imports: [ RouterLink,CommonModule, FormsModule, IonTabs, IonTabBar, IonTabButton, IonIcon]
})
export class TabsPage implements OnInit {

  constructor() { 
    addIcons({homeOutline,walletOutline,pricetagOutline,settingsOutline})
  }

  ngOnInit() {
  }

}
