import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonItem, IonInput } from '@ionic/angular/standalone';
import { ActivatedRoute, Router } from '@angular/router';
import { TodoService } from 'src/app/services/todo.service';
import { UIService } from 'src/app/services/ui-toast.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.page.html',
  styleUrls: ['./todo-form.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, ReactiveFormsModule, IonButton, IonItem, IonInput]
})
export class TodoFormPage implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private todoService = inject(TodoService);

  uiService = inject(UIService);
  isEdit = false;
  currentId?:number;
  form = this.fb.group({
    title:['',Validators.required]
  });
 

  constructor() { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    console.log(id);
    if(id){
      this.isEdit = true;
      this.currentId = +id;
      const todo = this.todoService.getById(this.currentId);
      if(todo){
        this.form.patchValue({title:todo.title});
      }
    }
  }

  async save(){
    const title = this.form.value.title?.trim();
    console.log(title);
    
    if(!title) return;

    if(this.isEdit && this.currentId!=null){
      this.todoService.update(this.currentId,title);
      await this.uiService.toast('Task updated', 1500, 'success');
    }
    else{
      this.todoService.add(title);
      await this.uiService.toast('Task Saved', 1500, 'success');
    }

    this.back()

  }

  back(){
    this.router.navigateByUrl('/')
  }
 

}
