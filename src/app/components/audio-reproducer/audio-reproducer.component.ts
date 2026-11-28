import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-audio-reproducer',
  templateUrl: './audio-reproducer.component.html',
  styleUrls: ['./audio-reproducer.component.scss']
})
export class AudioReproducerComponent{

  @ViewChild('player') player!: ElementRef<HTMLAudioElement>;
  @Input() audioSrc!: string;  // Ruta al archivo en assets
  @Input() color!: string;
  isPlaying = false;
  duration = 0;
  currentTime = 0;
  volume = 1;

  ngAfterViewInit() {
    // El audio queda listo, pero la reproducción comienza únicamente cuando
    // el estudiante la solicita. Esto evita interrupciones al cambiar de página.
    this.isPlaying = false;
  }

  toggle(player: HTMLAudioElement) {
    if (player.paused) {
      player.play();
      this.isPlaying = true;
    } else {
      player.pause();
      this.isPlaying = false;
    }
  }

  onLoaded(player: HTMLAudioElement) {
    this.duration = player.duration || 0;
  }

  onTimeUpdate(player: HTMLAudioElement) {
    this.currentTime = player.currentTime;
  }

  seek(player: HTMLAudioElement, value: number) {
    player.currentTime = Number(value);
  }

  mute(player: HTMLAudioElement) {
    player.muted = !player.muted;
  }

  changeVolume(player: HTMLAudioElement, value: number) {
    this.volume = Number(value);
    player.volume = this.volume;
  }

  onEnded() {
    this.isPlaying = false;
  }

  formatTime(sec: number) {
    if (!isFinite(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

}
