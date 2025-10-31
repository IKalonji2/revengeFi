import { Component, ElementRef, ViewChild, Input } from '@angular/core';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-meme-card',
  templateUrl: './meme-card.component.html' 
})
export class MemeCardComponent {
  @ViewChild('card') cardRef!: ElementRef;
  @Input() title = '';
  @Input() quote = '';
  @Input() hashtags: string[] = [];

  async download() {
    const canvas = await html2canvas(this.cardRef.nativeElement);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'revengefi_flex.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  openTwitter() {
    const text = `${this.title} — ${this.quote} ${this.hashtags?.join(' ')}`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  }
}
