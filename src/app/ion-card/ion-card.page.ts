import { Component, input } from '@angular/core';
import {
  IonBackButton,
  IonHeader,
  IonTitle,
  IonContent,
  IonItemDivider,
  IonToolbar,
  IonButtons,
  IonList,
  IonListHeader,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonIcon,
  IonCard,
} from '@ionic/angular/standalone';
import { CoopchBanner } from '../components/coopch-banner/coopch-banner.component';
import { CoopchCard } from '../components/coopch-card/coopch-card.component';

@Component({
  selector: 'app-card',
  templateUrl: './ion-card.page.html',
  styleUrl: './ion-card.page.scss',
  imports: [
    IonCard,
    IonButtons,
    IonToolbar,
    IonContent,
    IonTitle,
    IonHeader,
    IonBackButton,
    CoopchBanner,
    CoopchCard,
    IonCardContent,
    IonButton,
    IonIcon,
  ],
})
export class IonCardPage {}
