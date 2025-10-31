import { Component, Output, EventEmitter, computed } from '@angular/core';
import {
  injectConnected,
  injectPublicKey,
  injectWallet,
} from '@heavy-duty/wallet-adapter';

@Component({
  selector: 'app-wallet-connect',
  templateUrl: './wallet-connect.component.html' 
})
export class WalletConnectComponent {
  addr: string | null = null;
  @Output() connected = new EventEmitter<string>();

  constructor(){
  }
  

  connect() {
    this.addr = 'F7kMockWallet1111111111111111111111111111111'.slice(0,44);
    this.connected.emit(this.addr);
  }
}
