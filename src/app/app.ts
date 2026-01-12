import { RouterOutlet } from '@angular/router';
import { Component } from '@angular/core';
import { PipesDemo } from './pipes-demo/pipes-demo';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, PipesDemo],
  templateUrl: './app.html',
  styleUrl: './app.css'

})
export class App {}
