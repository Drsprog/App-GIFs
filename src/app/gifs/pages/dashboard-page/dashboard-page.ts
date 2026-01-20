import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {  GifSideMenuComponent } from "../../components/gif-side-menu/gif-side-menu";
@Component({
  selector: 'app-dashboard-page',
  imports: [RouterOutlet, GifSideMenuComponent],
  templateUrl: './dashboard-page.html',
})

export default class DashboardPageComponent { }


