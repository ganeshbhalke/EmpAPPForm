import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-emp-form',
  templateUrl: './emp-form.component.html',
  styleUrls: ['./emp-form.component.scss']
})
export class EmpFormComponent implements OnInit {

EmpForm!:NgForm
  constructor() { }

  ngOnInit(): void {
  }
  fromDateValue: string = '';
  toDateValue: string = '';

  OnsubForm(form: NgForm) {

    if (form.valid && this.toDateValue >= this.fromDateValue) {

      console.log(form.value);

      alert('Leave Applied Successfully');

      form.reset();

      this.fromDateValue = '';
      this.toDateValue = '';
    }
  }

}
