// src/app/sticky-notes/sticky-notes.component.ts

import { Component } from '@angular/core'; // Importing necessary Angular core module
import { NotesService } from '../notes.service'; // The service that manages notes
import { Note } from '../models/note.model'; //Defines the note data structure
import { v4 as uuid } from 'uuid'; //for generating unique IDs

@Component({
  selector: 'app-sticky-notes',
  templateUrl: './sticky-notes.component.html',
  styleUrls: ['./sticky-notes.component.css']
})
export class StickyNotesComponent {
  // properties
  colorIndex = 0;
  notes$ = this.notesSvc.notes$;
  open = true; // The 'open' property for the toggle
  colours = ['#fff9c4', '#c8e6c9', '#ffe0b2', '#bbdefb', '#f8bbd0'];

  // The constructor injects the service
  constructor(public notesSvc: NotesService) {}

  // The methods your template calls are defined here
  trackById = (_: number, n: Note) => n.id;

  add() {
  // Select the next color in order
  const previousNotes = this.notesSvc.store$.value;
  let colour = this.colours[this.colorIndex];

  // Prevent same color on consecutive notes
  if (previousNotes.length > 0 && previousNotes[0].color === colour) {
    // Skip to next color if last note uses this color
    this.colorIndex = (this.colorIndex + 1) % this.colours.length;
    colour = this.colours[this.colorIndex];
  }

  // Prepare for next add
  this.colorIndex = (this.colorIndex + 1) % this.colours.length;

  const now = Date.now();
  this.notesSvc.add({ id: uuid(), text: '', color: colour, created: now, updated: now });
}


  save(note: Note, textarea: HTMLTextAreaElement) {
    // This check prevents saving an unchanged note
    if (note.text !== textarea.value) {
      note.text = textarea.value;
      note.updated = Date.now();
      this.notesSvc.updateNote({ ...note });
    }
  }

  remove(id: string) {
    this.notesSvc.delete(id);
  }
}
