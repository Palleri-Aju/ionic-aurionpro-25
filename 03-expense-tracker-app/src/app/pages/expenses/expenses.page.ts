import {
  Component,
  computed,
  inject,
  OnInit,
  signal,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonList,
  IonItemSliding,
  IonItem,
  IonLabel,
  IonItemOptions,
  IonItemOption,
  IonFab,
  IonFabButton,
  IonIcon,
  IonButtons,
  IonButton,
} from '@ionic/angular/standalone';
import { ExpenseService } from 'src/app/services/expense.service';
import { Expense } from 'src/app/models/expenses.model';
import { addIcons } from 'ionicons';
import { addOutline, funnelOutline, trashOutline } from 'ionicons/icons';
import {
  AlertController,
  ModalController,
  PopoverController,
} from '@ionic/angular';
import { AddExpenseComponent } from './add-expense/add-expense.component';
import { UiService } from 'src/app/services/ui.service';
import {
  PopoverComponent,
  type ExpenseFilter,
} from './popover/popover.component';

@Component({
  selector: 'app-expenses',
  templateUrl: './expenses.page.html',
  styleUrls: ['./expenses.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonList,
    IonItemSliding,
    IonItem,
    IonLabel,
    IonItemOptions,
    IonItemOption,
    IonFab,
    IonFabButton,
    IonIcon,
    IonButtons,
    IonButton,
  ],
})
export class ExpensesPage implements OnInit {
  constructor() {
    addIcons({ addOutline, trashOutline, funnelOutline });
  }

  @ViewChild('list', { static: true }) list!: IonList;
  private expenseService = inject(ExpenseService);
  private modalCtrl = inject(ModalController);
  private alert = inject(AlertController);
  private popoverCtrl = inject(PopoverController);
  private uiService = inject(UiService);

  expenseItems = computed(() => this.expenseService.expenses());

  selectedFilter = signal<ExpenseFilter>('all');

  filteredExpenses = computed(() => {
    const items = this.expenseItems();
    const f = this.selectedFilter();
    switch (f) {
      case 'today':
        return items.filter((e) => isToday(e.date));
      case 'week':
        return items.filter((e) => isInThisWeek(e.date));
      case 'month':
        return items.filter((e) => isInThisMonth(e.date));
      case 'older':
        return items.filter((e) => isOlderThanThisMonth(e.date));
      default:
        return items;
    }
  });

  ngOnInit() {}

  // async deleteExpense(id: number) {
  //   const a = await this.alert.create({
  //     header: 'Delete expense?',
  //     message: 'This cannot be undone.',
  //     buttons: [
  //       { text: 'Cancel', role: 'cancel' },
  //       {
  //         text: 'Delete',
  //         role: 'destructive',
  //         handler: async () => {
  //           this.expenseService.delete(id);
  //           this.uiService.toast(
  //             'Expense Item Deleted successfully',
  //             1400,
  //             'danger'
  //           );
  //         },
  //       },
  //     ],
  //   });
  //   await a.present();
  //   await a.onDidDismiss();
  //   await this.list.closeSlidingItems();
  // }

  async deleteExpense(id: number) {
    const a = await this.alert.create({
      header: 'Delete expense?',
      message: 'This cannot be undone.',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        { text: 'Delete', role: 'confirm' },
      ],
    });
    await a.present();

    const { role } = await a.onDidDismiss();
    if (role === 'confirm') {
      this.expenseService.delete(id);
      this.uiService.toast('Expense Item Deleted successfully', 1400, 'danger');
    }
    await this.list.closeSlidingItems();
  }

  async openAddDialog() {
    const m = await this.modalCtrl.create({
      component: AddExpenseComponent,
    });
    await m.present();
  }

  async openFilter(ev: Event) {
    const pop = await this.popoverCtrl.create({
      component: PopoverComponent,
      event: ev,
      showBackdrop: true,
      alignment: 'end',
    });
    await pop.present();
    const { role, data } = await pop.onDidDismiss<{ filter: ExpenseFilter }>();
    if (role === 'confirm' && data?.filter) {
      this.selectedFilter.set(data.filter);
    }
  }
}

function parseYMD(ymd: string): number {
  const [y, m, d] = ymd.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}
function todayYMD(): string {
  return new Date().toISOString().slice(0, 10);
}

function isToday(ymd: string): boolean {
  return ymd === todayYMD();
}
function startOfISOWeekUTC(d: Date): number {
  const day = d.getUTCDay() || 7; // 1..7, Monday=1
  const start = new Date(
    Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())
  );
  start.setUTCDate(start.getUTCDate() - (day - 1));
  return start.getTime();
}
function endOfISOWeekUTC(d: Date): number {
  return startOfISOWeekUTC(d) + 7 * 24 * 3600 * 1000; // exclusive
}
function isInThisWeek(ymd: string): boolean {
  const now = new Date();
  const t = parseYMD(ymd);
  return t >= startOfISOWeekUTC(now) && t < endOfISOWeekUTC(now);
}
function isInThisMonth(ymd: string): boolean {
  const now = new Date();
  const start = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1);
  const next = Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1);
  const t = parseYMD(ymd);
  return t >= start && t < next;
}
function isOlderThanThisMonth(ymd: string): boolean {
  const now = new Date();
  const start = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1);
  return parseYMD(ymd) < start;
}
