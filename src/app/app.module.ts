// src/app/app.module.ts

import { BrowserModule } from '@angular/platform-browser'; // <-- CRITICAL for browser rendering
import { NgModule } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'; // <-- Needed for Material animations
import { FormsModule } from '@angular/forms';
// import { DragDropModule } from '@angular/cdk/drag-drop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterModule } from '@angular/router'; // <-- Needed for router-outlet

// Your component and service imports
import { AppComponent } from './app.component';
import { StickyNotesComponent } from './sticky-notes/sticky-notes.component';
import { NotesService } from './notes.service';

@NgModule({
  declarations: [
    AppComponent,
    StickyNotesComponent // <-- MUST be declared here
  ],
  imports: [
    BrowserModule, // <-- MUST be in imports
    BrowserAnimationsModule,
    FormsModule,
    // DragDropModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    RouterModule.forRoot([])
  ],
  providers: [
    NotesService // It's good practice to list it, though providedIn:'root' handles it
  ],
  bootstrap: [AppComponent] // <-- MUST bootstrap AppComponent
})
export class AppModule { }
