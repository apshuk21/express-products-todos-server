export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  userId: string;
  slug: string;
}

export interface ToggleTodoDto {
  todoId: string;
  completed: boolean;
}
