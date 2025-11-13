import { Component, computed, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonCheckbox, IonButton, IonFab, IonFabButton, IonIcon, IonFooter, IonChip } from '@ionic/angular/standalone';
import { TodoService } from 'src/app/services/todo.service';
import { addIcons } from 'ionicons';
import { add, playOutline } from 'ionicons/icons';
import { Router } from '@angular/router';
import { UIService } from 'src/app/services/ui-toast.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonList,
    IonItem,
    IonLabel,
    IonCheckbox,
    IonButton,
    IonFab,
    IonFabButton,
    IonIcon,
    IonFooter,
    IonChip
],
})
export class HomePage {
  constructor() {
    addIcons({ add, playOutline });
  }

  router = inject(Router);
  uiService = inject(UIService);
  private todoService = inject(TodoService);
  todos = this.todoService.todos;

  todosCountSignal =  computed(()=>this.todoService.todos().length);
  completedCountSignal = computed(()=> this.todoService.todos().filter(t=>t.done).length);

  addTodo() {
    this.router.navigateByUrl('/form');
  }

  removeTodo(id: number) {
    console.log(id);
    this.todoService.delete(id);
    this.uiService.toast('The task has been deleted', 1500, 'danger');
  }

  toggle(id: number) {
    this.todoService.toggle(id);
    this.uiService.toast('Task status changed');
  }

  editTodo(id: number) {
    this.router.navigate(['/form', id]);
  }
}
