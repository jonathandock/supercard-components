import { Component, signal } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonLabel,
  IonItem,
  IonItemDivider,
} from '@ionic/angular/standalone';
import { CoopchSectionTitle } from '../components/coopch-section-title/coopch-section-title.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonLabel,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItemDivider,
    IonList,
    CoopchSectionTitle,
    IonItem,
    RouterLink,
  ],
})
export class HomePage {
  constructor() {}
}
