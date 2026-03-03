import { Component, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { CountryService } from '../../services/country.service';
import { NotFoundComponent } from '../../../shared/components/not-found/not-found';
import { CountryInformationComponent } from "./country-information/country-information";

@Component({
  selector: 'country-page',
  imports: [NotFoundComponent, CountryInformationComponent],
  templateUrl: './CountryPage.html',
})
export class CountryPage {
  // countryCode = toSignal(
  //   inject(ActivatedRoute)
  //   .params
  //   .pipe( map( params => params['code']))
  // );

  countryCode = inject(ActivatedRoute).snapshot.params['code'];
  countryService = inject(CountryService);

  countryResource = rxResource({
    params: () => ({
      code: this.countryCode,
    }),
    stream: ( {params} ) => {
      return  this.countryService.searchCountryByAlphaCode(params.code);
    }
  })
}
