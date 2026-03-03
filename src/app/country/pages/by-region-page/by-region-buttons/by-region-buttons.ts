import { Component, input, linkedSignal, output, signal } from '@angular/core';
import { Region } from '../../../interfaces/country.interface';

@Component({
  selector: 'by-region-buttons',
  imports: [],
  templateUrl: './by-region-buttons.html',
})
export class ByRegionButtonsComponent {

  public regions: Region[] = [
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania',
    'Antarctic',
  ];

  initialValue = input<Region|null>()

  selectedRegion = linkedSignal<Region|null>(() => this.initialValue() as Region );
  value = output<Region|null>();

  onSelect(region: Region) {
    this.selectedRegion.set(region);
    this.value.emit(this.selectedRegion());
  }

}
