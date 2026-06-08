import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators , ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

export interface PatientInformation {
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  gender: string;
  healthCardNumber: string;
  healthCardVersionCode: string;
  patientChartNumber: string;
  language: string;
  mainPrescriber: string;
}

export interface PatientAddress {
  addressLine1: string;
  addressLine2: string;
  postalCode: string;
  city: string;
  provinceOrState: string;
  country: string;
}

export interface PatientContactInformation {
  workPhone: string;
  cellPhone: string;
  homePhone: string;
  email: string;
}

export interface AddPatientModel {
  patientInformation: PatientInformation;
  patientAddress: PatientAddress;
  patientContactInformation: PatientContactInformation;
}

@Component({
  selector: 'app-add-patient-component',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, CommonModule, MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule],
  templateUrl: './add-patient-component.html',
  styleUrl: './add-patient-component.css',
})

export class AddPatientComponent {
  submitted = false;
  errorMessages: { [key:string]: string } = {
    firstNameRequired: "First Name is required",
    lastNameRequired: "Last Name is required",
    firstNameMinLenMsg: "First Name must be 2 characters long",
    lastNameMinLenMsg: "Last Name must be 2 characters long",
    dateOfBirthRequired: "Date of Birth is required",
    genderRequired: "Gender is required"
  }
  private fb = inject(FormBuilder);

  addPatientForm = this.fb.nonNullable.group({
    patientInformation: this.fb.nonNullable.group({
      firstName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(255)],],
      lastName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(255)],],
      dateOfBirth: [null, [Validators.required]],
      gender: ['', [Validators.required]],
      healthCardNumber: [''],
      healthCardVersionCode: [''],
      patientChartNumber: [''],
      language: [''],
      mainPrescriber: [''],
    }),
    patientAddress: this.fb.nonNullable.group({
      addressLine1: [''],
      addressLine2: [''],
      postalCode: [''],
      city: [''],
      provinceOrState: [''],
      country: ['']
    }),
    patientContactInformation: this.fb.nonNullable.group({
      workPhone: [''],
      cellPhone: [''],
      homePhone: [''],
      email: ['']
    })
  });

  onSubmit() {
    this.submitted = true;
  }

  hasValid(fieldError: string) : boolean {
    const patientInformationControl = this.addPatientForm.controls.patientInformation.controls;
    const patientAddressControl = this.addPatientForm.controls.patientInformation.controls;
    const patientContactInformationControl = this.addPatientForm.controls.patientInformation.controls;

    switch(fieldError)
    {
      case "firstName":
        return !!(patientInformationControl.firstName.errors);
      case "lastName":
        return !!(patientInformationControl.lastName.errors);
      case "gender":
        return !!(patientInformationControl.gender.errors);
      case "dateOfBirth":
        return !!(patientInformationControl.dateOfBirth.errors);
      case "firstNameRequired":
        return patientInformationControl.firstName.errors?.['required'];
      case "lastNameRequired":
        return patientInformationControl.lastName.errors?.['required'];
      case "dateOfBirthRequired":
        return patientInformationControl.dateOfBirth.errors?.['required'];
      case "genderRequired":
        return patientInformationControl.gender.errors?.['required'];
      default:
        return false;
    }
  }
}
