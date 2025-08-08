import { MainComponent } from './main/main.component';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { AsideMidComponent } from './aside-mid/aside-mid.component';
import { NavComponent } from './nav/nav.component';
import { SearchHouseComponent } from './search-house/search-house.component';
import { LocationComponent } from './location/location.component';
import { VideoComponent } from './video/video.component';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    HeaderComponent,
    MainComponent,
    AsideMidComponent,
    NavComponent,
    SearchHouseComponent,
    LocationComponent,
    VideoComponent,
    FooterComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'hou-set';
}
