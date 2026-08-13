import { Component, signal } from '@angular/core';
import { TodoInput } from "../todo-input/todo-input";
import { TodoList } from "../todo-list/todo-list";

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-component',
  imports: [TodoInput, TodoList],
  templateUrl: './app-component.html',
  styleUrl: './app-component.css',
})
export class AppComponent {
  todos = signal<Todo[]>([]);

  // constructor() {
  //   this.handleAddTodo("Test1");
  //   this.handleAddTodo("Test2");
  //   console.log(this.todos);
  // }

  handleAddTodo(title: string) {
    const newTodo: Todo = 
    {
      id: Date.now(),
      title,
      completed: false
    };

    //this.todos.push(newTodo);

    this.todos.update(list => [...list, newTodo]);
  }

  handleToggleTodo(id: number) {
    this.todos.update(list => 
      list.map(todo => todo.id === id ? 
        {...todo, completed: !todo.completed } : todo)
    );
  }

  handleDeleteTodo(id: number) {
    this.todos.update(list => list.filter(todo => todo.id !== id));
  }

}
