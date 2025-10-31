import { Component } from '@angular/core';
import axios from 'axios';

@Component({
  selector: 'app-flex',
  templateUrl: './flex.component.html'
})
export class FlexComponent {
  wallet: string | null = null;
  tokens: any[] = [];
  meme: any = null;

  onConnected(addr: string) {
    this.wallet = addr;
  }

  async scanWallet() {
    if (!this.wallet) return alert('Connect wallet first');
    const resp = await axios.post('http://localhost:5000/scan-wallet', { walletAddress: this.wallet });
    this.tokens = resp.data.tokens || [];
  }

  async generateFlex() {
    if (!this.wallet) return alert('Connect wallet first');
    const total = this.tokens.reduce((s,t)=>s+(t.value||0),0);
    const resp = await axios.post('http://localhost:5000/generate-flex', { walletAddress: this.wallet, tokens: this.tokens, totalValue: total });
    this.meme = resp.data.result || resp.data;
  }
}
