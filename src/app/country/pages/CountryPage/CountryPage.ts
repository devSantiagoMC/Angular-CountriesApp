import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';

@Component({
  selector: 'country-page',
  imports: [],
  templateUrl: './CountryPage.html',
})
export class CountryPage {
  code = toSignal(
    inject(ActivatedRoute)
    .params
    .pipe( map( params => params['code']))
  );
}
