import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-shell',
  imports: [IonicModule, RouterModule, CommonModule],
  templateUrl: './shell.page.html',
})
export class ShellPage {}
