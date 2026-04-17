import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MealService } from '../../services/meal';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-add-meal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatSnackBarModule, MatInputModule, MatFormFieldModule ],
  templateUrl: './add-meal.html',
  styleUrls: ['./add-meal.scss']
})
export class AddMeal {

  mealForm: FormGroup;
  isEdit = false;
  mealId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private mealService: MealService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.mealForm = this.fb.group({
      title: [''],
      body: ['']
    });
  }

  ngOnInit() {
  this.mealId = this.route.snapshot.paramMap.get('id');

  if (this.mealId) {
    this.loadMeal();
  }

}

loadMeal() {
  this.mealService.getMealById(this.mealId!).subscribe((data) => {
    this.mealForm.patchValue(data); // 🔥 fills form
  });
}

 onSubmit() {
  if (this.mealForm.valid) {

    if (this.mealId) {
      // EDIT
      this.mealService.updateMeal(this.mealId, this.mealForm.value)
        .subscribe(() => {

          this.snackBar.open('Meal Updated Successfully!', 'Close', {
            duration: 2500,
            horizontalPosition: 'center',
            verticalPosition: 'top'
          });

          this.router.navigate(['/']); // redirect
        });

    } else {
      // ADD
      this.mealService.addMeal(this.mealForm.value)
        .subscribe(() => {

          this.snackBar.open('Meal Added Successfully!', 'Close', {
            duration: 2500,
            horizontalPosition: 'center',
            verticalPosition: 'top'
          });

          this.router.navigate(['/']); // redirect
        });
    }

  }
}
}