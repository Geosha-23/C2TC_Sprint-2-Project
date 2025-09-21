import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CollegeService {
  API = "http://localhost:8080";

  constructor(private http: HttpClient) { }

  // Create / Register College
  public registerCollege(collegeData: any) {
    return this.http.post(`${this.API}/college`, collegeData);
  }

  // Get All Colleges
  public getColleges() {
    return this.http.get(`${this.API}/college`);
  }

  // Delete College
  public deleteCollege(collegeId: any) {
    return this.http.delete(`${this.API}/college/${collegeId}`);
  }

  // Update College
  public updateCollege(college: any) {
    return this.http.put(`${this.API}/college/${college.collegeid}`, college);
  }
}
