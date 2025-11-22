import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonList, 
  IonItem, 
  IonIcon, 
  IonLabel, 
  IonToggle, 
  IonCard, 
  IonCardHeader, 
  IonCardSubtitle, 
  IonCardTitle, 
  IonCardContent, 
  IonButton,
} from '@ionic/angular/standalone';

/* 2. Importamos a lógica dos ícones */
import { addIcons } from 'ionicons';
import { moonOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true, // Isso é obrigatório nas versões novas
  /* 3. Aqui "registramos" as tags que usamos no HTML para sumir o erro NG8001 */
  imports: [
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonList, 
    IonItem, 
    IonIcon, 
    IonLabel, 
    IonToggle, 
    IonCard, 
    IonCardHeader, 
    IonCardSubtitle, 
    IonCardTitle, 
    IonCardContent, 
    IonButton,
    RouterLink
  ],
})
export class HomePage {

  constructor() {
    /* 4. Registramos o ícone da lua para ele aparecer */
    addIcons({ moonOutline });
  }

  alternarTema(event: any) {
    if (event.detail.checked) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }
}