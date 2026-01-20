import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GifSideMenuOptionsComponent } from "./gif-side-menu-options/gif-side-menu-options";
import { GifSideMenuHeaderComponent } from "./gif-side-menu-header/gif-side-menu-header";

@Component({
  selector: 'app-gif-side-menu',
  imports: [GifSideMenuHeaderComponent, GifSideMenuHeaderComponent, GifSideMenuOptionsComponent],
  templateUrl: './gif-side-menu.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GifSideMenuComponent {

 }
