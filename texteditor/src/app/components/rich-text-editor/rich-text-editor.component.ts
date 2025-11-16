import { Component, ElementRef, ViewChild, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

interface GoogleFont {
  family: string;
  variants: string[];
  subsets: string[];
  version: string;
  lastModified: string;
  files: { [key: string]: string };
  category: string;
  kind: string;
}

@Component({
  selector: 'app-rich-text-editor',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './rich-text-editor.component.html',
  styleUrls: ['./rich-text-editor.component.scss']
})
export class RichTextEditorComponent implements OnInit {
  @ViewChild('editor') editor!: ElementRef;
  
  fonts: { name: string; family: string }[] = [];
  isLoadingFonts = true;

  fontSizes = [
    '8pt', '10pt', '12pt', '14pt', '16pt', '18pt', '20pt', '24pt', '28pt', '36pt', '48pt', '72pt'
  ];

  colors = [
    '#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', 
    '#FF00FF', '#00FFFF', '#808080', '#800000', '#008000'
  ];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadGoogleFonts();
  }

  private loadGoogleFonts() {
    const apiKey = 'AIzaSyDfhsdtOvDePN61Syb1GPxy8Dg_Rcb3Da4'; // You'll need to get an API key from Google Cloud Console
    const url = `https://www.googleapis.com/webfonts/v1/webfonts?key=${apiKey}&sort=popularity`;
    
    this.http.get<{ items: GoogleFont[] }>(url).subscribe({
      next: (response) => {
        this.fonts = response.items.map(font => ({
          name: font.family,
          family: `${font.family}, ${font.category}`
        }));
        this.isLoadingFonts = false;
        this.loadFontStylesheets();
      },
      error: (error) => {
        console.error('Error loading Google Fonts:', error);
        // Fallback to default fonts if API fails
        this.loadDefaultFonts();
      }
    });
  }

  private loadDefaultFonts() {
    this.fonts = [
      { name: 'Roboto', family: 'Roboto, sans-serif' },
      { name: 'Open Sans', family: 'Open Sans, sans-serif' },
      { name: 'Lato', family: 'Lato, sans-serif' },
      { name: 'Montserrat', family: 'Montserrat, sans-serif' },
      { name: 'Poppins', family: 'Poppins, sans-serif' }
    ];
    this.isLoadingFonts = false;
  }

  private loadFontStylesheets() {
    const fontFamilies = this.fonts.map(font => font.name.replace(' ', '+')).join('&family=');
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${fontFamilies}&display=swap`;
    document.head.appendChild(link);
  }

  executeCommand(command: string, value: string = '') {
    document.execCommand(command, false, value);
    this.editor.nativeElement.focus();
  }

  handleTab(event: KeyboardEvent) {
    if (event.key === 'Tab') {
      event.preventDefault();
      document.execCommand('insertText', false, '\t');
    }
  }

  setFont(fontFamily: string) {
    document.execCommand('fontName', false, fontFamily);
    this.editor.nativeElement.focus();
  }

  setFontSize(size: string) {
    this.executeCommand('fontSize', size);
  }

  setColor(color: string) {
    this.executeCommand('foreColor', color);
  }

  setBackgroundColor(color: string) {
    this.executeCommand('hiliteColor', color);
  }
} 