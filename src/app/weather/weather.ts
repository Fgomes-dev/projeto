import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { weatherService } from '../services/weather';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './weather.html',
  styleUrl: './weather.css',
})
export class Weather {
  private builder = inject(FormBuilder);
  private _weatherService = inject(weatherService);

  locationsForm = this.builder.group({
    city: ['', Validators.required]
  });

  weatherData: any;
  locations: any;


  obterRegioes() {
    const city = this.locationsForm.value.city;
    if (city) {
      this._weatherService.getLatLon(city).subscribe(data => {
        this.locations = data;
      });
    }
  }

  obterClima(location: any) {
    this._weatherService.getWeather(location.lat, location.lon).subscribe(data => {
      this.weatherData = data;
      this.locations = null;
    });
  }
}