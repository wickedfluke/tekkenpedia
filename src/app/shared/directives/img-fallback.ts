import { Directive, HostListener } from '@angular/core';

const PLACEHOLDER_SRC = '/images/placeholder-character.svg';

@Directive({
  selector: 'img[appImgFallback]',
})
export class ImgFallback {
  @HostListener('error', ['$event'])
  onError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (img.src.endsWith(PLACEHOLDER_SRC)) {
      return;
    }
    img.src = PLACEHOLDER_SRC;
  }
}
