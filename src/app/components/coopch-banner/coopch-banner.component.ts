import { Component } from '@angular/core';
import {
  IonCard,
  IonButton,
  IonIcon,
  IonCardContent,
} from '@ionic/angular/standalone';
import { CoopchCard } from '../coopch-card/coopch-card.component';

@Component({
  selector: 'coopch-banner',
  templateUrl: './coopch-banner.component.html',
  styleUrl: './coopch-banner.component.scss',
  imports: [IonCardContent, IonIcon, IonButton, IonCard, CoopchCard],
})
export class CoopchBanner {
  constructor() {}
}
