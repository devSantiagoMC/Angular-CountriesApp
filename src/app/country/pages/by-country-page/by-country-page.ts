import { Component } from '@angular/core';
import { CountrySearchInputComponent } from "../../components/country-search-input/country-search-input";
import { CountryListComponent } from "../../components/country-list/country-list";

@Component({
  selector: 'by-country-page',
  imports: [CountrySearchInputComponent, CountryListComponent],
  templateUrl: './by-country-page.html',
})
export class ByCountryPage {
  onSearch( value: string ) {
    console.log(value );
  }
}
