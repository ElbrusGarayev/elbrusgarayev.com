/* Elbrus Garayev — app catalogue

   Add one object per app. While this list is empty the Apps section stays
   hidden and the menu says "Soon"; with the first app both switch on.

   {
     id: 'my-app',                      // used in the link: elbrusgarayev.com/#apps/my-app
     name: 'My App',
     platforms: ['macOS'],              // iOS, Android, macOS, Windows, Web …
     icon: 'assets/apps/my-app/icon.png',            // optional, square
     tagline:     { en: '…', az: '…', ru: '…' },     // one line, shown on the card
     description: { en: '…', az: '…', ru: '…' },     // optional, shown in the gallery
     media: [                           // the first item is the cover
       { type: 'image', src: 'assets/apps/my-app/1.jpg', alt: { en: '…', az: '…', ru: '…' } },
       { type: 'video', src: 'assets/apps/my-app/demo.mp4', poster: 'assets/apps/my-app/demo.jpg' }
     ],
     github: 'https://github.com/ElbrusGarayev/my-app'   // or …/releases/latest
   }

   Any text can also be a plain string if it is the same in every language.
   src and poster can be per language too, for media with captions; a missing
   language falls back to en. */
(function () {
  var DIR = 'assets/apps/snowdesk/';

  window.APPS = [{
    id: 'snowdesk',
    name: 'SnowDesk',
    platforms: ['macOS'],
    icon: DIR + 'icon.png',
    tagline: {
      en: 'Snow for your Mac desktop',
      az: 'Mac masaüstünüzə qar yağır',
      ru: 'Снег на рабочем столе Mac'
    },
    description: {
      en: 'Snow falls over your desktop, settles on your windows and stays until you clean it up with one of eight tools, from a broom to a flamethrower. It also has five living winter wallpapers with changing weather and time of day.\n\nFree, for macOS 14 or later. The app is not notarized by Apple, so macOS blocks it the first time; the GitHub page explains how to open it.',
      az: 'Masaüstünüzə qar yağır, pəncərələrin üstünə yığılır və siz onu süpürgədən alovsaçana qədər səkkiz alətdən biri ilə təmizləyənədək qalır. Havası və günün vaxtı dəyişən beş canlı qış divar kağızı da var.\n\nPulsuzdur, macOS 14 və daha yeni versiyalar üçündür. Tətbiq Apple tərəfindən təsdiqlənmədiyi üçün macOS onu ilk dəfə bloklayır. Necə açmaq GitHub səhifəsində yazılıb.',
      ru: 'Снег падает на рабочий стол, ложится на окна и лежит, пока вы не уберёте его одним из восьми инструментов: от метлы до огнемёта. Ещё есть пять живых зимних обоев с меняющейся погодой и временем суток.\n\nБесплатно, для macOS 14 и новее. Приложение не заверено Apple, поэтому при первом запуске macOS его заблокирует; как открыть, написано на странице GitHub.'
    },
    media: [
      { type: 'image', src: { en: DIR + 'tools-en.jpg', az: DIR + 'tools-az.jpg' },
        alt: { en: 'A leaf blower clearing snow off two windows', az: 'Yarpaq üfürən pəncərələrin üstündəki qarı təmizləyir', ru: 'Воздуходувка сдувает снег с окон' } },
      { type: 'video', src: { en: DIR + 'demo-en.mp4', az: DIR + 'demo-az.mp4' },
        poster: { en: DIR + 'poster-en.jpg', az: DIR + 'poster-az.jpg' },
        alt: { en: 'SnowDesk video, 46 seconds', az: 'SnowDesk videosu, 46 saniyə', ru: 'Видео SnowDesk, 46 секунд' } },
      { type: 'image', src: { en: DIR + 'flamethrower-en.jpg', az: DIR + 'flamethrower-az.jpg' },
        alt: { en: 'A flamethrower melting snow on a window', az: 'Alovsaçan pəncərənin üstündəki qarı əridir', ru: 'Огнемёт растапливает снег на окне' } },
      { type: 'image', src: { en: DIR + 'kyoto-en.jpg', az: DIR + 'kyoto-az.jpg' },
        alt: { en: 'Winter Kyoto live wallpaper', az: 'Winter Kyoto canlı divar kağızı', ru: 'Живые обои Winter Kyoto' } },
      { type: 'image', src: { en: DIR + 'aurora-en.jpg', az: DIR + 'aurora-az.jpg' },
        alt: { en: 'Nordic Aurora live wallpaper', az: 'Nordic Aurora canlı divar kağızı', ru: 'Живые обои Nordic Aurora' } },
      { type: 'image', src: { en: DIR + 'newyork-en.jpg', az: DIR + 'newyork-az.jpg' },
        alt: { en: 'New York Winter live wallpaper', az: 'New York Winter canlı divar kağızı', ru: 'Живые обои New York Winter' } },
      { type: 'image', src: { en: DIR + 'forest-en.jpg', az: DIR + 'forest-az.jpg' },
        alt: { en: 'Frozen Forest live wallpaper', az: 'Frozen Forest canlı divar kağızı', ru: 'Живые обои Frozen Forest' } },
      { type: 'image', src: { en: DIR + 'santa-en.jpg', az: DIR + 'santa-az.jpg' },
        alt: { en: 'Santa’s sleigh crossing the sky', az: 'Şaxta babanın kirşəsi səmadan keçir', ru: 'Сани Санты летят по небу' } }
    ],
    github: 'https://github.com/ElbrusGarayev/SnowDesk/releases/latest'
  }];
})();
