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

  // Press kit. Written for the site, chapter by chapter. Edit the words here.
  // Block types: p (paragraph), stats ([number, label]), cols ([{ h, items }]), tags ([names]), links ([label, url])
  kit: [
    { title: 'The short version', kicker: 'Who he is', photo: 9580, blocks: [
      { p: 'Duaneinsane is a Manila DJ, music producer and sound engineer. Hip-hop and R&B at the core, open format when the room asks for it.' },
      { p: 'He started in 2013 under Miggy Apostol, Jop Soto and Steelo, and was producing by 2014. More than a decade later the job is still the same: read the room, keep the crowd moving.' },
      { p: 'A set can run through hip-hop, R&B, Afrobeats, amapiano, dancehall, Latin, house, pop and throwbacks without the floor noticing the gear change.' },
      { stats: [['2013', 'First on the decks'], ['Vol. 012', 'Numbered mixes and counting'], ['2024', 'Awit Awards nominee']] }
    ] },
    { title: 'The numbers', kicker: 'Audience and reach', blocks: [
      { stats: [['678K+', 'TikTok views, last 12 months'], ['539K+', 'Views on his top reel'], ['430K+', 'Instagram views, 45 posts, Aug to Nov 2026'], ['119.6K+', 'SoundCloud plays, 30 tracks'], ['21K+', 'SoundCloud plays in one month'], ['44K+', 'TikTok likes, last 12 months']] },
      { p: 'The edits travel. Listeners and downloads come in from across the Philippines, Indonesia and Vietnam.' },
      { cols: [{ h: 'Find him', items: ['Instagram / @duaneinsane', 'TikTok / @duaneinsane', 'SoundCloud / @duaneinsaneee'] }] }
    ] },
    { title: 'Every week', kicker: 'Residencies in Manila', blocks: [
      { p: 'Eleven rooms in rotation. These are the standing nights.' },
      { cols: [
        { h: 'Makati', items: ['Monarch Manila / Legazpi Village', 'Bando / Makati Cinema Square', 'Octopus Club / Poblacion', 'Apotheka / Poblacion', 'Kampai / Poblacion', 'Treehouse / Poblacion', 'Movida / Poblacion', 'Ugly Duck / Poblacion', 'Xinchao / Poblacion'] },
        { h: 'Taguig and Quezon City', items: ['Uma Nota / Shangri-La The Fort', 'Akai / Katipunan Ave'] }
      ] }
    ] },
    { title: 'Also on the decks at', kicker: 'More rooms in Manila', blocks: [
      { cols: [
        { h: 'BGC, Taguig and Pasig', items: ['Revel at the Palace', 'Clubhouse at the Palace', 'The Island', 'Yes Please', 'Izakaya Geronimo', 'Tipple and Slaw', 'Tipsy Pig / Capitol Commons'] },
        { h: 'Makati', items: ['Nokal', "Don't Tell", 'Royal Club', 'Funroof', 'Boogie', 'Reserve', 'Brooklyn Social', 'BSK', 'Odd Seoul', 'Keepers Bar', 'Sanctuary', 'Buena Vida', 'Lujo', 'Tiabuela Discoteca', 'HQ', 'Black Market / Chino Roces'] }
      ] }
    ] },
    { title: 'On the road', kicker: 'Out of town and overseas', blocks: [
      { p: 'From surf towns to Sinulog to Hong Kong. Have decks, will travel.' },
      { cols: [
        { h: 'Overseas', items: ['Shuffle / Hong Kong'] },
        { h: 'Cebu', items: ['Sinulog 2026 at Rverb and Punched Coffee', 'Trademark'] },
        { h: 'Siargao', items: ['Happiness Beach Resort', "Explorer's Bar", 'Goodies', 'Kermit', 'Loose Keys Moto Culture'] },
        { h: 'La Union', items: ['Fatwave Surf Resort', 'Taaw Beach Club', 'The Ugly Bar LU', 'The Tree House'] },
        { h: 'Luzon', items: ['Hyphy Bodega / Angeles, Pampanga', 'Mousehole Cheese Bar x Restaurant / Batangas'] }
      ] }
    ] },
    { title: 'Brand nights', kicker: 'Launches, pop ups and private rooms', blocks: [
      { p: 'When a brand needs the room to feel a certain way, this is the call.' },
      { tags: ['Apple', 'Globe', 'Red Bull', 'Reebok', 'New Era', 'Chivas Regal', '88rising', 'Burger King', 'Olmeca', 'Johnnie Walker', 'Hugo', 'Malbon'] },
      { cols: [
        { h: '2025 to 2026', items: ['iPhone 18 launch / Oct 2026', "Niana Guerrero's 20th at Nokal / 2026", 'New Era 59Fifty Day / 2025', 'Malbon grand opening / 2025', 'Magicman2 World Tour MNL after party / 2025', '.Archives launch at Xception / 2025', 'Miss Hundred Islands after party / 2025'] },
        { h: 'Earlier', items: ['Cocoons Beach Festival / 2024', 'Hugo launch / 2023', 'Chivas pop up, Forbestown BGC / 2023', 'Johnnie Walker pop up, Forbestown BGC / 2023', 'Mega Ball / 2022', 'Apotheka Cinco de Mayo with Olmeca', 'GBP: Joe Lobel live at Bando', '.Archives Phases/Faces', '.Archives Arc 02: Digital Oasis', '.Archives Happy Live, XPLCT EP listening party'] }
      ] }
    ] },
    { title: 'In the studio', kicker: 'Producer and sound engineer', photo: 9647, blocks: [
      { p: 'He joined Mango Room Studios with Steelo in 2018. Production, recording and mixing, across styles.' },
      { stats: [['2024', 'Awit Awards nominee, Best R&B Song'], ['2018', 'Mango Room Studios'], ['2014', 'First productions']] },
      { p: 'Artists he has worked with:' },
      { tags: ['Denise Julia', 'Nadine Lustre', 'James Reid', 'Deny', 'P-Lo', 'Pressa', 'Mbnel', 'Karri', 'Dylan Jacob', 'Russell!', 'Haven', 'Ex Battalion', 'Shanti Dope', 'Kiana V.', 'Bugoy Drilon', 'Denise Laurel', 'Curtismith', 'Massiah', 'Just Hush', 'Jess Connelly', 'Raf Davis', 'Jay-R', 'Because', 'August Wahh', 'Jolianne', 'Khel Pangilinan', 'Tiana Kocher', 'Sica', 'Jae K', 'Diego Gutierrez', 'O Side Mafia', 'Third Flo', 'Hellmerry', 'Dom Guyot', 'Yen Durano', "She's Only Sixteen", 'Dia Maté'] }
    ] },
    { title: 'Hear it', kicker: 'Sets and edits', blocks: [
      { p: 'Full sets are filmed in the booth and numbered. The edits are his own flips, built for the floor.' },
      { links: 'sets' },
      { links: 'listen' }
    ] },
    { title: 'In the press', kicker: 'Features and mentions', blocks: [
      { cols: [{ h: 'Headlines', items: ["Bando, Manila's premier hip-hop club is now open", "Manila's first hip-hop only club just opened. Here's why you should go", 'After Midnight at the Mega Ball: The Glam Rock Afterparty', 'Denise Julia releases debut album, Sweet Nothings (Chapter 1)', 'Denise Julia and Deny collaborate for the first time on "Don\'t Matter"', 'Denise Julia aims to level up Filipino R&B', "Playertwo to launch 'Happy Accidents Vol. 1' album", 'A true artist creates a vibe: February Bank and "No One Understands Me"', "Star Music releases music video of JM de Guzman's 'Convalescence'"] }] }
    ] },
    { title: 'Book him', kicker: 'Manila based. International bookings open.', photo: 9866, blocks: [
      { p: 'Club nights, brand launches, private events, festivals, and studio work. Send the date and the room, and the team replies.' },
      { cols: [{ h: 'Direct', items: ['booking.duaneinsane@gmail.com', '+63 916 273 5733', 'Instagram / @duaneinsane'] }] },
      { cta: 'Build your night' }
    ] }
  ]
};
