const WA_NUMBER = '6287794523092';

const PRODUCTS = {
  p10: {
    name: 'Sate Ayam 10 Tusuk',
    price: 20000,
  },
  p20: {
    name: 'Sate Ayam 20 Tusuk',
    price: 38500,
  },
};

const state = {
  p10: 1,
  p20: 0,
  currentArticleIndex: 0,
};

const ARTICLES = [
  {
    id: 1,
    category: 'Pemasaran Digital UMKM',
    readTime: '4 menit baca',
    title: 'Strategi Promosi Online Warung Sate Ayam agar Makin Laris',
    excerpt:
      'Aroma sate yang baru diangkat dari bara memang sulit ditolak, tetapi aroma saja tidak cukup untuk memanggil pembeli ketika hampir semua orang menatap layar ponsel.',
    sections: [
      {
        heading: null,
        paragraphs: [
          'Aroma sate yang baru diangkat dari bara memang sulit ditolak, tetapi aroma saja tidak cukup untuk memanggil pembeli ketika hampir semua orang sedang menunduk menatap layar ponsel. Banyak warung kuliner sudah menyajikan makanan yang enak, namun tetap sepi karena belum dikenal di dunia maya. Apakah promosi dari mulut ke mulut saja masih cukup? Berbagai penelitian tentang usaha kuliner kecil menunjukkan bahwa jawabannya tidak sesederhana itu.',
        ],
      },
      {
        heading: 'Media Sosial Bukan Sekadar Tempat Pamer Foto',
        paragraphs: [
          'Sebuah kajian tahun 2025 tentang pemasaran digital UMKM kuliner menjelaskan bahwa teknologi telah mengubah cara usaha kecil memasarkan produknya. Media sosial tidak lagi hanya berfungsi sebagai sarana ngobrol, tetapi juga alat untuk membangun merek, memperluas jangkauan pasar, dan mempererat hubungan dengan pelanggan. Jika dijalankan dengan tepat dan konsisten, strategi ini membuat usaha kuliner lebih mampu bersaing dan menjaga hubungan jangka panjang dengan pembelinya.',
          'Untuk warung sate, artinya foto sate yang baru dibakar, jam buka, dan cara memesan sebaiknya muncul secara rutin, bukan hanya sesekali. Penelitian lain di Kota Banjar bahkan mencatat bahwa para pelaku usaha kuliner merasa media sosial sangat membantu penjualan karena ruang dan waktu promosinya tidak terbatas.',
        ],
      },
      {
        heading: 'Konten Visual Instagram Terbukti Mendongkrak Penjualan',
        paragraphs: [
          'Pendampingan bagi pelaku UMKM kuliner di Ponorogo memberi gambaran menarik. Setelah dibimbing memanfaatkan Instagram, para pelaku usaha memahami cara berpromosi dengan lebih baik, merek mereka lebih dikenal, dan penjualan ikut meningkat. Cerita serupa muncul di sebuah desa di Sidoarjo, tempat sebagian besar pelaku kuliner awalnya masih berjualan dengan cara konvensional. Setelah dibuatkan akun Instagram, banner, dan diberi pelatihan promosi digital, mereka mengaku lebih paham dan penjualannya naik.',
          'Pelajarannya sederhana: modal untuk mulai berpromosi online relatif kecil. Akun yang rapi, foto produk yang menggugah selera, dan keterangan harga yang jelas sudah menjadi awal yang baik.',
        ],
      },
      {
        heading: 'Padukan Cara Digital dengan Cara Tradisional',
        paragraphs: [
          'Menariknya, promosi online tidak harus menggantikan cara lama. Penelitian tentang hybrid marketing pada UMKM di Sumedang menemukan bahwa menjalankan pemasaran media sosial dan pemasaran tradisional secara bersamaan dengan porsi yang pas dapat saling menutup kelemahan. Pada masa pandemi, usaha yang mengandalkan WhatsApp dan Facebook cenderung mencatat penjualan lebih besar daripada yang hanya mengandalkan brosur.',
          'Artinya, spanduk atau brosur di sekitar warung tetap berguna selama diarahkan ke kanal online, misalnya dengan mencantumkan nomor WhatsApp atau alamat website.',
        ],
      },
      {
        heading: 'Kualitas yang Konsisten Memicu Rekomendasi',
        paragraphs: [
          'Sebuah studi pada usaha kuliner kecil di Denpasar menegaskan bahwa promosi dari mulut ke mulut masih sangat berharga. Namun agar efektif, kualitas produk harus terjaga dari pembelian ke pembelian, dan sebaiknya dipadukan dengan media sosial. Pelanggan yang puas lalu membagikan pengalamannya akan menjadi iklan paling jujur bagi sebuah warung.',
        ],
      },
      {
        heading: 'Kesimpulan & Call to Action',
        paragraphs: [
          'Promosi online tidak harus rumit. Mulailah dari satu langkah kecil, yaitu tampil konsisten di media sosial, mudah dihubungi, dan menjaga rasa tetap sama setiap hari. Jika Anda sedang mencari sate ayam bakar yang dibuat dengan cara itu, silakan lihat pilihan porsi 10 tusuk dan 20 tusuk di website Warung Sate Pak Gandi, lalu pesan langsung lewat WhatsApp admin kami.',
        ],
      },
    ],
  },
  {
    id: 2,
    category: 'Tips Kuliner & Keamanan Pangan',
    readTime: '5 menit baca',
    title: 'Cara Membakar Sate Ayam agar Aman dan Tetap Lezat',
    excerpt:
      'Bagian sate yang sedikit gosong sering dianggap paling nikmat. Namun suhu, asap, dan lamanya pembakaran ikut menentukan keamanan dan kualitas rasa sate.',
    sections: [
      {
        heading: null,
        paragraphs: [
          'Bagian sate yang sedikit gosong sering dianggap paling nikmat. Tetapi tahukah Anda bahwa suhu, asap, dan lamanya pembakaran ikut menentukan seberapa aman sate yang sampai di piring? Para peneliti sudah lama mengamati hal ini. Kabar baiknya, dengan cara membakar yang tepat, rasa tetap juara tanpa mengorbankan kesehatan.',
        ],
      },
      {
        heading: 'Mengapa Daging Bakar Perlu Diperhatikan',
        paragraphs: [
          'Sebuah tinjauan sistematis dari delapan jurnal menjelaskan bahwa membakar daging pada suhu tinggi dapat membentuk senyawa seperti PAH dan HAA. Badan kesehatan dunia menggolongkan keduanya sebagai zat berbahaya yang berpotensi memicu kanker. Asap dari lemak yang menetes ke bara juga bisa menempel kembali pada daging. Selain itu, pemanasan di atas sekitar 160 derajat Celsius dikaitkan dengan kerusakan sebagian protein dan vitamin.',
          'Hasil pengukuran pada sate ayam sendiri bervariasi. Ada penelitian di Yogyakarta yang menemukan kadar yang beragam dan sebagian cukup tinggi, sementara penelitian lain menemukan kadarnya tetap di bawah batas aman. Perbedaan ini menunjukkan bahwa cara membakar sangat berpengaruh.',
        ],
      },
      {
        heading: 'Atur Waktu, Suhu, dan Jarak dari Bara',
        paragraphs: [
          'Tinjauan tadi merangkum beberapa patokan praktis. Suhu pembakaran sebaiknya tidak melebihi sekitar 300 derajat Celsius, daging tidak bersentuhan langsung dengan api dan berjarak lebih dari kurang lebih empat sentimeter, serta waktu bakar di atas bara sebaiknya tidak lebih dari tujuh menit. Penelitian pada sate ayam dan sate kambing yang dibakar sekitar tiga sampai delapan menit juga tidak menemukan kadar yang melewati ambang batas.',
          'Satu penelitian pada daging sapi menunjukkan kadar senyawa berbahaya paling rendah pada suhu 150 derajat Celsius, lalu meningkat tajam hingga melewati standar pada suhu 300 sampai 350 derajat Celsius. Intinya, api yang terlalu besar bukan sahabat sate.',
        ],
      },
      {
        heading: 'Marinasi, Lemak, dan Pilihan Bahan Bakar',
        paragraphs: [
          'Marinasi atau bumbu perendam dilaporkan dapat membantu menekan pembentukan PAH. Pada uji sate ayam, daging yang diberi kecap dan minyak menghasilkan kadar di bawah standar. Peneliti di IPB bahkan menguji marinasi sari bawang merah pada sate kambing untuk tujuan yang sama. Selain itu, memangkas lemak berlebih juga berguna. Sebuah penelitian menemukan bahwa membuang lemak yang menetes dapat menurunkan kadar PAH pada daging panggang hingga puluhan persen.',
          'Soal bahan bakar, temuan belum sepenuhnya seragam. Tinjauan tadi menyimpulkan bahwa bahan bakar gas menghasilkan PAH lebih rendah daripada arang, tetapi penelitian di Universitas Gadjah Mada pada sate daging kerbau justru mendapati pembakaran langsung dengan arang menghasilkan kualitas terbaik tanpa terdeteksi benzo(a)piren. Yang konsisten dari berbagai studi adalah pentingnya mengendalikan api, lemak, dan lamanya pembakaran. Penelitian di IPB juga membuktikan bahwa dengan proses yang dioptimalkan, ayam panggang dapat dihasilkan tanpa terdeteksi PAH.',
        ],
      },
      {
        heading: 'Kesimpulan & Call to Action',
        paragraphs: [
          'Sate yang baik bukan hanya soal bumbu, tetapi juga soal cara membakarnya: api terkendali, waktu tidak berlebihan, dan daging tidak dibiarkan hangus. Di Warung Sate Pak Gandi, sate ayam dibakar saat dipesan sehingga selalu disajikan hangat dengan bumbu kacang yang gurih. Yuk, lihat pilihan sate ayam 10 tusuk dan 20 tusuk di website kami, lalu pesan lewat WhatsApp admin.',
        ],
      },
    ],
  },
  {
    id: 3,
    category: 'Perilaku Konsumen Online',
    readTime: '4 menit baca',
    title: 'Alasan Pesan Sate Ayam Online Jadi Pilihan Banyak Orang',
    excerpt:
      'Dari harga yang terasa sepadan, kepercayaan kontak penjual yang jelas, hingga kemudahan memesan lewat ponsel membuat kuliner online kian digemari.',
    sections: [
      {
        heading: null,
        paragraphs: [
          'Perut keroncongan, hujan deras di luar, dan rasa malas keluar rumah. Dalam situasi seperti itu, beberapa ketukan jari di ponsel sudah cukup untuk mendatangkan seporsi sate ayam hangat. Namun dari sekian banyak penjual, mengapa orang memilih satu warung dan bukan yang lain? Penelitian tentang perilaku konsumen menunjukkan bahwa alasannya lebih dari sekadar rasa.',
        ],
      },
      {
        heading: 'Harga yang Terasa Sepadan',
        paragraphs: [
          'Sebuah penelitian tahun 2026 terhadap 105 konsumen perempuan yang membeli makanan khas daerah secara online menemukan bahwa persepsi harga adalah faktor yang paling dominan. Pembeli peka terhadap diskon dan promosi, dan biaya tambahan seperti ongkos kirim bisa membuat mereka membatalkan pesanan, terutama untuk produk bernilai kecil.',
          'Harga yang jelas dan masuk akal membantu pembeli mengambil keputusan lebih cepat. Di Warung Sate Pak Gandi, sate ayam 10 tusuk dijual Rp20.000 dan 20 tusuk Rp38.500, sehingga porsi besar sedikit lebih hemat daripada membeli dua porsi kecil seharga Rp40.000.',
        ],
      },
      {
        heading: 'Kepercayaan dan Rasa Aman',
        paragraphs: [
          'Penelitian yang sama menunjukkan bahwa kepercayaan sangat berperan, terutama bagi pembeli yang baru pertama kali memesan. Indikator kepercayaan yang paling kuat ternyata sederhana, yaitu informasi kontak penjual yang jelas dan bisa dihubungi. Sebaliknya, kekhawatiran akan penipuan atau produk yang tidak sesuai harapan menurunkan keinginan membeli.',
          'Karena itu, website usaha kuliner sebaiknya mencantumkan email, nomor WhatsApp, dan lokasi di peta secara terbuka agar calon pembeli merasa aman.',
        ],
      },
      {
        heading: 'Kemudahan Memesan Mengalahkan Rasa Malas',
        paragraphs: [
          'Kemudahan proses pembelian juga terbukti memengaruhi keputusan membeli. Pembeli menghargai proses yang tidak merepotkan secara fisik, pembayaran yang praktis, dan informasi produk yang mudah ditemukan. Penelitian pada generasi Z di Malang menguji pula peran kemudahan penggunaan, voucher diskon, dan penilaian pelanggan dalam keputusan memesan makanan lewat layanan online, karena layanan seperti ini dinilai nyaman dan cepat bagi pembelinya.',
          'Semakin sedikit langkah yang harus dilalui pembeli, semakin besar peluang pesanan benar-benar terjadi.',
        ],
      },
      {
        heading: 'Pengalaman yang Membuat Pelanggan Kembali',
        paragraphs: [
          'Mendapatkan pembeli baru hanyalah awal. Sebuah kajian tahun 2026 tentang produk UMKM lokal menyebut bahwa pelayanan yang ramah, kemasan yang menarik, dan komunikasi yang personal membantu sebuah usaha tampil beda dari pesaing. Pengalaman merek dan nilai yang dirasakan pelanggan pun berkaitan dengan niat mereka membeli ulang. Di atas semuanya, kualitas produk, harga, promosi, dan kemudahan memperoleh produk tetap menjadi empat faktor yang terus diteliti dalam keputusan membeli di usaha kuliner.',
        ],
      },
      {
        heading: 'Kesimpulan & Call to Action',
        paragraphs: [
          'Pesan makanan online semakin digemari karena menggabungkan harga yang jelas, rasa aman, kemudahan, dan pengalaman yang menyenangkan. Jika Anda ingin merasakannya, kunjungi website Warung Sate Pak Gandi untuk melihat pilihan sate ayam 10 tusuk dan 20 tusuk, lalu hubungi admin kami lewat WhatsApp untuk memesan.',
        ],
      },
    ],
  },
];

function formatRupiah(amount) {
  return 'Rp ' + amount.toLocaleString('id-ID');
}

function updateOrderUI() {
  const qty10El = document.getElementById('qty-p10');
  const qty20El = document.getElementById('qty-p20');
  const summaryRowsEl = document.getElementById('summary-rows');
  const summaryTotalEl = document.getElementById('summary-total');
  const submitBtn = document.getElementById('submit-wa-order');

  if (qty10El) qty10El.textContent = state.p10;
  if (qty20El) qty20El.textContent = state.p20;

  const subtotal10 = state.p10 * PRODUCTS.p10.price;
  const subtotal20 = state.p20 * PRODUCTS.p20.price;
  const total = subtotal10 + subtotal20;

  const rows = [];
  if (state.p10 > 0) {
    rows.push(
      `<div class="summary-row"><span>${state.p10}x ${PRODUCTS.p10.name}</span><strong>${formatRupiah(subtotal10)}</strong></div>`
    );
  }
  if (state.p20 > 0) {
    rows.push(
      `<div class="summary-row"><span>${state.p20}x ${PRODUCTS.p20.name}</span><strong>${formatRupiah(subtotal20)}</strong></div>`
    );
  }
  if (rows.length === 0) {
    rows.push('<div class="summary-row"><span>Belum ada porsi dipilih</span><strong>Rp 0</strong></div>');
  }

  if (summaryRowsEl) summaryRowsEl.innerHTML = rows.join('');
  if (summaryTotalEl) summaryTotalEl.textContent = formatRupiah(total);
  if (submitBtn) submitBtn.disabled = total === 0;
}

function adjustQty(key, delta) {
  state[key] = Math.max(0, state[key] + delta);
  updateOrderUI();
}

function buildWhatsAppOrderUrl() {
  const customerName = (document.getElementById('customer-name')?.value || '').trim();
  const deliveryMode = document.getElementById('delivery-mode')?.value || 'Ambil di Warung';
  const orderNote = (document.getElementById('order-note')?.value || '').trim();

  const items = [];
  if (state.p10 > 0) {
    items.push(`- ${PRODUCTS.p10.name} x${state.p10} (${formatRupiah(state.p10 * PRODUCTS.p10.price)})`);
  }
  if (state.p20 > 0) {
    items.push(`- ${PRODUCTS.p20.name} x${state.p20} (${formatRupiah(state.p20 * PRODUCTS.p20.price)})`);
  }

  const total = state.p10 * PRODUCTS.p10.price + state.p20 * PRODUCTS.p20.price;

  const lines = [
    'Halo Admin Warung Sate Pak Gandi, saya ingin memesan:',
    ...items,
    `Total Estimasi: ${formatRupiah(total)}`,
    `Nama Pemesan: ${customerName || '-'}`,
    `Pengambilan: ${deliveryMode}`,
    `Catatan: ${orderNote || '-'}`,
  ];

  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function openArticleModal(index) {
  state.currentArticleIndex = index;
  const article = ARTICLES[index];
  if (!article) return;

  const modal = document.getElementById('article-modal');
  const titleEl = document.getElementById('modal-article-title');
  const bodyEl = document.getElementById('modal-article-body');
  const prevBtn = document.getElementById('modal-prev-article');
  const nextBtn = document.getElementById('modal-next-article');

  titleEl.textContent = article.title;

  const htmlParts = [
    `<p style="font-size:0.84rem;color:#8a6a57;font-weight:700;margin-bottom:14px;">${article.category} • ${article.readTime}</p>`,
  ];

  article.sections.forEach((sec) => {
    if (sec.heading) {
      htmlParts.push(`<h4>${sec.heading}</h4>`);
    }
    sec.paragraphs.forEach((p) => {
      htmlParts.push(`<p>${p}</p>`);
    });
  });

  bodyEl.innerHTML = htmlParts.join('');
  bodyEl.scrollTop = 0;

  if (prevBtn) prevBtn.disabled = index === 0;
  if (nextBtn) nextBtn.disabled = index === ARTICLES.length - 1;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeArticleModal() {
  const modal = document.getElementById('article-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
  updateOrderUI();

  // Mobile menu toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Quantity buttons
  document.querySelectorAll('[data-qty-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-qty-target');
      const delta = Number(btn.getAttribute('data-qty-delta'));
      adjustQty(key, delta);
    });
  });

  // Quick select product to order panel
  document.querySelectorAll('[data-quick-order]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-quick-order');
      if (state[key] === 0) {
        state[key] = 1;
        updateOrderUI();
      }
      document.getElementById('order-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      document.getElementById('customer-name')?.focus();
    });
  });

  // WhatsApp order form submission
  const orderForm = document.getElementById('wa-order-form');
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (state.p10 === 0 && state.p20 === 0) return;
      window.open(buildWhatsAppOrderUrl(), '_blank', 'noopener,noreferrer');
    });
  }

  // Article triggers
  document.querySelectorAll('[data-article-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-article-index'));
      openArticleModal(idx);
    });
  });

  // Modal controls
  document.getElementById('modal-close-btn')?.addEventListener('click', closeArticleModal);
  document.getElementById('modal-order-cta')?.addEventListener('click', () => {
    closeArticleModal();
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('modal-prev-article')?.addEventListener('click', () => {
    if (state.currentArticleIndex > 0) openArticleModal(state.currentArticleIndex - 1);
  });
  document.getElementById('modal-next-article')?.addEventListener('click', () => {
    if (state.currentArticleIndex < ARTICLES.length - 1) openArticleModal(state.currentArticleIndex + 1);
  });

  const modalBackdrop = document.getElementById('article-modal');
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeArticleModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeArticleModal();
  });

  // Copy website / bio-link button
  const copyLinkBtn = document.getElementById('copy-biolink-btn');
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', async () => {
      const feedback = document.getElementById('copy-feedback');
      const urlToCopy = window.location.href;
      try {
        await navigator.clipboard.writeText(urlToCopy);
        if (feedback) feedback.textContent = 'Tautan website berhasil disalin untuk Bio Media Sosial!';
      } catch {
        if (feedback) feedback.textContent = 'Salin alamat website dari bilah browser Anda.';
      }
      setTimeout(() => {
        if (feedback) feedback.textContent = '';
      }, 3500);
    });
  }
});
