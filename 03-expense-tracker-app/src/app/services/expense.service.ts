import { effect, Injectable, signal } from '@angular/core';
import { Expense } from '../models/expenses.model';

const EXPENSE_KEY = 'expense_key';

function loadExpenses(): Expense[] {
    try{
        const tempExpense = localStorage.getItem(EXPENSE_KEY);
        return tempExpense? JSON.parse(tempExpense):[];
    }
    catch{
        return[];
    }
}

@Injectable({ providedIn: 'root' })
export class ExpenseService {

    private _expenses = signal<Expense[]>(loadExpenses());
    expenses = this._expenses.asReadonly();
    private nextId = this.getNextId(this._expenses());

    constructor(){
        effect(()=>localStorage.setItem(EXPENSE_KEY,JSON.stringify(this._expenses())));
    }

    getNextId(list: Expense[]) {
       return list.length? Math.max(...list.map(t=>t.id))+1 : 1;
    }

    add(e:Omit<Expense,'id'>){
        this._expenses.update(list=>[...list,{...e,id:this.nextId++}]);
        console.log(this._expenses());
        
    }

    update(id:number, patch: Partial<Expense>){
        this._expenses.update(list=>{
            return list.map(e=> e.id===id?{...e,...patch}:e);
        })
    }

    delete(id:number){
        this._expenses.update(list=>list.filter(e=>e.id!==id));
    }

    getById(id:number){
        return this._expenses().find(e=>e.id===id);
    }
    
}
