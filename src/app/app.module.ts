import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EmpFormComponent } from './shared/ganeshComponent/emp-form/emp-form.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {FormsModule}  from '@angular/forms'
@NgModule({
  declarations: [
    AppComponent,
    EmpFormComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
