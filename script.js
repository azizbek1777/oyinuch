/* ==========================================================================
   ESPORTS ARENA — Core Platform Logic & LocalStorage State Engine
   Note: All live match telemetry, scores, and brackets are simulated demo data.
   ========================================================================== */

const STORAGE_KEY = 'esports_arena_state_v1';

const DEFAULT_DATA = {
  tournaments: [
    {
      id: 't-cs2-major',
      title: 'Stockholm Counter-Strike Masters 2026',
      game: 'CS2',
      prizePool: '$500,000',
      date: 'Dec 12 – Dec 20, 2026',
      region: 'EMEA • Stockholm',
      status: 'Live',
      slotsFilled: 16,
      slotsTotal: 16,
      format: '16-Team Double Elimination (BO3)'
    },
    {
      id: 't-val-champs',
      title: 'Tokyo Valorant Champions Circuit',
      game: 'Valorant',
      prizePool: '$350,000',
      date: 'Dec 18 – Dec 28, 2026',
      region: 'APAC • Tokyo',
      status: 'Open',
      slotsFilled: 14,
      slotsTotal: 16,
      format: 'GSL Groups + Single Elim Playoffs'
    },
    {
      id: 't-dota-riyadh',
      title: 'Riyadh Dota 2 Titan Invitational',
      game: 'Dota 2',
      prizePool: '$400,000',
      date: 'Jan 05 – Jan 14, 2027',
      region: 'Global • LAN',
      status: 'Open',
      slotsFilled: 11,
      slotsTotal: 12,
      format: 'Round Robin + Double Elimination'
    },
    {
      id: 't-pubg-seoul',
      title: 'Seoul PUBG Continental Showdown',
      game: 'PUBG',
      prizePool: '$120,000',
      date: 'Dec 14 – Dec 17, 2026',
      region: 'APAC • Seoul',
      status: 'Live',
      slotsFilled: 24,
      slotsTotal: 24,
      format: '24-Squad SUPER Point System (18 Matches)'
    },
    {
      id: 't-fifa-london',
      title: 'London eWorld Cup Pro Open',
      game: 'FIFA',
      prizePool: '$80,000',
      date: 'Jan 10 – Jan 12, 2027',
      region: 'EMEA • London',
      status: 'Upcoming',
      slotsFilled: 32,
      slotsTotal: 32,
      format: '1v1 Swiss Stage + Knockout Bracket'
    },
    {
      id: 't-cs2-challenger',
      title: 'Americas CS2 Challenger Open #4',
      game: 'CS2',
      prizePool: '$50,000',
      date: 'Dec 22 – Dec 24, 2026',
      region: 'Americas • Online',
      status: 'Open',
      slotsFilled: 27,
      slotsTotal: 32,
      format: 'Single Elimination Qualifier'
    }
  ],

  teams: [
    {
      id: 'team-navi-prime',
      name: 'NatusApex',
      tag: 'NAPX',
      game: 'CS2',
      region: 'EMEA',
      rank: 1,
      points: 2480,
      winRate: 74,
      earnings: '$410,000',
      coach: 'Andrei "B1adeX" Volkov',
      roster: ['s1mpleX', 'b1tZero', 'AleksibPro', 'jL_Strike', 'w0nderfulK']
    },
    {
      id: 'team-sentinels-v',
      name: 'Vanguard Sentinel',
      tag: 'VGS',
      game: 'Valorant',
      region: 'Americas',
      rank: 2,
      points: 2310,
      winRate: 71,
      earnings: '$325,000',
      coach: 'Kaplan_VAL',
      roster: ['TenZed', 'zekkenAir', 'SacyWall', 'johnqtIGL', 'ZellsisFox']
    },
    {
      id: 'team-spirit-dota',
      name: 'Azure Dragon',
      tag: 'AZD',
      game: 'Dota 2',
      region: 'EMEA',
      rank: 3,
      points: 2190,
      winRate: 69,
      earnings: '$580,000',
      coach: 'SilentMage',
      roster: ['YatoroGod', 'LarlMid', 'CollapseOff', 'MiraSup', 'MiposhkaCap']
    },
    {
      id: 'team-faze-cs',
      name: 'Hyperion Clan',
      tag: 'HYP',
      game: 'CS2',
      region: 'EMEA',
      rank: 4,
      points: 2050,
      winRate: 66,
      earnings: '$295,000',
      coach: 'NEO_Tactics',
      roster: ['ropzClutch', 'brokyAWP', 'karriganIGL', 'rainEntry', 'frozenAim']
    },
    {
      id: 'team-gen-pubg',
      name: 'Kestrel Squad',
      tag: 'KST',
      game: 'PUBG',
      region: 'APAC',
      rank: 5,
      points: 1940,
      winRate: 64,
      earnings: '$190,000',
      coach: ' Chelator',
      roster: ['PioSniper', 'Inonix', 'LokiFrag', 'EstherScout']
    },
    {
      id: 'team-guild-fifa',
      name: 'Apex Pitch FC',
      tag: 'APFC',
      game: 'FIFA',
      region: 'EMEA',
      rank: 6,
      points: 1820,
      winRate: 78,
      earnings: '$145,000',
      coach: 'FutMaster_UK',
      roster: ['TekkzPrime', 'Nicolas99fc', 'AndersVejrgang']
    }
  ],

  players: [
    {
      id: 'p-s1mplex',
      ign: 's1mpleX',
      realName: 'Oleksandr K.',
      team: 'NatusApex',
      game: 'CS2',
      role: 'AWPer / Star',
      rating: 1.34,
      kd: '1.41',
      adr: '89.4',
      mvps: 9
    },
    {
      id: 'p-tenzed',
      ign: 'TenZed',
      realName: 'Tyson N.',
      team: 'Vanguard Sentinel',
      game: 'Valorant',
      role: 'Duelist / Flex',
      rating: 1.29,
      kd: '1.33',
      adr: '164.2 ACS',
      mvps: 7
    },
    {
      id: 'p-yatorogod',
      ign: 'YatoroGod',
      realName: 'Illya M.',
      team: 'Azure Dragon',
      game: 'Dota 2',
      role: 'Pos 1 Carry',
      rating: 1.31,
      kd: '6.8 KDA',
      adr: '745 GPM',
      mvps: 8
    },
    {
      id: 'p-ropzclutch',
      ign: 'ropzClutch',
      realName: 'Robin K.',
      team: 'Hyperion Clan',
      game: 'CS2',
      role: 'Lurker / Rifler',
      rating: 1.25,
      kd: '1.28',
      adr: '84.1',
      mvps: 6
    },
    {
      id: 'p-piosniper',
      ign: 'PioSniper',
      realName: 'Cha S.',
      team: 'Kestrel Squad',
      game: 'PUBG',
      role: 'IGL / Fragger',
      rating: 1.22,
      kd: '2.15',
      adr: '412 DMG',
      mvps: 5
    },
    {
      id: 'p-tekkzprime',
      ign: 'TekkzPrime',
      realName: 'Donovan H.',
      team: 'Apex Pitch FC',
      game: 'FIFA',
      role: '1v1 Striker',
      rating: 1.36,
      kd: '3.4 G/M',
      adr: '64% Poss',
      mvps: 10
    }
  ],

  matches: [
    {
      id: 'm-1',
      tournament: 'Stockholm CS2 Masters',
      game: 'CS2',
      teamA: 'NatusApex',
      tagA: 'NAPX',
      scoreA: 12,
      teamB: 'Hyperion Clan',
      tagB: 'HYP',
      scoreB: 10,
      status: 'Live',
      detail: 'Simulated Live • Map 3 (Mirage)'
    },
    {
      id: 'm-2',
      tournament: 'Seoul PUBG Showdown',
      game: 'PUBG',
      teamA: 'Kestrel Squad',
      tagA: 'KST',
      scoreA: 64,
      teamB: 'GenG Viper',
      tagB: 'GVP',
      scoreB: 58,
      status: 'Live',
      detail: 'Simulated Live • Match 11/18 (Erangel)'
    },
    {
      id: 'm-3',
      tournament: 'Tokyo Valorant Circuit',
      game: 'Valorant',
      teamA: 'Vanguard Sentinel',
      tagA: 'VGS',
      scoreA: 0,
      teamB: 'Paper Rex Nova',
      tagB: 'PRN',
      scoreB: 0,
      status: 'Upcoming',
      detail: 'Today • 18:00 UTC (BO3)'
    },
    {
      id: 'm-4',
      tournament: 'Riyadh Dota 2 Invitational',
      game: 'Dota 2',
      teamA: 'Azure Dragon',
      tagA: 'AZD',
      scoreA: 0,
      teamB: 'Gaimin Knights',
      tagB: 'GMK',
      scoreB: 0,
      status: 'Upcoming',
      detail: 'Tomorrow • 14:30 UTC (BO3)'
    },
    {
      id: 'm-5',
      tournament: 'London eWorld Cup Open',
      game: 'FIFA',
      teamA: 'Apex Pitch FC',
      tagA: 'APFC',
      scoreA: 0,
      teamB: 'Fnatic Striker',
      tagB: 'FNC',
      scoreB: 0,
      status: 'Upcoming',
      detail: 'Dec 13 • 16:00 UTC (2-Leg Agg)'
    }
  ],

  brackets: {
    CS2: {
      qf: [
        { id: 'qf1', team1: 'NatusApex', score1: 2, team2: 'G2 Cyber', score2: 0, winner: 'NatusApex' },
        { id: 'qf2', team1: 'Hyperion Clan', score1: 2, team2: 'VitalityX', score2: 1, winner: 'Hyperion Clan' },
        { id: 'qf3', team1: 'Spirit Core', score1: 2, team2: 'MOUZ Nova', score2: 0, winner: 'Spirit Core' },
        { id: 'qf4', team1: 'LiquidPulse', score1: 1, team2: 'Astralis V2', score2: 2, winner: 'Astralis V2' }
      ],
      sf: [
        { id: 'sf1', team1: 'NatusApex', score1: 1, team2: 'Hyperion Clan', score2: 0, winner: null },
        { id: 'sf2', team1: 'Spirit Core', score1: 0, team2: 'Astralis V2', score2: 0, winner: null }
      ],
      gf: [
        { id: 'gf1', team1: 'TBD', score1: 0, team2: 'TBD', score2: 0, winner: null }
      ]
    },
    Valorant: {
      qf: [
        { id: 'qf1', team1: 'Vanguard Sentinel', score1: 2, team2: 'Fnatic Prime', score2: 1, winner: 'Vanguard Sentinel' },
        { id: 'qf2', team1: 'Paper Rex Nova', score1: 2, team2: 'DRX Storm', score2: 0, winner: 'Paper Rex Nova' },
        { id: 'qf3', team1: 'LOUD Strikers', score1: 2, team2: 'NRG Flux', score2: 1, winner: 'LOUD Strikers' },
        { id: 'qf4', team1: 'EDG Sparks', score1: 0, team2: 'Heretics EU', score2: 2, winner: 'Heretics EU' }
      ],
      sf: [
        { id: 'sf1', team1: 'Vanguard Sentinel', score1: 0, team2: 'Paper Rex Nova', score2: 0, winner: null },
        { id: 'sf2', team1: 'LOUD Strikers', score1: 0, team2: 'Heretics EU', score2: 0, winner: null }
      ],
      gf: [
        { id: 'gf1', team1: 'TBD', score1: 0, team2: 'TBD', score2: 0, winner: null }
      ]
    },
    'Dota 2': {
      qf: [
        { id: 'qf1', team1: 'Azure Dragon', score1: 2, team2: 'OG Reborn', score2: 0, winner: 'Azure Dragon' },
        { id: 'qf2', team1: 'Gaimin Knights', score1: 2, team2: 'BetBoom V', score2: 1, winner: 'Gaimin Knights' },
        { id: 'qf3', team1: 'Falcons MENA', score1: 2, team2: 'Tundra Frost', score2: 0, winner: 'Falcons MENA' },
        { id: 'qf4', team1: 'Xtreme CN', score1: 1, team2: 'Liquid Dota', score2: 2, winner: 'Liquid Dota' }
      ],
      sf: [
        { id: 'sf1', team1: 'Azure Dragon', score1: 0, team2: 'Gaimin Knights', score2: 0, winner: null },
        { id: 'sf2', team1: 'Falcons MENA', score1: 0, team2: 'Liquid Dota', score2: 0, winner: null }
      ],
      gf: [
        { id: 'gf1', team1: 'TBD', score1: 0, team2: 'TBD', score2: 0, winner: null }
      ]
    },
    PUBG: {
      qf: [
        { id: 'qf1', team1: 'Kestrel Squad', score1: 88, team2: 'Soniqs NA', score2: 72, winner: 'Kestrel Squad' },
        { id: 'qf2', team1: 'GenG Viper', score1: 81, team2: 'Twisted Minds', score2: 79, winner: 'GenG Viper' },
        { id: 'qf3', team1: '17 Gaming', score1: 90, team2: 'FaZe PUBG', score2: 68, winner: '17 Gaming' },
        { id: 'qf4', team1: 'Danawa eSports', score1: 77, team2: 'CERBERUS', score2: 74, winner: 'Danawa eSports' }
      ],
      sf: [
        { id: 'sf1', team1: 'Kestrel Squad', score1: 0, team2: 'GenG Viper', score2: 0, winner: null },
        { id: 'sf2', team1: '17 Gaming', score1: 0, team2: 'Danawa eSports', score2: 0, winner: null }
      ],
      gf: [
        { id: 'gf1', team1: 'TBD', score1: 0, team2: 'TBD', score2: 0, winner: null }
      ]
    },
    FIFA: {
      qf: [
        { id: 'qf1', team1: 'Apex Pitch FC', score1: 4, team2: 'ManCity eSports', score2: 2, winner: 'Apex Pitch FC' },
        { id: 'qf2', team1: 'Fnatic Striker', score1: 3, team2: 'PSG Talon FC', score2: 1, winner: 'Fnatic Striker' },
        { id: 'qf3', team1: 'RBLZ Gaming', score1: 5, team2: 'Ajax eSports', score2: 3, winner: 'RBLZ Gaming' },
        { id: 'qf4', team1: 'Complexity FC', score1: 2, team2: 'Team Gullit', score2: 4, winner: 'Team Gullit' }
      ],
      sf: [
        { id: 'sf1', team1: 'Apex Pitch FC', score1: 0, team2: 'Fnatic Striker', score2: 0, winner: null },
        { id: 'sf2', team1: 'RBLZ Gaming', score1: 0, team2: 'Team Gullit', score2: 0, winner: null }
      ],
      gf: [
        { id: 'gf1', team1: 'TBD', score1: 0, team2: 'TBD', score2: 0, winner: null }
      ]
    }
  },

  news: [
    {
      id: 'n-1',
      game: 'CS2',
      title: 'NatusApex Claws Back on Mirage in Stockholm Semifinal Thriller',
      date: '2 hours ago',
      author: 'Marcus Vance',
      excerpt: 'Trailing 4-9 at the half, s1mpleX and NatusApex strung together eight straight CT rounds to seize momentum in our simulated Major bracket.',
      fullText: 'Stockholm — In a high-stakes semifinal clash at the Stockholm Counter-Strike Masters, NatusApex demonstrated elite mid-round adaptation. After Hyperion Clan dominated early T-side executes, NatusApex locked down connector and A-site rotations behind a 1.48 second-half rating from s1mpleX.'
    },
    {
      id: 'n-2',
      game: 'Valorant',
      title: 'Patch 11.08 Duelist Meta Shifts Ahead of Tokyo Champions Circuit',
      date: '6 hours ago',
      author: 'Elena Sato',
      excerpt: 'Coaches across APAC and Americas weigh in on double-controller compositions versus aggressive double-duelist dive setups.',
      fullText: 'Tokyo — With the Tokyo Valorant Champions Circuit approaching, analysts predict a resurgence in high-tempo entry compositions on Haven and Sunset. Vanguard Sentinel coach Kaplan_VAL noted that utility timing around choke points will decide the top four seeds.'
    },
    {
      id: 'n-3',
      game: 'Dota 2',
      title: 'Azure Dragon Locks Final Roster Ahead of Riyadh Titan Invitational',
      date: '1 day ago',
      author: 'Dmitri Orlov',
      excerpt: 'The reigning circuit leaders confirm zero roster changes entering the $400,000 LAN showdown in Riyadh.',
      fullText: 'Riyadh — Stability remains Azure Dragon’s deadliest weapon. Following back-to-back podium finishes, captain MiposhkaCap confirmed the squad is bootcamping in Europe before flying out for the Riyadh Dota 2 Titan Invitational.'
    }
  ]
};

// State Management
let appState = loadState();
let uiState = {
  selectedGame: 'ALL',
  selectedStatus: 'ALL',
  searchQuery: '',
  leaderboardTab: 'teams',
  sortField: 'points',
  sortAsc: false,
  selectedBracketGame: 'CS2'
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (err) {
    console.warn('LocalStorage read failed, using defaults.', err);
  }
  return structuredClone(DEFAULT_DATA);
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (err) {
    console.warn('LocalStorage write failed.', err);
  }
}

// Toast Feedback
function showToast(message) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3400);
}

// Animated Counter Statistics
function animateStats() {
  const counters = document.querySelectorAll('.stat-value');
  counters.forEach((counter) => {
    const target = Number(counter.dataset.target);
    const prefix = counter.dataset.prefix || '';
    const suffix = counter.dataset.suffix || '';
    const duration = 1400;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      counter.textContent = `${prefix}${current.toLocaleString()}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }
    requestAnimationFrame(update);
  });
}

// Hero Simulated Live Match Renderer
function renderHeroMatch() {
  const liveMatch = appState.matches.find((m) => m.game === 'CS2' && m.status === 'Live') || appState.matches[0];
  const container = document.getElementById('heroMatchup');
  const mapEl = document.getElementById('heroMatchMap');

  container.innerHTML = `
    <div>
      <div class="hero-team-logo">${liveMatch.tagA}</div>
      <div class="hero-team-name">${liveMatch.teamA}</div>
    </div>
    <div class="hero-score-box">${liveMatch.scoreA} : ${liveMatch.scoreB}</div>
    <div>
      <div class="hero-team-logo">${liveMatch.tagB}</div>
      <div class="hero-team-name">${liveMatch.teamB}</div>
    </div>
  `;
  mapEl.textContent = `${liveMatch.detail} • Round ${liveMatch.scoreA + liveMatch.scoreB}`;
}

function simulateLiveRound(singleCs2Only = false) {
  appState.matches.forEach((match) => {
    if (match.status !== 'Live') return;
    if (singleCs2Only && match.id !== 'm-1') return;

    if (match.game === 'PUBG') {
      match.scoreA += Math.floor(Math.random() * 6) + 1;
      match.scoreB += Math.floor(Math.random() * 6) + 1;
    } else {
      if (Math.random() > 0.48) {
        match.scoreA += 1;
      } else {
        match.scoreB += 1;
      }
      if (match.scoreA >= 16 || match.scoreB >= 16) {
        match.scoreA = 11;
        match.scoreB = 11;
      }
    }
  });

  saveState();
  renderHeroMatch();
  renderMatches();
  showToast('Simulated live match telemetry updated.');
}

// Render Tournaments
function renderTournaments() {
  const grid = document.getElementById('tournamentsGrid');
  const badge = document.getElementById('tournamentCountBadge');

  const filtered = appState.tournaments.filter((t) => {
    const matchesGame = uiState.selectedGame === 'ALL' || t.game === uiState.selectedGame;
    const matchesStatus = uiState.selectedStatus === 'ALL' || t.status === uiState.selectedStatus;
    const q = uiState.searchQuery.toLowerCase();
    const matchesQuery =
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.game.toLowerCase().includes(q) ||
      t.region.toLowerCase().includes(q);
    return matchesGame && matchesStatus && matchesQuery;
  });

  badge.textContent = `${filtered.length} Tournament${filtered.length === 1 ? '' : 's'}`;

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state">No tournaments match your active filters. Try clearing the search or selecting "All Games".</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((t) => {
      const statusClass =
        t.status === 'Live' ? 'badge-live' : t.status === 'Open' ? 'badge-open' : 'badge-upcoming';
      const statusLabel = t.status === 'Live' ? 'Simulated Live' : t.status;
      const isFull = t.slotsFilled >= t.slotsTotal;

      return `
        <article class="card">
          <div>
            <div class="card-top">
              <span class="badge badge-game">${t.game}</span>
              <span class="badge ${statusClass}">${statusLabel}</span>
            </div>
            <h3 class="card-title">${t.title}</h3>
            <p class="section-desc">${t.format}</p>
            <div class="card-meta">
              <div>
                <span class="meta-label">Prize Pool</span>
                <span class="meta-val">${t.prizePool}</span>
              </div>
              <div>
                <span class="meta-label">Registered Slots</span>
                <span class="meta-val">${t.slotsFilled} / ${t.slotsTotal} Teams</span>
              </div>
              <div>
                <span class="meta-label">Schedule</span>
                <span class="meta-val">${t.date}</span>
              </div>
              <div>
                <span class="meta-label">Location</span>
                <span class="meta-val">${t.region}</span>
              </div>
            </div>
          </div>
          <div class="card-actions">
            <button class="btn btn-sm btn-secondary" onclick="viewBracketForGame('${t.game}')">View Bracket</button>
            <button class="btn btn-sm ${isFull ? 'btn-outline' : 'btn-primary'}" onclick="openRegistrationModal('${t.id}')" ${isFull ? 'disabled' : ''}>
              ${isFull ? 'Roster Full' : 'Register Team'}
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

// Render Matches
function renderMatches() {
  const list = document.getElementById('matchesList');
  const filtered = appState.matches.filter((m) => {
    const matchesGame = uiState.selectedGame === 'ALL' || m.game === uiState.selectedGame;
    const matchesStatus = uiState.selectedStatus === 'ALL' || m.status === uiState.selectedStatus;
    const q = uiState.searchQuery.toLowerCase();
    const matchesQuery =
      !q ||
      m.teamA.toLowerCase().includes(q) ||
      m.teamB.toLowerCase().includes(q) ||
      m.tournament.toLowerCase().includes(q);
    return matchesGame && matchesStatus && matchesQuery;
  });

  if (!filtered.length) {
    list.innerHTML = `<div class="empty-state">No scheduled or simulated live matches match your filter criteria.</div>`;
    return;
  }

  list.innerHTML = filtered
    .map((m) => {
      const isLive = m.status === 'Live';
      return `
        <div class="match-row ${isLive ? 'is-live' : ''}">
          <div class="match-info">
            <span class="badge ${isLive ? 'badge-live' : 'badge-upcoming'}" style="width:fit-content;">
              ${isLive ? 'SIMULATED LIVE' : m.game}
            </span>
            <span class="match-tourney">${m.tournament}</span>
          </div>

          <div class="match-team left">
            <span>${m.teamA}</span>
            <span class="team-chip">${m.tagA}</span>
          </div>

          <div class="match-score">${isLive ? `${m.scoreA} : ${m.scoreB}` : 'VS'}</div>

          <div class="match-team">
            <span class="team-chip">${m.tagB}</span>
            <span>${m.teamB}</span>
          </div>

          <div class="match-status-col">${m.detail}</div>
        </div>
      `;
    })
    .join('');
}

// Interactive Bracket Engine
function renderBracket() {
  const container = document.getElementById('bracketContainer');
  const game = uiState.selectedBracketGame;
  const b = appState.brackets[game];

  const renderMatchCard = (roundKey, match, index) => {
    const t1Win = match.winner === match.team1 && match.team1 !== 'TBD';
    const t2Win = match.winner === match.team2 && match.team2 !== 'TBD';
    const t1Tbd = match.team1 === 'TBD';
    const t2Tbd = match.team2 === 'TBD';

    return `
      <div class="bracket-match">
        <div class="bracket-slot ${t1Win ? 'winner' : ''} ${t1Tbd ? 'tbd' : ''}"
             onclick="advanceBracketTeam('${game}', '${roundKey}', ${index}, 1)">
          <span>${match.team1}</span>
          <strong>${t1Tbd ? '-' : match.score1}</strong>
        </div>
        <div class="bracket-slot ${t2Win ? 'winner' : ''} ${t2Tbd ? 'tbd' : ''}"
             onclick="advanceBracketTeam('${game}', '${roundKey}', ${index}, 2)">
          <span>${match.team2}</span>
          <strong>${t2Tbd ? '-' : match.score2}</strong>
        </div>
      </div>
    `;
  };

  container.innerHTML = `
    <div class="bracket-grid">
      <div>
        <div class="bracket-round-title">Quarterfinals (Simulated)</div>
        <div class="bracket-matches">
          ${b.qf.map((m, idx) => renderMatchCard('qf', m, idx)).join('')}
        </div>
      </div>
      <div>
        <div class="bracket-round-title">Semifinals (Click to Advance)</div>
        <div class="bracket-matches">
          ${b.sf.map((m, idx) => renderMatchCard('sf', m, idx)).join('')}
        </div>
      </div>
      <div>
        <div class="bracket-round-title">Grand Final</div>
        <div class="bracket-matches">
          ${b.gf.map((m, idx) => renderMatchCard('gf', m, idx)).join('')}
        </div>
      </div>
    </div>
  `;
}

window.advanceBracketTeam = function (game, roundKey, matchIndex, slotNum) {
  const b = appState.brackets[game];
  const match = b[roundKey][matchIndex];
  const chosenTeam = slotNum === 1 ? match.team1 : match.team2;

  if (!chosenTeam || chosenTeam === 'TBD') return;

  match.winner = chosenTeam;
  if (slotNum === 1) {
    match.score1 = Math.max(match.score1 + 1, 2);
  } else {
    match.score2 = Math.max(match.score2 + 1, 2);
  }

  // Propagate to next round
  if (roundKey === 'qf') {
    const sfIndex = Math.floor(matchIndex / 2);
    const sfSlot = matchIndex % 2 === 0 ? 'team1' : 'team2';
    b.sf[sfIndex][sfSlot] = chosenTeam;
    b.sf[sfIndex].winner = null;
    b.gf[0].team1 = b.sf[0].winner || 'TBD';
    b.gf[0].team2 = b.sf[1].winner || 'TBD';
    b.gf[0].winner = null;
  } else if (roundKey === 'sf') {
    const gfSlot = matchIndex === 0 ? 'team1' : 'team2';
    b.gf[0][gfSlot] = chosenTeam;
    b.gf[0].winner = null;
  } else if (roundKey === 'gf') {
    showToast(`🏆 ${chosenTeam} crowned simulated ${game} Champion!`);
  }

  saveState();
  renderBracket();
};

window.viewBracketForGame = function (game) {
  uiState.selectedBracketGame = game;
  document.getElementById('bracketGameSelect').value = game;
  renderBracket();
  document.getElementById('brackets').scrollIntoView({ behavior: 'smooth' });
};

// Leaderboard & Rankings
function renderLeaderboard() {
  const container = document.getElementById('leaderboardContainer');
  const q = uiState.searchQuery.toLowerCase();

  if (uiState.leaderboardTab === 'teams') {
    let list = appState.teams.filter((t) => {
      const matchesGame = uiState.selectedGame === 'ALL' || t.game === uiState.selectedGame;
      const matchesQuery = !q || t.name.toLowerCase().includes(q) || t.tag.toLowerCase().includes(q);
      return matchesGame && matchesQuery;
    });

    list.sort((a, b) => {
      const valA = a[uiState.sortField] ?? a.points;
      const valB = b[uiState.sortField] ?? b.points;
      return uiState.sortAsc ? valA - valB : valB - valA;
    });

    container.innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Team</th>
            <th>Discipline</th>
            <th>Region</th>
            <th onclick="toggleSort('points')">Circuit Points ⇅</th>
            <th onclick="toggleSort('winRate')">Win Rate ⇅</th>
            <th>2026 Earnings</th>
          </tr>
        </thead>
        <tbody>
          ${list
            .map(
              (t, idx) => `
            <tr>
              <td class="rank-num">#${idx + 1}</td>
              <td>
                <span class="clickable-link" onclick="openTeamProfile('${t.id}')">[${t.tag}] ${t.name}</span>
              </td>
              <td><span class="badge badge-game">${t.game}</span></td>
              <td>${t.region}</td>
              <td><strong>${t.points.toLocaleString()} pts</strong></td>
              <td>${t.winRate}%</td>
              <td>${t.earnings}</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
    `;
  } else {
    let list = appState.players.filter((p) => {
      const matchesGame = uiState.selectedGame === 'ALL' || p.game === uiState.selectedGame;
      const matchesQuery = !q || p.ign.toLowerCase().includes(q) || p.team.toLowerCase().includes(q);
      return matchesGame && matchesQuery;
    });

    list.sort((a, b) => (uiState.sortAsc ? a.rating - b.rating : b.rating - a.rating));

    container.innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Player IGN</th>
            <th>Team</th>
            <th>Game</th>
            <th>Role</th>
            <th onclick="toggleSort('rating')">Impact Rating ⇅</th>
            <th>Key Stat</th>
            <th>MVPs</th>
          </tr>
        </thead>
        <tbody>
          ${list
            .map(
              (p, idx) => `
            <tr>
              <td class="rank-num">#${idx + 1}</td>
              <td><span class="clickable-link" onclick="openPlayerProfile('${p.id}')">${p.ign}</span></td>
              <td>${p.team}</td>
              <td><span class="badge badge-game">${p.game}</span></td>
              <td>${p.role}</td>
              <td><strong>${p.rating.toFixed(2)}</strong></td>
              <td>${p.kd} (${p.adr})</td>
              <td>${p.mvps}</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
    `;
  }
}

window.toggleSort = function (field) {
  if (uiState.sortField === field) {
    uiState.sortAsc = !uiState.sortAsc;
  } else {
    uiState.sortField = field;
    uiState.sortAsc = false;
  }
  renderLeaderboard();
};

// Render Teams & Players Directory
function renderTeams() {
  const grid = document.getElementById('teamsGrid');
  const q = uiState.searchQuery.toLowerCase();

  const filtered = appState.teams.filter((t) => {
    const matchesGame = uiState.selectedGame === 'ALL' || t.game === uiState.selectedGame;
    const matchesQuery =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.tag.toLowerCase().includes(q) ||
      t.roster.some((r) => r.toLowerCase().includes(q));
    return matchesGame && matchesQuery;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state">No teams or players matched your filter.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (t) => `
      <div class="card">
        <div>
          <div class="card-top">
            <span class="badge badge-game">${t.game}</span>
            <span class="rank-num">World #${t.rank}</span>
          </div>
          <h3 class="card-title">[${t.tag}] ${t.name}</h3>
          <p class="section-desc">Region: ${t.region} • Win Rate: ${t.winRate}%</p>
          <div class="roster-tags">
            ${t.roster
              .map(
                (ign) => `
              <button class="player-pill" onclick="openPlayerByIgn('${ign}', '${t.id}')">${ign}</button>
            `
              )
              .join('')}
          </div>
        </div>
        <div class="card-actions">
          <button class="btn btn-sm btn-secondary" onclick="openTeamProfile('${t.id}')">Inspect Team Profile</button>
        </div>
      </div>
    `
    )
    .join('');
}

// Render News
function renderNews() {
  const grid = document.getElementById('newsGrid');
  const filtered = appState.news.filter(
    (n) => uiState.selectedGame === 'ALL' || n.game === uiState.selectedGame
  );

  grid.innerHTML = filtered
    .map(
      (n) => `
      <article class="card">
        <div>
          <div class="card-top">
            <span class="news-category">${n.game} BRIEFING</span>
            <span class="meta-label">${n.date}</span>
          </div>
          <h3 class="card-title">${n.title}</h3>
          <p class="news-excerpt">${n.excerpt}</p>
        </div>
        <div>
          <div class="news-footer">
            <span>By ${n.author}</span>
            <button class="btn btn-sm btn-outline" onclick="openNewsModal('${n.id}')">Read Report</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

// Modals: Team Profile, Player Profile, News Article, Registration
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

window.openTeamProfile = function (teamId) {
  const team = appState.teams.find((t) => t.id === teamId);
  if (!team) return;

  document.getElementById('detailModalTitle').textContent = `TEAM PROFILE • ${team.name.toUpperCase()}`;
  document.getElementById('detailModalBody').innerHTML = `
    <div class="profile-banner">
      <div class="profile-avatar">${team.tag}</div>
      <div>
        <span class="badge badge-game">${team.game}</span>
        <h2 style="margin-top:6px;">${team.name}</h2>
        <p class="section-desc">Region: ${team.region} • Head Coach: ${team.coach}</p>
      </div>
    </div>
    <div class="profile-stats-grid">
      <div class="profile-stat-box">
        <span class="meta-label">Global Rank</span>
        <strong class="rank-num">#${team.rank}</strong>
      </div>
      <div class="profile-stat-box">
        <span class="meta-label">Circuit Points</span>
        <strong>${team.points.toLocaleString()}</strong>
      </div>
      <div class="profile-stat-box">
        <span class="meta-label">2026 Winnings</span>
        <strong>${team.earnings}</strong>
      </div>
    </div>
    <h4 style="margin: 14px 0 8px;">Active Starting Roster</h4>
    <div class="roster-tags">
      ${team.roster
        .map(
          (ign) =>
            `<button class="player-pill" onclick="openPlayerByIgn('${ign}', '${team.id}')">⚡ ${ign}</button>`
        )
        .join('')}
    </div>
  `;
  openModal('detailModal');
};

window.openPlayerProfile = function (playerId) {
  const p = appState.players.find((item) => item.id === playerId);
  if (!p) return;

  document.getElementById('detailModalTitle').textContent = `PLAYER DOSSIER • ${p.ign.toUpperCase()}`;
  document.getElementById('detailModalBody').innerHTML = `
    <div class="profile-banner">
      <div class="profile-avatar">${p.ign.slice(0, 3).toUpperCase()}</div>
      <div>
        <span class="badge badge-game">${p.game} • ${p.role}</span>
        <h2 style="margin-top:6px;">${p.ign} <span style="font-size:0.9rem;color:var(--text-secondary);">(${p.realName})</span></h2>
        <p class="section-desc">Current Organization: <strong>${p.team}</strong></p>
      </div>
    </div>
    <div class="profile-stats-grid">
      <div class="profile-stat-box">
        <span class="meta-label">Arena Rating</span>
        <strong class="rank-num">${p.rating.toFixed(2)}</strong>
      </div>
      <div class="profile-stat-box">
        <span class="meta-label">K/D / Efficiency</span>
        <strong>${p.kd}</strong>
      </div>
      <div class="profile-stat-box">
        <span class="meta-label">Tournament MVPs</span>
        <strong>${p.mvps}</strong>
      </div>
    </div>
    <p class="section-desc">Average Output Metric: <strong>${p.adr}</strong> across 2026 official circuit maps.</p>
  `;
  openModal('detailModal');
};

window.openPlayerByIgn = function (ign, teamId) {
  const existing = appState.players.find((p) => p.ign.toLowerCase() === ign.toLowerCase());
  if (existing) {
    openPlayerProfile(existing.id);
    return;
  }
  const team = appState.teams.find((t) => t.id === teamId);
  document.getElementById('detailModalTitle').textContent = `PLAYER DOSSIER • ${ign.toUpperCase()}`;
  document.getElementById('detailModalBody').innerHTML = `
    <div class="profile-banner">
      <div class="profile-avatar">${ign.slice(0, 3).toUpperCase()}</div>
      <div>
        <span class="badge badge-game">${team ? team.game : 'PRO'} • Active Starter</span>
        <h2 style="margin-top:6px;">${ign}</h2>
        <p class="section-desc">Organization: <strong>${team ? team.name : 'Verified Squad'}</strong></p>
      </div>
    </div>
    <div class="profile-stats-grid">
      <div class="profile-stat-box">
        <span class="meta-label">Arena Rating</span>
        <strong class="rank-num">1.18</strong>
      </div>
      <div class="profile-stat-box">
        <span class="meta-label">Win Contribution</span>
        <strong>72.4%</strong>
      </div>
      <div class="profile-stat-box">
        <span class="meta-label">Circuit Status</span>
        <strong>Verified Pro</strong>
      </div>
    </div>
  `;
  openModal('detailModal');
};

window.openNewsModal = function (newsId) {
  const article = appState.news.find((n) => n.id === newsId);
  if (!article) return;

  document.getElementById('detailModalTitle').textContent = `ARENA WIRE • ${article.game}`;
  document.getElementById('detailModalBody').innerHTML = `
    <span class="news-category">${article.game} • ${article.date}</span>
    <h2 style="margin: 10px 0;">${article.title}</h2>
    <p class="section-desc" style="margin-bottom: 16px;">By ${article.author}</p>
    <p style="line-height: 1.75; color: var(--text-primary);">${article.fullText}</p>
  `;
  openModal('detailModal');
};

window.openRegistrationModal = function (preselectTournamentId = null) {
  const select = document.getElementById('regTournament');
  const openTourneys = appState.tournaments.filter((t) => t.slotsFilled < t.slotsTotal);

  select.innerHTML = openTourneys
    .map((t) => `<option value="${t.id}">[${t.game}] ${t.title} (${t.slotsFilled}/${t.slotsTotal})</option>`)
    .join('');

  if (preselectTournamentId) {
    select.value = preselectTournamentId;
  }
  openModal('registerModal');
};

// Handle Registration Submit (Persists to LocalStorage)
function handleRegistrationSubmit(e) {
  e.preventDefault();
  const tourneyId = document.getElementById('regTournament').value;
  const teamName = document.getElementById('regTeamName').value.trim();
  const teamTag = document.getElementById('regTeamTag').value.trim().toUpperCase();
  const region = document.getElementById('regRegion').value;
  const captain = document.getElementById('regCaptain').value.trim();
  const rosterRaw = document.getElementById('regRoster').value;

  const tourney = appState.tournaments.find((t) => t.id === tourneyId);
  if (!tourney) return;

  if (tourney.slotsFilled < tourney.slotsTotal) {
    tourney.slotsFilled += 1;
  }

  const rosterList = rosterRaw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (!rosterList.includes(captain)) {
    rosterList.unshift(captain);
  }

  const newTeam = {
    id: `team-${Date.now()}`,
    name: teamName,
    tag: teamTag,
    game: tourney.game,
    region,
    rank: appState.teams.length + 1,
    points: 1200,
    winRate: 50,
    earnings: '$0',
    coach: `${captain} (Player-Coach)`,
    roster: rosterList
  };

  appState.teams.push(newTeam);
  saveState();

  closeModal('registerModal');
  e.target.reset();
  renderAll();
  showToast(`✅ Registered [${teamTag}] ${teamName} into ${tourney.title}!`);
}

function renderAll() {
  renderHeroMatch();
  renderTournaments();
  renderMatches();
  renderBracket();
  renderLeaderboard();
  renderTeams();
  renderNews();
}

// Event Listeners Initialization
document.addEventListener('DOMContentLoaded', () => {
  animateStats();
  renderAll();

  // Game Pills
  document.getElementById('gameFilterPills').addEventListener('click', (e) => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    document.querySelectorAll('#gameFilterPills .pill').forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    uiState.selectedGame = pill.dataset.game;
    renderAll();
  });

  // Footer Quick Game Links
  document.querySelectorAll('[data-quick-game]').forEach((link) => {
    link.addEventListener('click', () => {
      const game = link.dataset.quickGame;
      uiState.selectedGame = game;
      document.querySelectorAll('#gameFilterPills .pill').forEach((p) => {
        p.classList.toggle('active', p.dataset.game === game);
      });
      renderAll();
    });
  });

  // Search Input & Status Select
  document.getElementById('globalSearchInput').addEventListener('input', (e) => {
    uiState.searchQuery = e.target.value;
    renderTournaments();
    renderMatches();
    renderLeaderboard();
    renderTeams();
  });

  document.getElementById('statusFilterSelect').addEventListener('change', (e) => {
    uiState.selectedStatus = e.target.value;
    renderTournaments();
    renderMatches();
  });

  // Bracket Game Selector & Reset
  document.getElementById('bracketGameSelect').addEventListener('change', (e) => {
    uiState.selectedBracketGame = e.target.value;
    renderBracket();
  });

  document.getElementById('resetBracketBtn').addEventListener('click', () => {
    const g = uiState.selectedBracketGame;
    appState.brackets[g] = structuredClone(DEFAULT_DATA.brackets[g]);
    saveState();
    renderBracket();
    showToast(`Reset ${g} playoff bracket to default state.`);
  });

  // Leaderboard Tabs
  document.getElementById('leaderboardTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    document.querySelectorAll('#leaderboardTabs .tab-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    uiState.leaderboardTab = btn.dataset.tab;
    renderLeaderboard();
  });

  // Simulated Live Score Controls
  document.getElementById('simulateTickBtn').addEventListener('click', () => simulateLiveRound(true));
  document.getElementById('advanceAllLiveBtn').addEventListener('click', () => simulateLiveRound(false));

  // Registration Modals
  document.getElementById('openRegisterGlobalBtn').addEventListener('click', () => openRegistrationModal());
  document.getElementById('heroRegisterBtn').addEventListener('click', () => openRegistrationModal());
  document.getElementById('registrationForm').addEventListener('submit', handleRegistrationSubmit);

  // Close Modals
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  // Reset LocalStorage Demo Data
  document.getElementById('resetDemoBtn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    appState = structuredClone(DEFAULT_DATA);
    saveState();
    renderAll();
    showToast('All demo data and LocalStorage state restored to defaults.');
  });

  // Mobile Menu Toggle
  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });

  // Active Navigation Highlighting
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.nav-link').forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
      document.getElementById('navLinks').classList.remove('open');
    });
  });
});