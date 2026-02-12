import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-upload',
  standalone: false,
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.css']
})
export class UploadComponent {
  selectedFile: File | null = null;
  previewImage: string | null = null;
  loading = false;
  private readonly API_URL = 'http://127.0.0.1:8000/predict';

  constructor(
    private router: Router,
    private http: HttpClient
  ) { }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    this.selectedFile = file;

    const reader = new FileReader();
    reader.onload = () => {
      this.previewImage = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  sendImage() {
    if (!this.selectedFile) {
      alert('اختار صورة الأول');
      return;
    }

    this.loading = true;

    const formData = new FormData();
    formData.append('image', this.selectedFile);

    this.http.post(this.API_URL, formData).subscribe({
      next: (data: any) => {
        // حفظ النتيجة في المخزن المحلي لتقرأها صفحة النتائج
        localStorage.setItem('analysisResult', JSON.stringify(data));
        this.loading = false;
        // الانتقال لصفحة النتائج
        this.router.navigate(['/results']);
      },
      error: (err) => {
        console.error('Error:', err);
        this.loading = false;
        alert('حدث خطأ أثناء التحليل: ' + (err.message || 'Server Error'));
      }
    });
  }
}
