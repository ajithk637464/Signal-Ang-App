import { Component } from "@angular/core";
import { AddPatientComponent } from "../AddPatient/add-patient-component/add-patient-component";

@Component({
    selector: 'app-reports-component',
    standalone: true,
    imports: [AddPatientComponent],
    templateUrl: './reports.component.html',
    styleUrl: './reports.component.css'
})

export class ReportsComponent {
    
}