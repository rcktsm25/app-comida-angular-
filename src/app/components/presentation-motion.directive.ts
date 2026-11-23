import { AfterViewInit, Directive, ElementRef, Input, NgZone, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

/** Animación decorativa: el contenido sigue visible si el navegador no puede animarlo. */
@Directive({ selector: '[rpMotion]', standalone: true })
export class PresentationMotionDirective implements AfterViewInit, OnDestroy {
  @Input() rpMotion: 'reveal' | 'ambient' = 'reveal';
  private readonly element = inject(ElementRef<HTMLElement>).nativeElement;
  private readonly zone = inject(NgZone);
  private readonly document = inject(DOCUMENT);
  private readonly platform = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;
  private preference?: MediaQueryList;
  private animation?: Animation;
  private visible = false;
  private revealed = false;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platform)) return;
    // Los observadores visuales no necesitan disparar la detección de cambios de Angular.
    this.zone.runOutsideAngular(() => {
      this.preference = matchMedia('(prefers-reduced-motion: reduce)');
      this.preference.addEventListener('change', this.updateMotion);
      this.document.addEventListener('visibilitychange', this.updateMotion);
      this.element.addEventListener('focusin', this.showFocusedContent);
      if (typeof IntersectionObserver === 'undefined') {
        this.visible = true;
        this.updateMotion();
        return;
      }
      this.observer = new IntersectionObserver(entries => {
        this.visible = entries[0].isIntersecting;
        this.updateMotion();
      }, { threshold: this.rpMotion === 'ambient' ? 0 : 0.08 });
      this.observer.observe(this.element);
    });
  }

  private readonly updateMotion = (): void => {
    // Pausa efectos fuera de pantalla, en pestañas ocultas o con movimiento reducido.
    const enabled = this.visible && !this.document.hidden && !this.preference?.matches;
    if (this.rpMotion === 'ambient') {
      this.element.classList.toggle('motion-paused', !enabled);
      return;
    }
    if (this.preference?.matches) {
      this.animation?.cancel();
      return;
    }
    if (!enabled || this.revealed) return;
    this.revealed = true;
    this.element.classList.add('rp-visible');
    this.observer?.disconnect();
    if (typeof this.element.animate !== 'function') return;
    const style = getComputedStyle(this.element);
    this.animation = this.element.animate([
      { opacity: 0, translate: '0 12px' },
      { opacity: 1, translate: '0 0' }
    ], {
      duration: parseFloat(style.getPropertyValue('--motion-enter')) || 480,
      delay: parseFloat(style.getPropertyValue('--reveal-delay')) || 0,
      easing: style.getPropertyValue('--ease-out').trim() || 'ease-out',
      fill: 'backwards'
    });
  };

  private readonly showFocusedContent = (): void => {
    if (this.rpMotion !== 'reveal') return;
    this.animation?.cancel();
    this.revealed = true;
    this.observer?.disconnect();
  };

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.animation?.cancel();
    this.preference?.removeEventListener('change', this.updateMotion);
    this.document.removeEventListener('visibilitychange', this.updateMotion);
    this.element.removeEventListener('focusin', this.showFocusedContent);
  }
}
