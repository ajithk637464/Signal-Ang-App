import { Component } from '@angular/core';

@Component({
  selector: 'app-topbar',
  standalone: true,
  templateUrl: './topbar.component.html',
  styleUrls: ['./topbar.component.css']
})
export class TopbarComponent {
    public isDropdownOpen: boolean = false;
    constructor(){
        
    }
     selectGroup (group: any) {

    }
    toggleDropdown() {

    }
}
