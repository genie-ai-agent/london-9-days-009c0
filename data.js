// All coords verified for central London. Prices in GBP, ~£1 = $1.27.

const BREAKFASTS = [
  {
    id: 'bf1',
    name: 'Dishoom',
    neighborhood: 'Covent Garden',
    tag: 'Bombay-Inspired',
    price: '£8–£18',
    why: 'The bacon naan roll has cult status for good reason. Bottomless chai, leather banquettes, sepia photos of old Bombay. Get there by 8:30am or queue.',
    must: 'Bacon naan roll · House chai',
    coords: [51.5141, -0.1271],
    address: '12 Upper St Martin\'s Lane, WC2H 9FB'
  },
  {
    id: 'bf2',
    name: 'Regency Cafe',
    neighborhood: 'Westminster',
    tag: 'Retro Greasy Spoon',
    price: '£6–£12',
    why: 'A 1946 caff frozen in time. Red lino floors, Formica tables, your order is yelled across the room. The most photographed cafe in London for a reason.',
    must: 'Full English · Bubble & squeak',
    coords: [51.4936, -0.1366],
    address: '17–19 Regency St, SW1P 4BY'
  },
  {
    id: 'bf3',
    name: 'Towpath Cafe',
    neighborhood: 'Haggerston',
    tag: 'Canal-Side Idyll',
    price: '£8–£16',
    why: 'Tiny outdoor counter on Regent\'s Canal. Summer-only, walk-in only. Crispy fried eggs with mojo verde while narrowboats drift past. Pure London magic.',
    must: 'Eggs + mojo verde · Sausage sandwich',
    coords: [51.5366, -0.0769],
    address: '36 De Beauvoir Crescent, N1 5SB'
  },
  {
    id: 'bf4',
    name: 'Caravan',
    neighborhood: 'King\'s Cross',
    tag: 'Industrial-Chic Brunch',
    price: '£10–£20',
    why: 'They roast their own beans on-site. Globally inspired plates, buzzy converted-warehouse vibes inside the Granary Building. The cornbread will haunt you.',
    must: 'Cornbread + chipotle butter · Flat white',
    coords: [51.5358, -0.1263],
    address: '1 Granary Square, N1C 4AA'
  },
  {
    id: 'bf5',
    name: 'Norman\'s Cafe',
    neighborhood: 'Tufnell Park',
    tag: 'Aesthetic Caff',
    price: '£8–£15',
    why: 'A modern caff for a young, mulleted crowd. White-bread, ketchup-squeeze energy, but everything\'s reasonably priced and properly delicious. Wed–Sun only.',
    must: 'Breakfast set · Chip butty',
    coords: [51.5575, -0.1396],
    address: '6 Fortess Rd, NW5 2DG'
  },
  {
    id: 'bf6',
    name: 'Koya',
    neighborhood: 'Soho',
    tag: 'Japanese Breakfast',
    price: '£10–£18',
    why: 'A small udon counter with a Japanese breakfast set: grilled fish, miso, pickles, rice. As far from a full English as you can get without leaving Soho.',
    must: 'Japanese breakfast set · Udon',
    coords: [51.5135, -0.1322],
    address: '50 Frith St, W1D 4SQ'
  },
  {
    id: 'bf7',
    name: 'E. Pellicci',
    neighborhood: 'Bethnal Green',
    tag: 'Family-Run Institution',
    price: '£6–£14',
    why: 'Open since 1900. Art deco wood-panelled interior is grade-II listed. The Pellicci family still runs it. Italian-tinged fry-ups in the East End.',
    must: 'Full English · Spaghetti bolognese (yes, breakfast)',
    coords: [51.5293, -0.0608],
    address: '332 Bethnal Green Rd, E2 0AG'
  },
  {
    id: 'bf8',
    name: 'Café in the Crypt',
    neighborhood: 'Trafalgar Square',
    tag: 'Underneath a Church',
    price: '£8–£15',
    why: 'Breakfast literally in the crypt of St Martin-in-the-Fields. Vaulted brick ceilings, gravestones underfoot, classical music drifting down. Surreally beautiful.',
    must: 'Full English · Pastries',
    coords: [51.5089, -0.1276],
    address: 'Duncannon St, WC2N 4JJ'
  },
  {
    id: 'bf9',
    name: 'The Wolseley',
    neighborhood: 'Mayfair',
    tag: 'Grand European Cafe',
    price: '£14–£28',
    why: 'A 1920s former car showroom turned grand café. Soaring black-and-white art deco room, white tablecloths, silver service. Eggs Florentine like it\'s 1929.',
    must: 'Eggs Florentine · Viennoiserie basket',
    coords: [51.5077, -0.1410],
    address: '160 Piccadilly, W1J 9EB'
  }
];

const DINNERS = [
  {
    id: 'dn1',
    name: 'Dans Le Noir',
    neighborhood: 'Farringdon',
    tag: 'Dine in Total Darkness',
    price: '£56 / 2 courses',
    why: 'Pitch black. You can\'t see your hand. Visually impaired servers guide you through a surprise menu. Your other senses go into overdrive. Genuinely unforgettable.',
    must: 'Surprise menu · Trust the dark',
    coords: [51.5215, -0.1063],
    address: '30–31 Clerkenwell Green, EC1R 0DU'
  },
  {
    id: 'dn2',
    name: 'Sessions Art Club',
    neighborhood: 'Clerkenwell',
    tag: 'Old Courtroom',
    price: '£40–£70',
    why: 'The former judges\' dining room of an 18th-century sessions house. Peeling green walls, dramatic arches, Florence Knight\'s seasonal British cooking. Cinematic.',
    must: 'Whatever\'s on the day\'s menu · A martini',
    coords: [51.5234, -0.1056],
    address: 'Old Sessions House, 24 Clerkenwell Green, EC1R 0NA'
  },
  {
    id: 'dn3',
    name: 'Inamo',
    neighborhood: 'Soho',
    tag: 'Order on the Table',
    price: '£35–£55',
    why: 'Your table is the menu. Project the dishes onto the surface, play retro games while you wait, watch the chef work via livestream. Pan-Asian, sleek, fun.',
    must: 'Korean BBQ short ribs · Black miso cod',
    coords: [51.5125, -0.1339],
    address: '11–14 Hanover Pl, WC2E 9JP'
  },
  {
    id: 'dn4',
    name: 'Quaglino\'s',
    neighborhood: 'St James\'s',
    tag: 'Rat Pack Glamour',
    price: '£50–£90',
    why: 'Sweep down the grand staircase into an underground deco ballroom. Live singers belting Sinatra. The kind of place where wearing sequins is the dress code.',
    must: 'Plateau de fruits de mer · Live music night',
    coords: [51.5079, -0.1378],
    address: '16 Bury St, SW1Y 6AJ'
  },
  {
    id: 'dn5',
    name: 'Darcie & May Green',
    neighborhood: 'Paddington',
    tag: 'Dinner on a Barge',
    price: '£25–£45',
    why: 'A fully painted Aussie barge moored on the canal. Hand-painted by an aboriginal artist. Open-air terrace, casual, weirdly delightful. Watch ducks while you eat.',
    must: 'Yellowfin tuna · Spritz on deck',
    coords: [51.5179, -0.1773],
    address: 'Sheldon Square, Paddington Central, W2 6EZ'
  },
  {
    id: 'dn6',
    name: 'Heroica Lounge',
    neighborhood: 'Docklands',
    tag: 'Pizza on a Double-Decker',
    price: '£15–£30',
    why: 'A red double-decker bus parked by the Thames serving Neapolitan pizza voted among the world\'s best. Eat upstairs, watch the cable cars cross the river.',
    must: 'Margherita · Bus-top seat',
    coords: [51.5022, 0.0083],
    address: '60 Tunnel Ave, SE10 0PD'
  },
  {
    id: 'dn7',
    name: 'Circolo Popolare',
    neighborhood: 'Fitzrovia',
    tag: 'Maximalist Italian',
    price: '£35–£60',
    why: 'Walls covered in 20,000 bottles. Fairy lights everywhere. The most over-the-top dining room in London. Truffle pasta arrives like a small miracle.',
    must: 'Black truffle tagliolini · Negroni',
    coords: [51.5184, -0.1367],
    address: '40–41 Rathbone Pl, W1T 1HX'
  },
  {
    id: 'dn8',
    name: 'Sketch (The Glade)',
    neighborhood: 'Mayfair',
    tag: 'Enchanted Forest Room',
    price: '£60–£100',
    why: 'Sketch is theatre. The Glade is the woodland-themed room with painted trees and dappled light. The Pod toilets are eggs. Whole place is an art installation.',
    must: 'The Glade dinner · Egg-pod loo selfie',
    coords: [51.5128, -0.1414],
    address: '9 Conduit St, W1S 2XG'
  },
  {
    id: 'dn9',
    name: 'Gymkhana',
    neighborhood: 'Mayfair',
    tag: 'Two-Michelin Indian',
    price: '£60–£120',
    why: 'Designed like a colonial-era Indian gymkhana club: dark wood, ceiling fans, leather. Two Michelin stars. The wild muntjac biryani is a destination dish.',
    must: 'Wild muntjac biryani · Lamb chops',
    coords: [51.5095, -0.1429],
    address: '42 Albemarle St, W1S 4JH'
  }
];

const SIGHTS = [
  {
    id: 'st1',
    name: 'The British Museum',
    why: 'Eight million objects across human history. Free. The Great Court roof alone is worth the visit. Don\'t try to see it all—pick three rooms.',
    tip: 'Free · Allow 2–3 hrs',
    coords: [51.5194, -0.1270]
  },
  {
    id: 'st2',
    name: 'Tower of London',
    why: '1,000 years of royal scandal, prisoners, and the actual Crown Jewels behind glass. The Yeoman Warder tour is included and genuinely funny.',
    tip: '£35 · Book online · 3 hrs',
    coords: [51.5081, -0.0759]
  },
  {
    id: 'st3',
    name: 'Westminster & Big Ben',
    why: 'The classic shot. Stand on Westminster Bridge at golden hour. The bell tower, the Houses of Parliament, the river bend. London\'s postcard self.',
    tip: 'Free · 30 min photo stop',
    coords: [51.5007, -0.1246]
  },
  {
    id: 'st4',
    name: 'Buckingham Palace',
    why: 'Changing of the Guard at 11am (check the schedule—it\'s not daily). Walk through St James\'s Park afterwards for the best view back.',
    tip: 'Free outside · Guard at 11am',
    coords: [51.5014, -0.1419]
  },
  {
    id: 'st5',
    name: 'Tate Modern',
    why: 'A power station turned into one of the world\'s great modern art museums. The Turbine Hall installations are usually free and always wild.',
    tip: 'Free · 2 hrs',
    coords: [51.5076, -0.0994]
  },
  {
    id: 'st6',
    name: 'Borough Market',
    why: 'A 1,000-year-old food market under Victorian iron and glass. Best at lunch on a Friday. Get a salt-beef sandwich from Brindisa or a brownie from Bread Ahead.',
    tip: 'Free · Tue–Sat · Skip Sun',
    coords: [51.5055, -0.0910]
  },
  {
    id: 'st7',
    name: 'St Paul\'s Cathedral',
    why: 'Wren\'s masterpiece. Climb 528 steps to the Golden Gallery for one of the best views in the city. The Whispering Gallery is a small miracle of acoustics.',
    tip: '£25 · Closed Sun to tourists',
    coords: [51.5138, -0.0984]
  },
  {
    id: 'st8',
    name: 'Tower Bridge',
    why: 'Not London Bridge—that\'s the boring one. This is the Victorian gothic showpiece. Walk the glass-floored high-level walkway if you have a head for heights.',
    tip: '£12.30 walkway · Free to cross',
    coords: [51.5055, -0.0754]
  },
  {
    id: 'st9',
    name: 'Camden Market',
    why: 'Punk\'s spiritual home. Vintage, street food, canal-side beers, and a horse tunnel. Eat at KERB. Yes it\'s touristy. Yes you should still go.',
    tip: 'Free · Best Sat afternoon',
    coords: [51.5414, -0.1466]
  },
  {
    id: 'st10',
    name: 'Hyde Park & Kensington Gardens',
    why: '350 acres of green right in the centre. The Serpentine, Speakers\' Corner, Diana Memorial Fountain, and Kensington Palace tucked in the corner.',
    tip: 'Free · Boat hire £14',
    coords: [51.5073, -0.1657]
  },
  {
    id: 'st11',
    name: 'Notting Hill & Portobello',
    why: 'Pastel houses, the antiques market on Saturdays, and yes the blue door from the film. Walk it from Notting Hill Gate to Westbourne Park.',
    tip: 'Free · Sat for the market',
    coords: [51.5170, -0.2058]
  },
  {
    id: 'st12',
    name: 'The Shard (View)',
    why: 'The tallest building in the UK. The view at the top spans every landmark on this list. Go at sunset; book the last slot before sundown.',
    tip: '£32 · Sunset slot',
    coords: [51.5045, -0.0865]
  }
];
