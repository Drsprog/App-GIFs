import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop'; // Adjust the import path as necessary
import { map } from 'rxjs';
import { GifService } from '../../services/gifs.service';
import { GifListComponent } from "../../components/gif-list/gif-list";
@Component({
  selector: 'app-gif-history',
  imports: [GifListComponent],
  templateUrl: './gif-history.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class GifHistoryComponent {

  gifService=inject(GifService);

  query = toSignal(
    inject(ActivatedRoute).params.pipe(
      map((params) => params['query']))
  );

  gifByKey=computed(() => {
    return this.gifService.getHistoryGifs(this.query());
  });
};
