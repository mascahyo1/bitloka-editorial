// Simulasi lokal satu percakapan. Tidak menyimpan atau mengirim pesan.
import {Component, computed, signal} from '@angular/core';
import {RouterLink} from '@angular/router';

const stages = [
  {
    "title": "Terima pesanan",
    "role": "Dina · Penjualan",
    "prompt": "Kak, masih ada dua kotak brownies untuk sore ini?",
    "response": "Ada, Kak Sari. Saya siapkan dua kotak, ya.",
    "action": "Balas sebagai Dina",
    "symbol": "paper-plane",
    "note": "Dina menerima pesanan Sari dan menyiapkan dua kotak brownies."
  },
  {
    "title": "Serahkan ke pengiriman",
    "role": "Dina · Penjualan",
    "prompt": "Boleh, Kak. Kalau dikirim ke kantor, bisa sampai sebelum jam empat?",
    "response": "",
    "action": "Alihkan ke Bayu",
    "symbol": "arrow-right-arrow-left",
    "note": "Dina sudah mencatat pesanan. Sekarang Bayu bisa melanjutkan percakapan yang sama."
  },
  {
    "title": "Kabari pelanggan",
    "role": "Bayu · Pengiriman",
    "prompt": "Boleh, Kak. Kalau dikirim ke kantor, bisa sampai sebelum jam empat?",
    "response": "Bisa, Kak Sari. Dua kotak browniesnya sudah dibawa kurir. Perkiraan tiba jam tiga.",
    "action": "Kirim kabar sebagai Bayu",
    "symbol": "paper-plane",
    "note": "Bayu bisa membaca pesanan tadi. Sari tak perlu menjelaskannya lagi."
  },
  {
    "title": "Pesan terkirim",
    "role": "Bayu · Pengiriman",
    "prompt": "Boleh, Kak. Kalau dikirim ke kantor, bisa sampai sebelum jam empat?",
    "response": "Bisa, Kak Sari. Dua kotak browniesnya sudah dibawa kurir. Perkiraan tiba jam tiga.",
    "action": "Ulangi simulasi",
    "symbol": "rotate-left",
    "note": "Dina dan Bayu sudah melayani Sari lewat satu nomor toko."
  }
] as const;

@Component({
  selector: 'bl-handoff',
  imports: [RouterLink],
  templateUrl: './handoff.html',
  styleUrl: './handoff.css',
})
export class Handoff {
  readonly steps = stages.slice(0,3);
  readonly position = signal(0);
  readonly scene = computed(() => stages[this.position()]);
  readonly finished = computed(() => this.position() === stages.length - 1);
  advance() {
    this.position.update(index => (index + 1) % stages.length);
  }
}
