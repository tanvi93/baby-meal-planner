import { Routes } from '@angular/router';
import { MealList } from './components/meal-list/meal-list';
import { AddMeal } from './components/add-meal/add-meal';

export const routes: Routes = [
  { path: '', component: MealList },
  { path: 'add', component: AddMeal },
  { path: 'edit/:id', component: AddMeal },
  { path: '**', redirectTo: '' }
];