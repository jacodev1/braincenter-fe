import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { LoginRequestDto } from '../dto/LoginRequestDto';


@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.backend.url; 

  constructor(private http: HttpClient) {}

  login(credentials: LoginRequestDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/login`, credentials).pipe(
      tap(() => {
        console.log('Login effettuato, il browser ha ricevuto il cookie.');
      })
    );
  }

  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/logout`, {});
  }
}