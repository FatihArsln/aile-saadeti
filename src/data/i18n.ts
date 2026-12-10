import base from './i18n.base.json'

const S = 'ﷺ‎'

// Neue Texte (Version 2): Tagesablauf, Sicherung, Kind bearbeiten
const extra = {
  de: {
    today: {
      title: `5 Minuten mit dem Propheten ${S}`,
      lead: 'Jeden Tag als Familie: eine Geschichte, eine Sunnah, ein Dua.',
      week: 'Woche',
      start: 'Jetzt starten',
      again: 'Nochmal ansehen',
      doneToday: 'Heute geschafft',
      stepStory: 'Geschichte',
      stepSunnah: 'Sunnah',
      stepDua: 'Dua',
      step: 'Schritt',
      of: 'von',
      sunnahTask: 'Das üben wir heute:',
      duaTask: 'Sprecht das Dua gemeinsam:',
      fullStory: 'Ganze Geschichte mit Quiz',
      finishTitle: 'Geschafft, Mashallah!',
      finishText: `Ihr habt heute fünf Minuten mit dem Propheten ${S} verbracht. Möge Allah es annehmen.`,
      starsAll: '+2 Sterne für jedes Kind',
      finish: 'Fertig',
      thisWeek: 'Diese Woche',
      daysDone: 'Tage geschafft',
      weekdays: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
      planNote: 'Vorläufiger Wochenplan aus den vorhandenen Inhalten. Der Jahresplan mit 48 Wochen kommt später dazu.',
      toHome: 'Zur Startseite',
    },
    backup: {
      title: 'Sicherung',
      lead: 'Kinder, Sterne und Fortschritt sind nur auf diesem Gerät gespeichert. Speichert ab und zu eine Sicherung, zum Beispiel in iCloud Drive.',
      save: 'Sicherung speichern',
      load: 'Sicherung laden',
      loadConfirm: 'Alle jetzigen Daten auf diesem Gerät werden durch die Sicherung ersetzt. Fortfahren?',
      loaded: 'Sicherung geladen.',
      invalid: 'Diese Datei ist keine Aile-Saadeti-Sicherung.',
      last: 'Letzte Sicherung',
      never: 'noch keine',
      installTitle: 'Tipp fürs iPhone',
      installText: 'Fügt die App zum Home-Bildschirm hinzu (Teilen → „Zum Home-Bildschirm“). Dann bleiben eure Daten dauerhaft gespeichert, auch wenn ihr die App länger nicht öffnet.',
    },
    extra: {
      editTitle: 'Kind bearbeiten',
      toGames: 'Zu den Spielen',
      practiceStart: 'Üben',
    },
  },
  tr: {
    today: {
      title: `Peygamber Efendimiz ${S} ile 5 dakika`,
      lead: 'Her gün aile olarak: bir hikâye, bir sünnet, bir dua.',
      week: 'Hafta',
      start: 'Hadi başlayalım',
      again: 'Tekrar bak',
      doneToday: 'Bugün tamam',
      stepStory: 'Hikâye',
      stepSunnah: 'Sünnet',
      stepDua: 'Dua',
      step: 'Adım',
      of: '/',
      sunnahTask: 'Bugün bunu çalışıyoruz:',
      duaTask: 'Duayı birlikte okuyun:',
      fullStory: 'Hikâyenin tamamı ve sorular',
      finishTitle: 'Tamamlandı, maşallah!',
      finishText: `Bugün Peygamber Efendimiz ${S} ile beş dakika geçirdiniz. Allah kabul etsin.`,
      starsAll: 'Her çocuğa +2 yıldız',
      finish: 'Bitti',
      thisWeek: 'Bu hafta',
      daysDone: 'gün tamam',
      weekdays: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
      planNote: 'Mevcut içeriklerden geçici haftalık plan. 48 haftalık yıllık plan daha sonra eklenecek.',
      toHome: 'Ana sayfaya',
    },
    backup: {
      title: 'Yedek',
      lead: 'Çocuklar, yıldızlar ve ilerleme yalnızca bu cihazda kayıtlı. Arada bir yedek alın, örneğin iCloud Drive’a.',
      save: 'Yedeği kaydet',
      load: 'Yedeği yükle',
      loadConfirm: 'Bu cihazdaki şimdiki bütün veriler yedekle değiştirilecek. Devam edilsin mi?',
      loaded: 'Yedek yüklendi.',
      invalid: 'Bu dosya bir Aile Saadeti yedeği değil.',
      last: 'Son yedek',
      never: 'henüz yok',
      installTitle: 'iPhone için ipucu',
      installText: 'Uygulamayı ana ekrana ekleyin (Paylaş → „Ana Ekrana Ekle“). Böylece uygulamayı uzun süre açmasanız da verileriniz kalıcı olarak saklanır.',
    },
    extra: {
      editTitle: 'Çocuğu düzenle',
      toGames: 'Oyunlara dön',
      practiceStart: 'Çalış',
    },
  },
}

export const translations = {
  de: { ...base.de, ...extra.de },
  tr: { ...base.tr, ...extra.tr },
}

export type Lang = 'de' | 'tr'
export type Translation = typeof translations.de
