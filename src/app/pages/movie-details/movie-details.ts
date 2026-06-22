import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
 selector:'app-movie-details',
 standalone:true,
 imports:[CommonModule],
 templateUrl:'./movie-details.html',
 styleUrl:'./movie-details.css'
})
export class MovieDetails implements OnInit{


 movie:any = null;


 ngOnInit(){

 const data = localStorage.getItem('movie');


 if(data){

   this.movie = JSON.parse(data);

 }


 }


}