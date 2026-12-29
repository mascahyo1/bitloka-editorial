// Halaman beranda dengan sampul asli dan FAQ yang bisa dibuka tanpa JavaScript.
import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {Invite} from './intro';

@Component({selector:'bl-home', imports:[RouterLink,Invite], templateUrl:'./beranda.html'})
export class Beranda {}
