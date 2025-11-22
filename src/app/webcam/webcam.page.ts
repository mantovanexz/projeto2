import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// IMPORTANTE: Importe os componentes do Ionic do pacote 'standalone'
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-webcam',
  templateUrl: './webcam.page.html',
  styleUrls: ['./webcam.page.scss'],
  standalone: true,  // <--- Isso é obrigatório para usar 'imports' aqui
  imports: [         // <--- Note os dois pontos aqui
    CommonModule, 
    FormsModule, 
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar, 
    IonButton
  ]
})
export class WebcamPage implements OnInit {

  videoElement: any;

  constructor() { }

  ngOnInit() {
  }

  // Lógica da câmera (HTML5)
  async startCamera() {
    this.videoElement = document.getElementById('video');

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' } 
        });
        this.videoElement.srcObject = stream;
      } catch (error) {
        console.error("Erro ao acessar a câmera:", error);
      }
    }
  }

  stopCamera() {
    if (this.videoElement && this.videoElement.srcObject) {
      const stream = this.videoElement.srcObject;
      const tracks = stream.getTracks();
      tracks.forEach((track: any) => track.stop());
      this.videoElement.srcObject = null;
    }
  }

}