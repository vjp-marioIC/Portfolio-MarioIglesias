import { Component, Input  } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-comentario-post',
  imports: [DatePipe, RouterLink],
  templateUrl: './comentario-post.component.html',
  styleUrls: ['./comentario-post.component.scss']
})
export class ComentarioPostComponent {
  // VARIABLES
  @Input() comentarioPost!: any;
}
