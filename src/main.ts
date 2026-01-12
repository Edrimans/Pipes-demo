import { bootstrapApplication } from '@angular/platform-browser';
import { PipesDemo } from './app/pipes-demo/pipes-demo';

bootstrapApplication(PipesDemo)
  .catch(err => console.error(err));
