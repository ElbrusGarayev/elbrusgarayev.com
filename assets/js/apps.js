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

   Any text can also be a plain string if it is the same in every language. */
window.APPS = [];
