/* Mert Levi — editable site content
   Update marks, meets, photos, and links here. Publish only results you can stand behind.
   Leave a mark as "—" (or "") until you are ready. Empty links and photos stay hidden
   or show a clear placeholder — they are never filled with invented results.

   Personal bests drive the 100m and long jump cards. Set mark, wind, date, and meet:

     { id: "100m", mark: "11.20", wind: "+0.8", date: "2026-06-01",
       meet: { tr: "Yarış adı", en: "Meet name" } }

   Gallery: put a file in assets/gallery/ and set src, for example
     src: "assets/gallery/training-01.jpg"

   Achievements: push an object onto achievements, for example
     { year: "2026",
       title: { tr: "Yarış adı", en: "Meet name" },
       detail: { tr: "Şehir · branş", en: "City · event" },
       result: { tr: "Sonuç", en: "Result" } }

   Links: use a full https URL, or an email address. Leave url: "" to hide a link.
*/
window.SITE = {
  stats: [
    {
      id: "100m",
      bestId: "100m",
      value: "",
      unit: { tr: "sn", en: "s" },
      label: { tr: "100m Sprint", en: "100m Sprint" },
      detail: { tr: "Kişisel derece eklenecek", en: "Personal best to be added" }
    },
    {
      id: "long-jump",
      bestId: "long-jump",
      value: "",
      unit: { tr: "m", en: "m" },
      label: { tr: "Uzun Atlama", en: "Long Jump" },
      detail: { tr: "Kişisel derece eklenecek", en: "Personal best to be added" }
    },
    {
      id: "pbs",
      value: "",
      unit: null,
      label: { tr: "Kişisel Dereceler", en: "Personal Bests" },
      detail: { tr: "", en: "" }
    },
    {
      id: "club",
      value: "Fenerbahçe",
      unit: null,
      label: { tr: "Kulüp", en: "Current Club" },
      detail: { tr: "Fenerbahçe Atletizm", en: "Fenerbahçe Athletics Club" }
    }
  ],

  bests: [
    {
      id: "100m",
      event: { tr: "100m Sprint", en: "100m Sprint" },
      mark: "—",
      wind: "—",
      date: "—",
      meet: ""
    },
    {
      id: "long-jump",
      event: { tr: "Uzun Atlama", en: "Long Jump" },
      mark: "—",
      wind: "—",
      date: "—",
      meet: ""
    }
  ],

  achievements: [],

  gallery: [
    {
      src: "",
      category: { tr: "Antrenman", en: "Training" },
      caption: { tr: "", en: "" },
      alt: { tr: "", en: "" }
    },
    {
      src: "",
      category: { tr: "Yarışma", en: "Competition" },
      caption: { tr: "", en: "" },
      alt: { tr: "", en: "" }
    },
    {
      src: "",
      category: { tr: "Anlar", en: "Moments" },
      caption: { tr: "", en: "" },
      alt: { tr: "", en: "" }
    }
  ],

  socials: [
    { label: "GitHub", url: "https://github.com/mertlevi" },
    { label: "Instagram", url: "" },
    { label: "X", url: "" },
    { label: "YouTube", url: "" },
    { label: "Email", url: "" }
  ],

  copy: {
    tr: {
      "meta.title": "Mert Levi | Atletizm Sporcusu",
      "meta.description": "Mert Levi — Fenerbahçe Atletizm'de yarışan Türk atletizm sporcusu. Uzun atlama ve 100 metre.",
      "nav.about": "Hakkımda",
      "nav.stats": "İstatistikler",
      "nav.bests": "Dereceler",
      "nav.achievements": "Başarılar",
      "nav.gallery": "Galeri",
      "nav.contact": "İletişim",
      "nav.label": "Sayfa bölümleri",
      "nav.open": "Menüyü aç",
      "nav.close": "Menüyü kapat",
      "lang.label": "Dil",
      "hero.eyebrow": "Fenerbahçe Atletizm",
      "hero.role": "Atletizm sporcusu",
      "hero.intro": "Disiplinle ilerler. Performansla tanımlanır.",
      "hero.primary": "Yolculuğumu Keşfet",
      "hero.secondary": "İstatistiklerimi Gör",
      "hero.scroll": "Kaydır",
      "credential.label": "Kulüp ve branşlar",
      "credential.kicker": "Kulüp",
      "credential.club": "Fenerbahçe Atletizm",
      "credential.eventsLabel": "Branş",
      "credential.lj": "Uzun Atlama",
      "credential.nationLabel": "Ülke",
      "about.kicker": "Hakkımda",
      "about.title": "Disiplin, çalışma ve gelişim.",
      "about.lede": "Ben Mert Levi. Fenerbahçe Atletizm'de yarışan bir Türk atletizm sporcusuyum. Ağırlık uzun atlamada; 100 metre, aynı çalışmanın hız tarafı. Hedefim her antrenmanda daha iyi olmak ve atletizmde kendi hikâyemi yazmak.",
      "about.journeyTitle": "Yolculuk",
      "about.journey": "Yolculuğum Fenerbahçe Atletizm'de ilerliyor. Uzun atlama merkezde, 100 metre ise aynı çalışmanın hız tarafı. Her antrenman, bir sonraki yarışa hazırlık.",
      "about.ambitionTitle": "Hedef",
      "about.ambition": "Hedefim her sezon kendi çizgimi ileri taşımak. Daha iyi bir çıkış, daha güçlü bir sıçrayış, daha tutarlı bir yarış.",
      "about.disciplineTitle": "Disiplin",
      "about.discipline": "Disiplin, çalışma ve gelişim. Antrenman günü ile yarış günü aynı dille konuşur.",
      "about.dedicationTitle": "Adanmışlık",
      "about.dedication": "Fenerbahçe formasını taşımak, tekrarın kalitesinden belli olur. İş, her seansta aynı ciddiyetle yapılır.",
      "about.figure": "100m · Uzun Atlama",
      "about.figureAlt": "Boş bir atletizm pisti ve numaralı kulvarlar",
      "stats.kicker": "İstatistikler",
      "stats.title": "Atletik istatistikler",
      "stats.intro": "Kartlardaki dereceler kişisel dereceler tablosundan gelir. Henüz eklenmemiş bir derece çizgi olarak durur.",
      "stats.pbsEmpty": "Henüz eklenmedi",
      "stats.pbsReady": "Tabloda kayıtlı derece",
      "stats.recorded": "Kişisel derece",
      "bests.kicker": "Dereceler",
      "bests.title": "Kişisel dereceler",
      "bests.intro": "Yarış derecesi, rüzgâr, tarih ve yarış adı eklendikçe bu tablo güncellenir.",
      "bests.event": "Branş",
      "bests.mark": "Derece",
      "bests.detail": "Ayrıntı",
      "bests.wind": "Rüzgâr",
      "bests.date": "Tarih",
      "bests.meet": "Yarış",
      "bests.pending": "Eklenecek",
      "ach.kicker": "Başarılar",
      "ach.title": "Kilometre taşları",
      "ach.intro": "Yarışlar, madalyalar, rekorlar ve dönüm noktaları için bir zaman çizelgesi.",
      "ach.empty": "Henüz eklenmiş bir kilometre taşı yok. Yarış, madalya veya rekor eklendiğinde burada görünecek.",
      "gallery.kicker": "Galeri",
      "gallery.title": "Pistten kareler",
      "gallery.intro": "Antrenman, yarış ve atletik anlar. Kendi fotoğrafların eklendikçe bu ızgara dolacak.",
      "gallery.add": "Fotoğraf eklenecek",
      "gallery.open": "Fotoğrafı büyüt",
      "gallery.close": "Kapat",
      "contact.kicker": "İletişim",
      "contact.title": "Bağlantıda kalalım.",
      "contact.intro": "Antrenman, yarış ve kulüp için buradan ulaşabilirsin.",
      "footer.rights": "© 2026 Mert Levi · Fenerbahçe Atletizm",
      "footer.top": "Başa dön",
      "footer.photos": "Pist fotoğrafları",
      "a11y.skip": "İçeriğe geç",
      "a11y.newTab": "yeni sekmede açılır"
    },
    en: {
      "meta.title": "Mert Levi | Track & Field Athlete",
      "meta.description": "Mert Levi — Turkish track and field athlete competing for Fenerbahçe Athletics Club. Long jump and the 100 metres.",
      "nav.about": "About",
      "nav.stats": "Statistics",
      "nav.bests": "Personal Bests",
      "nav.achievements": "Achievements",
      "nav.gallery": "Gallery",
      "nav.contact": "Contact",
      "nav.label": "Page sections",
      "nav.open": "Open menu",
      "nav.close": "Close menu",
      "lang.label": "Language",
      "hero.eyebrow": "Fenerbahçe Athletics",
      "hero.role": "Track & field athlete",
      "hero.intro": "Driven by discipline. Defined by performance.",
      "hero.primary": "Explore My Journey",
      "hero.secondary": "View My Statistics",
      "hero.scroll": "Scroll",
      "credential.label": "Club and events",
      "credential.kicker": "Club",
      "credential.club": "Fenerbahçe Athletics Club",
      "credential.eventsLabel": "Events",
      "credential.lj": "Long Jump",
      "credential.nationLabel": "Nation",
      "about.kicker": "About me",
      "about.title": "Discipline, work, and progress.",
      "about.lede": "I'm Mert Levi, a Turkish track and field athlete competing for Fenerbahçe Athletics Club. Long jump is the event at the center, and the 100m is the speed side of the same work. The aim is to get better every session and write my own story in the sport.",
      "about.journeyTitle": "The journey",
      "about.journey": "The path runs through Fenerbahçe Athletics. Long jump sits at the center, and the 100m is the speed side of that work. Every session is preparation for the next race.",
      "about.ambitionTitle": "Ambition",
      "about.ambition": "The aim is to move my own line forward every season. A better start, a stronger jump, a more consistent race.",
      "about.disciplineTitle": "Discipline",
      "about.discipline": "Discipline, work, and progress. Training days and race days speak the same language.",
      "about.dedicationTitle": "Dedication",
      "about.dedication": "Wearing the Fenerbahçe kit shows up in the quality of the rep. The work is done with the same seriousness every session.",
      "about.figure": "100m · Long Jump",
      "about.figureAlt": "Empty athletics track with numbered lanes",
      "stats.kicker": "Statistics",
      "stats.title": "Athletic statistics",
      "stats.intro": "The marks on these cards come from the personal bests board. A mark that is not on record yet stays as a dash.",
      "stats.pbsEmpty": "Not added yet",
      "stats.pbsReady": "Marks on the board",
      "stats.recorded": "Personal best",
      "bests.kicker": "Personal bests",
      "bests.title": "Best performances",
      "bests.intro": "This board updates as a mark, wind, date, and meet name are added.",
      "bests.event": "Event",
      "bests.mark": "Mark",
      "bests.detail": "Detail",
      "bests.wind": "Wind",
      "bests.date": "Date",
      "bests.meet": "Meet",
      "bests.pending": "To be added",
      "ach.kicker": "Achievements",
      "ach.title": "Milestones",
      "ach.intro": "A timeline for competitions, medals, records, and the moments that matter.",
      "ach.empty": "No milestone has been added yet. A competition, medal, or record will appear here once it is added.",
      "gallery.kicker": "Gallery",
      "gallery.title": "From the track",
      "gallery.intro": "Training, competition, and athletic moments. This grid fills as your own photographs are added.",
      "gallery.add": "Photograph to be added",
      "gallery.open": "Enlarge photograph",
      "gallery.close": "Close",
      "contact.kicker": "Contact",
      "contact.title": "Let's connect.",
      "contact.intro": "For training, competition, and club inquiries.",
      "footer.rights": "© 2026 Mert Levi · Fenerbahçe Athletics",
      "footer.top": "Back to top",
      "footer.photos": "Track photography",
      "a11y.skip": "Skip to content",
      "a11y.newTab": "opens in a new tab"
    }
  }
};
