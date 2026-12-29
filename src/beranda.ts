// Beranda BitLoka. Simulasi WAnterprise berjalan lokal tanpa mengirim pesan.
import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {Invite} from './intro';
import {Handoff} from './handoff';
import site from './site.json';

@Component({selector:'bl-home', imports:[RouterLink,Invite,Handoff], templateUrl:'./beranda.html', styleUrl:'./beranda.css'})
export class Beranda {
  readonly page = site.pages[0];
}
