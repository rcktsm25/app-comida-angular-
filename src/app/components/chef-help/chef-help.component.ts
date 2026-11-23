import { Component, ElementRef, HostListener, ViewChild, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-chef-help',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './chef-help.component.html',
  styleUrl: './chef-help.component.css'
})
export class ChefHelpComponent {
  private readonly host = inject(ElementRef<HTMLElement>);
  readonly open = signal(false);
  @ViewChild('chefButton') private button!: ElementRef<HTMLButtonElement>;
  @ViewChild('chefClose') set closeButton(element: ElementRef<HTMLButtonElement> | undefined) {
    element?.nativeElement.focus();
  }

  toggle(): void {
    this.open.update(value => !value);
  }

  close(restoreFocus = true): void {
    this.open.set(false);
    if (restoreFocus) this.button.nativeElement.focus();
  }

  @HostListener('document:pointerdown', ['$event'])
  onOutsidePress(event: PointerEvent): void {
    if (this.open() && event.target instanceof Node && !this.host.nativeElement.contains(event.target)) this.close(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) this.close();
  }
}
