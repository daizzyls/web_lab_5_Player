let songs = [], covers = [], i = 0;

// заглушка, если обложки нет нигде
const PH = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Crect width='250' height='250' fill='%233a4150'/%3E%3Ctext x='125' y='155' font-size='90' text-anchor='middle' fill='%23888'%3E%E2%99%AA%3C/text%3E%3C/svg%3E";

// читаем папку
function load(inp) {
  const files = [...inp.files].sort((a, b) => a.name.localeCompare(b.name));
  songs  = files.filter(f => /\.(mp3|wav|ogg|oga|m4a|flac|aac)$/i.test(f.name));
  covers = files.filter(f => /\.(jpg|jpeg|png|gif|webp)$/i.test(f.name));
  render();
}

// список одной строкой
function render() {
  let h = '';
  songs.forEach((f, n) => {
    h += '<li onclick="play(' + n + ')"' + (n == i ? ' class="cur"' : '') + '>'
       + (n + 1) + '. ' + f.name.replace(/\..*$/, '') + '</li>';
  });
  list.innerHTML = h || '<li>В папке нет аудиофайлов</li>';
}

// выбрать песню
function play(n) {
  i = n;
  panel.style.display = 'block';
  player.src = URL.createObjectURL(songs[n]);
  player.play();
  playBtn.textContent = '⏸';
  setCover(n);
  render();
}

// обложка: сначала изнутри песни, потом файл из папки, потом заглушка
async function setCover(n) {
  let url = await coverFromTag(songs[n]);
  if (!url) {
    const base = songs[n].name.replace(/\..*$/, '').toLowerCase();
    const img = covers.find(c => c.name.replace(/\..*$/, '').toLowerCase() == base) || covers[0];
    if (img) url = URL.createObjectURL(img);
  }
  if (n === i) cover.src = url || PH;   // n===i — чтобы при быстром переключении старая обложка не перетёрла новую
}

// достаём картинку (кадр APIC) из ID3-тега MP3
async function coverFromTag(file) {
  try {
    const head = new Uint8Array(await file.slice(0, 10).arrayBuffer());
    if (head[0] !== 0x49 || head[1] !== 0x44 || head[2] !== 0x33) return null; // нет "ID3"
    const ver = head[3];
    const tagSize = 10 + (head[6] << 21 | head[7] << 14 | head[8] << 7 | head[9]);
    const buf = new Uint8Array(await file.slice(0, tagSize).arrayBuffer());

    // ищем в теге кадр "APIC"
    for (let p = 10; p < buf.length - 10; p++) {
      if (buf[p] === 0x41 && buf[p+1] === 0x50 && buf[p+2] === 0x49 && buf[p+3] === 0x43) {
        const size = ver === 4
          ? (buf[p+4] << 21 | buf[p+5] << 14 | buf[p+6] << 7 | buf[p+7])
          : (buf[p+4] << 24 | buf[p+5] << 16 | buf[p+6] << 8 | buf[p+7]);
        let q = p + 10;
        const enc = buf[q++];                 // кодировка текста
        let mime = '';
        while (buf[q] !== 0) mime += String.fromCharCode(buf[q++]); // MIME-тип
        q++;                                  // ноль после MIME
        q++;                                  // тип картинки
        if (enc === 1 || enc === 2) { while (!(buf[q] === 0 && buf[q+1] === 0)) q += 2; q += 2; }
        else { while (buf[q] !== 0) q++; q++; } // описание картинки
        const data = buf.slice(q, p + 10 + size); // сами байты картинки
        if (!mime || mime === '-->') mime = (data[0] === 0xFF && data[1] === 0xD8) ? 'image/jpeg' : 'image/png';
        return URL.createObjectURL(new Blob([data], { type: mime }));
      }
    }
  } catch (e) {}
  return null;
}

function toggle() {
  if (player.paused) { player.play();  playBtn.textContent = '⏸'; }
  else               { player.pause(); playBtn.textContent = '▶'; }
}

function next() { if (songs.length) play((i + 1) % songs.length); }
function prev() { if (songs.length) play((i - 1 + songs.length) % songs.length); }

// полоса и время
function upd() {
  bar.max = player.duration || 0;
  bar.value = player.currentTime;
  time.textContent = fmt(player.currentTime) + ' / ' + fmt(player.duration);
}

function fmt(s) {
  s = Math.floor(s || 0);
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}