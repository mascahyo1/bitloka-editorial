// Cerita nama dan cara pengembangan produk BitLoka.
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Intro, Invite } from './intro';

@Component({selector:'bl-tentang', imports:[Intro, Invite, RouterLink], template:`
  <bl-intro kicker="Tentang kami" first="Kenal lebih" accent="dekat." lead="Bit adalah satuan terkecil data digital. Loka berarti dunia atau ruang. BitLoka adalah ruang kami membangun produk digital untuk membantu pekerjaan sehari-hari."/>
  <section class="shell section split">
    <div><p class="eyebrow">Awal cerita</p><h2>Dari masalah <em>sehari-hari.</em></h2></div>
    <div>
      <p class="copy">Ketika beberapa orang melayani satu nomor toko, siapa yang sudah membalas pelanggan? Siapa yang akan menjawab saat sif berganti?</p>
      <p class="copy">Pertanyaan seperti itu yang kami cari dari pengalaman sendiri dan cerita teman. Produk pertama kami, WAnterprise, membantu tim berbagi tanggung jawab atas percakapan WhatsApp.</p>
      <a class="textlink" routerLink="/produk">Kenali WAnterprise <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
    </div>
  </section>
  <section class="shell section split">
    <div><p class="eyebrow">Cara kami bekerja</p><h2>Mulai dari <em>pengguna.</em></h2></div>
    <div class="pillars">
      <article class="pillar"><span class="symbol">01</span><div><h3>Pilih masalah yang sering terjadi</h3><p>Kami mendengarkan cara orang bekerja dan mendahulukan hal yang paling sering menghambat banyak tim.</p></div></article>
      <article class="pillar"><span class="symbol">02</span><div><h3>Beri ruang untuk perubahan</h3><p>Nama usaha, pembagian tugas, dan jumlah anggota bisa berubah. Kami membuat produk sendiri yang dapat disesuaikan oleh berbagai perusahaan.</p></div></article>
      <article class="pillar"><span class="symbol">03</span><div><h3>Terus perbaiki yang sudah dipakai</h3><p>Masukan pengguna membantu kami menyederhanakan langkah kerja dan menjaga aplikasi tetap cepat saat jumlah data bertambah.</p></div></article>
    </div>
  </section>
  <bl-invite text="Apa yang memperlambat kerja Anda?"/>`})
export class Tentang {}
