import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { DirtyAware } from 'src/app/core/guards/dirty-exit-guard';
import { FormsModule } from '@angular/forms';
import { logLC } from '../../core/utils/lifecycle-logger';

@Component({
  standalone: true,
  selector: 'app-compose',
  imports: [IonicModule, RouterModule, FormsModule],
  templateUrl: './compose.page.html',
})
export class ComposePage implements DirtyAware {
  note = '';

  constructor() { logLC('Compose', 'constructor'); }
  ngOnInit()   { logLC('Compose', 'ngOnInit'); }
  ngOnDestroy(){ logLC('Compose', 'ngOnDestroy'); }

  ionViewWillEnter() { logLC('Compose', 'ionViewWillEnter'); }
  ionViewDidEnter()  { logLC('Compose', 'ionViewDidEnter'); }
  ionViewWillLeave() { logLC('Compose', 'ionViewWillLeave'); }
  ionViewDidLeave()  { logLC('Compose', 'ionViewDidLeave'); }

  isDirty() {
  const dirty = this.note.trim().length > 0;
  console.log('[Compose] isDirty =', dirty, 'note=', this.note);
  return dirty;
}
}
