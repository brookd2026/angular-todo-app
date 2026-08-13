import { Component, Input, input, output } from '@angular/core';
import { Todo } from '../app-component/app-component';

@Component({
  selector: 'app-todo-item',
  imports: [],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class TodoItem {
  @Input({ required: true }) todo!: Todo;  
  delete = output<number>();
  toggle = output<number>();
/*
            [todo]="item"
            (delete)="deleteTodo.emit($event)"
            (toggle)="toggleTodo.emit($event)"
*/



}
