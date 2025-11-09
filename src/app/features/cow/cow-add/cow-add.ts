import { Component } from '@angular/core';
import { AbstractControl, FormArray, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DatePicker } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { CowStateService } from '../../../core/state/cow.state.service';
import { Router } from '@angular/router';
import { CardModule } from 'primeng/card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cow-add',
  imports: [
    InputTextModule, 
    SelectModule, 
    DatePicker, 
    ReactiveFormsModule, 
    ButtonModule,
    CardModule,
    CommonModule
  ],
  templateUrl: './cow-add.html',
  styleUrl: './cow-add.scss',
})
export class CowAdd {
  gender: string[] = ['Male', 'Female'];
  pen: string[] = ["Milking", "Calving", "Calf", "Sick", "Heifer", "Holding", "Feeding", "Weaning"];
  status: string[] = ['Active', 'In Treatment', 'Deceased'];

  cowForm: FormGroup = new FormGroup({
    id: new FormControl('', [Validators.required, this.uniqueEarTagValidator.bind(this)]),
    sex: new FormControl('', Validators.required),
    pen: new FormControl('', Validators.required),
    status: new FormControl('Active', Validators.required),
    weight: new FormControl('', [this.positiveNumberValidator]),
    lastEventDate: new FormControl(''),
    events: new FormArray([
      new FormGroup({
        date: new FormControl(''),
        description: new FormControl('')
      })
    ])
  })

  // Maximum date for datepickers (yesterday - to disable current and future dates)
  maxDate: Date = new Date();
  
  constructor(
    public cowStateService: CowStateService, 
    public router: Router) 
  {
    // Set maxDate to yesterday (disable today and all future dates)
    this.maxDate.setDate(this.maxDate.getDate() - 1);
    this.maxDate.setHours(23, 59, 59, 999); // Set to end of yesterday
  }

  // To Get the events
  get events(): FormArray {
    return this.cowForm.get('events') as FormArray;
  }

  // To Add an event
  addEvent() {
    const eventGroup = new FormGroup({
      date: new FormControl(''),
      description: new FormControl('')
    });
    this.events.push(eventGroup);
  }

  // To Remove an event
  removeEvent(index: number) {
    if (this.events.length > 1) {
      this.events.removeAt(index);
    }
  }

  // To Add a cow
  onAddCow() {
    if(!this.cowForm.valid) {
      this.cowForm.markAllAsTouched();
      return;
    }
    
    const formValue = { ...this.cowForm.value };
    
    if (formValue.lastEventDate) {
      formValue.lastEventDate = new Date(formValue.lastEventDate).toISOString();
    }
    
    if (formValue.events && formValue.events.length > 0) {
      formValue.events = formValue.events.map((event: any) => ({
        date: event.date ? new Date(event.date).toISOString() : '',
        description: event.description || ''
      })).filter((event: any) => event.date && event.description);
    }
    
    if (formValue.weight) {
      formValue.weight = Number(formValue.weight);
    }
    
    this.cowStateService.addCow(formValue);  
    this.cowForm.reset();
    this.router.navigate(['/']);
  }

   // To Validate the unique ear tag
   uniqueEarTagValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value || control.value === '') {
      return null;
    }
    const earTag = control.value.trim();
    
    if (this.cowStateService.earTagExists(earTag)) {
      return { isEarTagExists: true };
    }else {
      return null;
    }
  }

  // To Validate the positive number
  positiveNumberValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value || control.value === '') {
      return null;
    }
    const value = Number(control.value);
    if (isNaN(value) || value <= 0) {
      return { positiveNumber: true };
    }else {
      return null;
    }
  }
}
