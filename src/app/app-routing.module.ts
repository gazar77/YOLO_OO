import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { UploadComponent } from './upload/upload.component';
import { ResultsComponent } from './results/results.component';
import { HistoryComponent } from './history/history.component';
import { AboutComponent } from './about/about.component';
import { WhatIsCatheterizationComponent } from './what-is-catheterization/what-is-catheterization.component';
import { CatheterizationTypesComponent } from './catheterization-types/catheterization-types.component';
import { AiDetectionComponent } from './ai-detection/ai-detection.component';
import { TreatmentMethodsComponent } from './treatment-methods/treatment-methods.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'upload', component: UploadComponent },
  { path: 'results', component: ResultsComponent },
  { path: 'history', component: HistoryComponent },
  { path: 'about', component: AboutComponent },
  { path: 'what-is-catheterization', component: WhatIsCatheterizationComponent },
  { path: 'catheterization-types', component: CatheterizationTypesComponent },
  { path: 'ai-detection', component: AiDetectionComponent },
  { path: 'treatment-methods', component: TreatmentMethodsComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
