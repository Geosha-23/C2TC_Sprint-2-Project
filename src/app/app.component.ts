import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { CollegeService } from './college.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'college-module';

  constructor(private collegeService: CollegeService) {
    this.getCollegeDetails();
  }

  // Add / Register new college
  addCollege(collegeForm: NgForm) {
    this.collegeService.registerCollege(collegeForm.value).subscribe(
      (resp: any) => {
        console.log(resp);
        collegeForm.reset();
        this.getCollegeDetails();
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  // Get all college records
  getCollegeDetails() {
    this.collegeService.getColleges().subscribe(
      (resp) => {
        console.log(resp);
        this.collegeDetails = resp;
      },
      (err) => {
        console.log(err);
      }
    );
  }

  // Store all college data
  collegeDetails: any = [];

  // Delete a college
  deleteCollege(college: any) {
    this.collegeService.deleteCollege(college.collegeid).subscribe(
      (resp) => {
        console.log(resp);
        this.getCollegeDetails();
      },
      (err) => {
        console.log(err);
      }
    );
  }

  // Data for updating a college
  collegeToUpdate = {
    collegeid: null as any,
    collegename: "",
    collegecode: null as any,
    location: "",
    establishedyear: null as any,
    universityname: "",
    contact: ""
  };

  // Fill update form with existing values
  editCollege(college: any) {
    this.collegeToUpdate = { ...college };
  }

  // Update an existing college
  updateCollege() {
    this.collegeService.updateCollege(this.collegeToUpdate).subscribe(
      (resp) => {
        console.log(resp);
        this.getCollegeDetails();
      },
      (err) => {
        console.log(err);
      }
    );
  }
}
