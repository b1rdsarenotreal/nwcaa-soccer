# NWCAA Soccer

A commissioner-style college soccer dynasty for the **NWCAA**, the National
Women's Collegiate Athletic Association. It's 2030: women's athletic
departments have left their schools' combined departments and formed their
own association, for fair resources and treatment. This dynasty covers the
**76 founding schools with soccer** in the NWCAA's nine conferences: box
scores with goals by half, overtime and penalty kicks, ties, points-table
standings, the RPI and KPI, a voters' poll, conference tournaments, the
**NWCAA National Tournament** through the **College Cup**, coaches,
recruiting and the transfer portal, the offseason and a record book.

It's built on the owner's AAU Soccer engine and works the same way. NWCAA
Dynasty (the hub at `../nwcaa-dynasty/`) reads this dynasty's save from the
browser for the all-sports calendar, record book and All-Sports Cup.

Open `index.html` through any static web server (GitHub Pages works: Settings
→ Pages → Deploy from a branch → `main`, `/ (root)`). The dynasty saves in the
browser; **Settings → Download backup** keeps a copy or moves it to another
device.

## The founding league

| Conference | Schools |
|---|---|
| Pac-10 | Arizona, Arizona State, BYU, California, Oregon, Stanford, UCLA, USC, Utah |
| Big 12 | Baylor, Kansas State, Nebraska, Oklahoma, TCU, Texas, Texas A&M, Texas Tech |
| SEC | Alabama, Arkansas, Auburn, Florida, Georgia, Kentucky, LSU, South Carolina, Tennessee |
| Big Ten | Iowa, Michigan, Minnesota, Northwestern, Notre Dame, Ohio State, Penn State, Wisconsin |
| ACC | Clemson, Duke, Florida State, Louisville, Maryland, NC State, North Carolina, Virginia |
| Big East | Boston College, Cincinnati, Creighton, Dayton, Marquette, UConn, Villanova |
| Northeast Conference | Colgate, Delaware, Delaware State, Harvard, Long Island, Northeastern, Princeton, Wagner |
| Conference-USA | California Baptist, Denver, Florida Gulf Coast, James Madison, Liberty, Minnesota Duluth, Old Dominion, Rice, South Dakota State |
| WAC | Gonzaga, Hawaii, Long Beach State, Loyola Marymount, Pepperdine, San Diego State, San Francisco, San Jose State, UC Irvine, UC Santa Barbara |

Changes made on NWCAA Dynasty's **Membership** page (schools moved, added or
taken out, new conferences, colors) carry into a new dynasty here, and into
one whose first season hasn't started yet. After that, realign on the hub's
Realignment page and apply it on this app's Offseason page.

Every school starts with its real 2025 head coach and its soccer field (six
fields aren't named yet: set them on each team page).

## Ratings

Every team has three ratings from 40 to 99:

| Rating | What it covers |
|---|---|
| **ATT** | Attack: chances and finishing |
| **MID** | Midfield and possession: control of the match |
| **DEF** | Defense and goalkeeping |

**OVR = 40% ATT + 30% MID + 30% DEF.** Schools that were in AAU Soccer keep
its ratings (their 2025 seasons). The others come from the 2025 NCAA
tournament: champion Florida State 93, semifinalist TCU 89, BYU and LSU 85,
Baylor 84, Texas Tech 83, Louisville 82; conference champions Liberty 74,
Dayton and South Dakota State 72, California Baptist 68, Wagner 64. Programs
that missed the field are estimates from their usual level. `js/data.js` says
where each number came from.

Ratings move with results during the season, and teams develop between
seasons, as in MCS Dynasty.

## Matches

- **Two 45-minute halves**, played minute by minute from the ratings. Teams
  average about 1.6 goals and 12 shots a match, and about one regular-season
  match in five ends level.
- **Regular season:** a match level after 90 minutes is a **tie** (no
  overtime, as in college soccer since 2022).
- **Conference tournaments and the national tournament:** a level match goes
  to **two 10-minute golden-goal overtimes**, then **penalty kicks** (five
  each, then sudden death). A match decided on penalties counts as a **tie in
  both records**; the shootout winner advances.
- **Match cards and box scores** show goals by period (1st, 2nd, OT, 2OT),
  goals, shots and shots on goal, penalty kicks in parentheses, and Final/OT,
  Final/2OT or Final/PK. Before a regular-season match the card shows the
  favorite's chance to win and the chance of a tie.
- **Entering a score:** goals for each half (overtimes and penalty kicks in
  knockout matches). The editor checks the rules: overtime only after a level
  90 minutes, at most one golden goal, and penalties only after two
  overtimes. Shots left blank are estimated from the goals.

## The season

- **Ten weeks**, starting the week of the last Thursday in August, **two
  matches a week, Thursday and Sunday** (each conference can pick other days
  on the Standings page).
- **Conference play is a single round robin**: everyone once, home or away,
  with home and away balanced. **A conference of 6 or fewer plays a double
  round robin**: everyone twice, once at home and once away. A conference needs a week per two rounds, so
  bigger conferences start earlier and everyone finishes on the last weekend.
- **Non-conference matches** fill the weeks before: two a week against teams
  from other conferences, leaning toward nearby schools of a similar level and
  avoiding repeat opponents, up to the season cap (20). Teams play about
  16–20 regular-season matches.
- A team with a **conference bye** in one of a week's slots plays just its one
  conference match that week. A team with no match at all that week gets one
  non-conference match if another team is free.
- **Standings are a points table: 3 for a win, 1 for a tie.** Records read
  W-L-T, and winning percentages count a tie as half a win (RPI, polls and the
  committee too). Tiebreakers: head-to-head points, then points against common
  opponents, then RPI.

## The postseason

1. **Conference tournaments:** single elimination at one member's field, the
   final on Sunday with a day's rest between rounds. Conferences of 9 or more
   take their top 6 (seeds 1 and 2 wait for 3 v 6 and 4 v 5); 5 to 8 take
   their top 4. Change the size per conference on the Standings page. The
   champion gets the automatic bid.
2. **Selection:** automatic bids plus at-large picks by the committee, which
   compares teams tier by tier (RPI, quadrant wins, strength of schedule,
   head-to-head and more). You pick, confirm and seed the field.
3. **The national tournament:** **32 teams** in four regions of eight. The
   first round is at the **higher seed's field** one week; the second round
   (Thursday) and the quarterfinal (Sunday) the next week at the field of the
   highest seed still in the region (an upset moves them, and the region
   takes its new host's name).
4. **The College Cup:** the four region winners at a neutral site, semifinals
   Thursday and the final Sunday at CPKC Stadium, Kansas City (change it in
   Settings).

**Settings → NWCAA National Tournament** changes the shape: the number of regions
and teams in each, super regionals, a bigger College Cup, or all the region
matches at the top seed's field in one week.

## The offseason, history and records

As in MCS Dynasty: realign conferences, add teams and conferences, the
coaching carousel and hot seat, coach and program prestige, and rating points
to place on ATT, MID and DEF. Team, coach and conference pages keep W-L-T
records by season. The **Records** page has program records, single-season
records (most goals, fewest goals allowed, best goal differential, winning
streaks), single-match records (most goals, biggest win, most combined goals,
highest-scoring tie, most shots, longest shootout), poll records and coaching
records.

## Logos

Logos set in the owner's **AAU Dynasty** come first. To bring in newer ones,
use **Settings → Backups → Logos from an AAU Dynasty backup**. Everyone else
gets a logo from the college logo list MCS uses (ESPN logos), plus ESPN's
women's college soccer team list for schools without football. Any team or
conference can get its own logo on its page.

## Development

Plain ES modules, no build step. Before every commit:

```
python3 tools/stamp.py      # version-stamp script and stylesheet links
sh tools/check.sh           # every module parses
node tests/logic.test.mjs   # engine tests
python3 tests/ui_test.py    # browser test (Playwright + Chromium)
```

| File | What it does |
|---|---|
| `js/data.js` | Teams, conferences, stadiums, ratings, coaches (made by `tools/gen_data.py`) |
| `js/sim.js` | Minute-by-minute match simulator, overtime, penalties, odds |
| `js/ratings.js` | In-season rating movement |
| `js/schedule.js` | Non-conference and conference schedules |
| `js/standings.js` | W-L-T records, points tables, tiebreakers, RPI, quadrants |
| `js/polls.js` | Power ratings and the voters' poll |
| `js/postseason.js` | Conference tournaments, selection, the national tournament |
| `js/league.js` | Seasons, results, coaches, offseason |
| `js/records.js`, `js/hotseat.js` | Record book, hot seat |
| `js/views-*.js`, `js/ui.js` | Pages |
| `tools/conf_logos.py` | Draws the conference logos in `img/conf/` |
