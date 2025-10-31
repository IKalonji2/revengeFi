import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideWalletAdapter } from '@heavy-duty/wallet-adapter';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { HomeComponent } from './pages/home/home.component';
import { FlexComponent } from './pages/flex/flex.component';
import { LeaderboardComponent } from './pages/leaderboard/leaderboard.component';
import { WalletConnectComponent } from './components/wallet-connect/wallet-connect.component';
import { MemeCardComponent } from './components/meme-card/meme-card.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    FlexComponent,
    LeaderboardComponent,
    WalletConnectComponent,
    MemeCardComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [provideWalletAdapter()],
  bootstrap: [AppComponent]
})
export class AppModule { }
