// Starting league: the NWCAA's founding schools with women's soccer, in the
// 2030 season after women's athletic departments formed their own
// association. Schools, colors and conferences are the commissioner's founding
// list (the NWCAA Dynasty hub's js/directory.js, Dec. 2026); realign in the
// offseason, or before the first kickoff from each team page.
//
// Ratings: ATT (attack), MID (midfield and possession) and DEF (defense and
// goalkeeping), 40–99, stored internally as off / pit / def. Schools that were
// in AAU Soccer keep its ratings (each program's 2025 season, on the scale
// where runner-up Stanford is 92). The others come from the 2025 NCAA
// tournament (Wikipedia, "2025 NCAA Division I women's soccer tournament"):
// champion Florida State 93, semifinalist TCU 89, BYU and LSU (Round of 16)
// 85, Baylor 84, Texas Tech 83, Louisville 82, Alabama, Clemson and Arkansas
// 81, Tennessee 80, Georgia and South Carolina 79, Kentucky 78, Pepperdine 77;
// conference champions Liberty 74, Dayton and South Dakota State 72,
// California Baptist 68, Wagner 64. Programs that missed the field are
// estimates from their usual level (58–76), Delaware State 50. Minnesota
// Duluth (Division II in real life) plays here at 58.

import { DEFAULT_LOGOS } from './logo-import.js?v=20261213134936';
import { foundingChanges, playsHere } from './founding.js?v=20261213134936';
// For the tests: the same module instance the app uses.
export { setFounding } from './founding.js?v=20261213134936';

export const START_YEAR = 2030;

// The NWCAA's conferences. Pac-10, Big Ten and WAC logos are the ones the
// owner picked for the AAU apps (linked); the rest are drawn for this
// dynasty (img/conf/, tools/nwcaa_conf_logos.py).
export const CONF_LOGO_LINKS = {
  wac: 'https://content.sportslogos.net/logos/153/4669/full/western_athletic_conference_logo_primary_19922010.png',
  bigten: 'https://content.sportslogos.net/logos/153/4661/full/big_ten_conference_logo_primary_20115933.png',
  pac10: 'https://content.sportslogos.net/logos/153/4945/full/pacific-10_conference_logo_wordmark_1995_sportslogosnet-1134.png',
};
const L = f => CONF_LOGO_LINKS[f] || `img/conf/${f}.svg`;
export const CONFERENCES = {
  "Pac-10": { abbr: "PAC", color: "#00539F", altColor: "#FFB81C", logo: L('pac10') },
  "Big 12": { abbr: "B12", color: "#C8102E", altColor: "#FFFFFF", logo: L('big12') },
  "SEC": { abbr: "SEC", color: "#0B2240", altColor: "#C99700", logo: L('sec') },
  "Big Ten": { abbr: "B1G", color: "#0088CE", altColor: "#FFFFFF", logo: L('bigten') },
  "ACC": { abbr: "ACC", color: "#013CA6", altColor: "#FFFFFF", logo: L('acc') },
  "Big East": { abbr: "BE", color: "#C4003E", altColor: "#FFFFFF", logo: L('bigeast') },
  "Northeast Conference": { abbr: "NEC", color: "#2E7D32", altColor: "#FFFFFF", logo: L('nec') },
  "Conference-USA": { abbr: "CUSA", color: "#6B2C91", altColor: "#FFFFFF", logo: L('cusa') },
  "WAC": { abbr: "WAC", color: "#008080", altColor: "#FFFFFF", logo: L('wac') },
};

// [school, conference, abbr, mascot, color, altColor, OVR]
// OVR is split into three ratings a few points apart (see seedTeams).
const T = [
  ["Stanford", "Pac-10", "STAN", "Cardinal", "#8C1515", "#FFFFFF", 92],
  ["California", "Pac-10", "CAL", "Golden Bears", "#003262", "#FDB515", 68],
  ["UCLA", "Pac-10", "UCLA", "Bruins", "#2D68C4", "#F2A900", 79],
  ["USC", "Pac-10", "USC", "Trojans", "#990000", "#FFC72C", 77],
  ["Oregon", "Pac-10", "ORE", "Ducks", "#154733", "#FEE123", 62],
  ["Arizona", "Pac-10", "ARIZ", "Wildcats", "#0C234B", "#AB0520", 66],
  ["Arizona State", "Pac-10", "ASU", "Sun Devils", "#8C1D40", "#FFC627", 68],
  ["Utah", "Pac-10", "UTAH", "Utes", "#CC0000", "#FFFFFF", 68],
  ["BYU", "Pac-10", "BYU", "Cougars", "#002E5D", "#FFFFFF", 85],
  ["Texas", "Big 12", "TEX", "Longhorns", "#BF5700", "#FFFFFF", 74],
  ["Texas A&M", "Big 12", "TAMU", "Aggies", "#500000", "#FFFFFF", 73],
  ["Oklahoma", "Big 12", "OU", "Sooners", "#841617", "#FDF9D8", 76],
  ["Nebraska", "Big 12", "NEB", "Cornhuskers", "#E41C38", "#FFFFFF", 75],
  ["Arkansas", "SEC", "ARK", "Razorbacks", "#9D2235", "#FFFFFF", 81],
  ["Ohio State", "Big Ten", "OSU", "Buckeyes", "#BB0000", "#666666", 84],
  ["Michigan", "Big Ten", "MICH", "Wolverines", "#00274C", "#FFCB05", 72],
  ["Wisconsin", "Big Ten", "WIS", "Badgers", "#C5050C", "#FFFFFF", 79],
  ["Minnesota", "Big Ten", "MINN", "Golden Gophers", "#7A0019", "#FFCC33", 68],
  ["Iowa", "Big Ten", "IOWA", "Hawkeyes", "#000000", "#FFCD00", 79],
  ["Northwestern", "Big Ten", "NU", "Wildcats", "#4E2A84", "#FFFFFF", 76],
  ["Notre Dame", "Big Ten", "ND", "Fighting Irish", "#0C2340", "#C99700", 84],
  ["Penn State", "Big Ten", "PSU", "Nittany Lions", "#041E42", "#FFFFFF", 77],
  ["Maryland", "ACC", "MD", "Terrapins", "#E03A3E", "#FFD520", 63],
  ["Florida", "SEC", "FLA", "Gators", "#0021A5", "#FA4616", 72],
  ["Florida State", "ACC", "FSU", "Seminoles", "#782F40", "#CEB888", 93],
  ["Georgia", "SEC", "UGA", "Bulldogs", "#BA0C2F", "#000000", 79],
  ["LSU", "SEC", "LSU", "Tigers", "#461D7C", "#FDD023", 85],
  ["Tennessee", "SEC", "TENN", "Lady Vols", "#FF8200", "#58595B", 80],
  ["Alabama", "SEC", "ALA", "Crimson Tide", "#9E1B32", "#FFFFFF", 81],
  ["Auburn", "SEC", "AUB", "Tigers", "#0C2340", "#E87722", 74],
  ["Kentucky", "SEC", "UK", "Wildcats", "#0033A0", "#FFFFFF", 78],
  ["Louisville", "ACC", "LOU", "Cardinals", "#AD0000", "#000000", 82],
  ["South Carolina", "SEC", "SC", "Gamecocks", "#73000A", "#000000", 79],
  ["Clemson", "ACC", "CLEM", "Tigers", "#F56600", "#522D80", 81],
  ["North Carolina", "ACC", "UNC", "Tar Heels", "#7BAFD4", "#13294B", 83],
  ["Duke", "ACC", "DUKE", "Blue Devils", "#00539B", "#FFFFFF", 89],
  ["Virginia", "ACC", "UVA", "Cavaliers", "#232D4B", "#F84C1E", 86],
  ["NC State", "ACC", "NCST", "Wolfpack", "#CC0000", "#000000", 72],
  ["Boston College", "Big East", "BC", "Eagles", "#98002E", "#BC9B6A", 70],
  ["UConn", "Big East", "CONN", "Huskies", "#000E2F", "#FFFFFF", 72],
  ["Villanova", "Big East", "NOVA", "Wildcats", "#00205B", "#13B5EA", 66],
  ["Creighton", "Big East", "CREI", "Bluejays", "#005CA9", "#FFFFFF", 72],
  ["Marquette", "Big East", "MARQ", "Golden Eagles", "#003366", "#FFCC00", 70],
  ["Gonzaga", "WAC", "GONZ", "Bulldogs", "#041E42", "#C8102E", 68],
  ["Dayton", "Big East", "DAY", "Flyers", "#CE1141", "#004B8D", 72],
  ["Princeton", "Northeast Conference", "PRIN", "Tigers", "#E77500", "#000000", 74],
  ["Harvard", "Northeast Conference", "HARV", "Crimson", "#A51C30", "#FFFFFF", 68],
  ["Northeastern", "Northeast Conference", "NEU", "Huskies", "#C8102E", "#000000", 64],
  ["Colgate", "Northeast Conference", "COLG", "Raiders", "#821019", "#FFFFFF", 66],
  ["Delaware", "Northeast Conference", "DEL", "Blue Hens", "#00539F", "#FFD200", 70],
  ["James Madison", "Conference-USA", "JMU", "Dukes", "#450084", "#CBB677", 72],
  ["Old Dominion", "Conference-USA", "ODU", "Monarchs", "#003057", "#7C878E", 66],
  ["Liberty", "Conference-USA", "LIB", "Flames", "#002D62", "#C41230", 74],
  ["Florida Gulf Coast", "Conference-USA", "FGCU", "Eagles", "#00285E", "#009CDE", 70],
  ["Rice", "Conference-USA", "RICE", "Owls", "#00205B", "#C1C6C8", 68],
  ["South Dakota State", "Conference-USA", "SDST", "Jackrabbits", "#0033A0", "#FFD100", 72],
  ["Minnesota Duluth", "Conference-USA", "UMD", "Bulldogs", "#7A0019", "#FFCC33", 58],
  ["Hawaii", "WAC", "HAW", "Rainbow Wahine", "#024731", "#FFFFFF", 70],
  ["Long Beach State", "WAC", "LBSU", "Beach", "#000000", "#FFC72A", 66],
  ["Pepperdine", "WAC", "PEPP", "Waves", "#00205B", "#EE7623", 77],
  ["Loyola Marymount", "WAC", "LMU", "Lions", "#AB0C2F", "#00205B", 66],
  ["San Diego State", "WAC", "SDSU", "Aztecs", "#A6192E", "#000000", 66],
  ["UC Santa Barbara", "WAC", "UCSB", "Gauchos", "#003660", "#FEBC11", 66],
  ["UC Irvine", "WAC", "UCI", "Anteaters", "#0064A4", "#FFD200", 66],
  ["San Jose State", "WAC", "SJSU", "Spartans", "#0055A2", "#E5A823", 62],
  ["Baylor", "Big 12", "BU", "Bears", "#154734", "#FFB81C", 84],
  ["TCU", "Big 12", "TCU", "Horned Frogs", "#4D1979", "#FFFFFF", 89],
  ["Texas Tech", "Big 12", "TTU", "Red Raiders", "#CF4044", "#000000", 83],
  ["Kansas State", "Big 12", "KSU", "Wildcats", "#512888", "#D1D1D1", 66],
  ["Denver", "Conference-USA", "DEN", "Pioneers", "#8B2332", "#8B6F4B", 70],
  ["Long Island", "Northeast Conference", "LIU", "Sharks", "#69B3E7", "#FFC72C", 58],
  ["California Baptist", "Conference-USA", "CBU", "Lancers", "#002554", "#A37400", 68],
  ["San Francisco", "WAC", "SFU", "Dons", "#FDBB30", "#00543C", 58],
  ["Delaware State", "Northeast Conference", "DSU", "Hornets", "#CC2131", "#3A9BD9", 50],
  ["Wagner", "Northeast Conference", "WAG", "Seahawks", "#00483A", "#B9BBBD", 64],
  ["Cincinnati", "Big East", "CINCY", "Bearcats", "#E00122", "#000000", 66],
];

// Home fields: [field, city]. Every one can be edited on the team page.
export const SITES = {
  "Stanford": ["Cagan Stadium", "Stanford, Calif."],
  "California": ["Edwards Stadium", "Berkeley, Calif."],
  "UCLA": ["Wallis Annenberg Stadium", "Los Angeles, Calif."],
  "USC": ["McAlister Field", "Los Angeles, Calif."],
  "Oregon": ["Papé Field", "Eugene, Ore."],
  "Arizona": ["Murphey Field at Mulcahy Stadium", "Tucson, Ariz."],
  "Arizona State": ["Sun Devil Soccer Stadium", "Tempe, Ariz."],
  "Utah": ["Ute Soccer Field", "Salt Lake City, Utah"],
  "BYU": ["South Field", "Provo, Utah"],
  "Texas": ["Mike A. Myers Stadium", "Austin, Texas"],
  "Texas A&M": ["Ellis Field", "College Station, Texas"],
  "Oklahoma": ["John Crain Field", "Norman, Okla."],
  "Nebraska": ["Barbara Hibner Soccer Stadium", "Lincoln, Neb."],
  "Arkansas": ["Razorback Field", "Fayetteville, Ark."],
  "Ohio State": ["Jesse Owens Memorial Stadium", "Columbus, Ohio"],
  "Michigan": ["U-M Soccer Stadium", "Ann Arbor, Mich."],
  "Wisconsin": ["McClimon Complex", "Madison, Wis."],
  "Minnesota": ["Elizabeth Lyle Robbie Stadium", "Minneapolis, Minn."],
  "Iowa": ["Iowa Soccer Complex", "Iowa City, Iowa"],
  "Northwestern": ["Martin Stadium", "Evanston, Ill."],
  "Notre Dame": ["Alumni Stadium", "Notre Dame, Ind."],
  "Penn State": ["Jeffrey Field", "University Park, Pa."],
  "Maryland": ["Ludwig Field", "College Park, Md."],
  "Florida": ["Donald R. Dizney Stadium", "Gainesville, Fla."],
  "Florida State": ["Seminole Soccer Complex", "Tallahassee, Fla."],
  "Georgia": ["Turner Soccer Complex", "Athens, Ga."],
  "LSU": ["LSU Soccer Stadium", "Baton Rouge, La."],
  "Tennessee": ["Regal Soccer Stadium", "Knoxville, Tenn."],
  "Alabama": ["Alabama Soccer Stadium", "Tuscaloosa, Ala."],
  "Auburn": ["Auburn Soccer Complex", "Auburn, Ala."],
  "Kentucky": ["Wendell & Vickie Bell Soccer Complex", "Lexington, Ky."],
  "Louisville": ["Lynn Stadium", "Louisville, Ky."],
  "South Carolina": ["Stone Stadium", "Columbia, S.C."],
  "Clemson": ["Riggs Field", "Clemson, S.C."],
  "North Carolina": ["Dorrance Field", "Chapel Hill, N.C."],
  "Duke": ["Koskinen Stadium", "Durham, N.C."],
  "Virginia": ["Klöckner Stadium", "Charlottesville, Va."],
  "NC State": ["Dail Soccer Field", "Raleigh, N.C."],
  "Boston College": ["Newton Soccer Complex", "Chestnut Hill, Mass."],
  "UConn": ["Joseph J. Morrone Stadium", "Storrs, Conn."],
  "Villanova": ["Higgins Soccer Complex", "Villanova, Pa."],
  "Creighton": ["Morrison Stadium", "Omaha, Neb."],
  "Marquette": ["Valley Fields", "Milwaukee, Wis."],
  "Gonzaga": ["Luger Field", "Spokane, Wash."],
  "Dayton": ["Baujan Field", "Dayton, Ohio"],
  "Princeton": ["Roberts Stadium", "Princeton, N.J."],
  "Harvard": ["Jordan Field", "Cambridge, Mass."],
  "Northeastern": ["Parsons Field", "Boston, Mass."],
  "Colgate": ["", "Hamilton, N.Y."],
  "Delaware": ["Stuart & Suzanne Grant Stadium", "Newark, Del."],
  "James Madison": ["Sentara Park", "Harrisonburg, Va."],
  "Old Dominion": ["Old Dominion Soccer Complex", "Norfolk, Va."],
  "Liberty": ["", "Lynchburg, Va."],
  "Florida Gulf Coast": ["FGCU Soccer Complex", "Fort Myers, Fla."],
  "Rice": ["Holloway Field", "Houston, Texas"],
  "South Dakota State": ["Fishback Soccer Park", "Brookings, S.D."],
  "Minnesota Duluth": ["", "Duluth, Minn."],
  "Hawaii": ["Waipio Peninsula Soccer Stadium", "Honolulu, Hawaii"],
  "Long Beach State": ["George Allen Field", "Long Beach, Calif."],
  "Pepperdine": ["Tari Frahm Rokus Field", "Malibu, Calif."],
  "Loyola Marymount": ["Sullivan Field", "Los Angeles, Calif."],
  "San Diego State": ["SDSU Sports Deck", "San Diego, Calif."],
  "UC Santa Barbara": ["Harder Stadium", "Santa Barbara, Calif."],
  "UC Irvine": ["Anteater Stadium", "Irvine, Calif."],
  "San Jose State": ["Spartan Soccer Complex", "San Jose, Calif."],
  "Baylor": ["Betty Lou Mays Soccer Field", "Waco, Texas"],
  "TCU": ["Garvey-Rosenthal Soccer Stadium", "Fort Worth, Texas"],
  "Texas Tech": ["John Walker Soccer Complex", "Lubbock, Texas"],
  "Kansas State": ["Buser Family Park", "Manhattan, Kansas"],
  "Denver": ["CIBER Field", "Denver, Colorado"],
  "Long Island": ["", "Long Island, New York"],
  "California Baptist": ["", "Riverside, Calif."],
  "San Francisco": ["Negoesco Stadium", "San Francisco, Calif."],
  "Delaware State": ["", "Dover, Delaware"],
  "Wagner": ["Wagner College Stadium", "Staten Island, New York"],
  "Cincinnati": ["Gettler Stadium", "Cincinnati, Ohio"],
};

// Names the logo lists may know a school by.
export const LOGO_ALIASES = { 'UConn': 'Connecticut', 'Long Island': 'LIU', 'Hawaii': "Hawai'i" };

// Head coaches: each program's head coach for the 2025 season (AAU Soccer's
// list, and for the other schools their athletics sites, conference releases
// and Wikipedia's 2025 season pages, Dec. 2026).
// Not found, so the job starts open (hire on the Coaches page):
// none. By 2030 some will have moved on; rename
// anyone on the Coaches page.
export const COACHES = {
  "Stanford": "Paul Ratcliffe",
  "California": "Neil McGuire",
  "UCLA": "Gof Boyoko",
  "USC": "Jane Alukonis",
  "Oregon": "Tracy Joyner",
  "Arizona": "Becca Moros",
  "Arizona State": "Graham Winkworth",
  "Utah": "Hideki Nakada",
  "BYU": "Jennifer Rockwood",
  "Texas": "Margueritte Bates",
  "Texas A&M": "Bobby Shuttleworth",
  "Oklahoma": "Matt Mott",
  "Nebraska": "John Walker",
  "Arkansas": "Colby Hale",
  "Ohio State": "Lori Walker-Hock",
  "Michigan": "Dave DiIanni",
  "Wisconsin": "Paula Wilkins",
  "Minnesota": "Erin Chastain",
  "Iowa": "Dean Ward",
  "Northwestern": "Michael Moynihan",
  "Notre Dame": "Nate Norman",
  "Penn State": "Erica Dambach",
  "Maryland": "Michael Marchiano",
  "Florida": "Nick Zimmerman",
  "Florida State": "Brian Pensky",
  "Georgia": "Keidane McAlpine",
  "LSU": "Sian Hudson",
  "Tennessee": "Joe Kirt",
  "Alabama": "Wes Hart",
  "Auburn": "James Armstrong",
  "Kentucky": "Troy Fabiano",
  "Louisville": "Karen Ferguson-Dayes",
  "South Carolina": "Shelley Smith",
  "Clemson": "Eddie Radwanski",
  "North Carolina": "Damon Nahas",
  "Duke": "Kieran Hall",
  "Virginia": "Steve Swanson",
  "NC State": "Gary Higgins",
  "Boston College": "Chris Watkins",
  "UConn": "Margaret Rodriguez",
  "Villanova": "Samar Azem",
  "Creighton": "Jimmy Walker",
  "Marquette": "Chris Allen",
  "Gonzaga": "Katie Benz",
  "Dayton": "Eric Golz",
  "Princeton": "Sean Driscoll",
  "Harvard": "Chris Hamblin",
  "Northeastern": "Ashley Phillips",
  "Colgate": "Lyndse Hokanson",
  "Delaware": "Kelly Lawrence",
  "James Madison": "Joshua Walters Sr.",
  "Old Dominion": "Angie Hind",
  "Liberty": "Lang Wedemeyer",
  "Florida Gulf Coast": "Jim Blankenship",
  "Rice": "Brian Lee",
  "South Dakota State": "Brock Thompson",
  "Minnesota Duluth": "Greg Cane",
  "Hawaii": "Michele Nagamine",
  "Long Beach State": "Mauricio Ingrassia",
  "Pepperdine": "Tim Ward",
  "Loyola Marymount": "Chris Chamides",
  "San Diego State": "Mike Friesen",
  "UC Santa Barbara": "Paul Stumpf",
  "UC Irvine": "Scott Juniper",
  "San Jose State": "Sonia Curvelo",
  "Baylor": "Michelle Lenard",
  "TCU": "Eric Bell",
  "Texas Tech": "Tom Stone",
  "Kansas State": "Colleen Corbin",
  "Denver": "Julianne Sitch",
  "Long Island": "Jim O'Brien",
  "California Baptist": "Kristen St. Clair",
  "San Francisco": "Pinder Nijjar",
  "Delaware State": "Natasha Ademakinwa",
  "Wagner": "Phil Casella",
  "Cincinnati": "Erica Demers",
};

function hashName(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h; }

export function makeTeam({ school, conference, abbr, mascot = '', coach = '', coachId = null, color = '#555555', altColor = '#dddddd', off = 65, pit = 65, def = 65, stadium, city }) {
  const known = SITES[school] || [];
  return {
    school, conference, abbr: abbr || school.replace(/[^A-Za-z ]/g, '').split(/\s+/).map(w => w[0]).join('').slice(0, 4).toUpperCase(),
    mascot, coach, coachId, color, altColor, off, pit, def, base: { off, pit, def }, logoOverride: null,
    stadium: stadium || known[0] || '', city: city || known[1] || '',
  };
}

// Gives a team its home field from SITES if it has none yet (older saves).
export function fillSite(t) {
  if (t.stadium !== undefined && t.city !== undefined) return;
  const known = SITES[t.school] || [];
  t.stadium ??= known[0] || '';
  t.city ??= known[1] || '';
}

// OVR → ATT / MID / DEF: each team leans a little one way (a high-scoring
// attack, a possession team, a stingy back line), keeping the same OVR.
export function splitOvr(school, ovr) {
  const h = hashName(school);
  const a = (h % 7) - 3, b = ((h >>> 4) % 5) - 2;
  const off = ovr + a, pit = ovr + b, def = Math.round(ovr - (0.4 * a + 0.3 * b) / 0.3);
  const c = x => Math.max(40, Math.min(99, x));
  return { off: c(off), pit: c(pit), def: c(def) };
}

// One league: every NWCAA sport is a women's sport. `side` stays 'women' so
// the code matches the AAU apps.
export const SIDES = {
  women: { label: "Women's", name: 'NWCAA Soccer' },
  men: { label: "Women's", name: 'NWCAA Soccer' },
};
export const sideOf = () => 'women';

// A school the commissioner adds on NWCAA Dynasty's Membership page starts
// at this rating in each category.
export const NEW_SCHOOL_RATING = 60;

// The starting teams: T, with the commissioner's founding-list changes from
// NWCAA Dynasty on top (js/founding.js): schools moved, restyled, added
// (at NEW_SCHOOL_RATING) or taken out (no conference, or not playing this
// sport).
export function seedTeams() {
  const teams = {};
  for (const [school, conference, abbr, mascot, color, altColor, ovr] of T) {
    teams[school] = makeTeam({ school, conference, abbr, mascot, coach: COACHES[school] || '', color, altColor, ...splitOvr(school, ovr) });
    // The AAU Dynasty's logos win over the automatic logo lists.
    teams[school].logoOverride = DEFAULT_LOGOS[school] || null;
  }
  for (const [school, x] of Object.entries(foundingChanges().schools)) {
    if (!playsHere(x)) { delete teams[school]; continue; }
    const t = teams[school] ||= makeTeam({ school, conference: x.conference, coach: '', off: NEW_SCHOOL_RATING, pit: NEW_SCHOOL_RATING, def: NEW_SCHOOL_RATING });
    t.conference = x.conference;
    for (const k of ['abbr', 'mascot', 'color', 'altColor']) if (x[k]) t[k] = x[k];
    if (x.city && !SITES[school]) t.city = x.city;
    if (x.logo) t.logoOverride = x.logo;
    else t.logoOverride ??= DEFAULT_LOGOS[school] || null;
  }
  return teams;
}
// The conferences: data.js's, with the founding list's new or restyled ones.
export function conferencesFor() {
  const out = JSON.parse(JSON.stringify(CONFERENCES));
  for (const [c, x] of Object.entries(foundingChanges().conferences)) out[c] = { ...(out[c] || {}), abbr: x.abbr || out[c]?.abbr || c.slice(0, 4).toUpperCase(), color: x.color || out[c]?.color || '#5b2a86', altColor: x.altColor || out[c]?.altColor || '#ffffff', ...(x.logo ? { logo: x.logo } : {}) };
  return out;
}
