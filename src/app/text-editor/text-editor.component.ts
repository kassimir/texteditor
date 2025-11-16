import { Component } from '@angular/core';

@Component({
  selector: 'app-text-editor',
  template: `
    <div class="editor-container">
      <div class="toolbar">
        <button (click)="bold()">Bold</button>
        <button (click)="italic()">Italic</button>
        <button (click)="underline()">Underline</button>
      </div>
      <div class="editor" contenteditable="true" (input)="onInput($event)">
        Start typing here...
      </div>
    </div>
  `,
  styles: [`
    .editor-container {
      border: 1px solid #ccc;
      border-radius: 4px;
      overflow: hidden;
    }
    .toolbar {
      padding: 10px;
      background: #f5f5f5;
      border-bottom: 1px solid #ccc;
    }
    .toolbar button {
      margin-right: 5px;
      padding: 5px 10px;
      border: 1px solid #ccc;
      border-radius: 3px;
      background: white;
      cursor: pointer;
    }
    .toolbar button:hover {
      background: #e9e9e9;
    }
    .editor {
      min-height: 200px;
      padding: 15px;
      outline: none;
    }
  `]
})
export class TextEditorComponent {
  onInput(event: Event) {
    const target = event.target as HTMLElement;
    // Handle input changes here
  }

  bold() {
    document.execCommand('bold', false);
  }

  italic() {
    document.execCommand('italic', false);
  }

  underline() {
    document.execCommand('underline', false);
  }
} 