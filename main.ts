// run249 — "Lampu Terakhir": cerita pendek untuk animasi AI
// (u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
//
// Cerita utuh 688 karakter: tokoh (Darma, penjaga mercusuar), peristiwa
// (lampu dimatikan pemerintah, perahu kecil dalam bahaya), akhir yang
// mendarat (tangan manusia yang menolak padam menyelamatkan anak itu).
// Dipilih dari 8 varian karena paling mudah divisualisasikan shot-by-shot:
// berkas cahaya menyapu ombak, perahu kecil, anak melambaikan tangan —
// dan emosinya ditunjukkan lewat perbuatan, bukan diumumkan.
//
// Program tidak membaca input dan tidak memakai network. Program menulis
// cerita, byte demi byte, ke /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "Di ujung tebing, Darma menyalakan mercusuar untuk terakhir kalinya. Tiga puluh tahun ia memutar lampu itu, dan malam ini pemerintah mematikannya—satelit sudah menggantikan cahaya. Kapal-kapal tidak lagi menoleh. Darma berdiri di galeri besi, angin menarik jaketnya, memandang laut hitam yang dulu ia jaga. Lalu ia melihatnya: sebuah perahu kecil, dayungnya patah, terombang-ambing di bawah. Darma tidak berpikir. Ia memutar roda lampu dengan kedua tangan, sekuat dulu, sampai berkas cahaya menyapu ombak dan menemukan perahu itu. Di geladak, seorang anak melambaikan tangan. Darma tersenyum. Bukan satelit yang menyelamatkan anak itu malam ini—melainkan tangan manusia yang menolak padam.";

// Gate juri: entry.txt harus 1–1000 karakter UTF-8, bukan hanya whitespace.
if (STORY.length < 1 || STORY.length > 1000 || STORY.trim().length === 0) {
  throw new Error("story outside the 1-1000 character gate: " + STORY.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
