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
    const dao = DATA.DAO_BY_ID[m.daoId];

    document.getElementById('dt24-trial-modal')?.remove();
    const wrap = document.createElement('div');
    wrap.id = 'dt24-trial-modal';
    wrap.className = 'dt24-trial-backdrop';
    wrap.innerHTML =
      '<div class="dt24-trial-card">' +
        '<div class="dt24-manual-meta"><span>⚔ ' + esc(req.trial.toUpperCase()) + ' · ' + esc(dao.name) + '</span><span>Mốc ' + nextRank + '/6 · ' + esc(req.name) + '</span></div>' +
        '<h3>' + esc(m.name) + ' — ' + esc(nextLv.passiveName) + '</h3>' +
        '<p style="font-size:12.5px;line-height:1.55;color:#dfd4be;margin:6px 0">Điều kiện chứng minh: <b>' + esc(nextLv.trialCondition) + '</b>.<br>Bản chất nội tại sắp khai mở: <em>' + esc(nextLv.passiveDesc) + '</em></p>' +
        '<p style="font-size:12px;color:#a9cbbd;margin:8px 0 0">Trong huyễn cảnh Thí Luyện, đối thủ đang dồn sát khí chuẩn bị phá thế. Ngươi chọn phương thức vận hành nào để chứng minh đã thông hiểu bộ công pháp này?</p>' +
        '<div class="dt24-trial-choices">' +
          '<button type="button" class="dt24-trial-choice" data-trial-opt="correct">✦ Thuận theo nguyên lý ' + esc(nextLv.passiveName) + ' · vận dụng tài nguyên ' + esc(dao.resource) + ' đúng thời điểm (' + esc(nextLv.fx.cap || '1/vòng') + ').</button>' +
          '<button type="button" class="dt24-trial-choice" data-trial-opt="solid">◆ Giữ vững căn cơ ' + esc(m.role) + ', quan sát sơ hở rồi tích lũy ' + esc(dao.resource) + ' trước khi phản chế.</button>' +
          '<button type="button" class="dt24-trial-choice" data-trial-opt="cancel">✕ Tạm rút khỏi Thí Luyện</button>' +
        '</div>' +
      '</div>';

    wrap.querySelectorAll('[data-trial-opt]').forEach(btn => {
      btn.onclick = () => {
        const opt = btn.dataset.trialOpt;
        wrap.remove();
        if (opt === 'cancel') return;
        const r = DT.completeTrial(hero, manualId, true, S);
        if (r.ok) {
          setFeedback('✦ Vượt ' + req.trial + ' thành công! ' + m.name + ': +' + r.gainE + ' Lĩnh ngộ, +' + r.gainM + ' Vận hành, Đạo chứng ' + r.proofs + '/6.', false);
        } else {
          setFeedback(r.reason || 'Không thể hoàn tất Thí Luyện.', true);
        }
        renderModal();
      };
    });
    document.body.appendChild(wrap);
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
    const entry = hd.manuals[mid] || { unlocked: false, shards: 0, rank: 0, enlightenment: 0, mastery: 0, proofs: 0 };
    const status = DT.getBreakthroughStatus(hero, mid, S);
    const maxR = DT.maxRankForManual(hero, mid, S);
    const locked = !DT.canModifyLoadout();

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
    const proofPct = Math.min(100, Math.round((entry.proofs / Math.max(1, nextReq.proofs || 6)) * 100));

    const actionsHtml = entry.unlocked
      ? '<div class="dt24-actions" style="margin-top:10px">' +
          (!status.maxed ? '<button type="button" class="dt24-btn jade" ' + (locked ? 'disabled ' : '') + 'data-practice-manual="' + esc(mid) + '">🧘 Diễn Luyện (+Lĩnh Ngộ & Vận Hành)</button>' : '') +
          (!status.maxed ? '<button type="button" class="dt24-btn" ' + (locked ? 'disabled ' : '') + 'data-trial-manual="' + esc(mid) + '">⚔ Khiêu Chiến ' + esc(nextReq.trial) + ' (+Đạo Chứng)</button>' : '') +
          (status.canBreak ? '<button type="button" class="dt24-btn primary" ' + (locked ? 'disabled ' : '') + 'data-break-manual="' + esc(mid) + '">✦ ĐỘT PHÁ LÊN ' + esc(status.req.name.toUpperCase()) + '</button>' : '') +
          '<button type="button" class="dt24-btn" data-goto-tab="library">← Về Thư Viện</button>' +
        '</div>'
      : '<div class="dt24-slot-sub" style="margin-top:8px">🔒 Chưa mở khóa (' + (entry.shards || 0) + '/' + q.shards + ' tàn quyển). Nguồn thu thập: <b>' + esc(m.source) + '</b> hoặc ghé <b>Tàng Kinh Bí Các</b>.</div>';

    const rankRows = m.levels.map(lv => {
      const isUnlocked = entry.unlocked && entry.rank >= lv.rank;
      const isNext = entry.unlocked && entry.rank + 1 === lv.rank && lv.rank <= maxR;
      const blockedSub = lv.rank > maxR;
      const rMeta = DATA.getRankInfo(lv.rank);
      return '<div class="dt24-rank-row' + (isUnlocked ? ' unlocked' : '') + (isNext ? ' next' : '') + (blockedSub ? ' blocked-sub' : '') + '">' +
        '<div class="dt24-manual-meta"><span><b>Cấp ' + lv.rank + ' · ' + esc(rMeta.name) + '</b> (' + esc(rMeta.stageLabel) + ')</span><span>' + (blockedSub ? '🔒 Chỉ Chủ Kinh đạt Chứng Đạo' : isUnlocked ? '✓ ĐÃ KHAI MỞ' : ('Cần ' + rMeta.enlightenment + ' LN · ' + rMeta.proofs + ' ĐC')) + '</span></div>' +
        '<div style="color:#f4d68c;font-size:11.5px;margin:4px 0">' + esc(formatStatDelta(lv.stats)) + '</div>' +
        '<div><b style="color:#9ef5ca">✦ ' + esc(lv.passiveName) + '</b> <small style="color:#b8aa8a">[' + esc(lv.fx.cap || 'cố định') + ']</small></div>' +
        '<div class="dt24-slot-sub" style="margin-top:2px">' + esc(lv.passiveDesc) + '</div>' +
        '<div style="font-size:10.5px;color:#93b6aa;margin-top:4px">Điều kiện chứng minh: ' + esc(lv.trialCondition) + '</div>' +
      '</div>';
    }).join('');

    return '<section class="dt24-card" style="margin-bottom:12px">' +
      '<div class="dt24-card-head"><h3>' + esc(dao.sigil + ' ' + m.name) + '</h3><span class="dt24-tag" style="color:' + q.color + '">' + esc(q.name) + ' cấp · ' + esc(m.role) + ' · ' + esc(dao.name) + '</span></div>' +
      '<p class="dt24-slot-sub" style="margin:0">' + esc(m.summary) + ' · Nguồn: <b>' + esc(m.source) + '</b></p>' +
      '<div class="dt24-progress-triple">' +
        '<div class="dt24-stat-cell"><div class="dt24-stat-row"><span>Độ lĩnh ngộ</span><b>' + entry.enlightenment + ' / ' + (nextReq.enlightenment || 1000) + '</b></div><div class="dt24-bar"><i style="width:' + enlPct + '%"></i></div></div>' +
        '<div class="dt24-stat-cell"><div class="dt24-stat-row"><span>Độ vận hành</span><b>' + entry.mastery + ' / ' + (nextReq.mastery || 1000) + '</b></div><div class="dt24-bar blue"><i style="width:' + mastPct + '%"></i></div></div>' +
        '<div class="dt24-stat-cell"><div class="dt24-stat-row"><span>Đạo chứng</span><b>' + entry.proofs + ' / ' + (nextReq.proofs || 6) + '</b></div><div class="dt24-bar gold"><i style="width:' + proofPct + '%"></i></div></div>' +
      '</div>' +
      '<div class="dt24-slot-sub">' + esc(status.reason) + '</div>' +
      actionsHtml +
    '</section>' +
    diffHtml +
    '<section class="dt24-card"><div class="dt24-card-head"><h3>🌳 Cây 6 Cấp Công Pháp & Nội Tại</h3><span class="dt24-tag">Đại Sư → Chứng Đạo</span></div><div class="dt24-rank-list">' + rankRows + '</div></section>';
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

    overlay.innerHTML =
      '<div class="dt24-shell">' +
        '<header class="dt24-head">' +
          '<div class="dt24-title-wrap">' +
            '<div class="dt24-seal">藏</div>' +
            '<div><h2>ĐẠO TẠNG · BÁCH KHOA CÔNG PHÁP</h2><small>15 Đạo · 75 Bộ Công Pháp · 450 Mốc · 50 Tổ Hợp Đạo Cộng Minh</small></div>' +
          '</div>' +
          '<div class="dt24-head-right">' +
            (locked ? '<span class="dt24-pill lock">⚔ Đang giao chiến · Khóa đổi cấu hình</span>' : '<span class="dt24-pill">✦ Có thể đổi cấu hình</span>') +
            '<span class="dt24-pill">📜 ' + ownedCount + '/75 · 💎 ' + (S.gold || 0) + ' LT</span>' +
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
      };
    }

    overlay.querySelectorAll('[data-pick-subdao]').forEach(btn => {
      btn.onclick = () => {
        const r = DT.selectSubDao(hero, btn.dataset.pickSubdao, S);
        setFeedback(r.ok ? ('✦ Đã kích hoạt Đạo Phụ ' + r.dao.name + (r.resonance ? (' · Cộng Minh: ' + r.resonance.name) : '') + '!') : r.reason, !r.ok);
        renderModal();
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

    overlay.querySelectorAll('[data-practice-manual]').forEach(btn => {
      btn.onclick = () => {
        const r = DT.practiceManual(hero, btn.dataset.practiceManual, S);
        setFeedback(r.ok ? ('🧘 Diễn luyện thành công: +' + r.gainE + ' Lĩnh ngộ, +' + r.gainM + ' Vận hành' + (r.giveProof ? ', +1 Đạo chứng!' : '.') + (r.goldCost ? (' (-' + r.goldCost + ' LT)') : ' (miễn phí tầng này)')) : r.reason, !r.ok);
        renderModal();
      };
    });

    overlay.querySelectorAll('[data-trial-manual]').forEach(btn => {
      btn.onclick = () => openTrialChallenge(hero, btn.dataset.trialManual);
    });

    overlay.querySelectorAll('[data-break-manual]').forEach(btn => {
      btn.onclick = () => {
        const r = DT.breakthroughManual(hero, btn.dataset.breakManual, S);
        if (r.ok) {
          setFeedback('✦ ĐỘT PHÁ THÀNH CÔNG lên ' + r.rankInfo.name + ' (' + r.newRank + '/6)! Khai mở: ' + r.levelInfo.passiveName + (r.realmAdvanced ? ' · Tu vi đồng thời đột phá Đại Cảnh Giới!' : ''), false);
        } else {
          setFeedback(r.reason, true);
        }
        renderModal();
      };
    });

    syncNavButtons();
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
  }

  function bootUi() {
    mountNavButtons();
    setTimeout(mountNavButtons, 600);
    setTimeout(mountNavButtons, 1800);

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
      global.HHL_HOOKS.register('onBattleEnd', 'v24-daotang-ui-glow', () => syncNavButtons(), 60);
      global.HHL_HOOKS.register('onFloorEnter', 'v24-daotang-ui-mount', () => mountNavButtons(), 60);
    }
  }

  global.HHL_DAOTANG_UI = {
    open: openDaoTang,
    close: closeDaoTang,
    refresh: () => { if (document.getElementById('dt24-overlay')) renderModal(); syncNavButtons(); }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootUi, { once: true });
  else bootUi();
})(typeof window !== 'undefined' ? window : globalThis);
