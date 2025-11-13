import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Contact } from '../../models/contact.model';

interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  private http = inject(HttpClient);

  // Holds currently loaded contacts
  contacts = signal<Contact[]>([]);

  load(q = '', page = 0, size = 20): void {
    let params = new HttpParams()
      .set('q', q)
      .set('page', page)
      .set('size', size)
      .set('sort', 'lastName,asc');

    this.http
      .get<Page<Contact>>(`${environment.apiBaseUrl}/contacts`, { params })
      .subscribe({
        next: (res) => this.contacts.set(res.content),
        error: (err) => {
          console.error('Failed to load contacts', err);
          this.contacts.set([]);
        },
      });
  }

  create(payload: Omit<Contact, 'id'>) {
    return this.http.post<Contact>(
      `${environment.apiBaseUrl}/contacts`,
      payload
    );
  }

  update(id: number, payload: Omit<Contact, 'id'>) {
    return this.http.put<Contact>(
      `${environment.apiBaseUrl}/contacts/${id}`,
      payload
    );
  }

  delete(id: number) {
    return this.http.delete<void>(
      `${environment.apiBaseUrl}/contacts/${id}`
    );
  }
}
