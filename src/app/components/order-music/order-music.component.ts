import { Component, ElementRef, OnDestroy, ViewChild, signal } from '@angular/core';

@Component({
  selector: 'app-order-music',
  standalone: true,
  templateUrl: './order-music.component.html',
  styleUrl: './order-music.component.css'
})
export class OrderMusicComponent implements OnDestroy {
  @ViewChild('audio', { static: true }) private audio!: ElementRef<HTMLAudioElement>;
  // YouTube se abre aparte; el reproductor nativo utiliza solo archivos locales elegidos.
  readonly playlistLink = 'https://www.youtube.com/watch?v=sSswo1j5bCE&list=PL8Awtj9xUm2dkfZFY5Gue4z23RrB8-mh9';
  readonly trackName = signal('Al ritmo del horno');
  readonly hasTrack = signal(false);
  readonly playing = signal(false);
  readonly paused = signal(true);
  readonly busy = signal(false);
  readonly muted = signal(false);
  readonly volume = signal(0.35);
  readonly status = signal('Elige un audio local para acompañar tu pedido.');
  private objectUrl: string | null = null;
  private request = 0;
  private destroyed = false;

  loadTrack(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    this.releaseAudio();
    this.hasTrack.set(false);
    this.playing.set(false);
    this.paused.set(true);
    this.busy.set(false);
    if (!file.type.startsWith('audio/') && !/\.(mp3|wav|ogg|m4a|aac|flac|webm|opus)$/i.test(file.name)) {
      this.trackName.set('Elige un archivo de audio');
      this.status.set('Ese archivo no es un audio compatible.');
      return;
    }
    const audio = this.audio.nativeElement;
    this.objectUrl = URL.createObjectURL(file);
    audio.src = this.objectUrl;
    audio.volume = this.volume();
    audio.muted = this.muted();
    this.trackName.set(file.name);
    this.hasTrack.set(true);
    this.status.set('Lista para reproducir');
  }

  async togglePlayback(): Promise<void> {
    if (!this.hasTrack() || this.busy()) return;
    const audio = this.audio.nativeElement;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    // Ignora respuestas tardías de play() si cambia la pista o se destruye el componente.
    const request = ++this.request;
    this.busy.set(true);
    this.status.set('Cargando audio…');
    try {
      await audio.play();
    } catch {
      if (!this.destroyed && request === this.request) this.onError();
    } finally {
      if (!this.destroyed && request === this.request) this.busy.set(false);
    }
  }

  onPlaying(): void {
    if (this.destroyed) return;
    this.paused.set(false);
    this.playing.set(true);
    this.busy.set(false);
    this.status.set('Reproduciendo');
  }

  onPause(): void {
    if (this.destroyed) return;
    this.paused.set(true);
    this.playing.set(false);
    if (this.hasTrack()) this.status.set('En pausa');
  }

  onWaiting(): void {
    if (this.destroyed) return;
    this.playing.set(false);
    this.status.set('Cargando audio…');
  }

  onEnded(): void {
    if (this.destroyed) return;
    this.paused.set(true);
    this.playing.set(false);
    this.status.set('Pista finalizada');
  }

  onError(): void {
    if (this.destroyed || !this.hasTrack()) return;
    this.paused.set(true);
    this.playing.set(false);
    this.busy.set(false);
    this.status.set('No se pudo reproducir. Elige otro archivo de audio.');
  }

  setVolume(event: Event): void {
    const value = (event.target as HTMLInputElement).valueAsNumber;
    if (!Number.isFinite(value)) return;
    this.volume.set(Math.max(0, Math.min(1, value)));
    this.audio.nativeElement.volume = this.volume();
    if (value > 0) {
      this.audio.nativeElement.muted = false;
      this.muted.set(false);
    }
  }

  toggleMute(): void {
    const audio = this.audio.nativeElement;
    const enableSound = this.muted() || this.volume() === 0;
    if (enableSound && this.volume() === 0) {
      this.volume.set(0.35);
      audio.volume = 0.35;
    }
    audio.muted = !enableSound;
    this.muted.set(audio.muted);
  }

  // Al cambiar de pista o salir de pedidos, detiene el audio y libera la URL en memoria.
  private releaseAudio(): void {
    ++this.request;
    const audio = this.audio.nativeElement;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
    this.objectUrl = null;
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.releaseAudio();
  }
}
