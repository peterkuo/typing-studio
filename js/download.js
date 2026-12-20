// The build embeds an immutable, compressed copy of offline.html. No DOM or user data is serialized.
(() => {
  const link = document.getElementById('downloadOffline');
  const info = document.getElementById('downloadInfo');
  const labels = {
  "en": ["Download offline HTML", "One HTML file for offline practice, without your data. Download it again to get a newer version."],
  "zh-TW": ["下載離線版 HTML", "不含個人資料的單檔，下載後可離線練習。要用新版請重新下載。"],
  "zh-CN": ["下载离线版 HTML", "不含个人数据的单文件，下载后可离线练习。要用新版请重新下载。"],
  "ja": ["オフライン版 HTML を保存", "個人データを含まない練習用ファイルです。新版は再度ダウンロードしてください。"],
  "ko": ["오프라인 HTML 다운로드", "개인 데이터 없이 오프라인에서 연습할 수 있습니다. 새 버전은 다시 다운로드하세요."],
  "es": ["Descargar HTML sin conexión", "Practica sin conexión y sin datos personales. Para actualizar, vuelve a descargar el archivo."],
  "pt": ["Baixar HTML para uso offline", "Pratique offline sem dados pessoais. Para atualizar, baixe o arquivo novamente."],
  "fr": ["Télécharger le fichier HTML hors ligne", "Entraînez-vous hors ligne sans données personnelles. Téléchargez à nouveau le fichier pour le mettre à jour."],
  "de": ["HTML für die Offline-Nutzung laden", "Offline üben ohne persönliche Daten. Für eine neue Version die Datei erneut herunterladen."],
  "it": ["Scarica HTML per l’uso offline", "Esercitati offline senza dati personali. Per aggiornare, scarica di nuovo il file."],
  "ru": ["Скачать HTML для работы офлайн", "Файл для занятий без сети и личных данных. Для обновления скачайте его заново."],
  "tr": ["Çevrimdışı HTML dosyasını indir", "Kişisel veri içermeyen dosyayla çevrimdışı çalışın. Yeni sürümü tekrar indirin."],
  "ar": ["تنزيل ملف HTML للعمل دون اتصال", "ملف للتدريب دون اتصال ولا يتضمن بياناتك. نزّله مجددًا للحصول على الإصدار الجديد."],
  "hi": ["ऑफ़लाइन इस्तेमाल के लिए HTML डाउनलोड करें", "निजी डेटा के बिना ऑफ़लाइन अभ्यास करें। नए संस्करण के लिए फ़ाइल दोबारा डाउनलोड करें।"],
  "bn": ["অফলাইনে ব্যবহারের জন্য HTML ডাউনলোড করুন", "ব্যক্তিগত তথ্য ছাড়াই অফলাইনে অনুশীলন করুন। নতুন সংস্করণের জন্য ফাইলটি আবার নামান।"],
  "id": ["Unduh HTML untuk penggunaan offline", "Berlatih offline tanpa data pribadi. Unduh lagi untuk versi baru."],
  "vi": ["Tải tệp HTML dùng ngoại tuyến", "Luyện tập ngoại tuyến không kèm dữ liệu cá nhân. Tải lại tệp để có phiên bản mới."],
  "th": ["ดาวน์โหลด HTML สำหรับใช้ออฟไลน์", "ฝึกออฟไลน์ได้โดยไม่มีข้อมูลส่วนตัว ดาวน์โหลดไฟล์อีกครั้งเพื่อใช้รุ่นใหม่"]
};
  function translate() {
    const [title, note] = labels[document.documentElement.lang] || labels.en;
    link.textContent = title;
    info.textContent = note;
  }
  translate();
  new MutationObserver(translate).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});

  // Prefer the embedded bytes even if the installed app and the site have different versions.
  // Older browsers without gzip support can still follow the static download link.
  let pending;
  async function prepare() {
    const bytes = Uint8Array.from(atob(document.getElementById('offlineBytes').textContent), ch => ch.charCodeAt(0));
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const file = new Blob([await new Response(stream).arrayBuffer()], {type:'text/html;charset=utf-8'});
    link.href = URL.createObjectURL(file);
  }
  link.addEventListener('click', function save(event) {
    if (link.protocol === 'blob:' || !window.DecompressionStream) return;
    event.preventDefault();
    pending ??= prepare().catch(() => {
      // Use the original static URL on platforms without a working gzip decoder.
      link.removeEventListener('click', save);
    });
    pending.then(() => link.click());
  });
  window.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.shiftKey || event.altKey || event.isComposing) return;
    if (!(event.ctrlKey || event.metaKey) || (event.key?.toLowerCase() !== 's' && event.code !== 'KeyS')) return;
    if (event.ctrlKey && event.metaKey) return;
    event.preventDefault();
    event.stopPropagation();
    if (!event.repeat) link.click();
  }, true);
})();
