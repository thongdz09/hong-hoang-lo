/* ============================================================================
 * Hồng Hoang Lộ · V24 — Giao Diện Đạo Tạng (dao-tang-ui-v24.js)
 *   4 khu vực chuyên biệt:
 *     1. Tổng Quan Đạo (Chủ Tu · Phụ Tu · Trần Chỉ Số · Tất Cả Nội Tại Hoạt Động)
 *     2. Thư Viện 15 Đạo (75 Công Pháp · Lọc Đạo/Phẩm · Tàng Kinh Bí Các)
 *     3. Chi Tiết Công Pháp & Đột Phá (6 Cấp · 3 Thanh Tiến Trình · So Sánh Trước/Sau · Thí Luyện)
 *     4. Đạo Cộng Minh & Lịch Sử (50 Tổ Hợp Chủ–Phụ · 10 Cộng Hưởng Đội · Lịch Sử Lĩnh Ngộ)
 * ============================================================================ */
(function (global) {
  'use strict';

  if (global.__HHL_DAOTANG_UI_V24) return;
  global.__HHL_DAOTANG_UI_V24 = true;

  const STAT_LABELS = Object.freeze({
    atkPct: 'Công kích',
    hpPct: 'Sinh lực',
    defPct: 'Phòng ngự',
    spdPct: 'Tốc độ',
    critPct: 'Bạo kích',
    penPct: 'Xuyên giáp',
    healPct: 'Hiệu suất hồi phục',
    dmgRedPct: 'Giảm sát thương',
    ctrlPct: 'Khống chế / Kháng',
    energyPct: 'Hiệu suất năng lượng',
    dodgePct: 'Né tránh',
    resMax: 'Trần tài nguyên Đạo'
  });

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function formatStatDelta(stats) {
    const parts = [];
    for (const [k, v] of Object.entries(stats || {})) {
      if (!v) continue;
      const suffix = k === 'resMax' ? '' : '%';
      parts.push((STAT_LABELS[k] || k) + ' +' + v + suffix);
    }
    return parts.join(' · ') || 'Cơ chế đặc thù';
  }

  let uiState = {
    heroId: null,
    tab: 'overview',      // overview | library | detail | resonance
    libFilter: 'hero',    // hero | root | free | all | owned | shop
    daoFilter: 'all',
    selectedManualId: null,
    feedback: null,       // { text, warn }
    trialManualId: null
  };

  function currentHeroes() {
    if (typeof S === 'undefined' || !S) return [];
    return [...(S.party || []), ...(S.reserve || [])].filter(Boolean);
  }

  function resolveSelectedHero() {
    const list = currentHeroes();
    if (!list.length) return null;
    const found = list.find(h => (h.heroId || h.n) === uiState.heroId);
    if (found) return found;
    uiState.heroId = list[0].heroId || list[0].n;
    return list[0];
  }

  function setFeedback(text, warn) {
    uiState.feedback = text ? { text, warn: !!warn } : null;
  }

  function openTrialChallenge(hero, manualId) {
    const DT = global.HHL_DAOTANG;
    const DATA = DT.DATA;
    const m = DATA.MANUAL_BY_ID[manualId];
    const hd = DT.ensureHeroDaoTang(hero, S);
    const entry = hd?.manuals?.[manualId];
    if (!m || !entry || !entry.unlocked) return;
    const nextRank = Math.min(DT.maxRankForManual(hero, manualId, S), entry.rank + 1);
    const req = DATA.getRankInfo(nextRank);
    const nextLv = m.levels[nextRank - 1];
    const rule = DATA.getBreakthroughRule(manualId, nextRank);
    const dao = DATA.DAO_BY_ID[m.daoId];
    const trialDays = DT.effectiveDaysCost(hero, 1, 'trial', S);
    const tStatus = DT.getTimeStatus(S);
    const willExpire = trialDays > 0 && tStatus && tStatus.daysLeft > 0 && tStatus.daysLeft <= trialDays;

    document.getElementById('dt24-trial-modal')?.remove();
    const wrap = document.createElement('div');
    wrap.id = 'dt24-trial-modal';
    wrap.className = 'dt24-trial-backdrop';
    wrap.innerHTML =
      '<div class="dt24-trial-card">' +
        '<div class="dt24-manual-meta"><span>⚔ HUYỄN CẢNH THÍ LUYỆN · ' + esc(dao.name) + '</span><span>Mốc ' + nextRank + '/6 · ' + esc(req.name) + '</span></div>' +
        '<h3>' + esc(m.name) + ' — ' + esc(nextLv.passiveName) + '</h3>' +
        '<p style="font-size:12.5px;line-height:1.55;color:#dfd4be;margin:6px 0">Điều kiện đặc hữu: <b>' + esc(rule ? (rule.metricIcon + ' ' + rule.conditionTitle) : nextLv.trialCondition) + '</b>.<br>' +
        'Chi phí Huyễn Cảnh: <b>20 Linh thạch</b> · <b>' + (trialDays > 0 ? ('-' + trialDays + ' Ngày') : '0 Ngày (Thời Gian Đạo)') + '</b> → Tiến độ <b>+2</b>' +
        (willExpire ? '<br><span style="color:#ff9c86;font-weight:700">⚠ CẢNH BÁO: Dùng Huyễn Cảnh lúc này sẽ cạn đồng hồ Thiên Thời Hồi hiện tại!</span>' : '') + '</p>' +
        '<p style="font-size:12px;color:#a9cbbd;margin:8px 0 0">Trong huyễn cảnh Thí Luyện, đối thủ đang dồn sát khí chuẩn bị phá thế. Ngươi chọn phương thức vận hành nào để thực chứng bộ công pháp này?</p>' +
        '<div class="dt24-trial-choices">' +
          '<button type="button" class="dt24-trial-choice" data-trial-opt="correct">✦ Thuận theo nguyên lý ' + esc(nextLv.passiveName) + ' · thực chứng ' + esc(rule ? rule.metricLabel : dao.resource) + ' (' + esc(nextLv.fx.cap || '1/vòng') + ').</button>' +
          '<button type="button" class="dt24-trial-choice" data-trial-opt="solid">◆ Giữ vững căn cơ ' + esc(m.role) + ', nắm bắt nhịp trận để tích lũy ' + esc(dao.resource) + ' trước khi phản chế.</button>' +
          '<button type="button" class="dt24-trial-choice" data-trial-opt="cancel">✕ Tạm rút khỏi Huyễn Cảnh (không tốn ngày)</button>' +
        '</div>' +
      '</div>';

    wrap.querySelectorAll('[data-trial-opt]').forEach(btn => {
      btn.onclick = () => {
        const opt = btn.dataset.trialOpt;
        wrap.remove();
        if (opt === 'cancel') return;
        const r = DT.completeTrial(hero, manualId, true, S);
        if (r.ok) {
          const metricTxt = rule ? (' · ' + rule.metricIcon + ' ' + r.metricCurrent + '/' + r.metricTarget) : '';
          setFeedback('⚔ Hoàn tất Huyễn Cảnh ' + m.name + ' (-' + r.goldCost + ' LT · -' + r.actualDays + ' Ngày): +' + r.gainE + ' LN, +' + r.gainM + ' VH' + metricTxt + '.', false);
        } else {
          setFeedback(r.reason || 'Không thể hoàn tất Thí Luyện.', true);
        }
        renderModal();
        refreshClockHud();
      };
    });
    document.body.appendChild(wrap);
  }

  function renderTimelineCard(DT) {
    const DATA = DT.DATA;
    const t = DT.getTimeStatus(S);
    if (!t) return '';
    const cells = DATA.TIME_CRISES.map(c => {
      const outcome = t.chapterOutcomes[c.chapter];
      const isCur = c.chapter === t.chapter;
      let cls = '';
      let badge = '🔒 Giới hạn ' + c.maxDays + ' Ngày';
      if (outcome === 'expired') {
        cls = ' expired';
        badge = '☠ Đã tử nạn / Lỡ hẹn';
      } else if (outcome === 'saved') {
        cls = ' saved';
        badge = '✓ Đã cứu trọn';
      } else if (outcome === 'delayed') {
        cls = ' current';
        badge = '⚠ Kịp giờ (trễ nhẹ)';
      } else if (isCur) {
        cls = ' current';
        badge = '⏳ Còn ' + t.daysLeft + '/' + c.maxDays + ' Ngày';
      }
      return '<div class="dt25-ch-item' + cls + '">' +
        '<div style="font-weight:700;color:#f8e2b2">' + esc(c.roman) + ' · ' + esc(c.place) + '</div>' +
        '<div style="color:#d6e3dc;margin:2px 0">' + esc(c.keyCharacter) + '</div>' +
        '<div style="font-weight:700;color:' + (outcome === 'expired' ? '#ff9c88' : outcome === 'saved' ? '#9cf4c6' : '#ffe099') + '">' + esc(badge) + '</div>' +
      '</div>';
    }).join('');
    return '<section class="dt24-card" style="margin-bottom:12px">' +
      '<div class="dt24-card-head"><h3>⏳ Thiên Thời Sinh Tử · Lịch Biến Cố 7 Hồi</h3><span class="dt24-tag">Tổng đã bế quan: ' + t.totalDaysSpent + ' Ngày · Tổn thất: ' + t.deadCharacters.length + '/3</span></div>' +
      '<div class="dt24-slot-sub">Bế quan tu luyện tốn <b>Linh thạch + Ngày</b>. Lố hạn ở Hồi I–VI khiến nhân vật trọng yếu tử nạn & khóa Kết Cục Tốt; lố hạn ở <b>Hồi VII</b> hoặc mất <b>3 nhân vật</b> sẽ rơi ngay vào <b>Kết Cục Xấu</b>! Chiến đấu thực chiến không tốn ngày và giúp phá giải Bình Cảnh / Tâm Ma.</div>' +
      '<div class="dt25-timeline">' + cells + '</div>' +
    '</section>';
  }

  function renderOverviewTab(hero, hd, loadout, DT) {
    const DATA = DT.DATA;
    const rootDao = DATA.DAO_BY_ID[hd.rootDaoId];
    const subDao = hd.subDaoId ? DATA.DAO_BY_ID[hd.subDaoId] : null;
    const mainM = DATA.MANUAL_BY_ID[hd.mainManualId];
    const mainEntry = hd.manuals[hd.mainManualId];
    const subMainM = hd.subDaoMainId ? DATA.MANUAL_BY_ID[hd.subDaoMainId] : null;
    const subMainEntry = hd.subDaoMainId ? hd.manuals[hd.subDaoMainId] : null;
    const locked = !DT.canModifyLoadout();
    const tier = Math.max(0, Math.min(5, Math.floor(((hero.lv || 1) - 1) / 9)));
    const nextTier = Math.min(5, tier + 1);
    const gateCheck = DT.canBreakthroughRealm(hero, nextTier, S);
    const freeDaos = DATA.DAOS.filter(d => d.kind === 'free');
    const actCounts = DT.getCombatActivationCounts();

    const blockedHtml = hero._dtBlockedRealm
      ? '<div class="dt24-alert"><div><b>⚠ CỔNG ĐỘT PHÁ TU VI:</b> ' + esc(hero.n) + ' đã viên mãn cảnh giới hiện tại! Cần nâng <b>' + esc(hero._dtBlockedRealm.mainManualName) + '</b> lên cấp <b>' + esc(hero._dtBlockedRealm.requiredRankName) + '</b> để đột phá <b>' + esc(hero._dtBlockedRealm.nextRealm) + '</b> (XP đã được giữ nguyên).</div><button type="button" class="dt24-btn primary" data-open-detail="' + esc(hd.mainManualId) + '">✦ Đột phá Chủ Kinh ngay</button></div>'
      : '';

    // Chủ Tu Card
    const subSlotsHtml = [0, 1].map(idx => {
      const sid = hd.subManualIds[idx];
      const sm = sid ? DATA.MANUAL_BY_ID[sid] : null;
      const se = sid ? hd.manuals[sid] : null;
      return '<div class="dt24-slot-box">' +
        '<div class="dt24-slot-top"><span>Phụ Chương ' + (idx + 1) + ' · 35% chỉ số · Nội tại mốc 2/4/6</span>' + (sm ? ('<span>Cấp ' + se.rank + '/6</span>') : '') + '</div>' +
        (sm
          ? '<div class="dt24-slot-name">' + esc(sm.name) + '</div><div class="dt24-actions"><button type="button" class="dt24-btn" data-open-detail="' + esc(sm.id) + '">Chi tiết</button><button type="button" class="dt24-btn" ' + (locked ? 'disabled ' : '') + 'data-equip-sub="' + esc(sm.id) + '">Tháo</button></div>'
          : '<div class="dt24-slot-sub">Trống — Chọn thêm công pháp thuộc ' + esc(rootDao.name) + ' ở Thư Viện.</div>') +
      '</div>';
    }).join('');

    const rootCard =
      '<section class="dt24-card">' +
        '<div class="dt24-card-head"><h3>' + esc(rootDao.sigil) + ' Chủ Tu · ' + esc(rootDao.name) + '</h3><span class="dt24-tag">Đạo Căn Nguyên · Tối đa Chứng Đạo (6/6)</span></div>' +
        '<div class="dt24-slot-sub">' + esc(rootDao.summary) + ' · Tài nguyên: <b>' + esc(rootDao.resource) + '</b></div>' +
        '<div class="dt24-slot-box primary-slot">' +
          '<div class="dt24-slot-top"><span>Bản Mệnh Chủ Kinh · 100% chỉ số & toàn bộ nội tại</span><span>Cấp ' + (mainEntry?.rank || 1) + '/6 · ' + esc(DATA.getRankInfo(mainEntry?.rank || 1).name) + '</span></div>' +
          '<div class="dt24-slot-name">' + esc(mainM?.name || '—') + '</div>' +
          '<div class="dt24-slot-sub">Đồng bộ Tu Vi: Cảnh giới kế tiếp (' + esc(gateCheck.nextRealmName) + ') yêu cầu Chủ Kinh đạt <b>' + esc(gateCheck.requiredRankName) + ' (' + gateCheck.requiredRank + '/6)</b> · Hiện tại: <b>' + gateCheck.currentRank + '/6</b>.</div>' +
          '<div class="dt24-actions"><button type="button" class="dt24-btn primary" data-open-detail="' + esc(hd.mainManualId) + '">📖 Tu luyện & Đột phá Chủ Kinh</button></div>' +
        '</div>' +
        subSlotsHtml +
      '</section>';

    // Phụ Tu Card
    const subDaoSubM = hd.subDaoSubId ? DATA.MANUAL_BY_ID[hd.subDaoSubId] : null;
    const subDaoSubEntry = hd.subDaoSubId ? hd.manuals[hd.subDaoSubId] : null;
    const subCard =
      '<section class="dt24-card">' +
        '<div class="dt24-card-head"><h3>' + (subDao ? (esc(subDao.sigil) + ' Phụ Tu · ' + esc(subDao.name)) : '✦ Phụ Tu · Tự Chọn 1 Trong 10 Đạo Tự Do') + '</h3><span class="dt24-tag">Tối đa Đạo Giả (5/5)</span></div>' +
        '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px">' +
          '<select id="dt24-subdao-select" class="dt24-select" ' + (locked ? 'disabled' : '') + '>' +
            '<option value="">— Chọn Đạo Phụ để kích hoạt Cộng Minh —</option>' +
            freeDaos.map(d => '<option value="' + esc(d.id) + '"' + (hd.subDaoId === d.id ? ' selected' : '') + '>' + esc(d.sigil + ' ' + d.name + ' (' + d.resource + ')') + '</option>').join('') +
          '</select>' +
          '<button type="button" id="dt24-apply-subdao" class="dt24-btn jade" ' + (locked ? 'disabled' : '') + '>Kích hoạt Đạo Phụ</button>' +
        '</div>' +
        (subDao
          ? '<div class="dt24-slot-box primary-slot">' +
              '<div class="dt24-slot-top"><span>Chủ Kinh Đạo Phụ · 55% chỉ số · Mở Đạo Cộng Minh</span><span>Cấp ' + (subMainEntry?.rank || 1) + '/5 · ' + esc(DATA.getRankInfo(subMainEntry?.rank || 1).name) + '</span></div>' +
              '<div class="dt24-slot-name">' + esc(subMainM?.name || '—') + '</div>' +
              (loadout.activeResonance
                ? '<div class="dt24-slot-sub">✦ Cộng Minh: <b>' + esc(loadout.activeResonance.name) + '</b> (Tầng ' + loadout.activeResonance.activeTier + '/5 · ' + esc(loadout.activeResonance.tierMeta.name) + ')</div>'
                : '') +
              '<div class="dt24-actions"><button type="button" class="dt24-btn primary" data-open-detail="' + esc(hd.subDaoMainId) + '">📖 Tu luyện Đạo Phụ</button><button type="button" class="dt24-btn" data-goto-tab="resonance">✦ Xem Cộng Minh</button></div>' +
            '</div>' +
            '<div class="dt24-slot-box">' +
              '<div class="dt24-slot-top"><span>Phụ Chương Đạo Phụ · 20% chỉ số · Nội tại mốc 2/4</span>' + (subDaoSubM ? ('<span>Cấp ' + subDaoSubEntry.rank + '/5</span>') : '') + '</div>' +
              (subDaoSubM
                ? '<div class="dt24-slot-name">' + esc(subDaoSubM.name) + '</div><div class="dt24-actions"><button type="button" class="dt24-btn" data-open-detail="' + esc(subDaoSubM.id) + '">Chi tiết</button><button type="button" class="dt24-btn" ' + (locked ? 'disabled ' : '') + 'data-equip-subdao-sub="' + esc(subDaoSubM.id) + '">Tháo</button></div>'
                : '<div class="dt24-slot-sub">Trống — Sưu tầm thêm công pháp thuộc ' + esc(subDao.name) + ' tại Thư Viện / Tàng Kinh Bí Các.</div>') +
            '</div>'
          : '<div class="dt24-slot-box"><div class="dt24-slot-sub">Chưa chọn Đạo Phụ. Khi chọn một trong 10 Đạo Tự Do, nhân vật tự động khai mở Bản Nguyên Kinh của Đạo đó và kích hoạt <b>Đạo Cộng Minh</b> riêng biệt!</div></div>') +
      '</section>';

    // Capped Stat Grid
    const statCells = Object.keys(DATA.STAT_CAPS).map(k => {
      const cap = DATA.STAT_CAPS[k];
      const val = loadout.cappedStats[k] || 0;
      const pct = Math.min(100, Math.round((val / cap) * 100));
      const suffix = k === 'resMax' ? '' : '%';
      return '<div class="dt24-stat-cell">' +
        '<div class="dt24-stat-row"><span>' + esc(STAT_LABELS[k] || k) + '</span><b>+' + val + suffix + ' / ' + cap + suffix + '</b></div>' +
        '<div class="dt24-bar"><i style="width:' + pct + '%"></i></div>' +
      '</div>';
    }).join('');

    // All Active Passives (mandatory per spec PHẦN VIII!)
    const activePassivesHtml = loadout.activePassives.length
      ? '<div class="dt24-passive-list">' + loadout.activePassives.map(p => {
          const hits = actCounts[p.id] || 0;
          return '<div class="dt24-passive-item">' +
            '<header><b>✦ ' + esc(p.name) + '</b><small>' + esc(p.fx?.cap || 'cố định') + (hits ? (' · Đã kích: ' + hits) : '') + '</small></header>' +
            '<div style="font-size:10.5px;color:#9eb5ab;margin-bottom:3px">' + esc(p.manualName) + ' · ' + esc(p.slotLabel) + ' · ' + esc(p.rankName) + '</div>' +
            '<p>' + esc(p.desc) + '</p>' +
          '</div>';
        }).join('') + '</div>'
      : '<p class="dt24-slot-sub">Chưa có nội tại nào được kích hoạt.</p>';

    return blockedHtml +
      '<div class="dt24-two-col">' + rootCard + subCard + '</div>' +
      renderTimelineCard(DT) +
      '<section class="dt24-card" style="margin-bottom:12px"><div class="dt24-card-head"><h3>📊 Tổng Chỉ Số Công Pháp (Có Trần Cân Bằng · Không Cộng Trùng)</h3><span class="dt24-tag">Áp dụng thực tế trong chiến đấu</span></div><div class="dt24-stat-grid">' + statCells + '</div></section>' +
      '<section class="dt24-card"><div class="dt24-card-head"><h3>⚡ Tất Cả Nội Tại Đang Hoạt Động (' + loadout.activePassives.length + ')</h3><span class="dt24-tag">Mỗi phản ứng tối đa 1 lần/chu kỳ (chống lặp vô hạn)</span></div>' + activePassivesHtml + '</section>';
  }

  function renderLibraryTab(hero, hd, DT) {
    const DATA = DT.DATA;
    const locked = !DT.canModifyLoadout();
    const filters = [
      ['hero', 'Đạo của ' + hero.n],
      ['root', '5 Đạo Căn Nguyên'],
      ['free', '10 Đạo Tự Do'],
      ['all', 'Tất cả 15 Đạo (75 bộ)'],
      ['owned', 'Đã sở hữu'],
      ['shop', '🏮 Tàng Kinh Bí Các (Cửa hàng)']
    ];

    const filterHtml = '<div class="dt24-filters">' + filters.map(([id, lbl]) =>
      '<button type="button" class="dt24-chip' + (uiState.libFilter === id ? ' active' : '') + '" data-lib-filter="' + id + '">' + esc(lbl) + '</button>'
    ).join('') + '</div>';

    // Secret Shop view
    if (uiState.libFilter === 'shop') {
      const stock = DT.ensureShopStock(S);
      return filterHtml +
        '<div class="dt24-card" style="margin-bottom:12px"><div class="dt24-card-head"><h3>🏮 Tàng Kinh Bí Các · Tầng ' + (S.floor || 1) + '</h3><span class="dt24-tag">Linh thạch: ' + (S.gold || 0) + ' · Vật liệu: ' + (S.mats || 0) + '</span></div>' +
        '<p class="dt24-slot-sub" style="margin:0 0 10px">Mỗi tầng bí cảnh làm mới danh sách truyền thừa và tàn quyển công pháp. Mua toàn bản sẽ mở khóa ngay lập tức (nếu đã sở hữu sẽ chuyển thành +90 Độ lĩnh ngộ & Vận hành).</p>' +
        '<div class="dt24-manual-grid">' + stock.map(it => {
          const m = DATA.MANUAL_BY_ID[it.manualId];
          const dao = DATA.DAO_BY_ID[m.daoId];
          const q = DATA.QUALITIES[m.quality];
          const owned = !!hd.manuals[m.id]?.unlocked;
          const canAfford = (S.gold || 0) >= q.goldCost && (S.mats || 0) >= q.matCost;
          return '<div class="dt24-manual-card' + (owned ? ' owned' : '') + '">' +
            '<div class="dt24-manual-meta"><span>' + esc(dao.sigil + ' ' + dao.name) + '</span><span style="color:' + q.color + ';font-weight:700">' + esc(q.name) + ' cấp · ' + esc(m.role) + '</span></div>' +
            '<h4>' + esc(m.name) + '</h4>' +
            '<p>' + esc(m.summary) + '</p>' +
            '<div class="dt24-actions">' +
              '<button type="button" class="dt24-btn primary" ' + (locked || it.bought || !canAfford ? 'disabled ' : '') + 'data-buy-manual="' + esc(m.id) + '">' + (it.bought ? '✓ Đã thỉnh' : ('Thỉnh · ' + q.goldCost + ' LT + ' + q.matCost + ' VL')) + '</button>' +
              '<button type="button" class="dt24-btn" data-open-detail="' + esc(m.id) + '">Xem 6 cấp</button>' +
            '</div>' +
          '</div>';
        }).join('') + '</div></div>';
    }

    // Dao selector pills
    let visibleDaos = DATA.DAOS.slice();
    if (uiState.libFilter === 'hero') {
      visibleDaos = DATA.DAOS.filter(d => d.id === hd.rootDaoId || d.id === hd.subDaoId);
    } else if (uiState.libFilter === 'root') {
      visibleDaos = DATA.DAOS.filter(d => d.kind === 'root');
    } else if (uiState.libFilter === 'free') {
      visibleDaos = DATA.DAOS.filter(d => d.kind === 'free');
    }

    const daoChips = '<div class="dt24-filters">' +
      '<button type="button" class="dt24-chip' + (uiState.daoFilter === 'all' ? ' active' : '') + '" data-dao-filter="all">Tất cả (' + visibleDaos.length + ' Đạo)</button>' +
      visibleDaos.map(d => '<button type="button" class="dt24-chip' + (uiState.daoFilter === d.id ? ' active' : '') + '" data-dao-filter="' + esc(d.id) + '">' + esc(d.sigil + ' ' + d.name) + '</button>').join('') +
    '</div>';

    let manuals = DATA.MANUALS.filter(m => visibleDaos.some(d => d.id === m.daoId));
    if (uiState.daoFilter !== 'all' && visibleDaos.some(d => d.id === uiState.daoFilter)) {
      manuals = manuals.filter(m => m.daoId === uiState.daoFilter);
    }
    if (uiState.libFilter === 'owned') {
      manuals = manuals.filter(m => hd.manuals[m.id]?.unlocked);
    }

    const cards = manuals.map(m => {
      const dao = DATA.DAO_BY_ID[m.daoId];
      const q = DATA.QUALITIES[m.quality];
      const entry = hd.manuals[m.id];
      const owned = !!entry?.unlocked;
      const isMain = hd.mainManualId === m.id;
      const isSub = hd.subManualIds.includes(m.id);
      const isSubDaoMain = hd.subDaoMainId === m.id;
      const isSubDaoSub = hd.subDaoSubId === m.id;
      const equipped = isMain || isSub || isSubDaoMain || isSubDaoSub;
      const maxR = m.daoId === hd.rootDaoId ? 6 : DATA.MAX_SUB_DAO_RANK;
      const canBelong = m.daoId === hd.rootDaoId || dao.kind === 'free';
      const statusBadge = owned
        ? ('Cấp ' + entry.rank + '/' + maxR + ' · ' + DATA.getRankInfo(entry.rank).name)
        : (entry?.shards ? ('Tàn quyển ' + entry.shards + '/' + q.shards) : '🔒 Chưa lĩnh hội');

      let equipBtns = '';
      if (owned && m.daoId === hd.rootDaoId) {
        if (!isMain) equipBtns += '<button type="button" class="dt24-btn primary" ' + (locked ? 'disabled ' : '') + 'data-equip-main="' + esc(m.id) + '">Đặt Chủ Kinh</button>';
        if (!isMain) equipBtns += '<button type="button" class="dt24-btn" ' + (locked ? 'disabled ' : '') + 'data-equip-sub="' + esc(m.id) + '">' + (isSub ? 'Tháo Phụ Chương' : 'Đặt Phụ Chương') + '</button>';
      } else if (owned && m.daoId === hd.subDaoId) {
        if (!isSubDaoMain) equipBtns += '<button type="button" class="dt24-btn jade" ' + (locked ? 'disabled ' : '') + 'data-equip-subdao-main="' + esc(m.id) + '">Đặt Chủ Kinh Phụ</button>';
        if (!isSubDaoMain) equipBtns += '<button type="button" class="dt24-btn" ' + (locked ? 'disabled ' : '') + 'data-equip-subdao-sub="' + esc(m.id) + '">' + (isSubDaoSub ? 'Tháo Phụ' : 'Đặt Phụ Chương Phụ') + '</button>';
      } else if (dao.kind === 'free' && hd.subDaoId !== dao.id) {
        equipBtns += '<button type="button" class="dt24-btn jade" ' + (locked ? 'disabled ' : '') + 'data-pick-subdao="' + esc(dao.id) + '">Chọn làm Đạo Phụ</button>';
      }

      return '<div class="dt24-manual-card' + (owned ? ' owned' : ' locked') + (equipped ? ' equipped' : '') + '">' +
        '<div class="dt24-manual-meta"><span>' + esc(dao.sigil + ' ' + dao.name) + (dao.owner ? (' · ' + esc(dao.owner)) : '') + '</span><span style="color:' + q.color + ';font-weight:700">' + esc(q.name) + ' · ' + esc(m.role) + '</span></div>' +
        '<h4>' + esc(m.name) + (isMain ? ' ★' : equipped ? ' ◆' : '') + '</h4>' +
        '<p>' + esc(m.summary) + '</p>' +
        '<div class="dt24-manual-meta"><span>' + esc(statusBadge) + '</span><span>' + esc(m.source) + '</span></div>' +
        '<div class="dt24-actions">' +
          '<button type="button" class="dt24-btn" data-open-detail="' + esc(m.id) + '">📖 Chi tiết 6 cấp</button>' +
          (canBelong ? equipBtns : '<span class="dt24-tag">Đạo riêng của ' + esc(dao.owner) + '</span>') +
        '</div>' +
      '</div>';
    }).join('');

    return filterHtml + daoChips + '<div class="dt24-manual-grid">' + (cards || '<p class="dt24-slot-sub">Không có công pháp phù hợp bộ lọc.</p>') + '</div>';
  }

  function renderDetailTab(hero, hd, DT) {
    const DATA = DT.DATA;
    const mid = uiState.selectedManualId && DATA.MANUAL_BY_ID[uiState.selectedManualId]
      ? uiState.selectedManualId
      : hd.mainManualId;
    uiState.selectedManualId = mid;
    const m = DATA.MANUAL_BY_ID[mid];
    const dao = DATA.DAO_BY_ID[m.daoId];
    const q = DATA.QUALITIES[m.quality];
    const entry = hd.manuals[mid] || { unlocked: false, shards: 0, rank: 0, enlightenment: 0, mastery: 0, proofs: 0, metrics: {} };
    const status = DT.getBreakthroughStatus(hero, mid, S);
    const maxR = DT.maxRankForManual(hero, mid, S);
    const locked = !DT.canModifyLoadout();
    const tStatus = DT.getTimeStatus(S);
    const curRankInfo = DATA.getRankInfo(entry.rank || 1);

    // Before vs After Stat Comparison (PHẦN VIII!)
    let diffHtml = '';
    if (entry.unlocked && status.nextRank) {
      const before = DT.computeHeroLoadout(hero, S).cappedStats;
      const after = DT.computeHeroLoadout(hero, S, { manualId: mid, rank: status.nextRank }).cappedStats;
      const nextLvStats = m.levels[status.nextRank - 1].stats;
      const changedKeys = Object.keys(DATA.STAT_CAPS).filter(k => after[k] !== before[k] || nextLvStats[k]);
      diffHtml = '<div class="dt24-card" style="margin-bottom:12px"><div class="dt24-card-head"><h3>📈 Dự Báo Chỉ Số Trước → Sau Khi Lên ' + esc(DATA.getRankInfo(status.nextRank).name) + '</h3><span class="dt24-tag">Mốc +' + status.nextRank + ': ' + esc(formatStatDelta(nextLvStats)) + '</span></div>' +
        '<div class="dt24-diff-grid">' + changedKeys.map(k => {
          const suf = k === 'resMax' ? '' : '%';
          return '<div class="dt24-diff-box">' + esc(STAT_LABELS[k] || k) + '<br>+' + before[k] + suf + ' → <b>+' + after[k] + suf + '</b></div>';
        }).join('') + '</div></div>';
    }

    const nextReq = status.nextRank ? DATA.getRankInfo(status.nextRank) : DATA.getRankInfo(maxR);
    const enlPct = Math.min(100, Math.round((entry.enlightenment / Math.max(1, nextReq.enlightenment || 1000)) * 100));
    const mastPct = Math.min(100, Math.round((entry.mastery / Math.max(1, nextReq.mastery || 1000)) * 100));
    const metricPct = status.rule ? Math.min(100, Math.round((status.metricCurrent / Math.max(1, status.metricTarget)) * 100)) : 100;

    // 1. Viên Mãn Status + 3 Cultivation Methods
    let cultivationHtml = '';
    if (entry.unlocked && !status.maxed) {
      if (status.isPerfected) {
        cultivationHtml =
          '<div class="dt25-perfected-banner">' +
            '<b>✦ ĐÃ ĐẠT ' + esc(status.perfectedLabel.toUpperCase()) + '!</b> ' +
            'Không thể tu luyện thêm ở bậc hiện tại — hãy hoàn thành <b>Điều Kiện Đột Phá Đặc Hữu</b> bên dưới để tiến cấp lên <b>' + esc(status.req.name) + ' (' + esc(status.req.stageLabel) + ')</b>.' +
          '</div>';
      } else {
        const bottleneckNote = tStatus?.bottleneckActive
          ? '<div class="dt24-feedback warn" style="margin:8px 0 0">⚠ <b>BÌNH CẢNH ĐẠO TÂM (×50% hiệu suất):</b> Bế quan liên tiếp không giao chiến khiến ngộ tính suy giảm một nửa. Hãy đánh thắng 1 trận thực chiến để phá giải Bình Cảnh!</div>'
          : '';
        const methodCards = (DATA.CULTIVATION_METHODS || []).map(cm => {
          const effDays = DT.effectiveDaysCost(hero, cm.daysCost, cm.id, S);
          const mult = tStatus?.bottleneckActive ? 0.5 : 1.0;
          const effGainE = Math.max(10, Math.round(cm.enlGain * mult));
          const effGainM = Math.max(10, Math.round(cm.mastGain * mult));
          const canAfford = (S.gold || 0) >= cm.goldCost && (S.mats || 0) >= cm.matCost;
          const willExpire = effDays > 0 && tStatus && tStatus.daysLeft > 0 && tStatus.daysLeft <= effDays;
          const cardCls = cm.id === 'blood_insight' ? ' risky' : cm.id === 'spirit_burn' ? ' fast' : '';
          const dayChipCls = effDays === 0 ? ' time-zero' : willExpire ? ' time-warn' : '';
          const dayLabel = effDays === 0
            ? (cm.daysCost > 0 ? '⏳ 0 Ngày (Thời Gian Đạo!)' : '⏳ 0 Ngày')
            : ('⏳ -' + effDays + ' Ngày' + (effDays < cm.daysCost ? ' (Giảm)' : ''));
          return '<div class="dt25-method-card' + cardCls + '">' +
            '<div class="dt25-method-head"><b>' + esc(cm.icon + ' ' + cm.name) + '</b><span class="dt24-tag">' + esc(cm.tag) + '</span></div>' +
            '<div class="dt25-method-cost">' +
              '<span class="dt25-cost-chip">💎 -' + cm.goldCost + ' LT</span>' +
              (cm.matCost > 0 ? '<span class="dt25-cost-chip">🪨 -' + cm.matCost + ' VL</span>' : '') +
              '<span class="dt25-cost-chip' + dayChipCls + '">' + esc(dayLabel) + '</span>' +
              '<span class="dt25-cost-chip">+' + effGainE + ' LN / +' + effGainM + ' VH</span>' +
              (cm.healPct > 0 ? '<span class="dt25-cost-chip">💚 +' + Math.round(cm.healPct * 100) + '% HP</span>' : '') +
              (cm.heartDemonAdd > 0 ? '<span class="dt25-cost-chip time-warn">🔥 +' + cm.heartDemonAdd + ' trận Tâm Ma</span>' : '') +
            '</div>' +
            '<div class="dt24-slot-sub" style="flex:1">' + esc(cm.desc) + (willExpire ? ' <b style="color:#ff9b85">⚠ Sẽ cạn Thiên Thời Hồi này!</b>' : '') + '</div>' +
            '<button type="button" class="dt24-btn ' + (cm.id === 'blood_insight' ? 'dt25-btn-danger' : 'jade') + '" ' + (locked || !canAfford ? 'disabled ' : '') + 'data-cultivate-method="' + esc(cm.id) + '" data-manual-id="' + esc(mid) + '">' +
              (canAfford ? (esc(cm.icon) + ' Tu luyện bằng phương thức này') : 'Thiếu Linh thạch / Vật liệu') +
            '</button>' +
          '</div>';
        }).join('');
        cultivationHtml = bottleneckNote + '<div class="dt25-methods-grid">' + methodCards + '</div>';
      }
    }

    // 2. Unique Per-Manual Breakthrough Condition Card
    let breakHtml = '';
    if (entry.unlocked && !status.maxed && status.rule) {
      const r = status.rule;
      const trialDays = DT.effectiveDaysCost(hero, 1, 'trial', S);
      const costSummary = '💎 ' + status.goldCost + ' LT' +
        (status.matCost > 0 ? (' · 🪨 ' + status.matCost + ' VL') : '') +
        ' · ⏳ ' + (status.effectiveDays > 0 ? (status.effectiveDays + ' Ngày') : '0 Ngày');
      breakHtml =
        '<div class="dt25-break-box' + (status.conditionMet ? ' met' : '') + '">' +
          '<div class="dt24-card-head" style="margin-bottom:6px">' +
            '<h3>' + esc(r.metricIcon) + ' Điều Kiện Đột Phá Đặc Hữu · Lên ' + esc(status.req.name) + ' (' + esc(status.req.stageLabel) + ')</h3>' +
            '<span class="dt24-tag">' + (status.conditionMet ? '✓ ĐÃ ĐẠT ĐIỀU KIỆN' : (status.metricCurrent + ' / ' + status.metricTarget)) + '</span>' +
          '</div>' +
          '<div style="font-size:12.5px;color:#fff0cf;margin-bottom:4px"><b>' + esc(r.conditionTitle) + '</b> — <span>' + esc(r.metricLabel) + '</span></div>' +
          '<div class="dt24-slot-sub" style="margin-bottom:7px">' + esc(r.metricHow) + ' <i>(Thực chiến tăng tiến độ miễn phí 0 Ngày!)</i></div>' +
          '<div class="dt24-stat-cell" style="margin-bottom:8px">' +
            '<div class="dt24-stat-row"><span>Tiến độ điều kiện đặc hữu</span><b>' + status.metricCurrent + ' / ' + status.metricTarget + '</b></div>' +
            '<div class="dt24-bar gold"><i style="width:' + metricPct + '%"></i></div>' +
          '</div>' +
          '<div class="dt24-slot-sub" style="margin-bottom:8px">' +
            'Chi phí đột phá an toàn: <b>' + esc(costSummary) + '</b> · Nội tại khai mở: <b style="color:#9ef5ca">' + esc(r.passiveUnlock) + '</b>' +
            (status.willExpireTime ? ' · <b style="color:#ff9b85">⚠ Đột phá an toàn sẽ làm cạn Thiên Thời Hồi này (có thể chọn Cưỡng Ép 0 Ngày)!</b>' : '') +
          '</div>' +
          '<div class="dt24-actions">' +
            (!status.conditionMet
              ? '<button type="button" class="dt24-btn" ' + (locked ? 'disabled ' : '') + 'data-trial-manual="' + esc(mid) + '">⚔ Huyễn Cảnh Thí Luyện (-20 LT · ' + (trialDays > 0 ? ('-' + trialDays + ' Ngày') : '0 Ngày') + ' · +2 tiến độ)</button>'
              : '') +
            (status.canBreakSafe
              ? '<button type="button" class="dt24-btn primary" ' + (locked ? 'disabled ' : '') + 'data-break-manual="' + esc(mid) + '">✦ ĐỘT PHÁ AN TOÀN LÊN ' + esc(status.req.name.toUpperCase()) + ' (-' + status.goldCost + ' LT' + (status.effectiveDays > 0 ? (' · -' + status.effectiveDays + ' Ngày') : '') + ')</button>'
              : '') +
            (status.canBreakForced && status.effectiveDays > 0
              ? '<button type="button" class="dt24-btn dt25-btn-danger" ' + (locked ? 'disabled ' : '') + 'data-break-forced="' + esc(mid) + '">🔥 CƯỠNG ÉP ĐỘT PHÁ (0 Ngày · +2 trận Tâm Ma)</button>'
              : '') +
            '<button type="button" class="dt24-btn" data-goto-tab="library">← Về Thư Viện</button>' +
          '</div>' +
        '</div>';
    } else if (!entry.unlocked) {
      breakHtml = '<div class="dt24-slot-sub" style="margin-top:8px">🔒 Chưa mở khóa (' + (entry.shards || 0) + '/' + q.shards + ' tàn quyển). Nguồn thu thập: <b>' + esc(m.source) + '</b> hoặc ghé <b>Tàng Kinh Bí Các</b>.</div>' +
        '<div class="dt24-actions" style="margin-top:8px"><button type="button" class="dt24-btn" data-goto-tab="library">← Về Thư Viện</button></div>';
    } else {
      breakHtml = '<div class="dt24-actions" style="margin-top:10px"><button type="button" class="dt24-btn" data-goto-tab="library">← Về Thư Viện</button></div>';
    }

    const rankRows = m.levels.map(lv => {
      const isUnlocked = entry.unlocked && entry.rank >= lv.rank;
      const isNext = entry.unlocked && entry.rank + 1 === lv.rank && lv.rank <= maxR;
      const blockedSub = lv.rank > maxR;
      const rMeta = DATA.getRankInfo(lv.rank);
      const lvRule = lv.rank >= 2 ? DATA.getBreakthroughRule(mid, lv.rank) : null;
      return '<div class="dt24-rank-row' + (isUnlocked ? ' unlocked' : '') + (isNext ? ' next' : '') + (blockedSub ? ' blocked-sub' : '') + '">' +
        '<div class="dt24-manual-meta"><span><b>Cấp ' + lv.rank + ' · ' + esc(rMeta.name) + '</b> (' + esc(rMeta.stageLabel) + ')</span><span>' + (blockedSub ? '🔒 Chỉ Chủ Kinh đạt Chứng Đạo' : isUnlocked ? '✓ ĐÃ KHAI MỞ' : (lvRule ? ('Cần Viên Mãn · ' + lvRule.goldCost + ' LT · ' + lvRule.daysCost + ' Ngày') : ('Cần ' + rMeta.enlightenment + ' LN'))) + '</span></div>' +
        '<div style="color:#f4d68c;font-size:11.5px;margin:4px 0">' + esc(formatStatDelta(lv.stats)) + '</div>' +
        '<div><b style="color:#9ef5ca">✦ ' + esc(lv.passiveName) + '</b> <small style="color:#b8aa8a">[' + esc(lv.fx.cap || 'cố định') + ']</small></div>' +
        '<div class="dt24-slot-sub" style="margin-top:2px">' + esc(lv.passiveDesc) + '</div>' +
        '<div style="font-size:10.5px;color:#93b6aa;margin-top:4px">' + (lvRule ? (esc(lvRule.metricIcon) + ' Đột phá đặc hữu: <b>' + esc(lvRule.conditionTitle) + '</b> (' + esc(lvRule.metricLabel) + ' ×' + lvRule.target + ')') : ('Khởi đầu: ' + esc(lv.trialCondition))) + '</div>' +
      '</div>';
    }).join('');

    return '<section class="dt24-card" style="margin-bottom:12px">' +
      '<div class="dt24-card-head"><h3>' + esc(dao.sigil + ' ' + m.name) + '</h3><span class="dt24-tag" style="color:' + q.color + '">' + esc(q.name) + ' cấp · ' + esc(m.role) + ' · ' + esc(curRankInfo.name) + ' (' + (entry.rank || 0) + '/' + maxR + ')</span></div>' +
      '<p class="dt24-slot-sub" style="margin:0">' + esc(m.summary) + ' · Nguồn: <b>' + esc(m.source) + '</b></p>' +
      '<div class="dt24-progress-triple">' +
        '<div class="dt24-stat-cell"><div class="dt24-stat-row"><span>Độ lĩnh ngộ (tới Viên Mãn)</span><b>' + entry.enlightenment + ' / ' + (nextReq.enlightenment || 1000) + '</b></div><div class="dt24-bar"><i style="width:' + enlPct + '%"></i></div></div>' +
        '<div class="dt24-stat-cell"><div class="dt24-stat-row"><span>Độ vận hành (tới Viên Mãn)</span><b>' + entry.mastery + ' / ' + (nextReq.mastery || 1000) + '</b></div><div class="dt24-bar blue"><i style="width:' + mastPct + '%"></i></div></div>' +
        '<div class="dt24-stat-cell"><div class="dt24-stat-row"><span>' + esc(status.rule ? (status.rule.metricIcon + ' Điều kiện đặc hữu') : 'Cấp hiện tại') + '</span><b>' + (status.rule ? (status.metricCurrent + ' / ' + status.metricTarget) : (entry.rank + '/' + maxR)) + '</b></div><div class="dt24-bar gold"><i style="width:' + metricPct + '%"></i></div></div>' +
      '</div>' +
      '<div class="dt24-slot-sub">' + esc(status.reason) + '</div>' +
      cultivationHtml +
      breakHtml +
    '</section>' +
    diffHtml +
    '<section class="dt24-card"><div class="dt24-card-head"><h3>🌳 Cây 6 Cấp Công Pháp & Điều Kiện Đột Phá Đặc Hữu</h3><span class="dt24-tag">Đại Sư → Chứng Đạo</span></div><div class="dt24-rank-list">' + rankRows + '</div></section>';
  }

  function renderResonanceTab(hero, hd, loadout, DT) {
    const DATA = DT.DATA;
    const rootDao = DATA.DAO_BY_ID[hd.rootDaoId];
    const all10ForHero = DATA.RESONANCES.filter(r => r.rootDaoId === hd.rootDaoId);
    const activeRes = loadout.activeResonance;
    const activeSyns = DT.getActivePartySynergies(S);
    const meta = DT.getMetaCodex();
    const locked = !DT.canModifyLoadout();

    const activeResHtml = activeRes
      ? '<section class="dt24-card" style="margin-bottom:12px">' +
          '<div class="dt24-card-head"><h3>✦ Đạo Cộng Minh Đang Kích Hoạt · ' + esc(activeRes.name) + '</h3><span class="dt24-tag">Tầng ' + activeRes.activeTier + '/5 · ' + esc(activeRes.tierMeta.name) + '</span></div>' +
          '<p class="dt24-slot-sub" style="margin:0 0 8px">' + esc(activeRes.desc) + ' · Giới hạn kích hoạt: <b>' + esc(activeRes.triggerLimit) + '</b></p>' +
          '<div class="dt24-progress-triple">' +
            '<div class="dt24-stat-cell"><div class="dt24-stat-row"><span>Loại A · Tài nguyên</span></div><div class="dt24-slot-sub">' + esc(activeRes.resourceSupport) + '</div></div>' +
            '<div class="dt24-stat-cell"><div class="dt24-stat-row"><span>Loại B · Sát thương</span></div><div class="dt24-slot-sub">' + esc(activeRes.damageSupport) + '</div></div>' +
            '<div class="dt24-stat-cell"><div class="dt24-stat-row"><span>Loại C · Vận hành</span></div><div class="dt24-slot-sub">' + esc(activeRes.utilitySupport) + '</div></div>' +
          '</div>' +
          '<div class="dt24-res-tiers">' + activeRes.tiers.map(t =>
            '<div class="dt24-res-tier' + (t.rank <= activeRes.activeTier ? ' active' : '') + '"><b>Tầng ' + t.rank + ' · ' + esc(t.title) + '</b><div class="dt24-slot-sub" style="margin-top:3px">' + esc(t.effect) + '</div></div>'
          ).join('') + '</div>' +
        '</section>'
      : '<section class="dt24-card" style="margin-bottom:12px"><div class="dt24-card-head"><h3>✦ Chưa Kích Hoạt Đạo Cộng Minh</h3></div><p class="dt24-slot-sub">Chọn một Đạo Phụ bên dưới để khai mở Cộng Minh riêng giữa <b>' + esc(rootDao.name) + '</b> và Đạo Phụ!</p></section>';

    const heroResGrid = '<section class="dt24-card" style="margin-bottom:12px"><div class="dt24-card-head"><h3>🔮 10 Tổ Hợp Cộng Minh Của ' + esc(hero.n) + ' (' + esc(rootDao.name) + ')</h3><span class="dt24-tag">50 Tổ hợp toàn game · Đã mở ' + Object.keys(meta.unlockedResonances).length + '/50</span></div>' +
      '<div class="dt24-manual-grid">' + all10ForHero.map(r => {
        const subD = DATA.DAO_BY_ID[r.subDaoId];
        const isCurrent = hd.subDaoId === r.subDaoId;
        return '<div class="dt24-manual-card' + (isCurrent ? ' equipped owned' : '') + '">' +
          '<div class="dt24-manual-meta"><span>+ ' + esc(subD.sigil + ' ' + subD.name) + '</span><span>' + (isCurrent ? '✦ ĐANG DÙNG' : esc(r.triggerLimit)) + '</span></div>' +
          '<h4>' + esc(r.name) + '</h4>' +
          '<p>' + esc(r.desc) + '</p>' +
          (!isCurrent ? '<div class="dt24-actions"><button type="button" class="dt24-btn jade" ' + (locked ? 'disabled ' : '') + 'data-pick-subdao="' + esc(r.subDaoId) + '">Chọn làm Đạo Phụ</button></div>' : '') +
        '</div>';
      }).join('') + '</div></section>';

    const synHtml = '<section class="dt24-card" style="margin-bottom:12px"><div class="dt24-card-head"><h3>🤝 Cộng Hưởng Đội Hình Giữa 5 Đạo Căn Nguyên (' + activeSyns.length + '/10 đang kích hoạt)</h3></div>' +
      '<div class="dt24-passive-list">' + DATA.PARTY_SYNERGIES.map(syn => {
        const on = activeSyns.some(x => x.id === syn.id);
        return '<div class="dt24-passive-item" style="' + (on ? 'border-color:#7ce2b2;background:rgba(28,74,54,.32)' : 'opacity:.6') + '">' +
          '<header><b>' + (on ? '✦ ' : '🔒 ') + esc(syn.name) + '</b><small>' + esc(syn.pair.join(' + ')) + '</small></header>' +
          '<p>' + esc(syn.desc) + '</p>' +
        '</div>';
      }).join('') + '</div></section>';

    const history = (S?.daoTang?.history || []).slice(0, 14);
    const histHtml = '<section class="dt24-card"><div class="dt24-card-head"><h3>📜 Lịch Sử Lĩnh Ngộ & Thành Tựu Công Pháp</h3><span class="dt24-tag">Khám phá vĩnh viễn: ' + Object.keys(meta.discoveredManuals).length + '/75 bộ · ' + meta.totalBreakthroughs + ' lần đột phá</span></div>' +
      (history.length
        ? '<div style="display:flex;flex-direction:column;gap:5px">' + history.map(h => '<div class="dt24-slot-sub">• [Tầng ' + h.floor + '] ' + esc(h.text) + '</div>').join('') + '</div>'
        : '<div class="dt24-slot-sub">Chưa có ghi chép đột phá mới trong hành trình này.</div>') +
    '</section>';

    return activeResHtml + heroResGrid + synHtml + histHtml;
  }

  function renderModal() {
    const DT = global.HHL_DAOTANG;
    if (!DT || typeof S === 'undefined' || !S) return;
    DT.ensureState(S);
    const hero = resolveSelectedHero();
    if (!hero) return;
    const hd = DT.ensureHeroDaoTang(hero, S);
    const loadout = DT.computeHeroLoadout(hero, S);
    const heroes = currentHeroes();
    const ownedCount = Object.values(hd.manuals).filter(e => e && e.unlocked).length;
    const locked = !DT.canModifyLoadout();
    const t = DT.getTimeStatus(S);

    let overlay = document.getElementById('dt24-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'dt24-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Đạo Tạng Công Pháp');
      document.body.appendChild(overlay);
    }

    let tabBody = '';
    if (uiState.tab === 'overview') tabBody = renderOverviewTab(hero, hd, loadout, DT);
    else if (uiState.tab === 'library') tabBody = renderLibraryTab(hero, hd, DT);
    else if (uiState.tab === 'detail') tabBody = renderDetailTab(hero, hd, DT);
    else tabBody = renderResonanceTab(hero, hd, loadout, DT);

    const feedbackHtml = uiState.feedback
      ? '<div class="dt24-feedback' + (uiState.feedback.warn ? ' warn' : '') + '">' + esc(uiState.feedback.text) + '</div>'
      : '';

    const timePillHtml = t
      ? '<span class="dt24-pill' + (t.urgency === 'critical' || t.urgency === 'expired' ? ' lock' : '') + '" title="' + esc(t.crisis.crisisTitle) + '">⏳ ' + esc(t.crisis.roman) + ': ' + t.daysLeft + '/' + t.maxDays + ' Ngày</span>'
      : '';
    const demonPillHtml = t?.heartDemonActive
      ? '<span class="dt24-pill lock" title="Thắng thực chiến để hóa giải Tâm Ma">🔥 Tâm Ma -15% HP/Thủ (' + t.heartDemonBattles + ' trận)</span>'
      : '';

    overlay.innerHTML =
      '<div class="dt24-shell">' +
        '<header class="dt24-head">' +
          '<div class="dt24-title-wrap">' +
            '<div class="dt24-seal">藏</div>' +
            '<div><h2>ĐẠO TẠNG · BÁCH KHOA CÔNG PHÁP</h2><small>15 Đạo · 75 Công Pháp · 375 Điều Kiện Đột Phá Đặc Hữu · Thiên Thời Sinh Tử</small></div>' +
          '</div>' +
          '<div class="dt24-head-right">' +
            timePillHtml +
            demonPillHtml +
            (locked ? '<span class="dt24-pill lock">⚔ Đang giao chiến · Khóa đổi cấu hình</span>' : '<span class="dt24-pill">✦ Có thể tu luyện & đổi cấu hình</span>') +
            '<span class="dt24-pill">📜 ' + ownedCount + '/75 · 💎 ' + (S.gold || 0) + ' LT · 🪨 ' + (S.mats || 0) + ' VL</span>' +
            '<button type="button" id="dt24-close-btn" class="dt24-close">Đóng (Esc)</button>' +
          '</div>' +
        '</header>' +
        '<div class="dt24-subbar">' +
          '<div class="dt24-heroes">' + heroes.map(h => {
            const id = h.heroId || h.n;
            const act = id === (hero.heroId || hero.n);
            const realm = typeof cultInfo === 'function' ? cultInfo(h.lv).realm : 'Luyện Khí';
            return '<button type="button" class="dt24-hero-btn' + (act ? ' active' : '') + '" data-select-hero="' + esc(id) + '">' +
              (h._dtBlockedRealm ? '<i class="dt24-dot" title="Chờ đột phá Chủ Kinh"></i>' : '') +
              esc(h.n) + ' · <small>' + esc(realm) + '</small>' +
            '</button>';
          }).join('') + '</div>' +
          '<div class="dt24-tabs">' +
            '<button type="button" class="dt24-tab' + (uiState.tab === 'overview' ? ' active' : '') + '" data-tab="overview">🏛 Tổng Quan Đạo</button>' +
            '<button type="button" class="dt24-tab' + (uiState.tab === 'library' ? ' active' : '') + '" data-tab="library">📚 Thư Viện (75)</button>' +
            '<button type="button" class="dt24-tab' + (uiState.tab === 'detail' ? ' active' : '') + '" data-tab="detail">📖 Chi Tiết & Đột Phá</button>' +
            '<button type="button" class="dt24-tab' + (uiState.tab === 'resonance' ? ' active' : '') + '" data-tab="resonance">✦ Đạo Cộng Minh</button>' +
          '</div>' +
        '</div>' +
        '<div class="dt24-body">' + feedbackHtml + tabBody + '</div>' +
      '</div>';

    // Wire events
    overlay.querySelector('#dt24-close-btn').onclick = closeDaoTang;
    overlay.onclick = (e) => { if (e.target === overlay) closeDaoTang(); };

    overlay.querySelectorAll('[data-select-hero]').forEach(btn => {
      btn.onclick = () => {
        uiState.heroId = btn.dataset.selectHero;
        uiState.selectedManualId = null;
        uiState.daoFilter = 'all';
        setFeedback(null);
        renderModal();
      };
    });

    overlay.querySelectorAll('[data-tab]').forEach(btn => {
      btn.onclick = () => { uiState.tab = btn.dataset.tab; setFeedback(null); renderModal(); };
    });

    overlay.querySelectorAll('[data-goto-tab]').forEach(btn => {
      btn.onclick = () => { uiState.tab = btn.dataset.gotoTab; setFeedback(null); renderModal(); };
    });

    overlay.querySelectorAll('[data-lib-filter]').forEach(btn => {
      btn.onclick = () => { uiState.libFilter = btn.dataset.libFilter; uiState.daoFilter = 'all'; renderModal(); };
    });

    overlay.querySelectorAll('[data-dao-filter]').forEach(btn => {
      btn.onclick = () => { uiState.daoFilter = btn.dataset.daoFilter; renderModal(); };
    });

    overlay.querySelectorAll('[data-open-detail]').forEach(btn => {
      btn.onclick = () => { uiState.selectedManualId = btn.dataset.openDetail; uiState.tab = 'detail'; setFeedback(null); renderModal(); };
    });

    const applySubBtn = overlay.querySelector('#dt24-apply-subdao');
    if (applySubBtn) {
      applySubBtn.onclick = () => {
        const sel = overlay.querySelector('#dt24-subdao-select');
        const val = sel?.value;
        if (!val) return setFeedback('Hãy chọn một trong 10 Đạo Tự Do làm Đạo Phụ.', true), renderModal();
        const r = DT.selectSubDao(hero, val, S);
        setFeedback(r.ok ? ('✦ Đã kích hoạt Đạo Phụ ' + r.dao.name + (r.resonance ? (' · Cộng Minh: ' + r.resonance.name) : '') + '!') : r.reason, !r.ok);
        renderModal();
        refreshClockHud();
      };
    }

    overlay.querySelectorAll('[data-pick-subdao]').forEach(btn => {
      btn.onclick = () => {
        const r = DT.selectSubDao(hero, btn.dataset.pickSubdao, S);
        setFeedback(r.ok ? ('✦ Đã kích hoạt Đạo Phụ ' + r.dao.name + (r.resonance ? (' · Cộng Minh: ' + r.resonance.name) : '') + '!') : r.reason, !r.ok);
        renderModal();
        refreshClockHud();
      };
    });

    overlay.querySelectorAll('[data-equip-main]').forEach(btn => {
      btn.onclick = () => {
        const r = DT.equipManual(hero, btn.dataset.equipMain, 'main', S);
        setFeedback(r.ok ? '✦ Đã chuyển Bản Mệnh Chủ Kinh (tiến độ cũ được giữ nguyên).' : r.reason, !r.ok);
        renderModal();
      };
    });

    overlay.querySelectorAll('[data-equip-sub]').forEach(btn => {
      btn.onclick = () => {
        const r = DT.equipManual(hero, btn.dataset.equipSub, 'sub', S);
        setFeedback(r.ok ? '✦ Đã cập nhật Phụ Chương Chủ Tu.' : r.reason, !r.ok);
        renderModal();
      };
    });

    overlay.querySelectorAll('[data-equip-subdao-main]').forEach(btn => {
      btn.onclick = () => {
        const r = DT.equipManual(hero, btn.dataset.equipSubdaoMain, 'subDaoMain', S);
        setFeedback(r.ok ? '✦ Đã đổi Chủ Kinh Đạo Phụ.' : r.reason, !r.ok);
        renderModal();
      };
    });

    overlay.querySelectorAll('[data-equip-subdao-sub]').forEach(btn => {
      btn.onclick = () => {
        const r = DT.equipManual(hero, btn.dataset.equipSubdaoSub, 'subDaoSub', S);
        setFeedback(r.ok ? '✦ Đã cập nhật Phụ Chương Đạo Phụ.' : r.reason, !r.ok);
        renderModal();
      };
    });

    overlay.querySelectorAll('[data-buy-manual]').forEach(btn => {
      btn.onclick = () => {
        const r = DT.buyFromShop(hero, btn.dataset.buyManual, S);
        setFeedback(r.ok ? ('📜 Đã thỉnh bí tịch ' + r.manual.name + ' vào Đạo Tạng!') : r.reason, !r.ok);
        renderModal();
      };
    });

    overlay.querySelectorAll('[data-cultivate-method]').forEach(btn => {
      btn.onclick = () => {
        const r = DT.cultivateManual(hero, btn.dataset.manualId, btn.dataset.cultivateMethod, S);
        if (r.ok) {
          const extras = [];
          extras.push('-' + r.goldCost + ' LT' + (r.matCost ? (' -' + r.matCost + ' VL') : ''));
          extras.push(r.actualDays > 0 ? ('-' + r.actualDays + ' Ngày · Còn ' + r.daysLeft + ' Ngày') : '0 Ngày');
          if (r.healed > 0) extras.push('+' + r.healed + ' HP');
          if (r.isBottleneck) extras.push('Bình Cảnh ×50%');
          if (r.method.heartDemonAdd > 0) extras.push('🔥 Tâm Ma (' + r.heartDemonBattles + ' trận)');
          if (r.nowPerfected) extras.push('✦ ĐÃ VIÊN MÃN — HÃY HOÀN THÀNH ĐIỀU KIỆN ĐẶC HỮU ĐỂ ĐỘT PHÁ!');
          setFeedback(r.method.icon + ' ' + r.method.name + ': +' + r.gainE + ' LN, +' + r.gainM + ' VH (' + extras.join(' · ') + ').', r.method.heartDemonAdd > 0 || r.isBottleneck);
        } else {
          setFeedback(r.reason, true);
        }
        renderModal();
        refreshClockHud();
      };
    });

    overlay.querySelectorAll('[data-trial-manual]').forEach(btn => {
      btn.onclick = () => openTrialChallenge(hero, btn.dataset.trialManual);
    });

    overlay.querySelectorAll('[data-break-manual]').forEach(btn => {
      btn.onclick = () => {
        const r = DT.breakthroughManual(hero, btn.dataset.breakManual, S, { forced: false });
        if (r.ok) {
          setFeedback('✦ ĐỘT PHÁ THÀNH CÔNG lên ' + r.rankInfo.name + ' (' + r.newRank + '/6)! Khai mở: ' + r.levelInfo.passiveName + (r.timeRes?.actualDays ? (' (-' + r.timeRes.actualDays + ' Ngày)') : '') + (r.realmAdvanced ? ' · Tu vi đồng thời đột phá Đại Cảnh Giới!' : ''), false);
        } else {
          setFeedback(r.reason, true);
        }
        renderModal();
        refreshClockHud();
      };
    });

    overlay.querySelectorAll('[data-break-forced]').forEach(btn => {
      btn.onclick = () => {
        const r = DT.breakthroughManual(hero, btn.dataset.breakForced, S, { forced: true });
        if (r.ok) {
          setFeedback('🔥 CƯỠNG ÉP ĐỘT PHÁ THÀNH CÔNG lên ' + r.rankInfo.name + ' (' + r.newRank + '/6 · 0 Ngày)! Khai mở: ' + r.levelInfo.passiveName + ' · Nhận +2 trận Tâm Ma (-15% HP/Thủ).', true);
        } else {
          setFeedback(r.reason, true);
        }
        renderModal();
        refreshClockHud();
      };
    });

    syncNavButtons();
    refreshClockHud();
  }

  function openDaoTang(initialTab, heroId) {
    if (typeof S === 'undefined' || !S || !global.HHL_DAOTANG) return;
    if (heroId) uiState.heroId = heroId;
    if (initialTab) uiState.tab = initialTab;
    setFeedback(null);
    renderModal();
  }

  function closeDaoTang() {
    document.getElementById('dt24-trial-modal')?.remove();
    document.getElementById('dt24-overlay')?.remove();
    syncNavButtons();
    refreshClockHud();
  }

  function hasAnyReadyBreakthrough() {
    const DT = global.HHL_DAOTANG;
    if (!DT || typeof S === 'undefined' || !S?.party) return false;
    for (const h of S.party) {
      if (!h) continue;
      if (h._dtBlockedRealm) return true;
      const hd = DT.ensureHeroDaoTang(h, S);
      if (hd?.mainManualId && DT.getBreakthroughStatus(h, hd.mainManualId, S).canBreak) return true;
    }
    return false;
  }

  function syncNavButtons() {
    const ready = hasAnyReadyBreakthrough();
    document.querySelectorAll('.dt24-nav-btn').forEach(btn => {
      btn.classList.toggle('ready-glow', ready);
    });
  }

  function refreshClockHud() {
    const DT = global.HHL_DAOTANG;
    if (!DT || typeof S === 'undefined' || !S || !document.getElementById('worldline')) return;
    const t = DT.getTimeStatus(S);
    if (!t) return;
    let hud = document.getElementById('dt25-clock-hud');
    if (!hud) {
      hud = document.createElement('section');
      hud.id = 'dt25-clock-hud';
      hud.setAttribute('aria-live', 'polite');
      const wl = document.getElementById('worldline');
      wl.insertAdjacentElement('afterend', hud);
    }
    hud.className = 'urgency-' + t.urgency;
    const daysText = t.daysLeft > 0
      ? ('Còn ' + t.daysLeft + '/' + t.maxDays + ' Ngày')
      : ('☠ ĐÃ LỠ HẸN (0/' + t.maxDays + ')');
    const subText = t.daysLeft > 0
      ? ('Biến cố: <b>' + esc(t.crisis.keyCharacter) + '</b> — ' + esc(t.crisis.crisisTitle))
      : ('☠ ' + esc(t.crisis.expiredText));

    const pills = [];
    if (t.bottleneckActive) {
      pills.push('<span class="dt25-status-pill" title="Đánh thắng 1 trận thực chiến để phá giải Bình Cảnh">⚠ Bình Cảnh ×50%</span>');
    }
    if (t.heartDemonActive) {
      pills.push('<span class="dt25-status-pill danger" title="Thắng thực chiến để hóa giải Tâm Ma">🔥 Tâm Ma -15% HP/Thủ (' + t.heartDemonBattles + ' trận)</span>');
    }
    if (t.deadCharacters.length > 0) {
      pills.push('<span class="dt25-status-pill danger">☠ Tổn thất: ' + t.deadCharacters.length + '/3</span>');
    }
    if (!pills.length) {
      pills.push('<span class="dt25-status-pill safe">✦ Đạo tâm ổn định</span>');
    }

    hud.innerHTML =
      '<div class="dt25-clock-left">' +
        '<div class="dt25-clock-title">' +
          '<span>⏳ THIÊN THỜI · ' + esc(t.crisis.roman) + ' (' + esc(t.crisis.place) + ')</span>' +
          '<span class="dt25-clock-days">' + esc(daysText) + '</span>' +
        '</div>' +
        '<div class="dt25-clock-sub">' + subText + '</div>' +
      '</div>' +
      '<div class="dt25-clock-right">' +
        pills.join('') +
        '<button type="button" class="dt24-btn primary" id="dt25-hud-open-btn">📜 Tu Luyện & Đạo Tạng</button>' +
      '</div>';

    const openBtn = hud.querySelector('#dt25-hud-open-btn');
    if (openBtn) {
      openBtn.onclick = () => openDaoTang('detail');
    }
  }

  function mountNavButtons() {
    // 1. Add 📜 Đạo Tạng to map side toolbar right after 🧘 Tu vi
    const side = document.querySelector('#map-area .side');
    if (side && !document.getElementById('dt24-side-btn')) {
      const btn = document.createElement('button');
      btn.id = 'dt24-side-btn';
      btn.type = 'button';
      btn.className = 'dt24-nav-btn';
      btn.textContent = '📜 Đạo Tạng';
      btn.title = 'Mở Đạo Tạng · 15 Đạo & 75 Công Pháp (Phím T)';
      btn.onclick = () => openDaoTang('overview');
      const cultb = document.getElementById('cultb');
      if (cultb && cultb.parentNode === side) cultb.insertAdjacentElement('afterend', btn);
      else side.appendChild(btn);
    }

    // 2. Add 📜 Đạo Tạng to session tools bar so it is also inspectable during combat
    const bar = document.getElementById('v12-session-tools');
    if (bar && !document.getElementById('dt24-bar-btn')) {
      const btn = document.createElement('button');
      btn.id = 'dt24-bar-btn';
      btn.type = 'button';
      btn.className = 'dt24-nav-btn';
      btn.textContent = '📜 Đạo Tạng';
      btn.title = 'Đạo Tạng · Công Pháp & Cộng Minh (T)';
      btn.onclick = () => openDaoTang('overview');
      bar.insertBefore(btn, bar.firstChild);
    }

    syncNavButtons();
    refreshClockHud();
  }

  function bootUi() {
    mountNavButtons();
    setTimeout(mountNavButtons, 600);
    setTimeout(mountNavButtons, 1800);

    // Keep Thiên Thời HUD synchronized whenever the main map paints or a new run starts
    if (typeof global.paint === 'function' && !global.paint.__v25ClockWrapped) {
      const basePaint = global.paint;
      global.paint = function () {
        const res = basePaint.apply(this, arguments);
        try { refreshClockHud(); } catch (_) {}
        return res;
      };
      global.paint.__v25ClockWrapped = true;
    }

    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) return;
      const open = !!document.getElementById('dt24-overlay');
      if (e.key === 'Escape' && open) {
        e.preventDefault();
        closeDaoTang();
        return;
      }
      if ((e.key === 't' || e.key === 'T') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (document.getElementById('hhl-talk-overlay') || document.getElementById('v22-settings-modal')) return;
        if (typeof S !== 'undefined' && S && document.body.classList.contains('game-started')) {
          e.preventDefault();
          if (open) closeDaoTang();
          else openDaoTang('overview');
        }
      }
    });

    if (global.HHL_HOOKS && typeof global.HHL_HOOKS.register === 'function') {
      global.HHL_HOOKS.register('onBattleEnd', 'v24-daotang-ui-glow', () => { syncNavButtons(); refreshClockHud(); }, 60);
      global.HHL_HOOKS.register('onFloorEnter', 'v24-daotang-ui-mount', () => { mountNavButtons(); refreshClockHud(); }, 60);
      global.HHL_HOOKS.register('afterLoad', 'v25-daotang-clock-load', () => refreshClockHud(), 60);
    }
  }

  global.HHL_DAOTANG_UI = {
    open: openDaoTang,
    close: closeDaoTang,
    refreshClockHud,
    refresh: () => { if (document.getElementById('dt24-overlay')) renderModal(); syncNavButtons(); refreshClockHud(); }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootUi, { once: true });
  else bootUi();
})(typeof window !== 'undefined' ? window : globalThis);
