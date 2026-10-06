import { Component, signal } from '@angular/core';
import { Banner } from './banner/banner';
import { Body } from './body/body';
import { Menu } from './menu/menu';
import { Footer } from './footer/footer';


@Component({
  imports: [Banner, Body, Menu, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('primeraApp');
}
