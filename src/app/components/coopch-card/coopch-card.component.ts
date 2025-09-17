import {
  Component,
  computed,
  contentChild,
  contentChildren,
  ElementRef,
  input,
} from '@angular/core';
import {
  IonItem,
  IonLabel,
  IonButton,
  IonChip,
  IonIcon,
  IonText,
  IonCard,
} from '@ionic/angular/standalone';

@Component({
  selector: 'coopch-card',
  templateUrl: './coopch-card.component.html',
  styleUrl: './coopch-card.component.scss',
  imports: [IonCard, IonIcon, IonChip, IonButton, IonLabel, IonItem, IonText],
})
export class CoopchCard {
  public icon = input('');
  public outline = input(false);
  public shadow = input(false);
  public margin = input(false);
  constructor() {}
}
