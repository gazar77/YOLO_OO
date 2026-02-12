import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { UploadComponent } from './upload/upload.component';
import { ResultsComponent } from './results/results.component';
import { HistoryComponent } from './history/history.component';
import { AboutComponent } from './about/about.component';
import { WhatIsCatheterizationComponent } from './what-is-catheterization/what-is-catheterization.component';
import { CatheterizationTypesComponent } from './catheterization-types/catheterization-types.component';
import { AiDetectionComponent } from './ai-detection/ai-detection.component';
import { TreatmentMethodsComponent } from './treatment-methods/treatment-methods.component';

import { provideHttpClient } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    UploadComponent,
    ResultsComponent,
    HistoryComponent,
    AboutComponent,
    WhatIsCatheterizationComponent,
    CatheterizationTypesComponent,
    AiDetectionComponent,
    TreatmentMethodsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideHttpClient()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
