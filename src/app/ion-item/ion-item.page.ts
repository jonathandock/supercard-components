import { Component } from '@angular/core';
import {
  IonHeader,
  IonTitle,
  IonContent,
  IonItemDivider,
  IonToolbar,
  IonButtons,
  IonBackButton,
} from '@ionic/angular/standalone';
import { CoopchSectionTitle } from '../components/coopch-section-title/coopch-section-title.component';

@Component({
  selector: 'app-ion-item',
  templateUrl: './ion-item.page.html',
  styleUrl: './ion-item.page.scss',
  imports: [
    IonItemDivider,
    IonContent,
    IonTitle,
    IonHeader,
    CoopchSectionTitle,
    IonToolbar,
    IonButtons,
    IonBackButton,
  ],
})
export class IonItemPage {}
