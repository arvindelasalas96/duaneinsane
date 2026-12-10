/* All site content lives here. Edit this file to change dates, edits, reels, brands and links. */
window.DUANE = {
  contact: {
    email: 'booking.duaneinsane@gmail.com',
    whatsapp: 'https://wa.me/639162735733',
    callLink: '' // cal.com link goes here when ready
  },

  // The booking sheet. Offers are written to it, and booked dates and upcoming shows are read from it.
  // Leave empty to run the site on the lists below only.
  sheetApi: 'https://script.google.com/macros/s/AKfycbyq5fjviVQ6eyMwCy47LC0nbpZ8WuSewhc0gdO-zFhFKCvhURFwDdD1GnmeXHvByYQ0Yg/exec',

  // Nights that are already taken. The booking calendar strikes these out. Format: YYYY-MM-DD
  bookedDates: ['2026-12-11', '2026-12-12', '2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26', '2026-12-30'],
  // First month the booking calendar shows (year, month 1-12) and how many months ahead
  calendarStart: { year: 2026, month: 12, months: 6 },

  edits: [
    { title: 'So Good', file: 'so-good' },
    { title: 'Let Me Drive', file: 'let-me-drive' },
    { title: 'Pahibga', file: 'pahibga' },
    { title: 'Viva La Raza', file: 'viva-la-raza' },
    { title: 'The Weekend', file: 'the-weekend' },
    { title: 'BMW', file: 'bmw' },
    { title: 'FWU', file: 'fwu' },
    { title: 'Origimal', file: 'origimal' }
  ],
  soundcloud: 'https://soundcloud.com/duaneinsaneee',
  spotify: 'https://open.spotify.com/playlist/7ovyvpo3iNTZuvP7zwyTUF',

  sets: [
    { title: 'Vol. 012', tags: 'Hip-Hop, R&B, Top 40s', url: 'https://www.youtube.com/watch?v=6Uup1BQvzs4' },
    { title: 'Vol. 010', tags: 'Pinoy Rap, Dembow', url: 'https://www.youtube.com/watch?v=wFoiL0xbvH0' },
    { title: 'Vol. 009', tags: 'EDM, Throwbacks', url: 'https://www.youtube.com/watch?v=MLSLdnp_3AM&t=1279s' }
  ],

  reels: [
    { title: 'Get Busy x Wild Thoughts', file: 'get-busy-x-wild-thoughts' },
    { title: 'Somebody to Love x Rich Baby Daddy', file: 'somebody-to-love-x-rich-baby-daddy' },
    { title: 'Cinderella x Die For You', file: 'cinderella-x-die-for-you' },
    { title: "I'm So ATL x Ran to Atlanta", file: 'im-so-atl-x-ran-to-atlanta' },
    { title: 'Spend Dat x Moolah', file: 'spend-dat-x-moolah' },
    { title: 'Uh Huh x Mossa Downtown', file: 'uh-huh-x-mossa-downtown' },
    { title: 'Mercy x Matikas', file: 'mercy-x-matikas' },
    { title: 'Forever x TGIF', file: 'forever-x-tgif' }
  ],

  upcoming: [
    { when: 'Dec 12', where: 'La Jefa, Bacolod' },
    { when: 'Dec 23 to 26', where: 'Shuffle, Hong Kong' },
    { when: 'Dec 30', where: 'Bando, Makati' }
  ],
  played: [
    { title: 'Shotbyfaces x New Era', sub: 'Nov 11, 2026 / Bando', poster: 8 },
    { title: "Seth's Birthday B2B", sub: 'Apr 17, 2026 / Shuffle', poster: 4 },
    { title: 'Sinulog Punched', sub: 'Jan 16, 2026 / Cebu', poster: 3 },
    { title: 'Day of the Dead', sub: 'Oct 31, 2025 / Apotheka', poster: 1 },
    { title: 'Olmeca', sub: 'Oct 28, 2025 / Lan Kwai', poster: 2 },
    { title: 'Offset', sub: 'Apotheka', poster: 6 },
    { title: 'Neighbor Jam', sub: 'Grayscale Social Club', poster: 5 },
    { title: 'The One', sub: 'Courtside', poster: 7 }
  ],

  brands: [
    { title: 'Apple', sub: 'iPhone 18 launch' },
    { title: 'Red Bull', sub: 'Sinulog Punched 2026', poster: 3 },
    { title: 'New Era', sub: 'Shotbyfaces at Bando', poster: 8 },
    { title: 'Olmeca', sub: 'Bring the party', poster: 2 },
    { title: 'Globe' }, { title: 'Reebok' }, { title: 'Chivas Regal' }, { title: '88rising' }, { title: 'Burger King' }
  ],
  studio: [
    { title: 'Denise Julia' }, { title: 'Nadine Lustre' }, { title: 'James Reid' },
    { title: 'Awit Awards 2024', sub: 'Nominee, Best R&B Song' }
  ],

  timeline: [
    { title: '2013', sub: 'Trains under Miggy Apostol, Jop Soto and Steelo', press: 9580 },
    { title: '2014', sub: 'Starts producing with Borhuh', press: 9647 },
    { title: '2018', sub: 'Joins Mango Room Studios', press: 9767 },
    { title: '2024', sub: 'Awit Awards nominee', press: 9866 },
    { title: '2026', sub: 'Shuffle HK, iPhone 18 launch, Sinulog', press: 9580 }
  ],
  reach: '678K+ TikTok views / 539K+ top reel / 119.6K+ SoundCloud plays',

  kitPages: ['Cover', 'Biography', 'Live sets, part 1', 'Live sets, part 2', 'Audience and reach', 'Where he plays weekly', 'Also spinning at', 'Career highlights', 'Edits', 'Artists he has worked with', 'Out of town and private events', 'Brand collaborations', 'Press spotlight', 'Bookings']
};
