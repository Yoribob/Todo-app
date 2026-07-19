export interface Todo {
  id: string;
  text: string;
  done: boolean;
  removing?: boolean;
  isNew?: boolean;
}