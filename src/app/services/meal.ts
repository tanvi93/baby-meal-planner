import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MealService {

  private apiUrl = 'http://localhost:3000/meals';

  private mealsSubject = new BehaviorSubject<any[]>([]);
  meals$: Observable<any[]> = this.mealsSubject.asObservable();

  constructor(private http: HttpClient) {}

  // 🔹 Load all meals
  loadMeals() {
    this.http.get<any[]>(this.apiUrl).subscribe(data => {
      this.mealsSubject.next(data);
    });
  }

  // 🔹 Add meal
  addMeal(meal: any) {
    return this.http.post<any>(this.apiUrl, meal).pipe(
      tap((newMeal) => {
        const current = this.mealsSubject.value;
        this.mealsSubject.next([...current, newMeal]);
      })
    );
  }

  // 🔹 Update meal
  updateMeal(id: string, meal: any) {
    return this.http.put<any>(`${this.apiUrl}/${id}`, meal).pipe(
      tap((updatedMeal) => {
        const updatedList = this.mealsSubject.value.map(m =>
          m.id === id ? updatedMeal : m
        );
        this.mealsSubject.next(updatedList);
      })
    );
  }

  // 🔹 Delete meal
  deleteMeal(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        const updated = this.mealsSubject.value.filter(m => m.id !== id);
        this.mealsSubject.next(updated);
      })
    );
  }

  // 🔹 Get single meal (for edit form)
  getMealById(id: string) {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }
}