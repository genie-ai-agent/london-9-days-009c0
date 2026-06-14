// All coords verified for central London. Prices in GBP, ~£1 = $1.27.
// Tiers: cheap = ≤$20pp, mid = ~$50pp, splurge = best quality, no cap.

const HOTEL = {
  id: 'ho1',
  name: 'Holiday Inn London — Regent\'s Park',
  tag: 'Your Base',
  why: 'Home for the week. Two minutes from Great Portland Street tube, walking distance to Regent\'s Park, easy hop to Soho, Mayfair, and the West End.',
  address: 'Carburton Street, W1W 5EE',
  coords: [51.5226, -0.1428]
};

const BREAKFASTS = [
  // ----- CHEAP (≤ $20 / £15 pp) -----
  {
    id: 'bf1',
    name: 'Regency Cafe',
    neighborhood: 'Westminster',
    tag: 'Retro Greasy Spoon',
    tier: 'cheap',
    price: '£6–£12 pp',
    why: 'A 1946 caff frozen in time. Red lino floors, Formica tables, your order yelled across the room. The most photographed cafe in London for a reason.',
    must: 'Full English · Bubble & squeak',
    coords: [51.4936, -0.1366],
    address: '17–19 Regency St, SW1P 4BY'
  },
  {
    id: 'bf2',
    name: 'E. Pellicci',
    neighborhood: 'Bethnal Green',
    tag: 'Family-Run Since 1900',
    tier: 'cheap',
    price: '£6–£14 pp',
    why: 'Open since 1900. Art deco wood-panelled interior is grade-II listed. The Pellicci family still runs it. Italian-tinged fry-ups in the East End.',
    must: 'Full English · Spaghetti bolognese (yes, breakfast)',
    coords: [51.5293, -0.0608],
    address: '332 Bethnal Green Rd, E2 0AG'
  },
  {
    id: 'bf3',
    name: 'Pavilion Bakery',
    neighborhood: 'Victoria Park',
    tag: 'Pastry Pilgrimage',
    tier: 'cheap',
    price: '£4–£12 pp',
    why: 'Some of the best pastries in London full stop. Brown butter cardamom buns, properly laminated croissants. Take it across the road to Victoria Park.',
    must: 'Cardamom bun · Sourdough toast',
    coords: [51.5409, -0.0399],
    address: '18 Approach Rd, E2 9LY'
  },

  // ----- MID (~$50 / ~£35 pp) -----
  {
    id: 'bf4',
    name: 'Dishoom',
    neighborhood: 'Covent Garden',
    tag: 'Bombay-Inspired',
    tier: 'mid',
    price: '£18–£32 pp',
    why: 'The bacon naan roll has cult status for good reason. Bottomless chai, leather banquettes, sepia photos of old Bombay. Get there by 8:30am or queue.',
    must: 'Bacon naan roll · House chai',
    coords: [51.5141, -0.1271],
    address: '12 Upper St Martin\'s Lane, WC2H 9FB'
  },
  {
    id: 'bf5',
    name: 'Caravan',
    neighborhood: 'King\'s Cross',
    tag: 'Industrial-Chic Brunch',
    tier: 'mid',
    price: '£20–£35 pp',
    why: 'They roast their own beans on-site. Globally inspired plates, buzzy converted-warehouse vibes inside the Granary Building. The cornbread will haunt you.',
    must: 'Cornbread + chipotle butter · Flat white',
    coords: [51.5358, -0.1263],
    address: '1 Granary Square, N1C 4AA'
  },
  {
    id: 'bf6',
    name: 'The Wolseley',
    neighborhood: 'Mayfair',
    tag: 'Grand European Cafe',
    tier: 'mid',
    price: '£22–£38 pp',
    why: 'A 1920s former car showroom turned grand café. Soaring black-and-white art deco room, white tablecloths, silver service. Eggs Florentine like it\'s 1929.',
    must: 'Eggs Florentine · Viennoiserie basket',
    coords: [51.5077, -0.1410],
    address: '160 Piccadilly, W1J 9EB'
  },

  // ----- SPLURGE (best of the best) -----
  {
    id: 'bf7',
    name: 'The Ritz — English Breakfast',
    neighborhood: 'Piccadilly',
    tag: 'Belle Époque Splendour',
    tier: 'splurge',
    price: '£72 pp',
    why: 'The Palm Court at 8am. Chandeliers, fresh roses on every table, harpist already playing. The full English is famous and the service is theatre.',
    must: 'Full English · Eggs Benedict royale',
    coords: [51.5074, -0.1414],
    address: '150 Piccadilly, W1J 9BR'
  },
  {
    id: 'bf8',
    name: 'Claridge\'s — Foyer & Reading Room',
    neighborhood: 'Mayfair',
    tag: 'Old-Money Glamour',
    tier: 'splurge',
    price: '£40–£75 pp',
    why: 'Art deco at its absolute peak. Black-and-white tiled floor, mirrored panelling, that famous chandelier. Waiters in tails. Truffled scrambled eggs that ruin you forever.',
    must: 'Truffled scrambled eggs · Champagne breakfast',
    coords: [51.5128, -0.1471],
    address: 'Brook St, W1K 4HR'
  },
  {
    id: 'bf9',
    name: 'Sketch — The Glade Brunch',
    neighborhood: 'Mayfair',
    tag: 'Enchanted Forest Room',
    tier: 'splurge',
    price: '£55–£90 pp',
    why: 'Brunch inside a hand-painted woodland fantasy. Pierre Gagnaire-overseen kitchen, Michelin pedigree. The egg-pod toilets alone are worth the booking.',
    must: 'Lobster benedict · The Glade tasting',
    coords: [51.5128, -0.1414],
    address: '9 Conduit St, W1S 2XG'
  }
];

const DINNERS = [
  // ----- CHEAP (≤ $20 / £15 pp) -----
  {
    id: 'dn1',
    name: 'Padella',
    neighborhood: 'Borough',
    tag: 'Hand-Rolled Pasta',
    tier: 'cheap',
    price: '£10–£15 pp',
    why: 'Sit at the marble counter, watch the chefs roll pici and pappardelle. The pappardelle with 8-hour beef shin ragu is £14 and a religious experience.',
    must: 'Pappardelle 8-hr ragu · Burrata',
    coords: [51.5050, -0.0905],
    address: '6 Southwark St, SE1 1TQ'
  },
  {
    id: 'dn2',
    name: 'BAO Soho',
    neighborhood: 'Soho',
    tag: 'Taiwanese Snacking',
    tier: 'cheap',
    price: '£12–£18 pp',
    why: 'Pillowy steamed buns stuffed with slow-braised pork. Tiny room, retro Taiwanese cafeteria energy. Order three baos, a side of fried chicken, beer. Done.',
    must: 'Classic bao · Fried chicken bao',
    coords: [51.5128, -0.1339],
    address: '53 Lexington St, W1F 9AS'
  },
  {
    id: 'dn3',
    name: 'Heroica Lounge',
    neighborhood: 'Greenwich',
    tag: 'Pizza on a Double-Decker',
    tier: 'cheap',
    price: '£12–£18 pp',
    why: 'A red double-decker bus parked by the Thames serving Neapolitan pizza voted among the world\'s best. Eat upstairs, watch the cable cars cross the river.',
    must: 'Margherita · Bus-top seat',
    coords: [51.5022, 0.0083],
    address: '60 Tunnel Ave, SE10 0PD'
  },

  // ----- MID (~$50 / ~£35 pp) -----
  {
    id: 'dn4',
    name: 'Sessions Art Club',
    neighborhood: 'Clerkenwell',
    tag: 'Old Courtroom',
    tier: 'mid',
    price: '£40–£55 pp',
    why: 'The former judges\' dining room of an 18th-century sessions house. Peeling green walls, dramatic arches, Florence Knight\'s seasonal British cooking. Cinematic.',
    must: 'Whatever\'s on the day\'s menu · A martini',
    coords: [51.5234, -0.1056],
    address: 'Old Sessions House, 24 Clerkenwell Green, EC1R 0NA'
  },
  {
    id: 'dn5',
    name: 'Dans Le Noir',
    neighborhood: 'Farringdon',
    tag: 'Dine in Total Darkness',
    tier: 'mid',
    price: '£56 / 2 courses',
    why: 'Pitch black. You can\'t see your hand. Visually impaired servers guide you through a surprise menu. Your other senses go into overdrive. Genuinely unforgettable.',
    must: 'Surprise menu · Trust the dark',
    coords: [51.5215, -0.1063],
    address: '30–31 Clerkenwell Green, EC1R 0DU'
  },
  {
    id: 'dn6',
    name: 'Circolo Popolare',
    neighborhood: 'Fitzrovia',
    tag: 'Maximalist Italian',
    tier: 'mid',
    price: '£35–£55 pp',
    why: 'Walls covered in 20,000 bottles. Fairy lights everywhere. The most over-the-top dining room in London. Truffle pasta arrives like a small miracle.',
    must: 'Black truffle tagliolini · Negroni',
    coords: [51.5184, -0.1367],
    address: '40–41 Rathbone Pl, W1T 1HX'
  },

  // ----- SPLURGE (best of the best) -----
  {
    id: 'dn7',
    name: 'Sketch — The Lecture Room',
    neighborhood: 'Mayfair',
    tag: 'Three-Michelin Theatre',
    tier: 'splurge',
    price: '£175–£250 pp',
    why: 'Three Michelin stars from Pierre Gagnaire. The dining room is a riot of colour and gold leaf — a deliberate clash with the food\'s precision. A genuine event.',
    must: 'Tasting menu · Wine pairing',
    coords: [51.5128, -0.1414],
    address: '9 Conduit St, W1S 2XG'
  },
  {
    id: 'dn8',
    name: 'Gymkhana',
    neighborhood: 'Mayfair',
    tag: 'Two-Michelin Indian',
    tier: 'splurge',
    price: '£100–£180 pp',
    why: 'Designed like a colonial-era Indian gymkhana club: dark wood, ceiling fans, leather. Two Michelin stars. The wild muntjac biryani is a destination dish.',
    must: 'Wild muntjac biryani · Lamb chops',
    coords: [51.5095, -0.1429],
    address: '42 Albemarle St, W1S 4JH'
  },
  {
    id: 'dn9',
    name: 'Core by Clare Smyth',
    neighborhood: 'Notting Hill',
    tag: 'Three Michelin Stars',
    tier: 'splurge',
    price: '£225–£325 pp',
    why: 'The first British woman to run a 3-star restaurant. Elegant, precise, deeply British produce-led cooking. The potato dish is legendary. Book months ahead.',
    must: '“Potato and roe” · Tasting menu',
    coords: [51.5147, -0.1947],
    address: '92 Kensington Park Rd, W11 2PN'
  }
];

const SIGHTS = [
  // ICONS
  {
    id: 'st1',
    name: 'The British Museum',
    why: 'Eight million objects across human history. Free. The Great Court roof alone is worth the visit. Don\'t try to see it all — pick three rooms.',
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
    why: 'Changing of the Guard at 11am (check the schedule — it\'s not daily). Walk through St James\'s Park afterwards for the best view back.',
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
    name: 'St Paul\'s Cathedral',
    why: 'Wren\'s masterpiece. Climb 528 steps to the Golden Gallery for one of the best views in the city. The Whispering Gallery is a small miracle of acoustics.',
    tip: '£25 · Closed Sun to tourists',
    coords: [51.5138, -0.0984]
  },
  {
    id: 'st7',
    name: 'Tower Bridge',
    why: 'Not London Bridge — that\'s the boring one. This is the Victorian gothic showpiece. Walk the glass-floored high-level walkway if you have a head for heights.',
    tip: '£12.30 walkway · Free to cross',
    coords: [51.5055, -0.0754]
  },
  {
    id: 'st8',
    name: 'The London Eye',
    why: 'The 135m observation wheel on the South Bank. A capsule rotation takes 30 minutes. Touristy, yes — but the view back over Westminster is unbeatable.',
    tip: '£32 · Sunset slot',
    coords: [51.5033, -0.1196]
  },
  {
    id: 'st9',
    name: 'The Shard',
    why: 'The tallest building in the UK. The view at the top spans every landmark on this list. Go at sunset; book the last slot before sundown.',
    tip: '£32 · Sunset slot',
    coords: [51.5045, -0.0865]
  },
  // MUSEUMS
  {
    id: 'st10',
    name: 'National Gallery',
    why: 'Van Gogh\'s Sunflowers, Turner\'s sunsets, da Vinci\'s Virgin of the Rocks. Free. Two thousand paintings spanning 700 years. Right on Trafalgar Square.',
    tip: 'Free · 1.5 hrs',
    coords: [51.5089, -0.1283]
  },
  {
    id: 'st11',
    name: 'Natural History Museum',
    why: 'The cathedral-like Hintze Hall with the blue whale skeleton overhead. Dinosaurs, gems, an earthquake simulator. The building is half the experience.',
    tip: 'Free · 2 hrs',
    coords: [51.4967, -0.1764]
  },
  {
    id: 'st12',
    name: 'Victoria & Albert Museum',
    why: 'The world\'s largest museum of decorative art and design. Fashion, sculpture, jewellery, the cast courts. Sit by the central fountain courtyard with a coffee.',
    tip: 'Free · 2 hrs',
    coords: [51.4966, -0.1722]
  },
  {
    id: 'st13',
    name: 'Science Museum',
    why: 'Apollo 10 command module, Stephenson\'s Rocket, the first jet engine. Free, hands-on, and weirdly moving. The Space gallery in particular.',
    tip: 'Free · 1.5 hrs',
    coords: [51.4978, -0.1745]
  },
  {
    id: 'st14',
    name: 'British Library',
    why: 'The Treasures Gallery has the Magna Carta, Shakespeare\'s First Folio, original Beatles lyrics on a napkin. All free. One of London\'s underrated wonders.',
    tip: 'Free · 1 hr',
    coords: [51.5300, -0.1276]
  },
  {
    id: 'st15',
    name: 'Churchill War Rooms',
    why: 'The underground bunker where Britain ran WWII. Left exactly as it was in 1945. The map room is genuinely chilling. Pair with the Churchill Museum.',
    tip: '£32 · Book online · 2 hrs',
    coords: [51.5024, -0.1290]
  },
  // PARKS & VIEWS
  {
    id: 'st16',
    name: 'Hyde Park & Kensington Gardens',
    why: '350 acres of green right in the centre. The Serpentine, Speakers\' Corner, Diana Memorial Fountain, and Kensington Palace tucked in the corner.',
    tip: 'Free · Boat hire £14',
    coords: [51.5073, -0.1657]
  },
  {
    id: 'st17',
    name: 'Regent\'s Park & ZSL Zoo',
    why: 'Right by your hotel. Rose gardens, open-air theatre, and the world\'s oldest scientific zoo on the north edge. Walk up to Primrose Hill for the skyline.',
    tip: 'Free · Zoo £33',
    coords: [51.5313, -0.1570]
  },
  {
    id: 'st18',
    name: 'Primrose Hill',
    why: 'The best free skyline view in London. A short walk from Regent\'s Park. Climb at sunset with a bottle of wine — that\'s the move.',
    tip: 'Free · Bring snacks',
    coords: [51.5395, -0.1605]
  },
  {
    id: 'st19',
    name: 'Hampstead Heath',
    why: '800 acres of wild parkland. Swim in the natural ponds (men\'s, women\'s, mixed). Climb Parliament Hill for arguably London\'s best skyline.',
    tip: 'Free · Pond swim £4',
    coords: [51.5608, -0.1629]
  },
  {
    id: 'st20',
    name: 'Kew Gardens',
    why: 'The world\'s most diverse botanical collection. Victorian glasshouses, the Treetop Walkway, the Hive sculpture. Worth the 30-minute tube out.',
    tip: '£22 · Half a day',
    coords: [51.4787, -0.2956]
  },
  {
    id: 'st21',
    name: 'Sky Garden',
    why: 'A free public garden 35 floors up the Walkie Talkie. Three storeys of indoor terraces and 360° views. Book a free slot in advance.',
    tip: 'Free · Book ahead',
    coords: [51.5113, -0.0837]
  },
  // NEIGHBOURHOODS
  {
    id: 'st22',
    name: 'Borough Market',
    why: 'A 1,000-year-old food market under Victorian iron and glass. Best at lunch on a Friday. Get a salt-beef sandwich from Brindisa or a brownie from Bread Ahead.',
    tip: 'Free · Tue–Sat · Skip Sun',
    coords: [51.5055, -0.0910]
  },
  {
    id: 'st23',
    name: 'Camden Market',
    why: 'Punk\'s spiritual home. Vintage, street food, canal-side beers, and a horse tunnel. Eat at KERB. Yes it\'s touristy. Yes you should still go.',
    tip: 'Free · Best Sat afternoon',
    coords: [51.5414, -0.1466]
  },
  {
    id: 'st24',
    name: 'Notting Hill & Portobello',
    why: 'Pastel houses, the antiques market on Saturdays, and yes the blue door from the film. Walk it from Notting Hill Gate to Westbourne Park.',
    tip: 'Free · Sat for the market',
    coords: [51.5170, -0.2058]
  },
  {
    id: 'st25',
    name: 'Covent Garden Piazza',
    why: 'Street performers under the iron-and-glass piazza, the Royal Opera House on one side, Apple Market stalls inside. Touristy but charming at night.',
    tip: 'Free · Buskers all day',
    coords: [51.5117, -0.1240]
  },
  {
    id: 'st26',
    name: 'Soho & Chinatown',
    why: 'London\'s most concentrated nightlife and dim sum scene. Walk Old Compton Street, peek into Berwick Street market, end up in a Chinatown restaurant.',
    tip: 'Free · Best after dark',
    coords: [51.5126, -0.1316]
  },
  {
    id: 'st27',
    name: 'Shoreditch Street Art',
    why: 'The world\'s densest concentration of street art outside Berlin. Banksies on Rivington Street, Brick Lane murals, vintage shops. Best on a Sunday.',
    tip: 'Free · Sun for markets',
    coords: [51.5238, -0.0790]
  },
  {
    id: 'st28',
    name: 'Greenwich',
    why: 'Stand on the Prime Meridian, see the Cutty Sark, climb to the Royal Observatory for the view back across the river. Take the Thames Clipper there.',
    tip: 'Observatory £20 · Half day',
    coords: [51.4769, -0.0005]
  },
  {
    id: 'st29',
    name: 'Little Venice',
    why: 'Pastel canal boats, willow-lined towpaths, narrowboat cafés. Walk the canal east to Camden — 45 minutes, one of London\'s prettiest walks.',
    tip: 'Free · Walk to Camden',
    coords: [51.5219, -0.1828]
  },
  {
    id: 'st30',
    name: 'Trafalgar Square',
    why: 'Nelson\'s Column, the four lions, the fountains. The Fourth Plinth always has a wild contemporary sculpture. Walk straight into the National Gallery.',
    tip: 'Free · 20 min stop',
    coords: [51.5080, -0.1281]
  }
];
