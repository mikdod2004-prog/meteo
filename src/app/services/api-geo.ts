import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface GeoResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation: number;
  country: string;
  country_code: string;
  admin1?: string;
  timezone: string;
}

export interface GeoResponse {
  results?: GeoResult[];
}

@Injectable({
  providedIn: 'root',
})
export class ApiGeo {
  private readonly baseUrl = 'https://geocoding-api.open-meteo.com/v1/search';

  constructor(private http: HttpClient) {}

  search(name: string, count = 10, language = 'en'): Observable<GeoResponse> {
    const params = {
      name,
      count: count.toString(),
      language,
      format: 'json',
    };
    return this.http.get<GeoResponse>(this.baseUrl, { params });
  }
}