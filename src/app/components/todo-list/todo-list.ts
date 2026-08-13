import { Component, input, output } from '@angular/core';
import { Todo } from '../app-component/app-component';
import { TodoItem } from "../todo-item/todo-item";

@Component({
  selector: 'app-todo-list',
  imports: [TodoItem],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {
  todos = input.required<Todo[]>();
  deleteTodo = output<number>();
  toggleTodo = output<number>();
}
