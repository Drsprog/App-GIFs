import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { GifService } from 'src/app/gifs/services/gifs.service';

interface MenuOption{
  icon: string;
  label: string;
  route: string;
  sublabel: string;
}

@Component({
  selector: 'app-gif-side-menu-options',
  imports: [RouterModule],
  templateUrl: './gif-side-menu-options.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GifSideMenuOptionsComponent {

  gifService=inject(GifService);

  menuOptions: MenuOption[] = [
    {
      icon: 'fa-solid fa-chart-line',
      label: 'Trending',
      route: '/dashboard/trending',
      sublabel: 'Gifs populares',
    },
    {
      icon: 'fa-solid fa-magnifying-glass',
      label: 'Search',
      route: '/dashboard/search',
      sublabel: 'Buscar gifs',
    },
  ];
}
