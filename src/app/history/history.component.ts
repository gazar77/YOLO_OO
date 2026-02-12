import { Component } from '@angular/core';

@Component({
  selector: 'app-history',
  standalone: false,
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css']
})
export class HistoryComponent {

  history: any[] = [];
  loading = true;

  ngOnInit(): void {
    this.loadHistory();
  }

  // ======================
  // تحميل التاريخ من السيرفر
  // ======================
  loadHistory() {
    this.loading = true;
    fetch('http://127.0.0.1:8000/history')
      .then(res => res.json())
      .then(data => {
        this.history = data.map((item: any) => {
          if (item.annotated_image_base64) {
            return { ...item, annotated_image: item.annotated_image_base64 };
          }
          return item;
        });
        this.loading = false;
      })
      .catch(err => {
        console.error(err);
        this.loading = false;
      });
  }

  // ======================
  // تحميل JSON لأي عنصر
  // ======================
  downloadJSON(item: any) {
    const blob = new Blob([JSON.stringify(item, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `result_${item.date}.json`;
    a.click();
    window.URL.revokeObjectURL(url);
  }

  // ======================
  // حذف عنصر واحد من History
  // ======================
  deleteHistoryItem(id: string) {
    if (!confirm("هل أنت متأكد أنك تريد حذف هذا التحليل؟")) return;

    fetch(`http://127.0.0.1:8000/history/${id}`, { method: 'DELETE' })
      .then(res => res.json())
      .then(data => {
        console.log(data.message);
        // تحديث الـ Frontend بدون إعادة تحميل الصفحة
        this.history = this.history.filter(item => item.id !== id);
      })
      .catch(err => {
        console.error(err);
        alert("حدث خطأ أثناء الحذف!");
      });
  }

  // ======================
  // مسح كل History
  // ======================
  clearHistory() {
    if (!confirm("هل أنت متأكد أنك تريد مسح كل التحاليل؟")) return;

    fetch('http://127.0.0.1:8000/history', { method: 'DELETE' })
      .then(res => {
        if (res.ok) {
          this.history = []; // تنظيف الـ Frontend
          alert("تم مسح كل التحاليل بنجاح!");
        } else {
          alert("حدث خطأ أثناء المسح!");
        }
      })
      .catch(err => {
        console.error(err);
        alert("حدث خطأ أثناء المسح!");
      });
  }
}
