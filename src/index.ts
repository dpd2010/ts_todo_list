import { TodoItem } from "./todoItem";
import { TodoCollection } from "./todoCollection";

let todos: TodoItem[] = [
    new TodoItem( 1, "buy flowers"), new TodoItem(2, "get shoes"), new TodoItem(3, "collect tickets"), new TodoItem(4,"call Darsh", true)];

let collection: TodoCollection = new TodoCollection("adam", todos);

console.clear();
console.log(`${collection.userName}'s Todo List`);

//let newId: number = collection.addTodo("go for run");
//let todoItem: TodoItem = collection.getTodoById(newId);
//todoItem.printDetails();
//collection.addTodo (todoItem);
collection.getTodoItems (true).forEach(item => item.printDetails())