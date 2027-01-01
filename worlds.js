/* شاشات العوالم: رسم النماذج المعتمدة نفسه، والقطع الحية في نفس الإحداثيات (390×844). */
window.MK = (() => {
  const A = window.WORLD_ART || {};
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const T = (x, y, size, fill, text, anchor = 'middle', weight = 700, family = 'Amiri, serif') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${family}" font-weight="${weight}" font-size="${size}" fill="${fill}">${esc(text)}</text>`;
  const G = (inner, attrs = '') => `<g ${attrs}>${inner}</g>`;
  const hit = (inner, action, index, label) =>
    `<g class="hit" data-do="${action}"${index == null ? '' : ` data-index="${index}"`} tabindex="0" role="button" aria-label="${esc(label || '')}">${inner}</g>`;
  const AW = window.WORLD_ART_WIDE || {};
  const scene = (room, extra, st) => (((st && st.wide) ? AW[room] : A[room]) || A[room] || '').replace('</svg>', extra + '</svg>');
  /* رأس العالم كما في الموكاب المعتمد: شريط تنقّل، ثم العنوان والنبرة،
     ثم سطر الوقت والنقطة والدور — كلها داخل لوحة 390×844 نفسها. */
  const META = {
    workshop:{nav:'تركيب الجمل',kick:'العالم الأول',name:'ورشة الحكايات',motto:'هنا تُرتَّب الكلمات حتى تصبح جملة كاملة.',win:'طُبعت الورقة ونُشرت على الحبل لتجفّ.',order:'w|g|p',plaque:true},
    garden:{nav:'رتّب الحروف',kick:'العالم الثاني',name:'بستان الحروف',motto:'حروف مبعثرة، ورتّبها لتعود الكلمة.',win:'اكتملت الكلمة، فأزهر الطريق كله.',order:'wpGg',sign:true},
    sky:{nav:'التقط الحروف',kick:'العالم الثالث',name:'سماء الحروف',motto:'حروف تلمع في السماء، واختر الصحيح منها.',win:'اكتملت الكلمة، فصعد المنطاد فوق السحاب.',order:'w|p|g'},
    cards:{nav:'لعبة الذاكرة',kick:'العالم الرابع',name:'مكتبة الحكايات',motto:'اقلب البطاقات واعثر على الزوج المتطابق.',win:'كل زوج متطابق أشعل فانوسًا فوق الطاولة.',order:'w|p|g'},
    meanings:{nav:'مسابقة المرادفات',kick:'العالم الخامس',name:'ميزان المعاني',motto:'كلمتان بمعنى واحد، اعرفها من أول نظرة.',win:'اعتدل الميزان، والكلمة عرفت معناها.',order:'w|p|g'},
    clock:{nav:'مسابقة أسرع قراءة',kick:'العالم السادس',name:'برج الساعة',motto:'اقرأ بصوت واضح، والوقت يمشي معك.',win:'انتهت القراءة، وسُجّل الوقت.',order:'w|p|g'}
  };
  const num = v => String(v == null ? 0 : v);
  const BACKSVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>';
  const HOMESVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11 12 4l8 7v9H4z"/></svg>';
  const navBar = label => `<div class="nav"><a class="navlink" href="#interactive" data-do="exit-game" data-href="#interactive" aria-label="رجوع">${BACKSVG}</a><span class="navlabel">${esc(label)}</span><a class="navlink" href="#home" data-do="exit-game" data-href="#home" aria-label="الرئيسية">${HOMESVG}</a></div>`;
  const hudBlock = (m, st) => {
    const tok = {
      w: `<span class="t">الوقت <b>${num(st.remaining)} ث</b></span>`,
      p: `<span><b>${num(st.points)}</b> نقطة</span>`,
      g: `<span>${esc(st.team || '')}</span>`,
      G: '<span class="grow"></span>'
    };
    const parts = String(m.order).split('|').map(seg => seg.split('').map(c => tok[c] || '').join(''));
    return `<div class="hud">${parts.join('<i></i>')}</div>`;
  };
  const titleBlock = (m, st, cls) => `<div class="${cls}"><p class="kick">${esc(m.kick)}</p><h1>${esc(m.name)}</h1><p class="motto">${esc(st.solved ? m.win : m.motto)}</p></div>`;
  const headerFor = (room, st) => {
    const m = META[room]; if (!m) return '';
    if (m.sign) return navBar(m.nav) + hudBlock(m, st) + `<div class="signwrap">${titleBlock(m, st, 'sign')}</div>`;
    return navBar(m.nav) + titleBlock(m, st, 'head') + hudBlock(m, st) + (m.plaque ? `<div class="plaque">الجولة ${num(st.round)} من ${num(st.rounds)}</div>` : '');
  };
  const bonus = st => st.solved ? `<span class="bonus">+${num(st.points)} نقاط</span>` : '';
  const ribbon = (st, cls, text) => st.solved ? `<div class="${cls}">${esc(text)}</div>` : '';
  const wrap = (room, svgInner, chrome, st) =>
    `<div class="phone ${room === 'workshop' ? 'w1' : room === 'garden' ? 'w2' : room === 'sky' ? 'w3' : room === 'cards' ? 'w4' : room === 'meanings' ? 'w5' : 'w6'}" data-wide="${st && st.wide ? '1' : '0'}" data-state="${st && st.solved ? 'win' : 'play'}">
       <div class="scene">${scene(room, svgInner, st)}</div>${headerFor(room, st || {})}${chrome || ''}</div>`;

  /* ============ 1) ورشة الحكايات: الكلمات على مسطرة الطبع ============ */
  function workshop(rd, st) {
    const WIDE = !!st.wide, cx = WIDE ? 720 : 195, avail = WIDE ? 1140 : 280, bedY = 382;
    const words = rd.answer, placed = [...rd.fixed, ...rd.selected].map(i => words[i]);
    const n = words.length;
    let widths = words.map(w => Math.max(38, Math.min(WIDE ? 150 : 96, 18 + (WIDE ? 13 : 9.6) * String(w).length)));
    let tot = widths.reduce((a, b) => a + b, 0);
    if (tot + 8 * (n - 1) > avail) { const k = (avail - 8 * (n - 1)) / Math.max(1, tot); widths = widths.map(w => Math.max(32, Math.round(w * k))); tot = widths.reduce((a, b) => a + b, 0); }
    const gap = WIDE ? Math.max(10, Math.min(190, (avail - tot) / Math.max(1, n - 1))) : 8;
    const totalW = tot + gap * (n - 1);
    let x = cx + totalW / 2, slots = '';
    words.forEach((w, i) => {
      const wd = widths[i], filled = placed[i] != null;
      slots += filled
        ? `<rect x="${x - wd}" y="${bedY}" width="${wd}" height="46" rx="6" fill="url(#w1type)"/><rect x="${x - wd}" y="${bedY}" width="${wd}" height="4" rx="2" fill="#FFFCF2"/><rect x="${x - wd}" y="${bedY + 38}" width="${wd}" height="8" rx="3" fill="#C9B490"/>`
        : `<rect x="${x - wd}" y="${bedY + 2}" width="${wd}" height="44" rx="6" fill="#0A1217" opacity=".5"/><rect x="${x - wd}" y="${bedY + 2}" width="${wd}" height="44" rx="6" fill="none" stroke="#4E6470" stroke-width="1.4" stroke-dasharray="4 4"/>`;
      slots += T(x - wd / 2, bedY + 32, WIDE ? 20 : 17, filled ? '#3A2A12' : 'rgba(200,214,222,.30)', filled ? placed[i] : '·');
      x -= wd + gap;
    });
    const used = new Set([...rd.fixed, ...rd.selected]);
    const pool = rd.pool.filter(i => !used.has(i));
    const perRow = WIDE ? 6 : (pool.length <= 3 ? Math.max(1, pool.length) : 3);
    let tray = '';
    pool.forEach((i, k) => {
      const row = Math.floor(k / perRow), inRow = Math.min(perRow, pool.length - row * perRow);
      const wd = Math.min(WIDE ? 190 : 150, Math.round((WIDE ? 1120 : 268) / inRow) - (WIDE ? 14 : 10));
      const rightEdge = WIDE ? 1300 : 335;
      const cxk = rightEdge - (k % perRow) * (wd + (WIDE ? 20 : 10)) - wd / 2;
      const cy = 514 + row * (WIDE ? 58 : 46);
      const blk = `<rect x="${cxk - wd / 2}" y="${cy}" width="${wd}" height="44" rx="5" fill="url(#w1type)"/><rect x="${cxk - wd / 2}" y="${cy}" width="${wd}" height="4" rx="2" fill="#FFFCF2"/><rect x="${cxk - wd / 2}" y="${cy + 36}" width="${wd}" height="8" rx="3" fill="#C9B490"/>${T(cxk, cy + 30, WIDE ? 18 : 15, '#3A2A12', words[i])}`;
      tray += hit(blk, 'pick', i, words[i]);
    });
    const chrome = `<div class="lever${st.solved ? ' down' : ''} hit" data-do="check-order" role="button" tabindex="0" aria-label="اسحب المقبض للتحقق"><span class="glow"></span><span class="ring"></span><span class="rod"></span><span class="ball"></span><span class="bolt"></span></div>
      <div class="casecap"><span>صندوق الحروف</span><b>${esc(st.counter || '')}</b></div>
      ${st.feedback ? `<p class="hintline">${esc(st.feedback)}</p>` : ''}`;
    const sentence = rd.answer.join(' ');
    let l1 = sentence, l2 = '';
    if (sentence.length > 22) { const mid = Math.ceil(rd.answer.length / 2); l1 = rd.answer.slice(0, mid).join(' '); l2 = rd.answer.slice(mid).join(' '); }
    const win = st.solved
      ? `<g transform="translate(${WIDE ? 525 : 0} 0)">` + T(236, l2 ? 742 : 754, 12.5, '#1A262E', l1) + (l2 ? T(236, 759, 12.5, '#1A262E', l2) : '')
        + '<g transform="rotate(-8 262 780)"><rect x="236" y="770" width="52" height="19" rx="3" fill="none" stroke="#D2704A" stroke-width="1.5"/></g>'
        + T(262, 784, 9, '#D2704A', 'أحسنتم', 'middle', 800, 'Cairo, sans-serif') + '</g>'
      : '';
    return wrap('workshop', slots + tray + win, chrome + bonus(st), st);
  }

  /* ============ 2) بستان الحروف: الكلمة في حفر الطريق ============ */
  function garden(rd, st) {
    const WIDE = !!st.wide, cx = WIDE ? 720 : 195, span = WIDE ? 800 : 288;
    const letters = Array.isArray(rd.answer) ? rd.answer : [...String(rd.answer)], placed = [...rd.fixed, ...rd.selected].map(i => letters[i]);
    const gn = Math.max(1, letters.length), gstep = span / gn, gW = Math.min(WIDE ? 64 : 46, Math.round(gstep) - 8);
    const xs = Array.from({ length: gn }, (_, i) => Math.round(cx + span / 2 - gstep * (i + 1) + (gstep - gW) / 2));
    let slots = '';
    letters.forEach((ch, i) => {
      const sx = xs[i], filled = placed[i] != null;
      slots += filled
        ? `<rect x="${sx}" y="430" width="${gW}" height="58" rx="6" fill="url(#w2stone)"${(rd.blanks || []).includes(i) ? ' stroke="#8FBF74" stroke-width="1.8"' : ''}/><rect x="${sx}" y="430" width="${gW}" height="3" rx="1.5" fill="#FFFDF6"/>${T(sx + gW / 2, 469, Math.min(WIDE ? 26 : 22, Math.round(gW / 2)), '#20301C', ch)}`
        : `<rect x="${sx}" y="434" width="${gW}" height="54" rx="6" fill="#A8895E"/><rect x="${sx}" y="434" width="${gW}" height="54" rx="6" fill="none" stroke="#8F7148" stroke-width="1.4" stroke-dasharray="4 4"/>${T(sx + gW / 2, 470, 20, 'rgba(60,44,26,.45)', '·')}`;
    });
    const used = new Set([...rd.fixed, ...rd.selected]);
    const pool = rd.pool.filter(i => !used.has(i));
    const perRow = WIDE ? 8 : (pool.length <= 4 ? Math.max(1, pool.length) : 5);
    let tiles = '';
    pool.forEach((pi, k) => {
      const row = Math.floor(k / perRow), inRow = Math.min(perRow, pool.length - row * perRow);
      const wd = Math.min(WIDE ? 78 : 64, Math.round((WIDE ? 800 : 268) / inRow) - 8);
      const rightEdge = WIDE ? 1120 : 335;
      const cxk = rightEdge - (k % perRow) * (wd + 8) - wd / 2;
      const cy = 552 + row * (WIDE ? 68 : 62);
      const ch = letters[pi];
      const card = `<rect x="${cxk - wd / 2}" y="${cy}" width="${wd}" height="56" rx="7" fill="#FFFDF4" stroke="#C9D3B6" stroke-width="1.6"/>${T(cxk, cy + 37, WIDE ? 26 : 24, '#1E3A22', ch)}`;
      tiles += hit(card, 'pick', pi, ch);
    });
    const line = st.feedback || (st.solved ? 'اكتملت الكلمة، فأزهر الطريق كله.' : 'رتّب الحروف في حفر الطريق، ثم اضغط «تحقّق».');
    const chrome = `${rd.entry.clue ? `<div class="clue"><small>سؤال الجولة</small><p>${esc(rd.entry.clue)}</p></div>` : ''}
      <p class="hintline">${esc(line)}</p>${ribbon(st, 'ribbon', 'أحسنتم')}${bonus(st)}`;
    return wrap('garden', slots + tiles, chrome, st);
  }

  /* ============ 3) سماء الحروف: الحروف في شريط المنطاد ============ */
  function sky(rd, st) {
    const WIDE = !!st.wide, shift = WIDE ? 525 : 0;
    const letters = Array.isArray(rd.answer) ? rd.answer : [...String(rd.answer)];
    const n = Math.max(1, letters.length);
    /* شبكة الموكاب: خمس خانات على الشريط بمراكز 305 249 193 137 81 */
    const GRID = [305, 249, 193, 137, 81];
    const slotW = 48;
    const xs = Array.from({ length: n }, (_, i) => {
      if (n === 1) return GRID[2];
      if (n <= 3) return GRID[Math.round((i * (GRID.length - 1)) / (n - 1))];
      return GRID[i] != null ? GRID[i] : 305 - 56 * i;
    });
    let slots = `<g transform="translate(${shift} 0)">`;
    letters.forEach((ch, i) => {
      const missing = (rd.blanks || []).includes(i) && !rd.revealed.has(i);
      const cx = xs[i];
      slots += `<rect x="${cx - slotW / 2}" y="322" width="${slotW}" height="52" rx="7" fill="${missing ? 'rgba(27,74,90,.10)' : '#FFFDF6'}" stroke="rgba(27,74,90,.28)" stroke-width="1.2"/>`;
      slots += T(cx, 358, Math.min(22, Math.round(slotW / 2.2)), '#12333F', missing ? '·' : ch);
    });
    slots += '</g>';
    const narrowBirds = [[306, 492, -4], [250, 502, 5], [194, 490, -6], [138, 502, 4], [82, 494, -3], [306, 582, 6], [250, 572, -5], [194, 584, 3], [138, 574, -7], [82, 580, 5]];
    const wideBirds = Array.from({ length: 16 }, (_, i) => {
      const col = i % 8, row = Math.floor(i / 8);
      return [1300 - col * 160, row ? 600 : 486, col % 2 ? 5 : -4];
    });
    const birdPos = WIDE ? wideBirds : narrowBirds;
    let birds = '';
    rd.pool.forEach((ch, k) => {
      const [bx, by, rot] = birdPos[k % birdPos.length];
      const body = `<g transform="translate(${bx} ${by}) rotate(${rot})"><rect x="-25" y="-25" width="50" height="50" rx="9" fill="#FFFDF6" stroke="#CFE0E6" stroke-width="1.5"/><circle cx="-17" cy="-17" r="5.5" fill="#F0A08D"/><circle cx="17" cy="-15" r="4.5" fill="#F3C86B"/><circle cx="-15" cy="18" r="4.5" fill="#9EC8D9"/><circle cx="17" cy="18" r="4" fill="#B9D8A8"/>${T(0, 8, 22, '#12333F', ch)}</g>`;
      birds += hit(body, 'pick', k, ch);
    });
    const line = st.feedback || (st.solved ? 'الكلمة كاملة على الشريط، والطيور عادت إلى السماء.' : 'اختر الطائر الذي يحمل الحرف الناقص في الشريط.');
    const chrome = `${rd.entry.clue ? `<div class="flag"><span>${esc(rd.entry.clue)}</span></div>` : ''}<p class="hintline">${esc(line)}</p>${ribbon(st, 'flag', 'أحسنتم')}${bonus(st)}`;
    return wrap('sky', slots + birds, chrome, st);
  }

  /* ============ 4) مكتبة الحكايات: البطاقات على الرف والفوانيس ============ */
  function cards(rd, st) {
    const WIDE = !!st.wide;
    const narrowPos = [[74, 373, -2], [172, 371, 3], [270, 373, -3], [352, 371, 2], [74, 481, 2], [172, 479, -2], [270, 481, 3], [352, 479, -3]];
    const widePos = Array.from({ length: 8 }, (_, i) => [720 + (3.5 - i) * 156, 400, i % 2 ? 3 : -3]);
    const pos = WIDE ? widePos : narrowPos;
    let out = '';
    rd.pool.forEach((card, i) => {
      const [cx, cy, rot] = pos[i % pos.length];
      const matched = rd.matched.includes(i), shown = matched || rd.shown.includes(i);
      const w = card.w;
      const face = shown
        ? `<rect x="${cx - 30}" y="${cy - 43}" width="60" height="86" rx="5" fill="${matched ? '#FFF3D0' : '#FFFCF2'}" stroke="${matched ? '#D9A445' : '#D9C7A2'}" stroke-width="${matched ? 2 : 1.4}"/><rect x="${cx - 26}" y="${cy - 39}" width="4" height="78" fill="rgba(160,120,60,.35)"/>${T(cx + 2, cy + 8, 21, '#2A1C10', w)}`
        : `<rect x="${cx - 30}" y="${cy - 43}" width="60" height="86" rx="5" fill="#7C4C26" stroke="#7A4E28" stroke-width="1.4"/>${T(cx, cy + 9, 26, 'rgba(255,235,190,.8)', '؟')}`;
      out += (matched || st.solved) ? `<g transform="rotate(${rot} ${cx} ${cy})">${face}</g>` : hit(`<g transform="rotate(${rot} ${cx} ${cy})">${face}</g>`, 'pick', i, shown ? w : 'بطاقة');
    });
    const lit = Math.round(rd.matched.length / 2);
    const lanternX = WIDE ? [1125, 855, 585, 315] : [72, 154, 236, 318];
    const lanterns = lanternX.map((lx, i) => {
      const on = i < lit;
      return `<g transform="translate(${lx} 196)"><circle cx="0" cy="0" r="${on ? 27 : 21}" fill="rgba(255,214,140,${on ? '.58' : '.26'})"/><circle cx="0" cy="0" r="${on ? 15 : 11}" fill="rgba(255,240,200,${on ? '.5' : '.2'})"/><rect x="-9" y="-13" width="18" height="26" rx="6" fill="${on ? '#FFEFC4' : '#F3DDB0'}" stroke="${on ? '#FFD79A' : '#D9B87A'}" stroke-width="1.4"/><circle cx="0" cy="1" r="4" fill="${on ? '#FFFBE8' : '#FFEDC2'}" opacity="${on ? 1 : '.8'}"/></g>`;
    }).join('');
    const cline = st.feedback || (st.solved ? 'كل الأزواج وُجدت، والفوانيس مضاءة.' : 'اقلب بطاقتين متطابقتين، وكل زوج يشعل فانوسًا.');
    return wrap('cards', out + lanterns, `<p class="hintline">${esc(cline)}</p>${bonus(st)}`, st);
  }

  /* ============ 5) ميزان المعاني: الكلمة في كفة والحجارة على الطاولة ============ */
  function meanings(rd, st) {
    const WIDE = !!st.wide, shift = WIDE ? 525 : 0;
    const kw = rd.entry.word, ans = rd.entry.answer;
    let out = `<g transform="translate(${shift} 0)">` + T(318, 388, 24, '#3B2415', kw);
    if (st.solved) out += T(76, 388, 24, '#3B2415', ans);
    else out += T(76, 388, 26, 'rgba(255,243,228,.5)', '؟');
    out += '</g>';
    const n = Math.max(1, rd.pool.length), slot = (WIDE ? 1100 : 290) / n;
    const rightEdge = WIDE ? 1290 : 335;
    const posX = rd.pool.map((_, i) => Math.round(rightEdge - slot * (i + 0.5)));
    let stones = '';
    rd.pool.forEach((choice, i) => {
      const sx = posX[i % posX.length], rot = i % 2 ? 2 : -2;
      const w = Math.min(WIDE ? 180 : 92, Math.round(slot) - 10);
      const disc = `<g transform="rotate(${rot} ${sx} 668)"><rect x="${sx - w / 2}" y="638" width="${w}" height="60" rx="7" fill="#E5D0B4" stroke="#C4A382" stroke-width="1.4"/>${T(sx, 676, Math.min(WIDE ? 24 : 19, Math.round(w / 4.6)), '#3B2415', choice)}</g>`;
      stones += (rd.eliminated.has(i) || st.solved) ? '' : hit(disc, 'pick', i, choice);
    });
    const mline = st.feedback || (st.solved ? 'اعتدل الميزان، والكلمة عرفت معناها.' : 'اختر الحجر الذي يقارب معنى الكلمة.');
    const chrome = `${st.solved ? '<span class="stamp">أحسنتم</span>' : ''}<p class="hintline">${esc(mline)}</p>${bonus(st)}`;
    return wrap('meanings', out + stones, chrome, st);
  }

  /* ============ 6) برج الساعة: العدّاد والنص على المدرج ============ */
  function clock(rd, st) {
    const WIDE = !!st.wide, shift = WIDE ? 525 : 0;
    const pct = st.remaining, total = Math.max(1, st.total);
    const frac = Math.max(0, Math.min(1, pct / total));
    const R = 100, C = 2 * Math.PI * R;
    const ticks = `<circle cx="195" cy="340" r="111" fill="none" stroke="#C6A873" stroke-width="7" stroke-dasharray="2.4 21"/>`;
    const numerals = T(195, 262, 14, '#3A2E1C', '12', 'middle', 800, 'Cairo, sans-serif') + T(270, 347, 14, '#3A2E1C', '3', 'middle', 800, 'Cairo, sans-serif') + T(195, 434, 14, '#3A2E1C', '6', 'middle', 800, 'Cairo, sans-serif') + T(120, 347, 14, '#3A2E1C', '9', 'middle', 800, 'Cairo, sans-serif');
    const arc = `<circle cx="195" cy="340" r="118" fill="#FFF9EA"/>${ticks}${numerals}<circle cx="195" cy="340" r="${R}" fill="none" stroke="rgba(234,243,244,.16)" stroke-width="8"/>
      <circle cx="195" cy="340" r="${R}" fill="none" stroke="#E3B45F" stroke-width="8" stroke-linecap="round"
        stroke-dasharray="${(C * frac).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 195 340)"/>`;
    const dial = `${arc}${T(195, 352, 44, '#2E2416', String(pct), 'middle', 800, 'Cairo, sans-serif')}${T(195, 378, 11, '#8A6A32', 'ثانية', 'middle', 800, 'Cairo, sans-serif')}`;
    const words = String(rd.entry.text || '').split(/\s+/);
    const lines = []; let line = '';
    words.forEach(w => { if ((line + ' ' + w).trim().length > 26) { lines.push(line.trim()); line = w; } else line = (line + ' ' + w).trim(); });
    if (line) lines.push(line);
    const passage = lines.slice(0, 4).map((l, i) => T(195, 552 + i * 30, 17, '#2E2416', l)).join('');
    const rowStyle = WIDE
      ? 'position:absolute;top:676px;left:50%;transform:translateX(-50%);width:760px;z-index:7;display:grid;grid-template-columns:1fr 1fr;gap:14px;min-width:0'
      : 'position:absolute;top:676px;inset-inline:22px;z-index:7;display:grid;grid-template-columns:1fr 1fr;gap:10px;min-width:0';
    const chrome = `
      <div class="supervisor-row" style="${rowStyle}">
        <button type="button" class="btn-inworld" data-do="speed-done" style="min-width:0;min-height:46px;padding:0 8px;border-radius:12px;border:0;background:linear-gradient(180deg,#FBE3A6,#D9A445);color:#2A1B0A;font:800 12.5px Cairo,sans-serif;line-height:1.25;white-space:normal">أنهت المجموعة القراءة</button>
        <button type="button" class="btn-inworld" data-do="mark-error" style="min-width:0;min-height:46px;padding:0 8px;border-radius:12px;border:1px solid rgba(234,243,244,.35);background:rgba(255,255,255,.12);color:#EAF3F4;font:800 12.5px Cairo,sans-serif;line-height:1.25;white-space:normal">خطأ في القراءة −1</button>
      </div>
      ${st.feedback ? `<p class="hintline" style="top:742px">${esc(st.feedback)}</p>` : ''}`;
    return wrap('clock', `<g transform="translate(${shift} 0)">${dial}${passage}</g>`, chrome, st);
  }

  return { workshop, garden, sky, cards, meanings, clock };
})();
