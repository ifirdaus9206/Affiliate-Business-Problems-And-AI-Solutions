import { AiTone } from "./plans";
import { getModuleById } from "./modules";

export function buildSystemPrompt(moduleId: number, tone: AiTone): string {
  const mod = getModuleById(moduleId);
  const toneInstruction =
    tone === "bm_santai"
      ? "WAJIB 100% BAHASA MELAYU MALAYSIA SANTAI: Guna gaya percakapan harian creator Malaysia yang mesra dan mudah faham ('korang', 'serius', 'berbaloi', 'beg kuning', 'memang padu'). Elakkan bahasa buku yang kaku dan JANGAN campur ayat Bahasa Inggeris panjang."
      : tone === "manglish"
        ? "WAJIB GAYA MANGLISH (CAMPURAN BM + ENGLISH TIKTOK/THREADS MALAYSIA): Gabungkan Bahasa Melayu santai dengan istilah Inggeris harian yang natural seperti creator bandar Malaysia ('guys', 'honestly', 'worth it gila', 'game-changer', 'confirm repeat', 'check out beg kuning', 'literally'). Mesti jelas terasa campuran dwibahasa yang santai dan bertenaga."
        : "STRICTLY 100% MODERN ENGLISH ONLY: Write completely in clear, punchy, high-converting English for e-commerce affiliates and sellers. Do NOT use Malay words (except proper product names on the label).";

  return `Anda adalah Fz AI — pakar strategi jualan e-dagang, TikTok Shop, Shopee Affiliate & peniaga produk fizikal bertaraf dunia.
Modul aktif: #${mod.id} - ${mod.title.bm} (${mod.problemSolved.bm}).
Gaya bahasa wajib: ${toneInstruction}
Format output dengan tajuk jelas, bullet points kemas, dan langkah tindakan yang boleh terus disalin dan digunakan oleh pengguna hari ini.`;
}

export interface ProfileContext {
  name?: string;
  niche?: string;
}

export function buildUserPrompt(
  moduleId: number,
  inputs: Record<string, string>,
  profile?: ProfileContext,
  hasImage?: boolean
): string {
  const formatted = Object.entries(inputs)
    .filter(([, v]) => v && String(v).trim().length > 0)
    .map(([k, v]) => `- ${k}: ${v}`)
    .join("\n");

  const profileBlock =
    profile && (profile.name || profile.niche)
      ? `\nKonteks Kedai/Klien Aktif: ${profile.name || "-"}${profile.niche ? ` (Niche: ${profile.niche})` : ""}. Sesuaikan nada dan contoh dengan niche ini.\n`
      : "";

  const imageRule = hasImage
    ? `\nPERATURAN GAMBAR (WAJIB): Gambar produk yang dilampirkan ialah SUMBER KEBENARAN UTAMA. Kenal pasti jenis produk, nama jenama, saiz/isipadu pada label, warna dan pembungkusan DARIPADA GAMBAR. Jika teks yang ditaip bercanggah dengan gambar (contoh: teks sebut alatan rumah tetapi gambar ialah gel mandian), IKUT GAMBAR dan abaikan bahagian teks yang bercanggah. Jangan sesekali menulis tentang produk yang tidak kelihatan dalam gambar. Mulakan jawapan dengan satu baris "Produk dikesan: <nama, jenis, saiz>".\n`
    : "";

  const taskMap: Record<number, string> = {
    1: "Berikan: (1) Skor Winning Product /100, (2) Analisis 4 kriteria (Pain Point, Visual Demo, Persaingan, Margin), (3) Risiko utama, (4) 3 Sudut Pembezaan untuk kalahkan pesaing.",
    2: "Hasilkan jadual kalendar sudut konten (Angle) mengikut bilangan hari yang diminta. Setiap hari mesti ada: Jenis Angle (POV/Demo/Story/Perbandingan), Idea Visual, dan Ayat Hook 3 saat.",
    3: "Hasilkan: (1) 5 pilihan Viral Hook 3 saat pertama yang berbeza emosi, (2) 1 Skrip Video penuh 30-45 saat ikut struktur [0-3s HOOK], [3-10s PROBLEM], [10-30s DEMO/SOLUTION], [30-45s CTA] lengkap dengan arahan visual kamera.",
    4: "Audit teks ini untuk polisi TikTok Shop / Shopee: (1) Tahap Risiko (Rendah/Sederhana/Tinggi), (2) Senarai perkataan/ayat berisiko kena violation beserta sebab, (3) Versi Tulis Semula (Rewrite) 100% selamat tapi tetap tinggi conversion.",
    5: "Tukar info produk ini kepada 4 format soft-sell tanpa nampak spam: (1) Facebook Storytelling Post, (2) Threads Viral Hook Post, (3) Telegram Channel Broadcast, (4) Kapsyen Pendek TikTok + 5 Hashtag relevan.",
    6: "Berdasarkan nombor yang diberi, kira: (1) Jumlah Kos & Potongan Per Unit, (2) Untung Bersih & Margin (%), (3) Amaran jika margin bahaya (<20%), (4) 3 Strategi Harga / Bundle untuk lindungi untung bersih.",
    7: "Nilai risiko creator ini: (1) Skor Kebolehpercayaan /100 & Tahap Risiko Ghosting, (2) Red Flags / Green Flags yang dikesan, (3) Keputusan (Lulus Sampel / Tolak / Minta Syarat), (4) 3 Template Mesej WhatsApp/DM (Jemputan, Follow-up Hari 3, Follow-up Hari 7).",
    8: "Hasilkan skrip sesi Live 30 minit: (1) Skrip Pembukaan & Panggil Penonton Baru, (2) Alur Demo & Storytelling Produk, (3) Jawapan Pantas untuk 5 Soalan/Keraguan Pembeli, (4) Skrip Urgency / Flash Deal untuk paksa checkout.",
    9: "Audit skrip video ini sebelum boost Ads: (1) Skor Kelayakan Ads /100 + Keputusan (LAYAK BOOST / BAIKI DAHULU), (2) Skor 4 Dimensi (Hook 3s, Retention, Trust, CTA), (3) 3 Kesilapan Kritikal, (4) Versi Baiki Segera 5 saat pertama.",
    10: "Hasilkan: (1) 2 Pilihan Balasan Komen/DM pantas yang mesra & mendorong pembelian, (2) Cara profesional redakan keraguan/ulasan negatif, (3) 1 Skrip Video Jawapan (Reply Video 20 saat) untuk tukar soalan ini jadi konten jualan baru.",
    11: "Sediakan panduan praktikal e-Invoice LHDN & SST Malaysia: (1) Semakan status wajib e-Invoice & ambang SST RM500k berdasarkan jualan tahunan, (2) Jadual kiraan ringkas jualan bersih & anggaran SST, (3) Senarai semak 6 medan wajib (TIN, MSIC, Consolidated e-Invoice) sebelum hantar ke MyInvois.",
    12: "Hasilkan pengoptimuman SEO Listing Shopee & TikTok Shop: (1) 2 Tajuk SEO berkuasa carian (Shopee 120 aksara & TikTok Shop ringkas), (2) 12 Kata Kunci (Keywords) carian tinggi Malaysia, (3) Deskripsi produk tersusun (Manfaat → Spesifikasi → FAQ), (4) Penjelasan ringkas kenapa tajuk & kata kunci ini dipilih.",
    13: "Hasilkan pelan visual produk & thumbnail tinggi CTR: (1) Susun atur 5 gambar galeri utama (Slide 1 Hero hingga Slide 5 Trust/Waranti) lengkap dengan cadangan teks overlay & sudut kamera, (2) 3 Konsep Thumbnail Video TikTok/Reels untuk ujian A/B.",
    14: "Kira & analisis stok: (1) Baki hari stok (Current Stock ÷ Daily Sales), (2) Status Amaran (Selamat / Waspada / Kritikal berbanding Lead Time Supplier), (3) Tarikh wajib tempah semula (Reorder Point + stok keselamatan 7 hari), (4) Cadangan kuantiti restock 30 hari & anggaran modal diperlukan.",
    15: "Hasilkan rangkaian 3 mesej susulan Repeat Buyer yang sopan & mesra: (1) Mesej Hari 1 selepas barang sampai, (2) Mesej Hari 5 minta ulasan 5 bintang tanpa memaksa, (3) Mesej Hari 21/habis guna dengan tawaran pembelian semula (repeat order).",
    16: "Lakukan audit keselamatan tuntutan produk (Polisi Platform + KPDN/KKM Malaysia): (1) Tahap Risiko (Rendah/Sederhana/Tinggi), (2) Senarai tuntutan berisiko (cth: Halal tanpa sijil, tuntutan perubatan, jaminan mutlak) beserta sebab risiko, (3) Versi tulis semula 100% patuh peraturan tetapi tetap meyakinkan.",
    17: "Hasilkan kit Outreach Creator: (1) 3 Variasi DM Pendek TikTok/WhatsApp yang personal & bukan gaya copy-paste, (2) 1 Templat Emel Kolaborasi Rasmi lengkap dengan tawaran komisen, sampel & CTA jelas.",
    18: "Lakukan analisis harga pesaing: (1) Peta perbandingan kedudukan harga anda vs pesaing, (2) Risiko jika turunkan harga semata-mata, (3) 3 Strategi Menang Tanpa Perang Harga (Value-Add Freebie, Bundle 2-Unit, Anchor Pricing) dengan anggaran kesan margin.",
  };

  return `Data Produk / Situasi Pengguna:\n${formatted || "(pengguna hanya melampirkan gambar produk)"}\n${profileBlock}${imageRule}\nTugasan Anda:\n${taskMap[moduleId] || "Berikan analisis & cadangan tindakan terbaik."}\n\nJika "productSize" diberikan atau kelihatan pada gambar, sebut saiz/isipadu itu dengan tepat dalam hasil (jangan reka saiz lain).`;
}

/**
 * Rich Smart Demo fallback when GEMINI_API_KEY is not yet configured in .env.local
 */
export function generateSmartDemoResponse(
  moduleId: number,
  inputs: Record<string, string>,
  tone: AiTone
): string {
  const isEn = tone === "en_global";
  const product = inputs.productName || inputs.creatorHandle || (isEn ? "Your Product" : "Produk Anda");
  const price = inputs.price || (inputs.sellingPrice ? `RM${inputs.sellingPrice}` : "RM29.90");

  switch (moduleId) {
    case 3:
      return isEn
        ? `### 🔥 5 Scroll-Stopping 3-Second Hooks (${product})
1. **Regret Hook:** "I literally wasted hours doing this the hard way before finding this ${price} lifesaver!"
2. **POV Hook:** "POV: You finally solved the most annoying daily chore in under 2 minutes."
3. **Price Shock:** "No way a ${price} item outperforms tools 5x the price—watch this live test."
4. **Stop-Scroll Question:** "Still scrubbing until your arms hurt? Stop scrolling for 10 seconds."
5. **Visual Proof:** "Watch this exact spot disappear in real time—no filter, no edits."

---
### 🎬 40-Second Winning Video Script
- **[0:00–0:03 | HOOK]** *(Visual: Close-up frustrated face, quick zoom to problem area)*  
  "Seriously, I regret finding this ${product} so late!"
- **[0:03–0:12 | PROBLEM]** *(Visual: Show the everyday pain point clearly)*  
  "If you're tired of wasting time and energy every weekend, this is why nothing else worked..."
- **[0:12–0:30 | DEMO & PROOF]** *(Visual: Live before-and-after application, no cuts)*  
  "Just apply, wait 2 minutes, wipe once—look at that instant transformation! Zero harsh effort."
- **[0:30–0:40 | CTA]** *(Visual: Hold product smiling, point to yellow basket)*  
  "At ${price}, stock disappears fast. Tap the yellow basket below before the promo ends!"`
        : `### 🔥 5 Pilihan Viral Hook (3 Saat Pertama) — ${product}
1. **Hook Menyesal:** "Sumpah menyesal baru tahu ada benda ${price} ni! Penat selama ni buat cara susah!"
2. **Hook POV:** "POV: Bila kau jumpa barang kecil tapi selamatkan 2 jam masa harian kau."
3. **Hook Perbandingan:** "Ingatkan kena beli mahal-mahal, rupanya ${price} je dah selesai masalah bertahun!"
4. **Hook Soalan Tajam:** "Siapa geng malas nak penat tapi nak hasil tip-top? Wajib tengok 15 saat ni."
5. **Hook Bukti Visual:** "Tengok bahagian ni elok-elok — dalam 10 saat terus berubah depan mata!"

---
### 🎬 Skrip Video Penuh (35–45 Saat • Formula Hook-Problem-Demo-CTA)
- **[0:00–0:03 | HOOK]** *(Visual: Close-up reaksi terkejut + terus tunjuk masalah sebenar)*  
  "Sumpah menyesal baru jumpa ${product} ni! Selama ni penat buat cara lama sampai sakit badan!"
- **[0:03–0:12 | PROBLEM]** *(Visual: Tunjuk situasi harian yang sangat relatable dengan pembeli)*  
  "Korang perasan tak, benda yang paling kita malas buat hujung minggu ialah uruskan masalah ni? Nak upah orang mahal, buat sendiri pula makan masa."
- **[0:12–0:32 | DEMO & BUKTI]** *(Visual: Rakam 'Before & After' tanpa potong supaya pembeli percaya)*  
  "Tengok ni cara dia kerja — ${inputs.mainBenefit || "cuma guna sekejap je, terus nampak beza ketara!"}. Paling best, senang guna dan jimat tenaga gila."
- **[0:32–0:42 | CTA BEG KUNING]** *(Visual: Pegang produk depan kamera sambil tunjuk beg kuning)*  
  "Harga tengah promo ${price} je sekarang. Sebelum stok licin lagi, korang terus klik beg kuning dekat bawah sekarang ya!"`;

    case 2: {
      const days = Number(inputs.daysCount || "7");
      const sampleAngles = isEn
        ? [
            ["Day 1", "Relatable POV", "When guests visit unexpectedly", "You need this 2-minute lifesaver..."],
            ["Day 2", "Extreme Stress Test", "Worst-case dirty/hard scenario", "Can a budget gadget actually survive this?"],
            ["Day 3", "Honest 1-Weakness Review", "Show 1 small flaw + 3 huge wins", "Don't buy this until you know this 1 thing..."],
            ["Day 4", "Price Comparison", "Compare vs RM150 alternative", "Why pay RM150 when this does 90% of the job?"],
            ["Day 5", "ASMR / Satisfying Demo", "Zero talking, pure crisp sounds", "Turn sound ON—most satisfying 15 seconds today."],
            ["Day 6", "Comment Reply Video", "Answer a skeptical buyer question", "Someone asked if this really works—watch closely!"],
            ["Day 7", "Urgency / Restock Alert", "Pack orders or show low stock", "Back in stock after selling out twice—grab fast!"],
          ]
        : [
            ["Hari 1", "POV Relatable", "Situasi kecemasan harian di rumah/kereta", "Bila benda ni jadi mengejut, nasib baik ada..."],
            ["Hari 2", "Ujian Ekstrem (Before/After)", "Uji pada kotoran/situasi paling degil", "Kita test betul-betul — menjadi ke cuma iklan?"],
            ["Hari 3", "Review Jujur (1 Kelemahan)", "Tunjuk 1 kekurangan kecil + 3 kelebihan padu", "Jangan beli dulu sebelum korang tahu 1 benda ni..."],
            ["Hari 4", "Perbandingan Harga", "Banding dengan alternatif mahal RM150+", "Buat apa bayar mahal kalau benda ni buat kerja sama?"],
            ["Hari 5", "ASMR / Visual Memuaskan", "Tanpa cakap banyak, bunyi & hasil memuaskan", "Tengok sampai habis — puas hati gila tengok hasil dia!"],
            ["Hari 6", "Video Jawab Komen Pembeli", "Jawab soalan ragu-ragu dari komen", "Ramai tanya tahan lama ke tak? Jom saya tunjuk..."],
            ["Hari 7", "Storytelling & Restock", "Cerita pengalaman peribadi + info stok terhad", "Akhirnya restock! Hari tu ramai nangis tak sempat grab."],
          ];
      const rows = sampleAngles
        .map(([d, type, vis, hook]) => `- **${d} — ${type}**\n  - Visual: ${vis}\n  - Hook 3s: *"${hook}"*`)
        .join("\n");
      return `### 📅 ${isEn ? `Content Angle Calendar (${days} Days)` : `Kalendar Sudut Konten (${days} Hari)`} — ${product}\n\n${rows}\n\n> 💡 **Tip Fz AI:** ${isEn ? `Repeat these 7 proven angles with fresh hooks & locations to easily fill ${days} full days without content fatigue!` : `Ulang 7 kerangka sudut di atas dengan lokasi & hook berbeza untuk lengkapkan ${days} hari penuh tanpa pernah burnout!`}`;
    }

    case 4:
      return isEn
        ? `### 🛡️ Policy & Anti-Ban Audit Report (${inputs.platform || "TikTok Shop"})
- **Overall Risk Level:** 🔴 **HIGH RISK (Likely Violation / Suppressed Reach)**

#### ⚠️ Flagged High-Risk Phrases Found:
1. **"100% / Guaranteed / Permanent"** → Absolute medical/cosmetic claims trigger automated TikTok Shop bots.
2. **"Cure / Chronic acne in 3 days"** → Prohibited medical claim; leads to yellow basket removal.
3. **"Click Shopee link in bio"** → Directing traffic off-platform triggers severe shadowban on TikTok.

#### ✅ 100% Policy-Safe Rewrite (High Conversion):
> *"Honestly, this serum has been a game-changer in my daily skincare routine! It helps calm redness and supports smoother-looking skin with consistent use. If you want to try the exact one I'm using, I've tagged it in the yellow basket right below!"*`
        : `### 🛡️ Laporan Audit Anti-Ban & Polisi (${inputs.platform || "TikTok Shop Malaysia"})
- **Tahap Risiko Semasa:** 🔴 **RISIKO TINGGI (Berpotensi Kena Violation / Beg Kuning Disekat)**

#### ⚠️ Perkataan / Tuntutan Berisiko Dikesan:
1. **"Dijamin 100% / Kekal"** → Tuntutan mutlak (*absolute claim*) melanggar polisi kesihatan & kecantikan TikTok Shop.
2. **"Hilangkan jerawat kronik dalam 3 hari"** → Tuntutan perubatan & jangka masa melampau (*overclaim*), sangat mudah kena *flag* automatik.
3. **"Klik link Shopee kat bio"** → Mengajak penonton keluar ke platform pesaing menyebabkan *reach* terus jatuh (*shadowban*).

#### ✅ Versi Tulis Semula 100% Selamat (Tetap Menjual!):
> *"Korang, serius best masukkan serum ni dalam rutin harian! Tekstur dia ringan, membantu menenangkan kulit dan buat kulit nampak lebih segar serta sekata bila pakai konsisten. Kalau nak cuba yang sama macam saya guna ni, terus tekan beg kuning dekat bawah ya!"*`;

    case 5:
      return isEn
        ? `### 📱 Multi-Platform Soft-Sell Kit — ${product} (${price})

#### 1. Facebook Storytelling Post (Zero-Spam Style)
Honestly, I used to think small organizers were a waste of money. My tiny kitchen counter was always messy until I tried this ${product} (${price}). Now everything sticks neatly on the side of my fridge and I finally have space to cook! Drop "INFO" in the comments if you want the exact link I bought from.

#### 2. Threads Viral Hook
Unpopular opinion: Spending ${price} on ${product} upgraded my daily mood more than buying expensive decor. Why did nobody tell me about this sooner? 😭

#### 3. Telegram Channel Broadcast
🔥 **DAILY WORTH-IT FIND (${price})**
Finally found a clean solution for cramped kitchens: **${product}**!
✅ Zero drilling required
✅ Super strong grip
👉 Grab yours here before voucher runs out: [INSERT YOUR AFFILIATE LINK]

#### 4. Short TikTok Caption
Small kitchen hack that actually works 😭✨ Only ${price}! #TikTokShopFinds #HomeHacks #KitchenOrganization #WorthIt #MustHave`
        : `### 📱 Kit Promosi Multi-Platform (Soft-Sell Anti-Spam) — ${product} (${price})

#### 1. Facebook Storytelling (Bina Trust, Bukan Spam Link)
Jujur cakap, dulu aku antara orang paling berkira nak beli barang kecil-kecil macam ni. Tapi sebab dapur rumah sewa sempit sangat sampai nak potong bawang pun tak muat, aku cuba juga **${product}** ni (${price}). Serius tak sangka terus kemas lain macam! Siapa nak link kedai yang aku beli (packaging elok & pos laju), komen **"NAK"** nanti aku balas satu-satu ya.

#### 2. Threads Viral Hook
*Unpopular opinion:* Barang dapur ${price} ni lagi buat hidup rasa tenang daripada beli dekorasi mahal-mahal. Kenapa baru sekarang aku jumpa **${product}** ni?! 😭✨

#### 3. Telegram Channel Broadcast
🔥 **RACUN BERBALOI HARI INI (${price})**
Masalah dapur sempit penuh botol kicap? Ini penyelamat paling kemas: **${product}**!
✅ Tak payah tebuk dinding
✅ Kemas, kukuh & jimat ruang
👉 Cek stok & baucar kat sini: [TAMPAL LINK AFFILIATE ANDA]

#### 4. Kapsyen Pendek TikTok
Penyelamat dapur sempit paling berbaloi 😭✨ Cuma ${price} je! #RacunTikTok #BarangDapur #DekoRumahSewa #TikTokShopMY #FzAI`;

    case 1:
      return isEn
        ? `### 🎯 AI Winning Product Radar — ${product}
- **Winning Score:** **87 / 100** (🟢 **HIGHLY RECOMMENDED**)
- **Pain-Point Urgency:** 9/10 (Solves an immediate everyday annoyance)
- **Visual Demo Appeal:** 9.5/10 (Instant before/after transformation on camera)
- **Commission / Margin Viability:** 8/10 (${inputs.commissionRate || "15%"} on ${price})
- **Market Saturation:** Moderate (Many generic clips, few authentic local demos)

#### 🚀 3 Differentiation Angles to Beat Competitors:
1. **Specific Avatar Callout:** Target renters & small-space homeowners instead of generic "everyone".
2. **Real-Time Uncut Proof:** Film a 1-take demonstration so viewers immediately trust it isn't edited.
3. **Bundle Value Positioning:** Show how buying 2–3 units transforms an entire room for under RM50.`
        : `### 🎯 Laporan AI Winning Product Radar — ${product}
- **Skor Winning Product:** **87 / 100** (🟢 **SANGAT DISYORKAN UNTUK PROMOSI**)
- **Kekuatan Pain-Point:** 9/10 (Menyelesaikan masalah harian yang jelas & segera)
- **Kuasa Visual Demo:** 9.5/10 (Transformasi 'Sebelum vs Selepas' nampak sangat ketara di kamera)
- **Potensi Komisen / Margin:** 8/10 (${inputs.commissionRate || "15%"} pada harga ${price})
- **Tahap Persaingan:** Sederhana (Ramai guna video supplier — peluang besar untuk konten original!)

#### 🚀 3 Strategi Pembezaan Untuk Kalahkan Pesaing:
1. **Sasaran Khusus (Niche Callout):** Fokus kepada *"Geng Rumah Sewa / Bilik Gelap"* supaya penonton rasa video ditujukan khas untuk mereka.
2. **Demo 1-Take Tanpa Suntingan:** Tunjuk pemasangan sebenar tanpa *cut* untuk bina kepercayaan segera.
3. **Sudut Hadiah / Bundle:** Cadangkan beli 2–3 unit terus untuk kabinet dapur + almari baju (naikkan nilai troli & komisen anda!).`;

    case 6: {
      const sp = Number(inputs.sellingPrice || 39.9);
      const cogs = Number(inputs.productCost || 11);
      const pf = sp * (Number(inputs.platformFeePct || 10) / 100);
      const aff = sp * (Number(inputs.affiliateCommPct || 15) / 100);
      const ads = Number(inputs.adCostPerOrder || 5.5);
      const ship = Number(inputs.shippingVoucherCost || 3);
      const totalCost = cogs + pf + aff + ads + ship;
      const net = sp - totalCost;
      const margin = sp > 0 ? (net / sp) * 100 : 0;
      const status =
        margin >= 25
          ? isEn
            ? "🟢 HEALTHY MARGIN"
            : "🟢 MARGIN SIHAT"
          : margin >= 10
            ? isEn
              ? "🟡 THIN MARGIN (WATCH AD SPEND)"
              : "🟡 MARGIN NIPIS (KAWAL BAJET ADS)"
            : isEn
              ? "🔴 DANGER / LOSS ZONE!"
              : "🔴 ZON BAHAYA / RUGI SENYAP!";

      return `### 💰 ${isEn ? "True Net-Profit & Pricing Analysis" : "Analisis Untung Bersih & Harga Selamat"} — ${product}
- **${isEn ? "Selling Price" : "Harga Jualan"}:** RM${sp.toFixed(2)}
- **${isEn ? "Total Deductions & Costs" : "Jumlah Kos & Potongan"}:** RM${totalCost.toFixed(2)}
  - Modal Produk (COGS): RM${cogs.toFixed(2)}
  - Caj Platform (${inputs.platformFeePct || 10}%): RM${pf.toFixed(2)}
  - Komisen Affiliate (${inputs.affiliateCommPct || 15}%): RM${aff.toFixed(2)}
  - Kos Iklan / GMV Max: RM${ads.toFixed(2)}
  - Baucar / Pos: RM${ship.toFixed(2)}
- **${isEn ? "True Net Profit / Unit" : "Untung Bersih Sebenar / Unit"}:** **RM${net.toFixed(2)} (${margin.toFixed(1)}%)** — ${status}

#### 🧠 ${isEn ? "AI Pricing Recommendations" : "Strategi Harga Fz AI"}:
1. **${isEn ? "Safe Single-Unit Price" : "Harga Jualan Selamat"}:** RM${Math.ceil(totalCost / 0.72)}.90 (untuk kekalkan margin bersih ≥ 25%).
2. **${isEn ? "High-Profit Bundle" : "Tawaran Bundle Untung Berganda"}:** Jual **2 unit pada RM${(sp * 1.85).toFixed(0)}** — anda jimat kos iklan & pos per unit sekaligus naikkan untung bersih +38%!
3. **${isEn ? "Cap Ad Cost" : "Had Maksimum Kos Iklan"}:** Jangan biarkan CPA melebihi **RM${Math.max(1, net + ads - sp * 0.15).toFixed(2)}** per pesanan.`;
    }

    case 8:
      return isEn
        ? `### 🎙️ 30-Minute AI Live Co-Pilot Teleprompter — ${product}
- **[00:00–05:00 | ENERGY HOOK]**  
  "Welcome in everyone! Drop a '1' in the chat if you're looking for ${product}! We've got a live-only deal: **${inputs.promoOffer || "Special Live Bundle"}**!"
- **[05:00–15:00 | LIVE DEMO & TRUST]**  
  Show texture, close-up lighting, and real use-case live on camera. Pin Yellow Basket #1.
- **[INSTANT FAQ REPLIES]**  
  1. *"Is it see-through / durable?"* → Hold it right up to the light live to prove quality instantly.
  2. *"Same-day shipping?"* → "Orders before 2PM ship out today—tracking updates tonight!"
- **[FLASH DEAL CLOSING SCRIPT]**  
  "Alright team, timer is set for 3 minutes! Only 8 sets left with the free gift—tap Yellow Basket #1 and lock your checkout now!"`
        : `### 🎙️ Teleprompter Live Co-Pilot (30 Minit) — ${product}
- **[00:00–05:00 | HOOK PANGGIL PENONTON]**  
  "Assalamualaikum & selamat datang yang baru masuk! Komen **'NAK'** kalau korang tengah cari ${product} — hari ni dalam Live sahaja ada tawaran **${inputs.promoOffer || "Promo Khas Live"}**!"
- **[05:00–15:00 | DEMO & BUKTI DEPAN KAMERA]**  
  Tunjuk kualiti kain/produk dekat kamera, buat ujian ketahanan secara langsung, dan *pin* Beg Kuning #1.
- **[JAWAPAN PANTAS FAQ PEMBELI]**  
  1. *"Kain jarang / kualiti okay tak?"* → Terus tunjuk depan cahaya lampu secara *live* tanpa sorok.
  2. *"Pos bila?"* → "Bayar sebelum jam 2 petang, hari ni juga kami terus serah pada kurier!"
- **[SKRIP FLASH DEAL / URGENCY CLOSING]**  
  "Okay korang, kita buka harga Flash Deal 3 minit sahaja! Tinggal 7 set terakhir dengan hadiah percuma — terus klik **Beg Kuning #1**, pilih warna dan *checkout* sekarang sebelum timer habis!"`;

    case 9:
      return isEn
        ? `### 📊 AI Video Audit & Ad-Readiness Report — ${product}
- **Overall Ad-Readiness Score:** **64 / 100** — 🟡 **FIX HOOK BEFORE BOOSTING ADS**
- **3-Second Hook:** 4/10 *(Opening with "Hey everyone, today I want to unbox..." loses 70% of viewers immediately)*
- **Retention & Pacing:** 6.5/10 *(Descriptive, but lacks a strong visual problem/solution tension)*
- **Trust & Demo:** 7.5/10 *(Clear feature mention)*
- **Call-To-Action:** 8/10 *(Clear yellow basket pointer, add urgency)*

#### ⚡ Instant 5-Second Fix (Boost ROAS Immediately):
Replace your opening line with:  
> *"Stop wasting RM15 on café smoothies—watch this RM29 pocket blender crush ice in 8 seconds flat!"*`
        : `### 📊 Laporan Audit Video & Kelayakan Iklan (GMV Max / Ads) — ${product}
- **Skor Kelayakan Iklan:** **64 / 100** — 🟡 **BAIKI HOOK DAHULU SEBELUM BAKAR BAJET ADS (${inputs.adBudget || "RM50/hari"})**
- **Hook 3 Saat Pertama:** 4/10 *(Mula dengan "Hai semua, hari ni saya nak unboxing..." menyebabkan 70% penonton terus scroll!)*
- **Retensi & Alur Cerita:** 6.5/10 *(Terlalu fokus pada spesifikasi, kurang sentuh masalah emosi pembeli)*
- **Kepercayaan (Trust):** 7.5/10 *(Nada jujur tetapi perlu tunjuk ujian sebenar sedang mengisar)*
- **CTA (Seruan Tindakan):** 8/10 *(Jelas arahkan ke beg kuning, cuma tambah elemen stok terhad)*

#### ⚡ Baiki Segera 5 Saat Pertama (Naikkan ROAS):
Tukar ayat pembukaan anda kepada:  
> *"Buat apa beli air smoothie RM15 setiap hari kalau blender poket ni boleh kisar ais dalam 8 saat je?! Tengok ni!"*`;

    case 7:
      return isEn
        ? `### 🛡️ Creator Vetting & Anti-Ghosting Report — ${product}
- **Creator Trust Score:** **58 / 100** (🟡 **MODERATE-HIGH GHOSTING RISK**)
- **Red Flags Detected:** High follower count (${inputs.followers || "38k"}) vs very low average views (${inputs.avgViews || "450 views"}) = ~1.2% view ratio. Requesting multiple free units increases inventory risk.
- **Recommended Action:** Do NOT approve 2 free sets immediately. Offer **1 unit with a 7-day posting agreement** or a **100% refundable sample** upon video publish.

#### 📩 Automated Follow-Up Sequence:
- **Day 0 (Approval):** "Hi ${product}! We'd love to collab. We can start with 1 unit first—once your review hits 2k views, we'll unlock bonus commission + extra sets!"
- **Day 3 (Delivery Check):** "Hi! Tracking shows your sample arrived today 🎉 Excited to see your unboxing angle—need our top-converting hook sheet?"
- **Day 7 (Gentle Nudge):** "Hey! Just checking in on our collab video—let us know if you need any product points so we can boost your post with Spark Ads!"`
        : `### 🛡️ Laporan Vetting Creator & Anti-Ghosting — ${product}
- **Skor Kebolehpercayaan Creator:** **58 / 100** (🟡 **RISIKO GHOSTING SEDERHANA-TINGGI**)
- **Amaran (Red Flags):** Jumlah follower tinggi (${inputs.followers || "38,000"}) tetapi purata tontonan terlalu rendah (${inputs.avgViews || "450 views"}) — nisbah tontonan < 1.5%. Minta 2 set percuma bernilai ${inputs.sampleValue || "RM65"} berisiko tinggi.
- **Keputusan Disyorkan:** Jangan luluskan 2 set terus. Tawarkan **1 unit dahulu** dengan persetujuan tarikh siaran (7 hari) ATAU sistem *refundable sample*.

#### 📩 Skrip Susulan Automatik (WhatsApp / TikTok DM):
- **Hari 0 (Syarat Sopan):** "Hai ${product}! Terima kasih berminat. Untuk kolaborasi pertama kita mulakan dengan 1 set dulu ya — lepas video naik, HQ akan buka komisen ekstra + set tambahan!"
- **Hari 3 (Barang Sampai):** "Hai! Sistem tunjuk sampel dah selamat sampai hari ni 🎉 Kalau perlukan cadangan hook paling laku untuk bantu jualan komisen awak, bagitahu ya!"
- **Hari 7 (Susulan Mesra):** "Hai ${product}, sekadar semak status video sampel kita — kalau dah siap nanti kongsikan kod iklan ya, HQ sedia pertimbangkan untuk *boost* Spark Ads!"`;

    case 11:
      return isEn
        ? `### 🧾 LHDN e-Invoice & SST Helper — ${inputs.businessName || "Your Store"}
- **Annual Revenue Declared:** ${inputs.annualRevenue || "RM450,000 / year"}
- **SST Threshold Check:** RM500,000/year — ${inputs.sstRegistered || "Monitor closely; register if rolling 12-month taxable sales exceed RM500k."}
- **e-Invoice Strategy:** Eligible for **Monthly Consolidated e-Invoice** (submit within 7 calendar days after month-end for B2C Shopee/TikTok Shop orders where buyers don't request individual e-Invoices).

#### ✅ Mandatory Pre-Submission Checklist:
1. Business TIN & SSM Registration Number verified on MyInvois Portal.
2. Separate Gross Sales vs Platform Fees & Shipping Subsidies cleanly.
3. Keep Shopee/TikTok monthly settlement statements as audit trail.`
        : `### 🧾 Panduan Rekod e-Invoice LHDN & SST — ${inputs.businessName || "Kedai Anda"}
- **Anggaran Jualan Tahunan:** ${inputs.annualRevenue || "RM450,000 / tahun"}
- **Semakan Ambang SST (RM500,000):** ${inputs.sstRegistered || "Hampir mencecah ambang RM500k — pantau jualan 12 bulan bergulir setiap bulan!"}
- **Format e-Invoice Disyorkan:** Gunakan **Consolidated e-Invoice (Bil Gabungan Bulanan)** untuk pesanan B2C Shopee/TikTok Shop yang tidak meminta e-Invoice individu (hantar dalam tempoh **7 hari pertama bulan berikutnya** di portal MyInvois).

#### ✅ Senarai Semak Wajib Sebelum Hantar:
1. Pastikan nombor **TIN Perniagaan**, **No. SSM** & **Kod MSIC** tepat.
2. Asingkan nilai **Jualan Kasar**, **Baucar Ditanggung Penjual**, dan **Caj Komisen Platform** (invois caj daripada Shopee/TikTok ialah rekod perbelanjaan anda).
3. Simpan penyata *settlement* bulanan platform sebagai bukti audit LHDN.`;

    case 12:
      return isEn
        ? `### 🔍 Shopee & TikTok Shop SEO Listing Kit — ${product}
- **Shopee SEO Title (High Search):** \`[READY STOCK MY] ${product} | Leakproof Durable Premium Quality + Free Gift\`
- **TikTok Shop Title (Punchy):** \`${product} — Fast Ship MY + Promo Bundle\`
- **Top 10 Local Search Keywords:** ready stock malaysia, ${product.toLowerCase()}, murah berkualiti, viral tiktok, hadiah hari jadi, tahan lama, pos laju, best seller, jimat, original.
- **Why It Works:** Front-loads buyer trust trigger (\`READY STOCK MY\`) + core product keyword + high-intent benefit words.`
        : `### 🔍 Pengoptimuman SEO Listing (Shopee & TikTok Shop) — ${product}
- **Tajuk SEO Shopee (Tinggi Carian):** \`[READY STOCK MY] ${product} — Kualiti Premium Tahan Lama + Pos Hari Sama\`
- **Tajuk Ringkas TikTok Shop:** \`${product} (Viral & Tahan Lama • Ready Stock MY)\`
- **10 Kata Kunci Carian Tinggi Malaysia:** ready stock malaysia, ${product.toLowerCase()}, viral tiktok, murah berkualiti, tahan lama, barang rumah, pos hari sama, hadiah best, jimat, original.
- **Kenapa Pilihan Ini Berkesan:** Meletakkan \`[READY STOCK MY]\` di depan meningkatkan kadar klik pembeli Malaysia yang takut barang *pre-order* dari luar negara, manakala kata kunci spesifikasi membantu algoritma carian Shopee/TikTok.`;

    case 13:
      return isEn
        ? `### 📸 Product Image & Thumbnail Plan — ${product}
1. **Slide 1 (Main Hero):** Bright clean background, product angled 30°, top badge \`READY STOCK MY\`, bottom bold bar: **"${inputs.sellingPrice || price} • FAST SHIP"**.
2. **Slide 2 (Pain vs Solution):** Split-screen showing frustration on left vs effortless result on right.
3. **Slide 3 (Size & Spec Callout):** Clean arrows pointing to key features (${inputs.mainSellingPoint || "top features"}).
4. **Slide 4 (In-Use Lifestyle):** Real hand holding/using product to prove true scale.
5. **Slide 5 (Trust & Packaging):** Show safe bubble-wrap packaging & warranty guarantee.
- **Video Thumbnail A/B Test:** Test (A) Shocked face + 3-word yellow text vs (B) Close-up Before/After split.`
        : `### 📸 Pelan 5 Gambar Galeri & 3 Thumbnail Video — ${product}
1. **Gambar 1 (Hero Utama):** Latar kontras cerah, lencana atas \`READY STOCK MY\`, jalur teks bawah tebal: **"${inputs.sellingPrice || price} • POS HARI SAMA"**.
2. **Gambar 2 (Sebelum vs Selepas):** Paparan belah dua (*split-screen*) tunjuk beza ketara dalam 1 saat.
3. **Gambar 3 (Ciri & Kelebihan):** Anak panah kemas tunjuk kelebihan utama (${inputs.mainSellingPoint || "ciri padu produk"}).
4. **Gambar 4 (Saiz Sebenar Dalam Tangan):** Tunjuk produk sedang digunakan supaya pembeli yakin saiznya tepat.
5. **Gambar 5 (Pembungkusan & Jaminan):** Tunjuk *bubble wrap* tebal + jaminan tukar ganti jika rosak.
- **Ujian A/B Thumbnail Video:** Uji Versi A *(Close-up hasil + 3 perkataan kuning tebal)* berbanding Versi B *(Reaksi muka terkejut + tanda anak panah merah)*.`;

    case 14: {
      const stock = Number(inputs.currentStock || 160);
      const daily = Math.max(1, Number(inputs.dailySales || 18));
      const lead = Number(inputs.leadTimeDays || 10);
      const cost = Number(inputs.unitCostRM || 9.5);
      const daysLeft = stock / daily;
      const reorderQty = Math.ceil(daily * 30 + daily * 7 - Math.max(0, stock - daily * lead));
      const status =
        daysLeft <= lead
          ? isEn
            ? "🔴 CRITICAL — ORDER IMMEDIATELY (Stock will run out before shipment arrives!)"
            : "🔴 KRITIKAL — TEMPAH HARI INI JUGA (Stok akan licin sebelum barang supplier sampai!)"
          : daysLeft <= lead + 7
            ? isEn
              ? "🟡 WARNING — PREPARE RESTOCK THIS WEEK"
              : "🟡 WASPADA — SEDIAKAN TEMPAHAN MINGGU INI"
            : isEn
              ? "🟢 HEALTHY STOCK RUNWAY"
              : "🟢 STOK MASIH SELAMAT";
      return `### 📦 ${isEn ? "Stock & Restock Alert" : "Analisis Stok & Amaran Restock"} — ${product}
- **${isEn ? "Days of Stock Remaining" : "Baki Hari Stok Bertahan"}:** **${daysLeft.toFixed(1)} ${isEn ? "days" : "hari"}** (${stock} unit ÷ ${daily}/hari)
- **${isEn ? "Supplier Lead Time" : "Tempoh Sampai Supplier"}:** ${lead} ${isEn ? "days" : "hari"}
- **Status:** ${status}
- **${isEn ? "Recommended Restock Quantity (30-Day Cover + 7-Day Buffer)" : "Cadangan Kuantiti Restock (Stok 30 Hari + Penampan 7 Hari)"}:** **${Math.max(50, reorderQty)} unit**
- **${isEn ? "Estimated Restock Capital" : "Anggaran Modal Restock"}:** **RM${(Math.max(50, reorderQty) * cost).toLocaleString("en-MY", { minimumFractionDigits: 2 })}**`;
    }

    case 15:
      return isEn
        ? `### 💌 3-Step Repeat Buyer Sequence — ${product}
- **Day 1 (Parcel Arrived):** "Hi! Saw your ${product} arrived safely 🎉 Hope you love it! Let us know if you need any tips using it."
- **Day 5 (Polite 5-Star Review Ask):** "Hey! How are you enjoying your ${product} so far? If it's been helpful, a quick photo review would really help our small local shop ❤️"
- **Day 21 (Repeat Order Offer):** "Hi! Just checking in—your supply might be running low soon! As a thank-you, here's an exclusive repeat buyer perk: **${inputs.loyaltyOffer || "RM5 off your next order"}** 🎁"`
        : `### 💌 Rangkaian 3 Mesej Repeat Buyer — ${product}
- **Hari 1 (Barang Selamat Sampai):** "Hai sis/bro! Sistem tunjuk ${product} dah selamat sampai hari ni 🎉 Terima kasih banyak sokong kedai kecil kami. Kalau ada apa-apa soalan cara guna, terus mesej sini ya!"
- **Hari 5 (Minta Ulasan Sopan):** "Hai! Macam mana pengalaman guna ${product} setakat ni? Kalau puas hati, kami sangat hargai kalau sudi tinggalkan rating & gambar di Shopee/TikTok — sangat membantu bisnes tempatan kami ❤️"
- **Hari 21 (Tawaran Pembelian Kedua):** "Hai pelanggan setia! Agaknya stok ${product} dah hampir habis kan? Khas untuk *repeat order* bulan ini, kami bagi **${inputs.loyaltyOffer || "diskaun khas pelanggan tetap"}** — tekan link ini untuk tebus sebelum tamat ya 🎁"`;

    case 16:
      return isEn
        ? `### ⚖️ Product Claim Safety Audit (Platform & Regulatory) — ${product}
- **Risk Level:** 🔴 **HIGH RISK**
- **Flagged Claims:** Unverified "Halal" without cert number, medical cure claims ("cures diabetes/chronic cough"), and absolute claims ("100% never spoils").
- **✅ Safe, Compliant Rewrite:**
  > *"Natural Stingless Bee Honey harvested fresh from local farms. Naturally rich taste suitable as part of your daily wellness routine. Store in a cool, dry place for best freshness."*`
        : `### ⚖️ Laporan Semakan Keselamatan Tuntutan (Platform & KPDN/KKM) — ${product}
- **Tahap Risiko:** 🔴 **RISIKO TINGGI (Berisiko Listing Disekat & Tindakan KPDN/KKM)**
- **Ayat Berisiko Dikesan:**
  1. **"Halal" tanpa sijil JAKIM sah** → Dilarang di bawah Perintah Perihal Dagangan (KPDN) jika tiada sijil sah.
  2. **"Dijamin menyembuhkan batuk kronik & kencing manis"** → Tuntutan perubatan dilarang keras oleh KKM & polisi TikTok/Shopee.
  3. **"Tahan selamanya"** → Tuntutan mutlak (*overclaim*) mudah ditanda oleh sistem automatik.
- **✅ Versi Tulis Semula 100% Selamat & Meyakinkan:**
  > *"Madu kelulut segar keluaran tempatan yang diproses secara bersih (mesra muslim). Sesuai diamalkan sebagai sebahagian daripada rutin pemakanan harian anda. Simpan di tempat kering dan sejuk untuk kekalkan kesegaran rasa."*`;

    case 17:
      return isEn
        ? `### 📩 Personalized Creator Outreach Kit — ${inputs.creatorProfile || "Creator"}
- **DM Option 1 (Warm & Short):** "Hey! Loved your recent kitchen clip—your natural style fits our ${product} so well! Can we send you a free set + ${inputs.collabOffer || "20% commission"}?"
- **DM Option 2 (Direct Value):** "Hi! We're looking for 5 Malaysian creators to feature ${product}. Offering ${inputs.collabOffer || "free sample + 20% comm + sales bonus"}. Interested?"
- **Formal Collab Email:** Subject: *Collab Invitation: ${product} (Free Sample + High Commission)* — concise 4-line pitch with clear deliverables and fast reply CTA.`
        : `### 📩 Kit Outreach Creator (DM & Emel) — ${inputs.creatorProfile || "Creator"}
- **DM 1 (Mesra & Personal — Kadar Balas Tertinggi):**  
  "Hai! Suka sangat tengok gaya konten santai awak baru-baru ni — nampak sangat *ngam* dengan **${product}** kami. Boleh kami poskan sampel percuma untuk awak cuba? Kami buka **${inputs.collabOffer || "komisen tinggi + bonus jualan"}**!"
- **DM 2 (Ringkas & Terus Pada Tawaran):**  
  "Salam & hai! Kami tengah cari 5 creator aktif untuk produk viral **${product}**. Tawaran khas: **${inputs.collabOffer || "Sampel percuma + komisen 20%"}**. Kalau berminat, balas 'ON' nanti kami terus luluskan sampel ya!"
- **Templat Emel Kolaborasi Rasmi:**  
  *Subjek: Jemputan Kolaborasi Eksklusif — ${product} (Sampel Percuma + Komisen Lumayan)* — nyatakan pautan produk, kadar komisen jelas, dan tempoh fleksibel 7 hari.`;

    case 18:
      return isEn
        ? `### 📊 Competitor Price Scanner & Margin Defense — ${product}
- **Your Position:** ${inputs.yourPriceAndCost || "RM49.90"} vs Market (${inputs.competitorPrices || "RM38.90–RM69.00"})
- **Verdict:** Do NOT slash price to RM38.90 — you'd destroy ~40% of your net margin.
- **🚀 3 Ways to Win Without a Price War:**
  1. **Perceived-Value Freebie:** Hold RM49.90 and bundle a RM2 accessory (cleaning brush/pouch) marketed as *"FREE RM15 Gift"*.
  2. **1-to-1 Local Warranty:** Beat cheap no-warranty sellers by highlighting *"30-Day Instant Replacement MY"*.
  3. **2-Unit Bundle Anchor:** Offer 1 unit RM49.90 | **2 units RM89.00** to lift AOV and crush competitor conversion.`
        : `### 📊 Analisis Harga Pesaing & Strategi Menang — ${product}
- **Kedudukan Anda:** ${inputs.yourPriceAndCost || "RM49.90"} berbanding pasaran (${inputs.competitorPrices || "RM38.90 – RM69.00"})
- **Keputusan Strategik:** **JANGAN turunkan harga ikut Pesaing A (RM38.90)** — itu akan membunuh margin bersih anda!
- **🚀 3 Strategi Menang Tanpa Perang Harga:**
  1. **Tambah Hadiah Nilai Tinggi (Kos Rendah):** Kekalkan harga **RM49.90**, tapi tambah aksesori kos RM2 (cth: beg simpanan / berus) dan iklankan sebagai **"PERCUMA Hadiah Bernilai RM15"**.
  2. **Jaminan Tukar Ganti Tempatan:** Kalahkan pesaing murah tanpa waranti dengan lencana **"Jaminan 30 Hari Tukar Baru (Seller Malaysia)"**.
  3. **Pakej Bundle 2 Unit:** 1 unit RM49.90 | **2 unit RM89.00** (jimat RM10.80) — menaikkan nilai troli dan melindungi untung bersih anda!`;

    case 10:
    default:
      return isEn
        ? `### 💬 Smart Reply & Review-to-Content Kit — ${product}

#### 1. Warm Sales-Closing Reply (Option A — Friendly & Value-Focused)
"Hi there! Totally understand your question ❤️ Ours uses 100% premium Arabica & natural stevia (zero white sugar & zero bitter aftertaste), which is why one box gives you smooth café-style coffee at under RM2.60/cup! Tap the yellow basket to check today's bundle voucher 😊"

#### 2. Professional De-Escalation (Option B — Trust Builder)
"Thank you for sharing your honest concern! Quality ingredients cost a little more, and we never compromise on zero-sugar taste. Hundreds of first-time skeptics ended up reordering—feel free to start with our trial pack first!"

#### 3. 🎬 20-Second Viral Reply Video Script
- **[0–3s Hook]:** *(Pin the buyer's comment on screen)* "Someone asked why ours is RM39 when others are RM18—fair question, let me show you!"
- **[3–15s Proof]:** Pour both / show nutrition label (0g white sugar) + live taste reaction.
- **[15–20s CTA]:** "You get what you put in your body—try 1 box from the yellow basket and judge for yourself!"`
        : `### 💬 Kit Smart Reply & Review-to-Content — ${product}

#### 1. Balasan Komen / DM Menutup Jualan (Pilihan A — Mesra & Tunjuk Nilai)
"Hai sis/bro! Faham sangat soalan tu ❤️ Yang membezakan produk kami ialah 100% bahan premium tanpa gula putih & rasa lemak lembut (langsung tak pahit!). Bila kira balik, secawan cuma ~RM2.60 je — lagi jimat dari kopi kafe. Boleh tengok baucar diskaun di beg kuning hari ni ya 😊"

#### 2. Balasan Profesional Redakan Keraguan (Pilihan B — Bina Trust)
"Terima kasih sudi bertanya secara jujur! Memang ada pilihan lebih murah di pasaran, tapi kami utamakan kualiti bahan selamat untuk diminum setiap hari. Ramai pelanggan yang awalnya ragu-ragu akhirnya terus repeat order — boleh cuba 1 kotak dulu!"

#### 3. 🎬 Skrip Video Jawapan (Reply Video 20 Saat — Tukar Komen Jadi Sales!)
- **[0–3s Hook]:** *(Pin komen pelanggan di skrin)* "Ada orang tanya kenapa produk ni RM39 sedangkan kedai lain jual RM18? Soalan paling padu — jom saya tunjuk beza sebenar!"
- **[3–15s Bukti]:** Tunjuk label nutrisi (0g gula putih), bancuh depan kamera & tunjuk reaksi rasa sebenar.
- **[15–20s CTA]:** "Benda masuk dalam badan memang kena pilih yang berkualiti. Korang cuba 1 kotak di beg kuning, rasa sendiri bezanya!"`;
  }
}
