import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FileService {  
  constructor(private http: HttpClient) { }

  getFileList() : Observable<string> {
    return this.http.get('/download', { responseType: 'text'});
  }
}
