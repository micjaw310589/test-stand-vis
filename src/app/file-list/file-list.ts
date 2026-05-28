import { CommonModule } from '@angular/common';
import { Component, inject, computed, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { FileService } from '../services/file-service';

@Component({
  selector: 'app-file-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './file-list.html',
  styleUrl: './file-list.css',
})
export class FileList {
  private sanitizer = inject(DomSanitizer);
  private fileService = inject(FileService);
  fileListData = signal<string>('');

  constructor(){
    this.fetchFileList();
  }

  private fetchFileList(){
    this.fileService.getFileList().subscribe({
      next: (data) => {
        this.fileListData.set(data);
      },
      error: (err) => {
        console.error('Error fetching file list:', err);
        this.fileListData.set('Error loading file list');
      }
    })
  }

  safeHtml = computed(() => {
    const html = this.fileListData();
    return html ? this.sanitizer.bypassSecurityTrustHtml(html) : 'dupa!!!';
  })
}
