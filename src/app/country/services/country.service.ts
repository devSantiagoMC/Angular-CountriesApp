import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-countries.interface';
import { map, Observable, catchError, throwError, delay, of, tap } from 'rxjs';
import { CountryMapper } from '../mappers/country.mapper';
import { Country, Region } from '../interfaces/country.interface';

const API_URL = 'https://restcountries.com/v3.1';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  private http = inject(HttpClient);
  private queryCacheCapital = new Map<string, Country[]>();
  private queryCacheCountry = new Map<string, Country[]>();
  private queryCacheRegion = new Map<Region, Country[]>();

  searchByCapital( query: string ) : Observable<Country[]>{
    query = query.toLowerCase();

    if( this.queryCacheCapital.has(query) ){
      return of( this.queryCacheCapital.get(query)! )
    }

    console.log(`Llegando al servidor por: ${query}`);


    return this.http.get<RESTCountry[]>(`${API_URL}/capital/${query}`)
      .pipe(
        map( data => CountryMapper.mapRESTCountryToCountryArray(data)),
        tap( countries => this.queryCacheCapital.set(query, countries)),
        catchError( error => {
          console.log('Error fetching: ', error);
          return throwError(() => new Error(`No se pudo obtener capitales de paises con ese parametro de busqueda. Parametro: ${ query }`));
        })
      )
  }

  searchByCountry(query: string){
    query = query.toLowerCase();

    if( this.queryCacheCountry.has(query) ){
      return of( this.queryCacheCountry.get(query)! )
    }

    console.log(`Llegando al servidor de paises por: ${query}`);

    return this.http.get<RESTCountry[]>(`${API_URL}/name/${query}`)
      .pipe(
        map( data => CountryMapper.mapRESTCountryToCountryArray(data)),
        tap(countries => this.queryCacheCountry.set(query, countries)),
        delay(2000),
        catchError( error => {
          console.log('Error fetching: ', error);
          return throwError(() => new Error(`No se pudo obtener paises con ese parametro de busqueda. Parametro: ${ query }`));
        })
      )
  }

  searchByRegion(query: Region){
    const url = `${API_URL}/region/${query}`;

    if( this.queryCacheRegion.has(query) ){
      return of( this.queryCacheRegion.get(query)! )
    }

    console.log(`Llegando al servidor de regiones por: ${query}`);

    return this.http.get<RESTCountry[]>(url)
      .pipe(
        map( data => CountryMapper.mapRESTCountryToCountryArray(data)),
        tap(countries => this.queryCacheRegion.set(query, countries)),
        catchError( error => {
          console.log('Error fetching: ', error);
          return throwError(() => new Error(`No se pudo obtener paises con ese parametro de busqueda. Parametro: ${ query }`));
        })
      )
  }

  searchCountryByAlphaCode(code: string){
    const url = `${API_URL}/alpha/${code}`;

    return this.http.get<RESTCountry[]>(url)
      .pipe(
        map( data => CountryMapper.mapRESTCountryToCountryArray(data)),
        map( countries => countries.at(0)),
        catchError( error => {
          console.log('Error fetching: ', error);
          return throwError(() => new Error(`No se pudo obtener paises con ese parametro de busqueda. Parametro: ${ code }`));
        })
      )
  }
}

//`${API_URL}/name/${query}`
