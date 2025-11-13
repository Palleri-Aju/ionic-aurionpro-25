import { Component, inject } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';
import { logLC } from '../../core/utils/lifecycle-logger';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [IonicModule, RouterModule],
  templateUrl: './login.page.html',
})
export class LoginPage {
  private router = inject(Router);

  public ls = window.localStorage;

  constructor() { logLC('Login', 'constructor'); }
  ngOnInit()   { logLC('Login', 'ngOnInit'); }
  ngOnDestroy(){ logLC('Login', 'ngOnDestroy'); }
  ionViewWillEnter() { logLC('Login', 'ionViewWillEnter'); }
  ionViewDidEnter()  { logLC('Login', 'ionViewDidEnter'); }
  ionViewWillLeave() { logLC('Login', 'ionViewWillLeave'); }
  ionViewDidLeave()  { logLC('Login', 'ionViewDidLeave'); }

  login() {
    localStorage.setItem('demo_token', 'yes');
    const redirect = new URLSearchParams(location.search).get('redirect') ?? '/protected';
    this.router.navigateByUrl(redirect, { replaceUrl: true });
  }
  logout() { localStorage.removeItem('demo_token'); }
}
