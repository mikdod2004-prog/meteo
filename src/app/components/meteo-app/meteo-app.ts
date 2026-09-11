import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiGeo, GeoResult } from '../../services/api-geo';
import { ApiMeteo } from '../../services/api-meteo';

@Component({
  selector: 'app-meteo-app',
  imports: [FormsModule],
  templateUrl: './meteo-app.html',
  styleUrl: './meteo-app.css',
})
export class MeteoApp {
  cityInput = '';
  places = signal<GeoResult[]>([]);
  city = signal('');
  temperature = signal<number | null>(null);
  isDay = signal<boolean | null>(null);
  error = signal('');

  constructor(private apiGeo: ApiGeo, private apiMeteo: ApiMeteo) { }

  search() {
    const name = this.cityInput.trim();
    if (!name) {
      return;
    }
    this.error.set('');
    this.places.set([]);
    this.city.set('');
    this.temperature.set(null);
    this.isDay.set(null);

    this.apiGeo.search(name).subscribe({
      next: (geoRes) => {
        const results = geoRes.results ?? [];
        if (!results.length) {
          this.error.set('Città non trovata');
          return;
        }
        if (results.length === 1) {
          this.getWeather(results[0]);
          return;
        }
        this.places.set(results);
      },
      error: () => this.error.set('Errore nella ricerca della città'),
    });
  }

  async getWeather(place: GeoResult) {
    this.places.set([]);
    const weather = await this.apiMeteo.getWeather(place.name, place.latitude, place.longitude);
    this.city.set(`${place.name} (${place.country})`);
    this.temperature.set(Math.round(weather.current.temperature_2m));
    this.isDay.set(weather.current.is_day === 1);
  }

  onSelectPlace(id: string) {
    const place = this.places().find((p) => p.id === Number(id));
    if (place) {
      this.getWeather(place);
    }
  }
}


