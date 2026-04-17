import { Component } from '@angular/core';
import { MealService } from '../../services/meal';
import { Subject, switchMap, startWith } from 'rxjs';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-meal-list',
  standalone: true,
  imports: [CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './meal-list.html',
  styleUrls: ['./meal-list.scss']
})
export class MealList {

  private refresh$ = new Subject<void>();

  meals$ = this.refresh$.pipe(
    startWith(null),
    switchMap(() => this.mealService.getMeals())
  );

  constructor(private mealService: MealService,private snackBar: MatSnackBar) {}

  deleteMeal(id: string) {
    this.mealService.deleteMeal(id).subscribe(() => {
      this.refresh$.next(); // 🔥 trigger reload properly
      this.snackBar.open('Meal Deleted!', 'Close', {
        duration: 2000
      });
    });
  }
}