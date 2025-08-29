import { Component } from '@angular/core';
import { NotesService } from '../notes.service';
import { Note } from '../models/note.model';
import { v4 as uuid } from 'uuid';

@Component({
  selector: 'app-sticky-notes',
  templateUrl: './sticky-notes.component.html',
  styleUrls: ['./sticky-notes.component.css']
})
export class StickyNotesComponent {
  colorIndex = 0;
  notes$ = this.notesSvc.notes$;
  open = true;
  colours = ['#fff9c4', '#c8e6c9', '#ffe0b2', '#bbdefb', '#f8bbd0'];

  // Formatting states
  boldActive = false;
  italicActive = false;
  underlineActive = false;
  listActive = false;

  constructor(public notesSvc: NotesService) {}

  trackById = (_: number, n: Note) => n.id;

  add() {
    const previousNotes = this.notesSvc.store$.value;
    let colour = this.colours[this.colorIndex];

    if (previousNotes.length > 0 && previousNotes[0].color === colour) {
      this.colorIndex = (this.colorIndex + 1) % this.colours.length;
      colour = this.colours[this.colorIndex];
    }

    this.colorIndex = (this.colorIndex + 1) % this.colours.length;
    const now = Date.now();

    this.notesSvc.add({
      id: uuid(),
      text: '',
      color: colour,
      created: now,
      updated: now
    });
  }

  save(note: Note, event: any) {
    const newContent = event.target.innerHTML;
    if (note.text !== newContent) {
      note.text = newContent;
      note.updated = Date.now();
      this.notesSvc.updateNote({ ...note });
    }
  }

  remove(id: string) {
    this.notesSvc.delete(id);
  }

  format(command: string) {
    document.execCommand(command, false, '');
    this.refreshToolbarState();
  }

  refreshToolbarState() {
    this.boldActive = document.queryCommandState('bold');
    this.italicActive = document.queryCommandState('italic');
    this.underlineActive = document.queryCommandState('underline');
    this.listActive = document.queryCommandState('insertUnorderedList');
  }
}
