import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Movies } from './pages/movies/movies';
import { MovieDetails } from './pages/movie-details/movie-details';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'movies', component: Movies },
{
 path:'movie-details',
 component:MovieDetails
},
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: '**', redirectTo: '' }
];