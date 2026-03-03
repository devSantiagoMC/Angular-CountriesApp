import { Component, effect, input, linkedSignal, output, signal } from '@angular/core';

@Component({
  selector: 'country-search-input',
  imports: [],
  templateUrl: './country-search-input.html',
})
export class CountrySearchInputComponent {

    placeHolder = input<string>('Buscar');
    debounceTime = input<number>(500);
    initialValue = input<string>();

    value = output<string>();

    onSearch( value: string ) {
      this.value.emit(value);
    }

    inputValue = linkedSignal<string>( () => this.initialValue() ?? '');

    debounceEffect = effect((onCleanup) => {
      const value = this.inputValue();

      const timeout = setTimeout(() => {
        this.value.emit(value);
      }, this.debounceTime());

      onCleanup(() => {
        clearTimeout(timeout);
      });
    });
}
