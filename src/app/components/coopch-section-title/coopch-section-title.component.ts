import { Component, input } from '@angular/core';
import {
  IonItem,
  IonLabel,
  IonButton,
  IonChip,
  IonIcon,
  IonText,
} from '@ionic/angular/standalone';

@Component({
  selector: 'coopch-section-title',
  templateUrl: './coopch-section-title.component.html',
  styleUrl: './coopch-section-title.component.scss',
  imports: [IonIcon, IonChip, IonButton, IonLabel, IonItem, IonText],
})
export class CoopchSectionTitle {
  public title = input('');
  public button = input('');
  public chip = input('');
  public icon = input('');
  public info = input('');
  constructor() {}
}
