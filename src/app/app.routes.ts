import { Routes } from '@angular/router';
import { HelloWorldPage } from './components/hello-world-page/hello-world-page';
import { NotFoundPage } from './components/not-found-page/not-found-page';

export const routes: Routes = [
  {
    path: '',
    component: HelloWorldPage
  },
  {
    path: '**',
    component: NotFoundPage
  }
];
