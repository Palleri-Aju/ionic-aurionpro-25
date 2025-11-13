import { Component, inject, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import {
  IonModal,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonButton,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonDatetimeButton,
  IonDatetime,
} from '@ionic/angular/standalone';
import {
  FormBuilder,
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ExpenseService } from 'src/app/services/expense.service';
import { Expense } from 'src/app/models/expenses.model';
import { UiService } from 'src/app/services/ui.service';

function todayDate(): string {
  return new Date().toISOString().slice(0, 10); // 'YYYY-MM-DD'
}

@Component({
  selector: 'app-add-expense',
  templateUrl: './add-expense.component.html',
  styleUrls: ['./add-expense.component.scss'],
  imports: [
    ReactiveFormsModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonButton,
    IonTitle,
    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    FormsModule,
    IonDatetimeButton,
    IonDatetime,
    IonModal,
  ],
})
export class AddExpenseComponent implements OnInit {
  constructor() {}

  private modalCtrl = inject(ModalController);
  private fb = inject(FormBuilder);
  private expenseService = inject(ExpenseService);
  private uiService = inject(UiService);

  form = this.fb.group({
    title: ['', Validators.required],
    amount: [0, [Validators.required, Validators.min(1)]],
    category: [''],
    date: new FormControl<string>(todayDate(), {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  ngOnInit() {}

  close() {
    this.modalCtrl.dismiss();
  }

  async save() {
    const v = this.form.getRawValue();
    const title = (v.title ?? '').trim();
    const amount = Number(v.amount ?? 0);
    if (!title || amount <= 0) return;
    const newExpense = {
      title,
      amount,
      date: v.date,
      category: (v.category || '').trim() || undefined,
    };
    this.expenseService.add(newExpense);
    console.log(newExpense);
    await this.close();
    this.uiService.toast('Expense Item Added successfully', 1400, 'success');
  }

  private isoToEpochMs(iso: string): number {
    const dstr = iso.slice(0, 10);
    const y = +dstr.slice(0, 4);
    const m = +dstr.slice(5, 7);
    const d = +dstr.slice(8, 10);
    return new Date(y, m - 1, d, 0, 0, 0, 0).getTime();
  }

  epochMsToISODate(ts?: number | null): string | null {
    if (!ts && ts !== 0) return null;
    const d = new Date(ts);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }
}
