import { Component, output } from '@angular/core';

@Component({
  selector: 'app-todo-input',
  imports: [],
  templateUrl: './todo-input.html',
  styleUrl: './todo-input.css',
})
export class TodoInput {
  addTodo = output<string>();

  submit(inputElement: HTMLInputElement) {
    const value = inputElement.value.trim();
    if (value) {
      this.addTodo.emit(value);
      inputElement.value = '';
    }
  }
}
