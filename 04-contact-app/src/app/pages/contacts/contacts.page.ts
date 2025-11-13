import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonList,
  IonItem,
  IonLabel,
  IonAvatar,
  IonButtons,
  IonButton,
} from '@ionic/angular/standalone';
import { ContactService } from '../../core/services/contact.service';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  standalone: true,
  selector: 'app-contacts',
  templateUrl: './contacts.page.html',
  styleUrls: ['./contacts.page.scss'],
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonList,
    IonItem,
    IonLabel,
    IonAvatar,
    IonButtons,
    IonButton,
  ],
})
export class ContactsPage implements OnInit {
  private contactsService = inject(ContactService);
  private auth = inject(AuthService);

  contacts = this.contactsService.contacts;

  ngOnInit() {
    this.contactsService.load();
  }

  logout() {
    this.auth.logout();
  }
}
