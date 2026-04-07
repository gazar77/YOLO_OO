import { Injectable, Inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { DOCUMENT } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private currentLang: string = 'ar';

  constructor(
    private translate: TranslateService,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.initLanguage();
  }

  private initLanguage() {
    this.translate.addLangs(['en', 'ar']);
    this.translate.setDefaultLang('ar');

    const savedLang = localStorage.getItem('appLang');
    this.currentLang = savedLang || 'ar';
    
    this.translate.use(this.currentLang);
    this.updateLayoutDirection();
  }

  public setLanguage(lang: 'en' | 'ar') {
    this.currentLang = lang;
    localStorage.setItem('appLang', lang);
    this.translate.use(lang);
    this.updateLayoutDirection();
  }

  public toggleLanguage() {
    const newLang = this.currentLang === 'ar' ? 'en' : 'ar';
    this.setLanguage(newLang);
  }

  public getCurrentLanguage(): string {
    return this.currentLang;
  }

  private updateLayoutDirection() {
    const htmlTag = this.document.getElementsByTagName('html')[0] as HTMLHtmlElement;
    if (this.currentLang === 'ar') {
      htmlTag.dir = 'rtl';
      htmlTag.lang = 'ar';
      this.document.body.dir = 'rtl';
    } else {
      htmlTag.dir = 'ltr';
      htmlTag.lang = 'en';
      this.document.body.dir = 'ltr';
    }
  }
}
