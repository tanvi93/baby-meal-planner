import { Component, OnInit } from '@angular/core';
import { MealService } from '../../services/meal';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Observable } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-meal-list',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    MatCardModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './meal-list.html',
  styleUrls: ['./meal-list.scss']
})
export class MealList implements OnInit {

  meals$!: Observable<any[]>;

  constructor(private mealService: MealService, private snackBar: MatSnackBar) {}

  ngOnInit() {
    this.meals$ = this.mealService.meals$; // ✅ state binding
    this.mealService.loadMeals();          // ✅ initial load
  }

 deleteMeal(id: string) {
  this.mealService.deleteMeal(id).subscribe(() => {

    this.snackBar.open('Meal added 🍽️', 'Close', {
  duration: 2000,
  panelClass: ['snackbar-success']
});

  });
}
}