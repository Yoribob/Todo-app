export interface Todo {
  id: string;
  text: string;
  done: boolean;
  removing?: boolean;
  isNew?: boolean;
}

export interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  clearIsNew: (id: string) => void;
}