import { ActivatedRoute, Router } from '@angular/router';
import { Component, inject, linkedSignal, signal } from '@angular/core';
import { of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';

import { ByRegionButtonsComponent } from "./by-region-buttons/by-region-buttons";
import { CountryListComponent } from "../../components/country-list/country-list";
import { CountryService } from '../../services/country.service';
import { Region } from '../../interfaces/country.interface';

function validateQueryParam( queryParam: string ) : Region | null{
  queryParam = queryParam.toLowerCase();

  const validRegions: Record<string, Region> ={
    africa: 'Africa',
    americas: 'Americas',
    asia: 'Asia',
    europe: 'Europe',
    oceania: 'Oceania',
    antarctic: 'Antarctic',
  }

  return validRegions[queryParam] ?? null
}

@Component({
  selector: 'by-region-page',
  imports: [CountryListComponent, ByRegionButtonsComponent],
  templateUrl: './by-region-page.html',
})
export class ByRegionPage {

  countryService = inject(CountryService);
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  regionParam = this.activatedRoute.snapshot.queryParamMap.get('region') ?? '';

  selectedRegion = linkedSignal<Region|null>(() => validateQueryParam(this.regionParam) );


  countryResource = rxResource({
    params: () => ({
      query: this.selectedRegion(),
    }),
    stream: ({ params }) => {
      if( !params.query ){
        this.router.navigate(['/country/by-region']);
        return of([]);
      }

      this.router.navigate(['/country/by-region'], {
        queryParams: {
          region: params.query,
        }
      });

      return this.countryService.searchByRegion(params.query)
    }
  });
}
