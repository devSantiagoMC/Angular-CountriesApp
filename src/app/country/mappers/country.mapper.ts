import { Country } from "../interfaces/country.interface";
import { RESTCountry } from "../interfaces/rest-countries.interface";


export class CountryMapper {
  //static RESTCOuntry => Country Interface
  static mapRESTCountryToCountry( restCountry : RESTCountry ) : Country {
    return {
      capital: restCountry.capital?.join(', ') ?? 'Sin capital conocida',
      cca2: restCountry.cca2,
      flag: restCountry.flag,
      flagSvg: restCountry.flags.svg,
      name: restCountry.translations['spa'].common ?? 'No hay nombre en español',
      population: restCountry.population,
      region: restCountry.region,
      subRegion: restCountry.subregion,
    }
  }

  // static RESTCOUNTRY[] => Country[]
  static mapRESTCountryToCountryArray( restCountries : RESTCountry[] ) : Country[] {
    return restCountries.map(this.mapRESTCountryToCountry);
  }
}
