import {
  Component,
  HostListener,
  Inject,
  OnInit,
  PLATFORM_ID
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-custom-cursor',
  standalone: true,
  templateUrl: './custom-cursor.component.html',
  styleUrl: './custom-cursor.component.scss'
})
export class CustomCursorComponent implements OnInit {

  mouseX = 0;
  mouseY = 0;

  cursorX = 0;
  cursorY = 0;

  isHover = false;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {

    if (isPlatformBrowser(this.platformId)) {
      this.animateCursor();
    }

  }

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {

    if (!isPlatformBrowser(this.platformId)) return;

    this.mouseX = event.clientX;
    this.mouseY = event.clientY;

  }

  @HostListener('document:mouseover', ['$event'])
  onMouseOver(event: MouseEvent) {

    if (!isPlatformBrowser(this.platformId)) return;

    const target = event.target as HTMLElement;

    this.isHover =
      target.closest('a') !== null ||
      target.closest('button') !== null;

  }

  animateCursor(): void {

    const animate = () => {

      this.cursorX += (this.mouseX - this.cursorX) * 0.15;
      this.cursorY += (this.mouseY - this.cursorY) * 0.15;

      requestAnimationFrame(animate);

    };

    requestAnimationFrame(animate);

  }

}