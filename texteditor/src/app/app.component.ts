import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RichTextEditorComponent } from './components/rich-text-editor/rich-text-editor.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RichTextEditorComponent],
  template: `
    <div class="app-container">
      <h1>Rich Text Editor</h1>
      <app-rich-text-editor></app-rich-text-editor>
    </div>
  `,
  styles: [`
    .app-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
      
      h1 {
        text-align: center;
        margin-bottom: 20px;
        color: #333;
      }
    }
  `]
})
export class AppComponent {
  title = 'texteditor';
} 