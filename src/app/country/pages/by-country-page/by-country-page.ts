import { ActivatedRoute, Router } from '@angular/router';
import { Component, inject, linkedSignal, signal } from '@angular/core';
import { of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';

import { CountryListComponent } from "../../components/country-list/country-list";
import { CountrySearchInputComponent } from "../../components/country-search-input/country-search-input";
import { CountryService } from '../../services/country.service';

@Component({
  selector: 'by-country-page',
  imports: [CountrySearchInputComponent, CountryListComponent],
  templateUrl: './by-country-page.html',
})
export class ByCountryPage {

  countryService = inject(CountryService);
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  queryParam = this.activatedRoute.snapshot.queryParamMap.get('query') ?? '';

  query = linkedSignal( () => this.queryParam );

  countryResource = rxResource({
    params: () => ({
      query: this.query()
    }),
    stream: ({ params }) => {
      if( !params.query ){
        this.router.navigate(['/country/by-country']);
        return of([]);
      }

      this.router.navigate(['/country/by-country'], {
        queryParams: {
          query: params.query,
        }
      });

      return this.countryService.searchByCountry(params.query)
    }
  });
}
