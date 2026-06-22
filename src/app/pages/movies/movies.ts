import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MovieService } from '../../services/movie.service';


@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movies.html',
  styleUrl: './movies.css'
})
export class Movies implements OnInit {


  movies:any[] = [];


  constructor(
    private movieService:MovieService,
    private router:Router
  ){}



  ngOnInit(){

    this.movieService.getMovies()
    .subscribe((data:any)=>{

      this.movies = data;

    });

  }



  viewDetails(movie:any){

    localStorage.setItem(
      'movie',
      JSON.stringify(movie)
    );


    this.router.navigate(['/movie-details']);

  }


}