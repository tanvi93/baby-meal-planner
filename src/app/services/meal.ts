import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Meal } from '../models/meal';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MealService {

  private apiUrl = 'http://localhost:3000/meals';
  private mealsSubject = new BehaviorSubject<any[]>([]);
  meals$ = this.mealsSubject.asObservable();

  constructor(private http: HttpClient) {}

 getMeals() {
  return this.http.get<any[]>(this.apiUrl);
}

addMeal(meal: Meal): Observable<Meal> {
  return this.http.post<Meal>(this.apiUrl, meal);
}

deleteMeal(id: string) {
  return this.http.delete(`${this.apiUrl}/${id}`);
}

updateMeal(id: string, meal: any) {
  return this.http.put(`${this.apiUrl}/${id}`, meal);
}

getMealById(id: string) {
  return this.http.get<any>(`${this.apiUrl}/${id}`);
}
}