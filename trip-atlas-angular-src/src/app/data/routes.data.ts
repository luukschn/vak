export interface WeatherCol {
  label: string;
  val: string;
  note: string;
}

export interface RouteStop {
  name: string;
  days: string;
}

export interface DayItem {
  num: string;
  title: string;
  text: string;
}

export interface GalleryItem {
  img: string;
  alt: string;
  caption: string;
}

export interface TripRoute {
  slug: string;
  no: string;
  name: string;
  sub: string;
  code: string;
  temp: string;
  tag: string;
  heroImage: string;
  heroAlt: string;
  stops: RouteStop[];
  weather: WeatherCol[];
  days: DayItem[];
  gallery: GalleryItem[];
  goodFor: string;
}

const wiki = (file: string, width = 1600) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=${width}`;

export const TRIP_ROUTES: TripRoute[] = [
  {
    slug: 'alpine-loop',
    no: '01',
    name: 'Alpine Loop',
    sub: 'Switzerland → Austria → Italy',
    code: 'NL–CH–AT–IT–DE',
    temp: '5–16°C',
    tag: 'Lucerne and Interlaken, over the Arlberg to Innsbruck, down into the Dolomites and Lake Garda, home via Munich.',
    heroImage: wiki('Dolomites_Italy.jpg'),
    heroAlt: 'Dolomite peaks in autumn light',
    stops: [
      { name: 'Basel', days: 'D1–2' },
      { name: 'Lucerne', days: 'D2–3' },
      { name: 'Interlaken', days: 'D3–4' },
      { name: 'Innsbruck', days: 'D5–6' },
      { name: 'Bolzano', days: 'D7–9' },
      { name: 'Lake Garda', days: 'D10–11' },
      { name: 'Munich', days: 'D12–13' },
    ],
    weather: [
      { label: 'Valley towns', val: '5–12°C', note: 'Lucerne, Innsbruck — crisp and often clear' },
      { label: 'Higher trails', val: 'watch for snow', note: 'Cable cars and huts start closing for the season' },
      { label: 'Garda & Dolomite foothills', val: '10–16°C', note: 'Milder, plus larch trees turning gold' },
    ],
    days: [
      { num: '1–2', title: 'Amsterdam → Basel → Lucerne', text: 'A full travel day via Basel; settle into Lucerne, walk the old town and lakefront.' },
      { num: '3–4', title: 'Lakes and valley walks', text: 'Lake activities and Lauterbrunnen valley; ride the cable car up to lower or mid stations if they\u2019re still running.' },
      { num: '5–6', title: 'Over the Arlberg', text: 'Train across the Arlberg line into Austria; old town, and the Nordkette cable car weather permitting.' },
      { num: '7–9', title: 'Bolzano & Südtirol', text: 'Move to Bolzano — valley hikes, the Südtirol wine region, and peak autumn colour.' },
      { num: '10–11', title: 'Milder lakeside days', text: 'Lakeside towns and easy walks in a noticeably warmer microclimate than the mountains above.' },
      { num: '12–13', title: 'City time', text: 'Wind down with city days and optional day trips before the trip home.' },
      { num: '14', title: 'Munich → Amsterdam', text: 'Return journey home.' },
    ],
    gallery: [
      { img: wiki('Interlaken01.JPG', 800), alt: 'Interlaken, Switzerland', caption: 'Interlaken, between two lakes' },
      { img: wiki('Panorama_Innsbruck_1.jpg', 800), alt: 'Innsbruck panorama', caption: 'Innsbruck, below the Nordkette' },
      { img: wiki('Alpe_Di_Siusi_open_meadow_area.jpg', 800), alt: 'Alpe di Siusi, Dolomites', caption: 'Alpe di Siusi, Dolomites' },
    ],
    goodFor: 'Groups who want dramatic scenery and don\u2019t mind mixing valley walks with city time rather than serious high-altitude hiking. This is the trickiest of the routes weather-wise — build in flexibility around cable cars and huts closing for the season.',
  },
  {
    slug: 'slow-scandinavia',
    no: '02',
    name: 'Slow Scandinavia',
    sub: 'Copenhagen → Gothenburg → Stockholm',
    code: 'NL–DE–DK–SE',
    temp: '5–10°C',
    tag: 'Copenhagen, the Swedish west coast, and Stockholm — cities, cafés and coastal walks, crossing only short bridges and ferry hops.',
    heroImage: wiki('Nyhavn-panorama.jpg'),
    heroAlt: 'Nyhavn canal, Copenhagen',
    stops: [
      { name: 'Hamburg', days: 'D1–2' },
      { name: 'Copenhagen', days: 'D2–4' },
      { name: 'Malmö / Roskilde', days: 'D5' },
      { name: 'Gothenburg', days: 'D6–7' },
      { name: 'Stockholm', days: 'D8–10' },
      { name: 'Copenhagen', days: 'D11–12' },
    ],
    weather: [
      { label: 'Typical range', val: '5–10°C', note: 'Cooler and greyer than the rest of the routes here' },
      { label: 'Daylight', val: '~9–10 hrs', note: 'Sunset around 5:30–6pm by late October' },
      { label: 'Rain', val: 'frequent', note: 'This is a cities-and-cafés trip more than an outdoor one' },
    ],
    days: [
      { num: '1–2', title: 'Amsterdam → Hamburg → Copenhagen', text: 'Break the journey with a night in Hamburg before continuing north.' },
      { num: '3–4', title: 'Nyhavn, Christiania, cafés', text: 'Walkable old town, canal-side cafés, and a day trip to Malmö across the bridge or to Roskilde.' },
      { num: '5–7', title: 'Coastal towns, short ferries', text: 'Coastal walks, seafood, and island-hopping via short ferry hops rather than open sea.' },
      { num: '8–10', title: 'Old town & archipelago', text: 'Gamla Stan, museums, and a short archipelago boat trip.' },
      { num: '11–12', title: 'Via Malmö / Copenhagen', text: 'Head back south, with a spare day built in for weather delays.' },
      { num: '13–14', title: 'Hamburg → Cologne → Amsterdam', text: 'Return journey home.' },
    ],
    gallery: [
      { img: wiki('Nyhavn_Copenhagen_2.jpg', 800), alt: 'Nyhavn, Copenhagen', caption: 'Nyhavn, Copenhagen' },
      { img: wiki('Gamla_stan_(24857895475).jpg', 800), alt: 'Gamla Stan, Stockholm', caption: 'Gamla Stan, Stockholm' },
      { img: wiki('Stortorget_i_Gamla_Stan_i_Stockholm.JPG', 800), alt: 'Stortorget square, Stockholm', caption: 'Stortorget, Stockholm\u2019s old square' },
    ],
    goodFor: 'Groups who like cities and don\u2019t need sunshine to enjoy a trip. Book accommodation with some charm — you\u2019ll spend more time indoors and in cafés than on the other routes here.',
  },
  {
    slug: 'nature-cycling',
    no: '03',
    name: 'Nature & Cycling',
    sub: 'Black Forest → Swiss lakes → Dolomites',
    code: 'NL–DE–CH–IT',
    temp: '8–14°C',
    tag: 'Black Forest cycling loops, Swiss lakeside towns, and a finish among Dolomite hiking trails — an active, outdoors-first route.',
    heroImage: wiki('10_of_10_-_Lake_Titisee,_Black_Forest_-_GERMANY.jpg'),
    heroAlt: 'Lake Titisee, Black Forest',
    stops: [
      { name: 'Freiburg / Titisee', days: 'D1–3' },
      { name: 'Lucerne / Constance', days: 'D4–6' },
      { name: 'Bolzano', days: 'D7–9' },
      { name: 'Dolomites', days: 'D10–12' },
      { name: 'Munich / Innsbruck', days: 'D13–14' },
    ],
    weather: [
      { label: 'Black Forest & lakes', val: '8–14°C', note: 'Comfortable for cycling, forests at peak colour' },
      { label: 'Dolomite valleys', val: 'workable', note: 'Bring layers for cool mornings and evenings' },
      { label: 'Trail & hut closures', val: 'check ahead', note: 'Many close by early-to-mid October' },
    ],
    days: [
      { num: '1–3', title: 'Freiburg or Titisee base', text: 'Cycling loops through forest trails, easy pace to start the trip.' },
      { num: '4–6', title: 'Lucerne or Lake Constance', text: 'Lakeside cycling on largely flat, well-marked routes.' },
      { num: '7–9', title: 'Bolzano', text: 'Combine valley cycling with day hikes as the terrain climbs.' },
      { num: '10–12', title: 'Hiking base', text: 'Shorter, higher-elevation days — check trail and hut openings before you go.' },
      { num: '13–14', title: 'Via Munich or Innsbruck', text: 'Ease off before the journey home.' },
    ],
    gallery: [
      { img: wiki('5_of_10_-_Lake_Titisee,_Black_Forest_-_GERMANY.jpg', 800), alt: 'Lake Titisee shoreline', caption: 'Lake Titisee, Black Forest' },
      { img: wiki('2_of_10_-_Lake_Titisee,_Black_Forest_-_GERMANY.jpg', 800), alt: 'Black Forest lakeside', caption: 'Black Forest lakeside' },
      { img: wiki('Alpe_Di_Siusi_open_meadow_area.jpg', 800), alt: 'Alpe di Siusi meadow, Dolomites', caption: 'Alpe di Siusi, Dolomites' },
    ],
    goodFor: 'Groups wanting more active, outdoorsy days with room for mixed cycling and hiking paces. Similar geography to the Alpine Loop but spends more time at lower, cyclable elevations before the Dolomites finish.',
  },
  {
    slug: 'france-loire',
    no: '04',
    name: 'France by Bike',
    sub: 'Loire Valley château & wine route',
    code: 'NL–FR',
    temp: '10–16°C',
    tag: 'La Loire à Vélo through château country during grape harvest — flat, well-marked, and gentle on mixed-fitness groups.',
    heroImage: wiki('Chambord_Eté2016_le_château_de_Chambord_(3).jpg'),
    heroAlt: 'Château de Chambord, Loire Valley',
    stops: [
      { name: 'Paris', days: 'D1–2' },
      { name: 'Blois / Chambord', days: 'D3–4' },
      { name: 'Amboise / Tours', days: 'D5–7' },
      { name: 'Saumur', days: 'D8–9' },
      { name: 'Angers / Nantes', days: 'D10–11' },
      { name: 'Wind down', days: 'D12–13' },
    ],
    weather: [
      { label: 'Typical range', val: '10–16°C', note: 'Often sunny — one of the gentler October options' },
      { label: 'Terrain', val: 'flat', note: 'Well-marked route, accessible for mixed fitness' },
      { label: 'Season', val: 'harvest', note: 'Riding through vineyards mid-harvest' },
    ],
    days: [
      { num: '1–2', title: 'Amsterdam → Paris → Orléans/Tours', text: 'Bikes can often travel direct on the same trains.' },
      { num: '3–4', title: 'Blois, Chambord, Cheverny', text: 'Start riding La Loire à Vélo, château-hopping along the way.' },
      { num: '5–7', title: 'Amboise & Tours', text: 'Vineyards around Vouvray and Chinon — harvest season is a good excuse to slow down.' },
      { num: '8–9', title: 'More châteaux, wine tasting', text: 'A relaxed pace continues in Saumur.' },
      { num: '10–11', title: 'Angers or Nantes', text: 'Push further if the group wants more distance, or treat this as a slower finish to the ride.' },
      { num: '12–13', title: 'Non-cycling day, or loop back partway by train', text: 'Flexible finish before heading home.' },
      { num: '14', title: 'Train to Paris, then home', text: 'Return journey home.' },
    ],
    gallery: [
      { img: wiki('Château_de_Chambord..JPG', 800), alt: 'Château de Chambord', caption: 'Château de Chambord' },
      { img: wiki('Vue_général_du_Château_de_Chambord_et_reflet_sur_le_canal..JPG', 800), alt: 'Chambord reflected in the canal', caption: 'Chambord, reflected in the canal' },
      { img: wiki('Les_cheminées_du_château_de_Chambord_(1).jpg', 800), alt: 'Chambord\u2019s chimneys and rooftops', caption: 'Chambord\u2019s famous rooftop chimneys' },
    ],
    goodFor: 'Groups who want relaxed cycling rather than mountain climbs, plus wine, food, and minimal logistics. One of the gentler October options weather-wise — pack a light rain shell just in case.',
  },
  {
    slug: 'italian-riviera',
    no: '05',
    name: 'Italian Riviera',
    sub: 'Cinque Terre → Portofino → Tuscany',
    code: 'NL–CH–IT',
    temp: '16–21°C',
    tag: 'Cinque Terre\u2019s coastal trails, Portofino and Genoa, then inland to Tuscany\u2019s hills and harvest-season vineyards.',
    heroImage: wiki('Vernazza_and_the_sea,_Cinque_Terre,_Italy.jpg'),
    heroAlt: 'Vernazza, Cinque Terre',
    stops: [
      { name: 'Milan', days: 'D1–2' },
      { name: 'Cinque Terre', days: 'D3–6' },
      { name: 'Genoa / Portofino', days: 'D7–8' },
      { name: 'Chianti', days: 'D9–11' },
      { name: 'Florence', days: 'D12–13' },
    ],
    weather: [
      { label: 'Coast', val: '16–21°C', note: 'One of the warmest routes here, some swimming still possible' },
      { label: 'Inland hills', val: '10–18°C', note: 'More variable than the coast' },
      { label: 'Rain risk', val: 'higher', note: 'More than France or Spain — pack a light rain layer' },
    ],
    days: [
      { num: '1–2', title: 'Amsterdam → Basel → Milan → Genoa/La Spezia', text: 'A full travel day — consider breaking it with a night in Milan or Zurich.' },
      { num: '3–6', title: 'Monterosso, Vernazza, or Levanto base', text: 'Coastal trail hikes between villages, boat trips as a rest-day alternative, and local pesto and focaccia.' },
      { num: '7–8', title: 'A scenic or historic base', text: 'Genoa\u2019s old town and aquarium, or the more upscale coastal towns of Portofino and Santa Margherita.' },
      { num: '9–11', title: 'Chianti wine country', text: 'Rolling hills and hill towns like San Gimignano or Siena, vineyards mid-harvest.' },
      { num: '12–13', title: 'City time', text: 'Art, architecture, markets, with day trips to Siena or Lucca still open if you haven\u2019t covered them.' },
      { num: '14', title: 'Florence → Milan → Basel → Amsterdam', text: 'Another long day — consider splitting with a Milan overnight again.' },
    ],
    gallery: [
      { img: wiki('Cinque_Terre_Vernazza.JPG', 800), alt: 'Vernazza from the coastal path', caption: 'Vernazza, from the coastal path' },
      { img: wiki('Vernazza-castello.jpg', 800), alt: 'Castello Doria, Vernazza', caption: 'Castello Doria overlooking Vernazza' },
      { img: wiki('Port_at_Vernazza,_Cinque_Terre,_Italy.jpg', 800), alt: 'Vernazza harbour', caption: 'Vernazza\u2019s small harbour' },
    ],
    goodFor: 'A reliably mild, sunny route with a genuine mix of coast and countryside. Cinque Terre trails can close temporarily after heavy rain, so build in some flexibility around your hiking days.',
  },
  {
    slug: 'slovenia',
    no: '06',
    name: 'Slovenia',
    sub: 'Ljubljana → Lake Bled → the coast',
    code: 'NL–DE–AT–SI',
    temp: '10–18°C',
    tag: 'Ljubljana\u2019s compact old town, Lake Bled\u2019s autumn colour, the quiet Slovenian coast, and wine country near the Italian border.',
    heroImage: wiki('Lake_Bled_with_castle2.JPG'),
    heroAlt: 'Lake Bled with castle',
    stops: [
      { name: 'Munich / Salzburg', days: 'D1–2' },
      { name: 'Ljubljana', days: 'D3–5' },
      { name: 'Lake Bled', days: 'D6–8' },
      { name: 'Piran', days: 'D9–10' },
      { name: 'Goriška Brda', days: 'D11–12' },
    ],
    weather: [
      { label: 'Ljubljana & coast', val: '10–18°C', note: 'Generally mild' },
      { label: 'Julian Alps', val: 'colder', note: 'Single digits at altitude, possible early snow on peaks' },
      { label: 'Inland rain', val: 'fairly common', note: 'Pack layers and a waterproof shell' },
    ],
    days: [
      { num: '1–2', title: 'Amsterdam → Munich or Salzburg → Ljubljana', text: 'Split the ~12–14 hour journey with an overnight stop for a more comfortable trip.' },
      { num: '3–5', title: 'Old town, castle, café culture', text: 'Compact and walkable, with a day trip option to the Postojna or Škocjan caves.' },
      { num: '6–8', title: 'Lake walks and Vintgar Gorge', text: 'Boat to the island church, castle viewpoint, and an easy, scenic gorge walk into Triglav National Park.' },
      { num: '9–10', title: 'The Slovenian coast', text: 'A quiet, well-preserved Venetian-style town — coastal walks and seafood at a slower pace.' },
      { num: '11–12', title: 'Wine country', text: 'Rolling hills and small family wineries near the Italian border, harvest season in October.' },
      { num: '13–14', title: 'Salzburg/Munich → Cologne → Amsterdam', text: 'Return journey home, or loop back via Austria for a different route.' },
    ],
    gallery: [
      { img: wiki('Bled_Overview.JPG', 800), alt: 'Aerial view of Lake Bled', caption: 'Lake Bled and its island church' },
      { img: wiki('Ljubljana_-_Gallus_waterfront_and_river_Ljubljanica.JPG', 800), alt: 'Ljubljanica riverfront, Ljubljana', caption: 'The Ljubljanica riverfront, Ljubljana' },
      { img: wiki('2021-07-28_Ljubljana-0881.jpg', 800), alt: 'Ljubljana old town and castle', caption: 'Ljubljana\u2019s old town, below the castle' },
    ],
    goodFor: 'A genuinely lesser-known option that\u2019s still compatible with train travel from the Netherlands. Pairs naturally with the Italian Riviera route too, since Piran sits right next to Istria.',
  },
  {
    slug: 'transylvania',
    no: '07',
    name: 'Transylvania',
    sub: 'Cluj → Sighișoara → Brașov → Sibiu',
    code: 'NL–AT/HU–RO',
    temp: '8–16°C',
    tag: 'Cluj, medieval Sighișoara, mountain-backed Brașov, and Saxon Sibiu — the longest overland trip here, best broken into stages.',
    heroImage: wiki('Piata_Sfatului_Brasov_Ro.jpg'),
    heroAlt: 'Piața Sfatului, Brașov',
    stops: [
      { name: 'Vienna / Budapest', days: 'D1–2' },
      { name: 'Cluj-Napoca', days: 'D3–4' },
      { name: 'Sighișoara', days: 'D5–6' },
      { name: 'Brașov / Bran', days: 'D7–9' },
      { name: 'Carpathian foothills', days: 'D10–11' },
      { name: 'Sibiu', days: 'D12–13' },
    ],
    weather: [
      { label: 'Towns & lowlands', val: '8–16°C', note: 'Mild and often crisp, with strong autumn foliage' },
      { label: 'Carpathian foothills', val: 'cooler', note: 'Higher trails may already be cold by mid–late October' },
      { label: 'Rain', val: 'less than Western Europe', note: 'Not a particularly wet region this time of year' },
    ],
    days: [
      { num: '1–2', title: 'Amsterdam → Cologne → Vienna/Budapest', text: 'Overnight in Vienna or Budapest to break up the ~20-hour overland journey.' },
      { num: '3–4', title: 'Transylvania\u2019s main hub', text: 'A lively student city with good food and coffee — a good landing point to recover from travel.' },
      { num: '5–6', title: 'A well-preserved medieval citadel', text: 'Colourful streets, small enough to explore at a relaxed pace over a day or two.' },
      { num: '7–9', title: 'Saxon town with a mountain backdrop', text: 'Cable car up Tâmpa hill, plus day trips to Bran Castle and Râșnov fortress.' },
      { num: '10–11', title: 'Day hikes from Brașov', text: 'Piatra Craiului or Bucegi ranges offer accessible trails with excellent autumn foliage.' },
      { num: '12–13', title: 'Arguably Transylvania\u2019s prettiest town', text: 'Cobbled squares, rooftop "eyes," and good museums — a relaxed final base in Sibiu.' },
      { num: '14', title: 'Sibiu → Budapest/Vienna → Amsterdam', text: 'Another overnight stop recommended on the way back.' },
    ],
    gallery: [
      { img: wiki('Sighisoara_-_Cetatea_Vedere_Generala.jpg', 800), alt: 'Sighișoara citadel', caption: 'Sighișoara\u2019s medieval citadel' },
      { img: wiki('Piata_Cetatii,_Sighisoara,_Romania_(5681828862).jpg', 800), alt: 'Piața Cetății, Sighișoara', caption: 'Piața Cetății, inside the citadel walls' },
      { img: wiki('Cetatea_Brasovului.jpg', 800), alt: 'Brașov fortress', caption: 'Brașov\u2019s hilltop fortress' },
    ],
    goodFor: 'Groups genuinely excited by the destination and willing to spend real travel time getting there — roughly 20+ hours each way, even with overnight stops. Worth weighing against how much of the two weeks you want to spend arriving versus exploring.',
  },
];

export function getRouteBySlug(slug: string): TripRoute | undefined {
  return TRIP_ROUTES.find((r) => r.slug === slug);
}

export function getAdjacentSlugs(slug: string): { prev?: TripRoute; next?: TripRoute } {
  const i = TRIP_ROUTES.findIndex((r) => r.slug === slug);
  return {
    prev: i > 0 ? TRIP_ROUTES[i - 1] : undefined,
    next: i >= 0 && i < TRIP_ROUTES.length - 1 ? TRIP_ROUTES[i + 1] : undefined,
  };
}
