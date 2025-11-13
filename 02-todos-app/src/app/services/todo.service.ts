import { effect, Injectable, signal } from "@angular/core";
import { Todo } from "../models/todo.model";

const TODOS_KEY = 'todos_key';

function loadTodos():Todo[]{
    try{
        const todoData = localStorage.getItem(TODOS_KEY);
        return todoData? (JSON.parse(todoData) as Todo[]):[];    
    }
    catch{
        return [];
    }

}

@Injectable({providedIn:"root"})
export class TodoService{
    
    private _todos = signal<Todo[]>(loadTodos());
    readonly todos = this._todos.asReadonly();

    private nextId = this.getNextId(this._todos());

    constructor(){
        effect(()=>{
            localStorage.setItem(TODOS_KEY,JSON.stringify(this._todos()));
        });
    }

    getNextId(list: Todo[]) {
       return list.length? Math.max(...list.map(t=>t.id))+1 : 1;
    }

    add(title:string){
        const tempTitle = title.trim();
        if(!tempTitle){
            return;
        }
        const todoItem:Todo = {id:this.getNextId(this._todos()),title:tempTitle,done:false};
        this._todos.update(list=> [...list, todoItem]);
        console.log(this._todos());
    }

    update(id:number,title:string){
        const tempTitle = title.trim();
         if(!tempTitle){
            return;
        }
        this._todos.update((list)=> list.map(t=>t.id ===id? {...t,title:tempTitle}:t));
    }

    toggle(id:number){
        this._todos.update(list=> list.map(t=>t.id===id?{...t,done:!t.done}:t));
        console.log(this._todos());
        
    }

    delete(id:number){
        console.log(id);
        this._todos.update(list=>list.filter(t=>t.id!==id));
    }

    getById(id:number){
        return this._todos().find(t=>t.id===id);
    }

}