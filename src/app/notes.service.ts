import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Note } from './models/note.model';

const KEY = 'stickyNotes';

@Injectable({ providedIn: 'root' })
export class NotesService {
  public readonly store$ = new BehaviorSubject<Note[]>(this.load());
  readonly notes$ = this.store$.asObservable();

  add(note: Note) { this.update([note, ...this.store$.value]); }
  updateNote(note: Note) {
    this.update(this.store$.value.map(n => n.id === note.id ? note : n)); 
  }
  delete(id: string) {
    this.update(this.store$.value.filter(n => n.id !== id));
  } 

  /* ---------- helpers ---------- */
  public update(list: Note[]) {
    localStorage.setItem(KEY, JSON.stringify(list));
    this.store$.next(list);
  }
  public load(): Note[] {
    const raw = localStorage.getItem(KEY);

    // HIGHLIGHT: First, check if the data is non-existent or the bad "undefined" string.
    if (!raw || raw === 'undefined') {
      return []; // In either case, safely return an empty array.
    }
    
    // HIGHLIGHT: Next, use a try...catch block as a final defense.
    // This will catch any other possible malformed JSON.
    try {
      const notes = JSON.parse(raw);
      // Ensure the parsed data is actually an array before returning.
      return Array.isArray(notes) ? notes : [];
    } catch (e) {
      console.error("Error parsing sticky notes from localStorage:", e);
      // If parsing fails for any reason, clear the bad data and start fresh.
      localStorage.removeItem(KEY);
      return [];
    }
  }
}
