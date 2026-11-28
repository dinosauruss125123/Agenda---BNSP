// Validasi input agenda di sisi server (jangan hanya percaya validasi di browser).
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{2}:\d{2}$/;
const MAX_LEN = { asalSurat: 300, keterangan: 2000, noDisposisi: 100, noSurat: 200 };

// Mengembalikan pesan error (string) kalau tidak valid, atau null kalau valid.
function validateAgendaInput(v) {
  if (!DATE_RE.test(String(v.tanggal || ""))) return "Format tanggal tidak valid";
  if (!TIME_RE.test(String(v.jam || ""))) return "Format jam tidak valid";
  for (const [field, max] of Object.entries(MAX_LEN)) {
    const val = v[field] == null ? "" : String(v[field]);
    if (val.length > max) return `${field === "asalSurat" ? "Asal surat" : field} terlalu panjang (maks ${max} karakter)`;
  }
  return null;
}

module.exports = { validateAgendaInput };
