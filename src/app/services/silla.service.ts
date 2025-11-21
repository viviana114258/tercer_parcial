import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SillaService {

  private apiUrl = 'http://localhost:8080/sillas';

  constructor(private http: HttpClient) { }

  // GET ALL
  listar(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  // GET ONE
  obtener(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  // POST
  crear(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  // PUT
  actualizar(id: number, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  // DELETE
  borrar(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
