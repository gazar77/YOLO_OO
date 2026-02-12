import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-results',
  standalone: false,
  templateUrl: './results.component.html',
  styleUrls: ['./results.component.css']
})
export class ResultsComponent implements OnInit {
  result: any = null;
  resultImage: string | null = null;
  loading = true;
  private readonly baseUrl = 'http://127.0.0.1:8000';

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    // 1. حاول تجيب البيانات اللي اتسيفت وقت الرفع
    const savedData = localStorage.getItem('analysisResult');

    if (savedData) {
      this.displayData(JSON.parse(savedData));
    } else {
      // 2. لو مفيش، نادي السيرفر (زي ما كنت عامل)
      this.fetchFromServer();
    }
  }

  fetchFromServer() {
    this.http.get<any>(`${this.baseUrl}/results/full`).subscribe({
      next: (data) => {
        this.displayData(data);
      },
      error: (err) => {
        console.error("Error fetching results:", err);
        this.loading = false;
      }
    });
  }

  displayData(data: any) {
    this.result = data;
    // التحقق من وجود الصورة بأي صيغة (Base64 أو URL)
    if (data.annotated_image_base64) {
      this.resultImage = 'data:image/jpeg;base64,' + data.annotated_image_base64;
    } else if (data.image_url) {
      this.resultImage = this.baseUrl + data.image_url;
    } else if (data.annotated_image_url) {
      this.resultImage = this.baseUrl + data.annotated_image_url;
    }
    this.loading = false;
  }
}
