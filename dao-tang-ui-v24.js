/* ============================================================================
 * Hồng Hoang Lộ · V26 — Giao Diện Đạo Tạng (dao-tang-ui-v24.js)
 *   • Không còn bất kỳ nút "Bấm để Tu Luyện / Bế Quan" nào!
 *   • 4 Bậc Công Pháp: Hoàng · Huyền · Địa · Thiên (bậc nào cũng lên được Chứng Đạo 6/6,
 *     nhưng bậc cao hơn buff nhiều dòng chỉ số & cường độ nội tại hơn).
 *   • Đạo Phụ gắn trực tiếp từ Bí Tịch Đạo Tự Do đã nhặt được (Rương / Quái / Boss / Bí Các).
 *   • Lên cấp công pháp hoàn toàn bằng Kinh Nghiệm Chiến Đấu + Điều Kiện Thực Chiến Đặc Hữu.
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
      const num = Math.round(v * 10) / 10;
      parts.push((STAT_LABELS[k] || k) + ' +' + num + suffix);
    }
    return parts.join(' · ') || 'Cơ chế đặc thù';
  }

  let uiState = {
    heroId: null,
    tab: 'library',       // Mở từ Túi Đồ; chi tiết sâu nằm trong Tàng Kinh Các
    libFilter: 'owned',   // owned | hero | root | free | all | shop
    daoFilter: 'all',
    qualityFilter: 'all', // all | hoang | huyen | dia | thien
    selectedManualId: null,
    feedback: null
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

  function renderQualityGuideCard(DATA) {
    const cards = DATA.QUALITY_ORDER.map(qid => {
      const q = DATA.QUALITIES[qid];
      return '<div class="dt24-stat-cell" style="border-color:' + q.color + '55">' +
        '<div class="dt24-stat-row"><b style="color:' + q.color + '">◆ ' + esc(q.badge) + '</b><span>×' + q.statMult.toFixed(2) + ' chỉ số</span></div>' +
        '<div class="dt24-slot-sub" style="margin-top:3px">Nội tại ×' + q.fxMult.toFixed(2) + ' · <b>+' + q.extraLines + ' dòng buff phụ</b> · Lên trọn <b>Chứng Đạo (6/6)</b>.</div>' +
      '</div>';
    }).join('');
    return '<section class="dt24-card" style="margin-bottom:12px">' +
      '<div class="dt24-card-head"><h3>📦 4 Bậc Công Pháp (Hoàng · Huyền · Địa · Thiên)</h3><span class="dt24-tag">Rơi từ Rương (C) · Bảo Khố · Quái · Thủ Lĩnh</span></div>' +
      '<div class="dt24-slot-sub" style="margin-bottom:8px">Công pháp <b>không có sẵn từ đầu</b> — hãy đi mở Rương kho báu, hạ Quái vật / Boss để nhặt bí tịch rồi lắp vào nhân vật. Mọi bậc đều có thể <b>chiến đấu tăng kinh nghiệm lên Chứng Đạo (6/6)</b>, riêng bậc cao hơn buff thêm nhiều dòng chỉ số & cường độ nội tại hơn!</div>' +
      '<div class="dt24-stat-grid">' + cards + '</div>' +
    '</section>';
  }

  function renderOverviewTab(hero, hd, loadout, DT) {
    const DATA = DT.DATA;
    const rootDao = DATA.DAO_BY_ID[hd.rootDaoId];
    const subDao = hd.subDaoId ? DATA.DAO_BY_ID[hd.subDaoId] : null;
    const mainM = hd.mainManualId ? DATA.MANUAL_BY_ID[hd.mainManualId] : null;
    const mainEntry = hd.mainManualId ? hd.manuals[hd.mainManualId] : null;
    const subMainM = hd.subDaoMainId ? DATA.MANUAL_BY_ID[hd.subDaoMainId] : null;
    const subMainEntry = hd.subDaoMainId ? hd.manuals[hd.subDaoMainId] : null;
    const locked = !DT.canModifyLoadout();
    const cultivation = typeof cultInfo === 'function'
      ? cultInfo(hero.lv || 1)
      : { tier: Math.max(0, Math.min(5, Math.floor(((hero.lv || 1) - 1) / 9))), stage: ((Math.max(1, hero.lv || 1) - 1) % 9) + 1, realm: 'Luyện Khí', phase: 'Sơ kỳ' };
    const tier = cultivation.tier;
    const nextTier = Math.min(5, tier + 1);
    const atRealmGate = cultivation.stage === 9 && tier < 5 && typeof need === 'function' && Number(hero.xp) >= Number(need(hero.lv));
    const gateCheck = atRealmGate ? DT.canBreakthroughRealm(hero, nextTier, S) : null;
    const actCounts = DT.getCombatActivationCounts();

    const ownedRootManuals = (DATA.MANUALS_BY_DAO[hd.rootDaoId] || []).filter(m => hd.manuals[m.id]?.unlocked);
    const ownedFreeManuals = DATA.MANUALS.filter(m => DATA.DAO_BY_ID[m.daoId]?.kind === 'free' && hd.manuals[m.id]?.unlocked);

    const blockedRequirement = hero._dtBlockedRealm?.noMainManual
      ? 'Hãy tìm và lắp một bí tịch Chủ Kinh thuộc ' + hero._dtBlockedRealm.mainManualName + '. Sau đó nâng bí tịch lên cấp ' + hero._dtBlockedRealm.requiredRankName + ' bằng EXP và điều kiện thực chiến.'
      : 'Nâng ' + (hero._dtBlockedRealm?.mainManualName || 'Chủ Kinh') + ' lên cấp ' + (hero._dtBlockedRealm?.requiredRankName || 'kế tiếp') + ' bằng EXP và điều kiện thực chiến.';
    const blockedHtml = hero._dtBlockedRealm
      ? '<div class="dt24-alert"><div><b>⚠ CỔNG ĐỘT PHÁ TU VI:</b> ' + esc(hero.n) + ' đã viên mãn ' + esc(cultivation.realm) + '! ' + esc(blockedRequirement) + ' Đạt yêu cầu để đột phá <b>' + esc(hero._dtBlockedRealm.nextRealm) + '</b>; EXP tu vi đang được giữ lại.</div>' + (hd.mainManualId ? '<button type="button" class="dt24-btn primary" data-open-detail="' + esc(hd.mainManualId) + '">📖 Xem điều kiện đột phá</button>' : '') + '</div>'
      : '';

    // Chủ Tu Card (requires looting a Root Dao manual!)
    const rootPickerHtml = ownedRootManuals.length
      ? '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0">' +
          '<select id="dt26-root-select" class="dt24-select" ' + (locked ? 'disabled' : '') + '>' +
            ownedRootManuals.map(m => {
              const q = DATA.QUALITIES[m.quality];
              const rk = hd.manuals[m.id]?.rank || 1;
              return '<option value="' + esc(m.id) + '"' + (hd.mainManualId === m.id ? ' selected' : '') + '>[' + esc(q.name) + '] ' + esc(m.name) + ' (Cấp ' + rk + '/6)</option>';
            }).join('') +
          '</select>' +
          '<button type="button" id="dt26-apply-root" class="dt24-btn primary" ' + (locked ? 'disabled' : '') + '>Lắp làm Chủ Kinh</button>' +
        '</div>'
      : '';

    const subSlotsHtml = [0, 1].map(idx => {
      const sid = hd.subManualIds[idx];
      const sm = sid ? DATA.MANUAL_BY_ID[sid] : null;
      const se = sid ? hd.manuals[sid] : null;
      const sq = sm ? DATA.QUALITIES[sm.quality] : null;
      return '<div class="dt24-slot-box">' +
        '<div class="dt24-slot-top"><span>Phụ Chương ' + (idx + 1) + ' · 35% chỉ số · Nội tại mốc 2/4/6</span>' + (sm ? ('<span style="color:' + sq.color + '">[' + esc(sq.name) + '] Cấp ' + se.rank + '/6</span>') : '') + '</div>' +
        (sm
          ? '<div class="dt24-slot-name">' + esc(sm.name) + '</div><div class="dt24-actions"><button type="button" class="dt24-btn" data-open-detail="' + esc(sm.id) + '">Chi tiết</button><button type="button" class="dt24-btn" ' + (locked ? 'disabled ' : '') + 'data-equip-sub="' + esc(sm.id) + '">Tháo</button></div>'
          : '<div class="dt24-slot-sub">Trống — Nhặt thêm bí tịch thuộc <b>' + esc(rootDao.name) + '</b> trong Rương / Quái rồi lắp ở Kho Bí Tịch.</div>') +
      '</div>';
    }).join('');

    const mainQ = mainM ? DATA.QUALITIES[mainM.quality] : null;
    const rootCard =
      '<section class="dt24-card">' +
        '<div class="dt24-card-head"><h3>' + esc(rootDao.sigil) + ' Chủ Tu · ' + esc(rootDao.name) + '</h3><span class="dt24-tag">Đạo Căn Nguyên · Tối đa Chứng Đạo (6/6)</span></div>' +
        '<div class="dt24-slot-sub">' + esc(rootDao.summary) + ' · Đã nhặt: <b>' + ownedRootManuals.length + '/5</b> bộ.</div>' +
        rootPickerHtml +
        '<div class="dt24-slot-box primary-slot">' +
          '<div class="dt24-slot-top"><span>Bản Mệnh Chủ Kinh · 100% chỉ số & toàn bộ nội tại</span>' + (mainM ? ('<span style="color:' + mainQ.color + '">[' + esc(mainQ.badge) + '] Cấp ' + (mainEntry?.rank || 1) + '/6 · ' + esc(DATA.getRankInfo(mainEntry?.rank || 1).name) + '</span>') : '<span>Chưa trang bị</span>') + '</div>' +
          (mainM
            ? '<div class="dt24-slot-name">' + esc(mainM.name) + '</div>' +
              '<div class="dt24-slot-sub">Kinh nghiệm chiến đấu: <b>' + (mainEntry.exp || 0) + ' EXP</b> · ' +
                (atRealmGate
                  ? (gateCheck.noMainManual
                    ? 'Cổng đột phá ' + esc(gateCheck.nextRealmName) + ': cần tìm và lắp Chủ Kinh, sau đó đạt cấp <b>' + gateCheck.requiredRank + '/6</b>.'
                    : 'Cổng đột phá ' + esc(gateCheck.nextRealmName) + ': cần Chủ Kinh cấp <b>' + gateCheck.requiredRank + '/6</b> (hiện tại ' + (gateCheck.currentRank || 0) + '/6).')
                  : 'Tu vi hiện tại: <b>' + esc(cultivation.realm) + ' · ' + esc(cultivation.phase) + ' · Tầng ' + cultivation.stage + '/9</b>. Yêu cầu đột phá tiếp theo chỉ hiện khi đạt tầng 9/9.') +
              '</div>' +
              '<div class="dt24-actions"><button type="button" class="dt24-btn primary" data-open-detail="' + esc(mainM.id) + '">📖 Tiến độ & Đột Phá</button><button type="button" class="dt24-btn" ' + (locked ? 'disabled ' : '') + 'data-unequip-main="1">Tháo</button></div>'
            : '<div class="dt24-slot-name" style="color:#a7b5ae">Trống — Chưa lắp Chủ Kinh</div>' +
              '<div class="dt24-slot-sub">Mở <b>Rương kho báu (🎁 C)</b>, hạ <b>Quái / Thủ Lĩnh</b> hoặc ghé <b>Tàng Kinh Các</b> để nhặt bí tịch thuộc ' + esc(rootDao.name) + ' rồi lắp vào đây!</div>' +
              '<div class="dt24-actions"><button type="button" class="dt24-btn" data-open-shop="1">🏮 Xem Tàng Kinh Các</button></div>') +
        '</div>' +
        subSlotsHtml +
      '</section>';

    // Phụ Tu Card — STRICTLY socket-driven from owned Free Dao manuals!
    const subDaoSubM = hd.subDaoSubId ? DATA.MANUAL_BY_ID[hd.subDaoSubId] : null;
    const subDaoSubEntry = hd.subDaoSubId ? hd.manuals[hd.subDaoSubId] : null;
    const subMainQ = subMainM ? DATA.QUALITIES[subMainM.quality] : null;
    const subDaoSubQ = subDaoSubM ? DATA.QUALITIES[subDaoSubM.quality] : null;

    const subPickerHtml = ownedFreeManuals.length
      ? '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0">' +
          '<select id="dt26-submanual-select" class="dt24-select" ' + (locked ? 'disabled' : '') + '>' +
            '<option value="">— Chọn bí tịch Đạo Tự Do đang sở hữu để lắp —</option>' +
            ownedFreeManuals.map(m => {
              const d = DATA.DAO_BY_ID[m.daoId];
              const q = DATA.QUALITIES[m.quality];
              const rk = hd.manuals[m.id]?.rank || 1;
              return '<option value="' + esc(m.id) + '"' + (hd.subDaoMainId === m.id ? ' selected' : '') + '>[' + esc(q.name) + '] ' + esc(m.name) + ' (' + esc(d.name) + ' · Cấp ' + rk + '/5)</option>';
            }).join('') +
          '</select>' +
          '<button type="button" id="dt26-apply-submanual" class="dt24-btn jade" ' + (locked ? 'disabled' : '') + '>Lắp vào Đạo Phụ</button>' +
        '</div>'
      : '';

    const subCard =
      '<section class="dt24-card">' +
        '<div class="dt24-card-head"><h3>' + (subDao ? (esc(subDao.sigil) + ' Phụ Tu · ' + esc(subDao.name)) : '✦ Phụ Tu · Lắp Công Pháp Tự Do Đã Nhặt') + '</h3><span class="dt24-tag">Tối đa Đạo Giả (5/5)</span></div>' +
        '<div class="dt24-slot-sub">Đạo Phụ <b>không tự sinh công pháp</b>: bạn nhặt được công pháp thuộc Đạo Tự Do nào thì lắp bộ đó vào đây để kích hoạt <b>Đạo Cộng Minh</b> tương ứng. Đã nhặt: <b>' + ownedFreeManuals.length + '/50</b> bộ.</div>' +
        subPickerHtml +
        (subMainM && subDao
          ? '<div class="dt24-slot-box primary-slot">' +
              '<div class="dt24-slot-top"><span>Chủ Kinh Đạo Phụ · 55% chỉ số · Kích hoạt Cộng Minh</span><span style="color:' + subMainQ.color + '">[' + esc(subMainQ.badge) + '] Cấp ' + (subMainEntry?.rank || 1) + '/5 · ' + esc(DATA.getRankInfo(subMainEntry?.rank || 1).name) + '</span></div>' +
              '<div class="dt24-slot-name">' + esc(subMainM.name) + '</div>' +
              (loadout.activeResonance
                ? '<div class="dt24-slot-sub">✦ Cộng Minh: <b>' + esc(loadout.activeResonance.name) + '</b> (Tầng ' + loadout.activeResonance.activeTier + '/5 · ' + esc(loadout.activeResonance.tierMeta.name) + ')</div>'
                : '') +
              '<div class="dt24-actions"><button type="button" class="dt24-btn primary" data-open-detail="' + esc(subMainM.id) + '">📖 Tiến độ & Đột Phá</button><button type="button" class="dt24-btn" data-goto-tab="resonance">✦ Xem Cộng Minh</button><button type="button" class="dt24-btn" ' + (locked ? 'disabled ' : '') + 'data-unequip-subdao="1">Tháo</button></div>' +
            '</div>' +
            '<div class="dt24-slot-box">' +
              '<div class="dt24-slot-top"><span>Phụ Chương Đạo Phụ · 20% chỉ số · Nội tại mốc 2/4</span>' + (subDaoSubM ? ('<span style="color:' + subDaoSubQ.color + '">[' + esc(subDaoSubQ.name) + '] Cấp ' + subDaoSubEntry.rank + '/5</span>') : '') + '</div>' +
              (subDaoSubM
                ? '<div class="dt24-slot-name">' + esc(subDaoSubM.name) + '</div><div class="dt24-actions"><button type="button" class="dt24-btn" data-open-detail="' + esc(subDaoSubM.id) + '">Chi tiết</button><button type="button" class="dt24-btn" ' + (locked ? 'disabled ' : '') + 'data-equip-subdao-sub="' + esc(subDaoSubM.id) + '">Tháo</button></div>'
                : '<div class="dt24-slot-sub">Trống — Nhặt thêm 1 bí tịch khác thuộc <b>' + esc(subDao.name) + '</b> để lắp phụ chương.</div>') +
            '</div>'
          : '<div class="dt24-slot-box"><div class="dt24-slot-name" style="color:#a7b5ae">Trống — Chưa lắp bí tịch Đạo Phụ</div><div class="dt24-slot-sub">' + (ownedFreeManuals.length ? 'Bạn đã có <b>' + ownedFreeManuals.length + '</b> bí tịch Đạo Tự Do trong kho — chọn ngay ở danh sách trên để lắp vào Đạo Phụ!' : 'Chưa nhặt được bí tịch Đạo Tự Do nào. Hãy đi mở Rương (🎁 C) hoặc đánh Quái / Thủ Lĩnh để tìm bí tịch!') + '</div>' +
            (!ownedFreeManuals.length ? '<div class="dt24-actions"><button type="button" class="dt24-btn" data-open-shop="1">🏮 Xem Tàng Kinh Các</button></div>' : '') + '</div>') +
      '</section>';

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

    const activePassivesHtml = loadout.activePassives.length
      ? '<div class="dt24-passive-list">' + loadout.activePassives.map(p => {
          const hits = actCounts[p.id] || 0;
          const pq = DATA.QUALITIES[p.quality] || DATA.QUALITIES.hoang;
          return '<div class="dt24-passive-item">' +
            '<header><b>✦ ' + esc(p.name) + '</b><small style="color:' + pq.color + '">[' + esc(pq.name) + '] ' + esc(p.fx?.cap || 'cố định') + (hits ? (' · Đã kích: ' + hits) : '') + '</small></header>' +
            '<div style="font-size:10.5px;color:#9eb5ab;margin-bottom:3px">' + esc(p.manualName) + ' · ' + esc(p.slotLabel) + ' · ' + esc(p.rankName) + '</div>' +
            '<p>' + esc(p.desc) + '</p>' +
          '</div>';
        }).join('') + '</div>'
      : '<p class="dt24-slot-sub">Chưa lắp công pháp nào — hãy nhặt bí tịch từ Rương / Quái vật rồi trang bị để kích hoạt nội tại!</p>';

    return blockedHtml +
      '<div class="dt24-two-col">' + rootCard + subCard + '</div>' +
      renderQualityGuideCard(DATA) +
      '<section class="dt24-card" style="margin-bottom:12px"><div class="dt24-card-head"><h3>📊 Tổng Chỉ Số Công Pháp (Có Trần Cân Bằng · Không Cộng Trùng)</h3><span class="dt24-tag">Áp dụng thực tế trong chiến đấu</span></div><div class="dt24-stat-grid">' + statCells + '</div></section>' +
      '<section class="dt24-card"><div class="dt24-card-head"><h3>⚡ Tất Cả Nội Tại Đang Hoạt Động (' + loadout.activePassives.length + ')</h3><span class="dt24-tag">Bậc càng cao hiệu lực nội tại càng mạnh</span></div>' + activePassivesHtml + '</section>';
  }

  function renderLibraryTab(hero, hd, DT) {
    const DATA = DT.DATA;
    const locked = !DT.canModifyLoadout();
    const ownedCount = Object.values(hd.manuals).filter(e => e && e.unlocked).length;
    const filters = [
      ['owned', '🎒 Bí Tịch Đã Nhặt (' + ownedCount + ')'],
      ['hero', 'Đạo của ' + hero.n],
      ['free', '10 Đạo Tự Do (Đạo Phụ)'],
      ['root', '5 Đạo Căn Nguyên'],
      ['all', 'Tất cả 15 Đạo (75 bộ)'],
      ['shop', '🏮 Tàng Kinh Các']
    ];

    const filterHtml = '<div class="dt24-filters">' + filters.map(([id, lbl]) =>
      '<button type="button" class="dt24-chip' + (uiState.libFilter === id ? ' active' : '') + '" data-lib-filter="' + id + '">' + esc(lbl) + '</button>'
    ).join('') + '</div>';

    if (uiState.libFilter === 'shop') {
      const stock = DT.ensureShopStock(S);
      return filterHtml +
        '<div class="dt24-card" style="margin-bottom:12px"><div class="dt24-card-head"><h3>🏮 Tàng Kinh Các · Tầng ' + (S.floor || 1) + '</h3><span class="dt24-tag">Linh thạch: ' + (S.gold || 0) + ' · Vật liệu: ' + (S.mats || 0) + '</span></div>' +
        '<p class="dt24-slot-sub" style="margin:0 0 10px">Ngoài nhặt miễn phí từ Rương (C) và Quái / Boss, bạn có thể dùng Linh thạch & Vật liệu thỉnh bí tịch kỳ này. Nếu mua trùng bộ đã sở hữu sẽ chuyển thành Kinh nghiệm chiến đấu cho bộ đó.</p>' +
        '<div class="dt24-manual-grid">' + stock.map(it => {
          const m = DATA.MANUAL_BY_ID[it.manualId];
          const dao = DATA.DAO_BY_ID[m.daoId];
          const q = DATA.QUALITIES[m.quality];
          const owned = !!hd.manuals[m.id]?.unlocked;
          const canAfford = (S.gold || 0) >= q.goldCost && (S.mats || 0) >= q.matCost;
          return '<div class="dt24-manual-card' + (owned ? ' owned' : '') + '">' +
            '<div class="dt24-manual-meta"><span>' + esc(dao.sigil + ' ' + dao.name) + '</span><span style="color:' + q.color + ';font-weight:700">' + esc(q.badge) + ' · ' + esc(m.role) + '</span></div>' +
            '<h4>' + esc(m.name) + '</h4>' +
            '<p>' + esc(m.summary) + '</p>' +
            '<div class="dt24-manual-meta"><span>Chỉ số ×' + q.statMult.toFixed(2) + ' · +' + q.extraLines + ' dòng phụ</span><span>' + (owned ? '✓ Đã sở hữu' : 'Chưa có') + '</span></div>' +
            '<div class="dt24-actions">' +
              '<button type="button" class="dt24-btn primary" ' + (locked || it.bought || !canAfford ? 'disabled ' : '') + 'data-buy-manual="' + esc(m.id) + '">' + (it.bought ? '✓ Đã thỉnh' : ('Thỉnh · ' + q.goldCost + ' LT + ' + q.matCost + ' VL')) + '</button>' +
              '<button type="button" class="dt24-btn" data-open-detail="' + esc(m.id) + '">Xem 6 cấp</button>' +
            '</div>' +
          '</div>';
        }).join('') + '</div></div>';
    }

    // 4-Tier Quality filter strip (Hoàng · Huyền · Địa · Thiên)
    const qualChips = '<div class="dt24-filters">' +
      '<button type="button" class="dt24-chip' + (uiState.qualityFilter === 'all' ? ' active' : '') + '" data-quality-filter="all">Tất cả 4 Bậc</button>' +
      DATA.QUALITY_ORDER.map(qid => {
        const q = DATA.QUALITIES[qid];
        return '<button type="button" class="dt24-chip' + (uiState.qualityFilter === qid ? ' active' : '') + '" style="border-color:' + q.color + '66;color:' + q.color + '" data-quality-filter="' + qid + '">◆ ' + esc(q.badge) + ' (×' + q.statMult.toFixed(2) + ')</button>';
      }).join('') +
    '</div>';

    let visibleDaos = DATA.DAOS.slice();
    if (uiState.libFilter === 'hero') {
      visibleDaos = DATA.DAOS.filter(d => d.id === hd.rootDaoId || d.id === hd.subDaoId);
    } else if (uiState.libFilter === 'root') {
      visibleDaos = DATA.DAOS.filter(d => d.kind === 'root');
    } else if (uiState.libFilter === 'free') {
      visibleDaos = DATA.DAOS.filter(d => d.kind === 'free');
    }

    const daoChips = uiState.libFilter === 'owned' ? '' : '<div class="dt24-filters">' +
      '<button type="button" class="dt24-chip' + (uiState.daoFilter === 'all' ? ' active' : '') + '" data-dao-filter="all">Tất cả (' + visibleDaos.length + ' Đạo)</button>' +
      visibleDaos.map(d => '<button type="button" class="dt24-chip' + (uiState.daoFilter === d.id ? ' active' : '') + '" data-dao-filter="' + esc(d.id) + '">' + esc(d.sigil + ' ' + d.name) + '</button>').join('') +
    '</div>';

    let manuals = uiState.libFilter === 'owned'
      ? DATA.MANUALS.filter(m => hd.manuals[m.id]?.unlocked)
      : DATA.MANUALS.filter(m => visibleDaos.some(d => d.id === m.daoId));

    if (uiState.libFilter !== 'owned' && uiState.daoFilter !== 'all' && visibleDaos.some(d => d.id === uiState.daoFilter)) {
      manuals = manuals.filter(m => m.daoId === uiState.daoFilter);
    }
    if (uiState.qualityFilter !== 'all') {
      manuals = manuals.filter(m => m.quality === uiState.qualityFilter);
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
        ? ('Cấp ' + entry.rank + '/' + maxR + ' · ' + DATA.getRankInfo(entry.rank).name + ' · ' + (entry.exp || 0) + ' EXP')
        : (entry?.shards ? ('Tàn quyển ' + entry.shards + '/' + q.shards) : '🔒 Chưa nhặt (Rương / Quái / Boss)');

      let equipBtns = '';
      if (owned && m.daoId === hd.rootDaoId) {
        if (!isMain) equipBtns += '<button type="button" class="dt24-btn primary" ' + (locked ? 'disabled ' : '') + 'data-equip-main="' + esc(m.id) + '">Lắp Chủ Kinh</button>';
        if (!isMain) equipBtns += '<button type="button" class="dt24-btn" ' + (locked ? 'disabled ' : '') + 'data-equip-sub="' + esc(m.id) + '">' + (isSub ? 'Tháo Phụ Chương' : 'Lắp Phụ Chương') + '</button>';
      } else if (owned && dao.kind === 'free') {
        if (!isSubDaoMain) equipBtns += '<button type="button" class="dt24-btn jade" ' + (locked ? 'disabled ' : '') + 'data-equip-subdao-main="' + esc(m.id) + '">Lắp vào Đạo Phụ</button>';
        if (m.daoId === hd.subDaoId && !isSubDaoMain) {
          equipBtns += '<button type="button" class="dt24-btn" ' + (locked ? 'disabled ' : '') + 'data-equip-subdao-sub="' + esc(m.id) + '">' + (isSubDaoSub ? 'Tháo Phụ' : 'Lắp Phụ Chương Phụ') + '</button>';
        }
      }

      return '<div class="dt24-manual-card' + (owned ? ' owned' : ' locked') + (equipped ? ' equipped' : '') + '">' +
        '<div class="dt24-manual-meta"><span>' + esc(dao.sigil + ' ' + dao.name) + (dao.owner ? (' · ' + esc(dao.owner)) : '') + '</span><span style="color:' + q.color + ';font-weight:700">' + esc(q.badge) + ' · ' + esc(m.role) + '</span></div>' +
        '<h4>' + esc(m.name) + (isMain ? ' ★' : equipped ? ' ◆' : '') + '</h4>' +
        '<p>' + esc(m.summary) + '</p>' +
        '<div class="dt24-manual-meta"><span>' + esc(statusBadge) + '</span><span>×' + q.statMult.toFixed(2) + ' · +' + q.extraLines + ' buff phụ</span></div>' +
        '<div class="dt24-actions">' +
          '<button type="button" class="dt24-btn" data-open-detail="' + esc(m.id) + '">📖 Chi tiết 6 cấp</button>' +
          (canBelong ? equipBtns : '<span class="dt24-tag">Đạo riêng của ' + esc(dao.owner) + '</span>') +
        '</div>' +
      '</div>';
    }).join('');

    const emptyMsg = uiState.libFilter === 'owned'
      ? '<div class="dt24-card"><p class="dt24-slot-sub" style="margin:0">🎒 Kho Bí Tịch đang trống! Hãy đi khám phá bản đồ, mở <b>Rương kho báu (🎁 C)</b>, hạ <b>Quái / Yêu Tướng / Thủ Lĩnh</b> hoặc ghé <b>🏮 Tàng Kinh Các</b> để thu thập công pháp đầu tiên.</p><div class="dt24-actions" style="margin-top:8px"><button type="button" class="dt24-btn primary" data-lib-filter="shop">🏮 Mở Tàng Kinh Các</button><button type="button" class="dt24-btn" data-lib-filter="all">📚 Xem toàn bộ 75 công pháp</button></div></div>'
      : '<p class="dt24-slot-sub">Không có công pháp phù hợp bộ lọc.</p>';

    const loadout = DT.computeHeroLoadout(hero, S);
    const activeStats = Object.keys(DATA.STAT_CAPS).map(k => {
      const v = loadout.cappedStats[k] || 0;
      const suffix = k === 'resMax' ? '' : '%';
      return '<span class="dt24-codex-stat">' + esc(STAT_LABELS[k] || k) + ' <b>+' + v + suffix + '</b></span>';
    }).join('');
    const activePassives = loadout.activePassives.length
      ? loadout.activePassives.map(p => '<div class="dt24-codex-passive"><b>' + esc(p.name) + '</b><small>' + esc(p.manualName) + ' · ' + esc(p.rankName) + '</small><p>' + esc(p.desc) + '</p></div>').join('')
      : '<p class="dt24-slot-sub">Chưa có nội tại công pháp đang kích hoạt.</p>';
    const buildSummary = '<details class="dt24-codex-build"><summary>Trạng thái công pháp đang kích hoạt · ' + loadout.activePassives.length + ' nội tại</summary>' +
      '<div class="dt24-slot-sub">Chủ Kinh: <b>' + esc(hd.mainManualId ? (DATA.MANUAL_BY_ID[hd.mainManualId]?.name || 'Chưa lắp') : 'Chưa lắp') + '</b> · Đạo Phụ: <b>' + esc(hd.subDaoMainId ? (DATA.MANUAL_BY_ID[hd.subDaoMainId]?.name || 'Chưa lắp') : 'Chưa lắp') + '</b></div>' +
      '<div class="dt24-codex-stats">' + activeStats + '</div><div class="dt24-codex-passives">' + activePassives + '</div></details>';
    return filterHtml + buildSummary + renderQualityGuideCard(DATA) + qualChips + daoChips + '<div class="dt24-manual-grid">' + (cards || emptyMsg) + '</div>';
  }

  function renderDetailTab(hero, hd, DT) {
    const DATA = DT.DATA;
    let mid = uiState.selectedManualId && DATA.MANUAL_BY_ID[uiState.selectedManualId]
      ? uiState.selectedManualId
      : (hd.mainManualId || hd.subDaoMainId || Object.keys(hd.manuals).find(id => hd.manuals[id]?.unlocked) || (DATA.MANUALS_BY_DAO[hd.rootDaoId]?.[0]?.id));
    uiState.selectedManualId = mid;
    const m = DATA.MANUAL_BY_ID[mid];
    const dao = DATA.DAO_BY_ID[m.daoId];
    const q = DATA.QUALITIES[m.quality];
    const entry = hd.manuals[mid] || { unlocked: false, shards: 0, rank: 0, exp: 0, metrics: {} };
    const equippedSlot = hd.mainManualId === mid ? 'Chủ Kinh'
      : hd.subManualIds.includes(mid) ? 'Phụ Chương'
      : hd.subDaoMainId === mid ? 'Đạo Phụ'
      : hd.subDaoSubId === mid ? 'Phụ Chương Đạo Phụ'
      : null;
    const status = DT.getBreakthroughStatus(hero, mid, S);
    const maxR = DT.maxRankForManual(hero, mid, S);
    const locked = !DT.canModifyLoadout();
    const curRankInfo = DATA.getRankInfo(entry.rank || 1);
    const tierBonusNow = DATA.getQualityBonusStats(m, Math.max(1, entry.rank || 1));

    // Before vs After Stat Comparison
    let diffHtml = '';
    if (entry.unlocked && status.nextRank) {
      const before = DT.computeHeroLoadout(hero, S).cappedStats;
      const after = DT.computeHeroLoadout(hero, S, { manualId: mid, rank: status.nextRank }).cappedStats;
      const nextLvStats = m.levels[status.nextRank - 1].stats;
      const changedKeys = Object.keys(DATA.STAT_CAPS).filter(k => after[k] !== before[k] || nextLvStats[k]);
      diffHtml = '<div class="dt24-card" style="margin-bottom:12px"><div class="dt24-card-head"><h3>📈 Dự Báo Chỉ Số Trước → Sau Khi Lên ' + esc(DATA.getRankInfo(status.nextRank).name) + '</h3><span class="dt24-tag">Mốc +' + status.nextRank + ' (gốc): ' + esc(formatStatDelta(nextLvStats)) + '</span></div>' +
        '<div class="dt24-diff-grid">' + changedKeys.map(k => {
          const suf = k === 'resMax' ? '' : '%';
          return '<div class="dt24-diff-box">' + esc(STAT_LABELS[k] || k) + '<br>+' + before[k] + suf + ' → <b>+' + after[k] + suf + '</b></div>';
        }).join('') + '</div></div>';
    }

    const nextReq = status.nextRank ? DATA.getRankInfo(status.nextRank) : DATA.getRankInfo(maxR);
    const expPct = Math.min(100, Math.round(((entry.exp || 0) / Math.max(1, nextReq.exp || 1100)) * 100));
    const metricPct = status.rule ? Math.min(100, Math.round((status.metricCurrent / Math.max(1, status.metricTarget)) * 100)) : 100;

    // Combat-only Breakthrough Card (ZERO meditation / bế quan buttons!)
    let breakHtml = '';
    if (entry.unlocked && !status.maxed && status.rule) {
      const r = status.rule;
      breakHtml =
        (status.isPerfected
          ? '<div class="dt25-perfected-banner"><b>✦ ĐÃ ĐẠT ' + esc(status.perfectedLabel.toUpperCase()) + ' (' + status.expCurrent + '/' + status.expTarget + ' EXP)!</b> ' +
            (status.conditionMet ? 'Đã đủ cả Kinh nghiệm lẫn Điều kiện thực chiến — bấm đột phá ngay!' : 'Hãy hoàn thành nốt điều kiện thực chiến đặc hữu bên dưới trong trận đấu với quái vật để đột phá.') +
            '</div>'
          : '') +
        '<div class="dt25-break-box' + (status.canBreak ? ' met' : '') + '">' +
          '<div class="dt24-card-head" style="margin-bottom:6px">' +
            '<h3>' + esc(r.metricIcon) + ' Điều Kiện Lên Cấp Qua Thực Chiến · ' + esc(status.req.name) + ' (' + esc(status.req.stageLabel) + ')</h3>' +
            '<span class="dt24-tag">' + (status.canBreak ? '✓ SẴN SÀNG ĐỘT PHÁ' : (status.conditionMet ? '✓ Đạt điều kiện · Chờ đủ EXP' : ('Tiến độ ' + status.metricCurrent + '/' + status.metricTarget))) + '</span>' +
          '</div>' +
          '<div style="font-size:12.5px;color:#fff0cf;margin-bottom:4px"><b>1. Kinh nghiệm chiến đấu:</b> ' + (equippedSlot
            ? 'Công pháp đang được lắp ở ô <b>' + esc(equippedSlot) + '</b>. Hạ Quái / Yêu Tướng / Thủ Lĩnh và thắng trận để nhận EXP (cần <b>' + status.expTarget + '</b>, hiện có <b>' + status.expCurrent + '</b>).'
            : 'Bí tịch này <b>chưa được trang bị</b>, nên không nhận EXP chiến đấu. Hãy lắp nó vào Chủ Kinh / Phụ Chương / Đạo Phụ trong Túi Đồ trước khi đánh quái.') + '</div>' +
          '<div style="font-size:12.5px;color:#fff0cf;margin-bottom:4px"><b>2. Điều kiện đặc hữu:</b> ' + esc(r.conditionTitle) + ' — <span style="color:#9ef5ca">' + esc(r.metricLabel) + ' (' + status.metricCurrent + '/' + status.metricTarget + ')</span></div>' +
          '<div class="dt24-slot-sub" style="margin-bottom:8px">Cách làm trong chiến đấu: ' + esc(r.metricHow) + ' · Nội tại sắp mở: <b style="color:#9ef5ca">' + esc(r.passiveUnlock) + '</b>.</div>' +
          '<div class="dt24-actions">' +
            (status.canBreak
              ? '<button type="button" class="dt24-btn primary" ' + (locked ? 'disabled ' : '') + 'data-break-manual="' + esc(mid) + '">✦ ĐỘT PHÁ LÊN ' + esc(status.req.name.toUpperCase()) + ' (' + status.nextRank + '/6)</button>'
              : '<span class="dt24-tag">⚔ Lên cấp bằng chiến đấu thực chiến — không cần bấm tu luyện</span>') +
            '<button type="button" class="dt24-btn" data-goto-tab="library">← Về Tàng Kinh Các</button>' +
          '</div>' +
        '</div>';
    } else if (!entry.unlocked) {
      breakHtml = '<div class="dt25-break-box">' +
        '<div style="font-size:12.5px;color:#ffe6b5;margin-bottom:4px"><b>🔒 Chưa sở hữu bí tịch này</b> (' + (entry.shards || 0) + '/' + q.shards + ' tàn quyển).</div>' +
        '<div class="dt24-slot-sub">Hãy đi khám phá bản đồ, mở <b>Rương kho báu (🎁 C)</b>, <b>Bảo khố niêm phong</b>, hạ <b>Quái / Yêu Tướng / Thủ Lĩnh</b> hoặc thỉnh tại <b>Tàng Kinh Các</b> để tìm được công pháp này!</div>' +
        '<div class="dt24-actions" style="margin-top:8px"><button type="button" class="dt24-btn" data-open-shop="1">🏮 Mở Tàng Kinh Các</button><button type="button" class="dt24-btn" data-goto-tab="library">← Về Tàng Kinh Các</button></div>' +
      '</div>';
    } else {
      breakHtml = '<div class="dt24-actions" style="margin-top:10px"><button type="button" class="dt24-btn" data-goto-tab="library">← Về Tàng Kinh Các</button></div>';
    }

    const rankRows = m.levels.map(lv => {
      const isUnlocked = entry.unlocked && entry.rank >= lv.rank;
      const isNext = entry.unlocked && entry.rank + 1 === lv.rank && lv.rank <= maxR;
      const blockedSub = lv.rank > maxR;
      const rMeta = DATA.getRankInfo(lv.rank);
      const lvRule = lv.rank >= 2 ? DATA.getBreakthroughRule(mid, lv.rank) : null;
      return '<div class="dt24-rank-row' + (isUnlocked ? ' unlocked' : '') + (isNext ? ' next' : '') + (blockedSub ? ' blocked-sub' : '') + '">' +
        '<div class="dt24-manual-meta"><span><b>Cấp ' + lv.rank + ' · ' + esc(rMeta.name) + '</b> (' + esc(rMeta.stageLabel) + ')</span><span>' + (blockedSub ? '🔒 Chỉ Chủ Kinh đạt Chứng Đạo' : isUnlocked ? '✓ ĐÃ KHAI MỞ' : ('Cần ' + rMeta.exp + ' EXP thực chiến')) + '</span></div>' +
        '<div style="color:#f4d68c;font-size:11.5px;margin:4px 0">' + esc(formatStatDelta(lv.stats)) + (q.statMult > 1 ? (' <small style="color:' + q.color + '">(×' + q.statMult.toFixed(2) + ' ' + esc(q.badge) + ')</small>') : '') + '</div>' +
        '<div><b style="color:#9ef5ca">✦ ' + esc(lv.passiveName) + '</b> <small style="color:#b8aa8a">[' + esc(lv.fx.cap || 'cố định') + ']</small></div>' +
        '<div class="dt24-slot-sub" style="margin-top:2px">' + esc(lv.passiveDesc) + '</div>' +
        '<div style="font-size:10.5px;color:#93b6aa;margin-top:4px">' + (lvRule ? (esc(lvRule.metricIcon) + ' Điều kiện thực chiến: <b>' + esc(lvRule.conditionTitle) + '</b> (' + esc(lvRule.metricLabel) + ' ×' + lvRule.target + ')') : ('Khởi đầu sau khi nhặt được bí tịch')) + '</div>' +
      '</div>';
    }).join('');

    return '<section class="dt24-card" style="margin-bottom:12px">' +
      '<div class="dt24-card-head"><h3>' + esc(dao.sigil + ' ' + m.name) + '</h3><span class="dt24-tag" style="color:' + q.color + ';border-color:' + q.color + '77">' + esc(q.badge) + ' · ' + esc(m.role) + ' · ' + (entry.unlocked ? (esc(curRankInfo.name) + ' (' + entry.rank + '/' + maxR + ')') : 'Chưa sở hữu') + (entry.unlocked ? (' · ' + (equippedSlot ? 'ĐANG TRANG BỊ: ' + esc(equippedSlot) : 'CHƯA TRANG BỊ')) : '') + '</span></div>' +
      '<p class="dt24-slot-sub" style="margin:0 0 6px">' + esc(m.summary) + '</p>' +
      '<div class="dt24-slot-sub" style="margin-bottom:8px;color:' + q.color + '">◆ Đặc quyền <b>' + esc(q.badge) + '</b>: Hệ số chỉ số <b>×' + q.statMult.toFixed(2) + '</b> · Hiệu lực nội tại <b>×' + q.fxMult.toFixed(2) + '</b>' + (q.extraLines ? (' · Buff phụ cấp hiện tại: <b>' + esc(formatStatDelta(tierBonusNow)) + '</b>') : ' · Vẫn có thể thăng cấp trọn vẹn tới Chứng Đạo (6/6)!') + '</div>' +
      '<div class="dt24-two-col" style="margin-bottom:8px">' +
        '<div class="dt24-stat-cell"><div class="dt24-stat-row"><span>⚔ Kinh nghiệm chiến đấu</span><b>' + (entry.exp || 0) + ' / ' + (nextReq.exp || 1100) + ' EXP</b></div><div class="dt24-bar"><i style="width:' + expPct + '%"></i></div></div>' +
        '<div class="dt24-stat-cell"><div class="dt24-stat-row"><span>' + esc(status.rule ? (status.rule.metricIcon + ' Điều kiện đặc hữu') : 'Cấp hiện tại') + '</span><b>' + (status.rule ? (status.metricCurrent + ' / ' + status.metricTarget) : (entry.rank + '/' + maxR)) + '</b></div><div class="dt24-bar gold"><i style="width:' + metricPct + '%"></i></div></div>' +
      '</div>' +
      '<div class="dt24-slot-sub">' + esc(entry.unlocked && !equippedSlot ? 'Chưa trang bị · EXP chiến đấu của bí tịch này đang tạm dừng. Tiến độ và điều kiện cũ vẫn được giữ nguyên.' : status.reason) + '</div>' +
      breakHtml +
    '</section>' +
    diffHtml +
    '<section class="dt24-card"><div class="dt24-card-head"><h3>🌳 Cây 6 Cấp Công Pháp (Đại Sư → Chứng Đạo)</h3><span class="dt24-tag">Mọi bậc Hoàng/Huyền/Địa/Thiên đều đạt 6/6</span></div><div class="dt24-rank-list">' + rankRows + '</div></section>';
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
      : '<section class="dt24-card" style="margin-bottom:12px"><div class="dt24-card-head"><h3>✦ Chưa Kích Hoạt Đạo Cộng Minh</h3></div><p class="dt24-slot-sub">Nhặt một bí tịch thuộc 10 Đạo Tự Do từ <b>Rương (🎁 C)</b> / <b>Quái</b> / <b>Boss</b> rồi lắp vào ô <b>Đạo Phụ</b> để kích hoạt Cộng Minh riêng với <b>' + esc(rootDao.name) + '</b>!</p></section>';

    const heroResGrid = '<section class="dt24-card" style="margin-bottom:12px"><div class="dt24-card-head"><h3>🔮 10 Tổ Hợp Cộng Minh Của ' + esc(hero.n) + ' (' + esc(rootDao.name) + ')</h3><span class="dt24-tag">Chỉ kích hoạt khi sở hữu bí tịch Đạo đó</span></div>' +
      '<div class="dt24-manual-grid">' + all10ForHero.map(r => {
        const subD = DATA.DAO_BY_ID[r.subDaoId];
        const isCurrent = hd.subDaoId === r.subDaoId;
        const ownedSubManual = (DATA.MANUALS_BY_DAO[r.subDaoId] || []).find(m => hd.manuals[m.id]?.unlocked);
        return '<div class="dt24-manual-card' + (isCurrent ? ' equipped owned' : ownedSubManual ? ' owned' : ' locked') + '">' +
          '<div class="dt24-manual-meta"><span>+ ' + esc(subD.sigil + ' ' + subD.name) + '</span><span>' + (isCurrent ? '✦ ĐANG DÙNG' : ownedSubManual ? '🎒 Có bí tịch' : '🔒 Chưa nhặt') + '</span></div>' +
          '<h4>' + esc(r.name) + '</h4>' +
          '<p>' + esc(r.desc) + '</p>' +
          (!isCurrent
            ? (ownedSubManual
              ? '<div class="dt24-actions"><button type="button" class="dt24-btn jade" ' + (locked ? 'disabled ' : '') + 'data-equip-subdao-main="' + esc(ownedSubManual.id) + '">Lắp ' + esc(ownedSubManual.name) + '</button></div>'
              : '<div class="dt24-slot-sub">🔒 Cần nhặt bí tịch thuộc ' + esc(subD.name) + ' từ Rương / Quái để kích hoạt.</div>')
            : '') +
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
    const histHtml = '<section class="dt24-card"><div class="dt24-card-head"><h3>📜 Nhật Ký Nhặt Bí Tịch & Đột Phá Công Pháp</h3><span class="dt24-tag">Đã khám phá: ' + Object.keys(meta.discoveredManuals).length + '/75 bộ · ' + meta.totalBreakthroughs + ' lần đột phá</span></div>' +
      (history.length
        ? '<div style="display:flex;flex-direction:column;gap:5px">' + history.map(h => '<div class="dt24-slot-sub">• [Tầng ' + h.floor + '] ' + esc(h.text) + '</div>').join('') + '</div>'
        : '<div class="dt24-slot-sub">Chưa nhặt được bí tịch nào trong hành trình này — hãy mở Rương (🎁 C) hoặc chiến đấu với Quái vật!</div>') +
    '</section>';

    return activeResHtml + heroResGrid + synHtml + histHtml;
  }

  function renderInventorySection(hero) {
    const DT = global.HHL_DAOTANG;
    if (!DT || !hero || typeof S === 'undefined' || !S) return null;
    DT.ensureState(S);
    const hd = DT.ensureHeroDaoTang(hero, S);
    const loadout = DT.computeHeroLoadout(hero, S);
    const DATA = DT.DATA;
    const rootDao = DATA.DAO_BY_ID[hd.rootDaoId];
    const mainManual = hd.mainManualId ? DATA.MANUAL_BY_ID[hd.mainManualId] : null;
    const mainEntry = hd.mainManualId ? hd.manuals[hd.mainManualId] : null;
    const subDao = hd.subDaoId ? DATA.DAO_BY_ID[hd.subDaoId] : null;
    const subManual = hd.subDaoMainId ? DATA.MANUAL_BY_ID[hd.subDaoMainId] : null;
    const subEntry = hd.subDaoMainId ? hd.manuals[hd.subDaoMainId] : null;
    const rootOwned = (DATA.MANUALS_BY_DAO[hd.rootDaoId] || []).filter(m => hd.manuals[m.id] && hd.manuals[m.id].unlocked);
    const freeOwned = DATA.MANUALS.filter(m => DATA.DAO_BY_ID[m.daoId] && DATA.DAO_BY_ID[m.daoId].kind === 'free' && hd.manuals[m.id] && hd.manuals[m.id].unlocked);
    const locked = !DT.canModifyLoadout();
    const resonance = loadout.activeResonance;
    const rootOptions = rootOwned.map(m => {
      const q = DATA.QUALITIES[m.quality];
      const e = hd.manuals[m.id];
      return '<option value="' + esc(m.id) + '"' + (hd.mainManualId === m.id ? ' selected' : '') + '>[' + esc(q.badge) + '] ' + esc(m.name) + ' · ' + (e.rank || 1) + '/6</option>';
    }).join('');
    const freeOptions = freeOwned.map(m => {
      const q = DATA.QUALITIES[m.quality];
      const d = DATA.DAO_BY_ID[m.daoId];
      const e = hd.manuals[m.id];
      return '<option value="' + esc(m.id) + '"' + (hd.subDaoMainId === m.id ? ' selected' : '') + '>[' + esc(q.badge) + '] ' + esc(m.name) + ' · ' + esc(d.name) + '</option>';
    }).join('');
    const realmDebtInfo = hd.realmGateDebt && typeof cultInfo === 'function'
      ? '<div class="dt24-inv-debt">◈ Tiến trình tu vi cũ tới <b>' + esc(cultInfo(hd.realmGateDebt.level).realm) + '</b> đã được bảo lưu. Khi Chủ Kinh đạt từng cấp yêu cầu, tu vi sẽ tự khôi phục đến cổng kế tiếp.</div>'
      : '';
    const section = document.createElement('section');
    section.className = 'dt24-inventory-card';
    section.innerHTML =
      '<div class="dt24-inv-head"><div><b>📜 Đạo Tàng</b><small>Quản lý công pháp đang mang theo</small></div>' +
        '<span class="dt24-inv-count">' + DT.getVaultOwnedCount(S) + '/75 bí tịch</span></div>' +
      '<div class="dt24-inv-slots">' +
        '<div class="dt24-inv-slot"><small>CHỦ TU · ' + esc(rootDao ? rootDao.name : 'Đạo Căn Nguyên') + '</small>' +
          '<b>' + (mainManual ? esc(mainManual.name) : 'Chưa lắp Chủ Kinh') + '</b>' +
          '<span>' + (mainEntry && mainManual ? esc(DATA.getRankInfo(mainEntry.rank || 1).name) + ' · Cấp ' + (mainEntry.rank || 1) + '/6' : 'Chọn bí tịch đã nhặt để trang bị') + '</span>' +
        '</div>' +
        '<div class="dt24-inv-slot"><small>ĐẠO PHỤ' + (subDao ? ' · ' + esc(subDao.name) : '') + '</small>' +
          '<b>' + (subManual ? esc(subManual.name) : 'Chưa lắp Đạo Phụ') + '</b>' +
          '<span>' + (subManual && subEntry ? esc(DATA.getRankInfo(subEntry.rank || 1).name) + ' · Cấp ' + (subEntry.rank || 1) + '/5' : 'Lắp từ bí tịch Đạo Tự Do đã nhặt') +
          (resonance ? ' · Cộng Minh ' + resonance.activeTier + '/5' : '') + '</span>' +
        '</div>' +
      '</div>' + realmDebtInfo +
      '<div class="dt24-inv-controls">' +
        '<label><span>Chủ Kinh</span><select data-dt-inv-root ' + (locked || !rootOwned.length ? 'disabled' : '') + '>' +
          (rootOwned.length ? rootOptions : '<option value="">Chưa có bí tịch Đạo Căn Nguyên</option>') +
        '</select></label>' +
        '<div class="dt24-inv-button-pair"><button type="button" data-dt-inv-equip-root ' + (locked || !rootOwned.length ? 'disabled' : '') + '>Lắp Chủ Kinh</button>' +
        '<button type="button" data-dt-inv-remove-root ' + (locked || !mainManual ? 'disabled' : '') + '>Tháo</button></div>' +
        '<label><span>Đạo Phụ</span><select data-dt-inv-free ' + (locked || !freeOwned.length ? 'disabled' : '') + '>' +
          (freeOwned.length ? freeOptions : '<option value="">Chưa có bí tịch Đạo Tự Do</option>') +
        '</select></label>' +
        '<div class="dt24-inv-button-pair"><button type="button" data-dt-inv-equip-free ' + (locked || !freeOwned.length ? 'disabled' : '') + '>Lắp Đạo Phụ</button>' +
        '<button type="button" data-dt-inv-remove-free ' + (locked || !subManual ? 'disabled' : '') + '>Tháo</button></div>' +
      '</div>' +
      '<div class="dt24-inv-foot">' +
        '<span>' + (locked ? 'Đang giao chiến · Không thể đổi công pháp' : 'EXP và cấp bậc bí tịch được giữ nguyên khi tháo/lắp') + '</span>' +
        '<button type="button" data-dt-inv-open-codex>🏮 Tàng Kinh Các</button>' +
      '</div>';

    const finish = (result, successText) => {
      if (typeof msg === 'function') msg(result && result.ok ? successText : (result && result.reason ? result.reason : 'Không thể cập nhật công pháp.'));
      if (typeof invPanel === 'function') invPanel();
    };
    const rootBtn = section.querySelector('[data-dt-inv-equip-root]');
    if (rootBtn) rootBtn.onclick = () => {
      const id = section.querySelector('[data-dt-inv-root]')?.value;
      if (!id) return;
      finish(DT.equipManual(hero, id, 'main', S), 'Đã lắp Chủ Kinh.');
    };
    const freeBtn = section.querySelector('[data-dt-inv-equip-free]');
    if (freeBtn) freeBtn.onclick = () => {
      const id = section.querySelector('[data-dt-inv-free]')?.value;
      if (!id) return;
      finish(DT.equipManual(hero, id, 'subDaoMain', S), 'Đã lắp Đạo Phụ.');
    };
    const removeRootBtn = section.querySelector('[data-dt-inv-remove-root]');
    if (removeRootBtn) removeRootBtn.onclick = () => finish(DT.unequipManual(hero, 'main', null, S), 'Đã tháo Chủ Kinh.');
    const removeFreeBtn = section.querySelector('[data-dt-inv-remove-free]');
    if (removeFreeBtn) removeFreeBtn.onclick = () => finish(DT.unequipManual(hero, 'subDaoMain', null, S), 'Đã tháo Đạo Phụ.');
    const codexBtn = section.querySelector('[data-dt-inv-open-codex]');
    if (codexBtn) codexBtn.onclick = () => openDaoTang('library', hero.heroId || hero.n);
    return section;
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
    const ownedCount = DT.getVaultOwnedCount(S);
    const locked = !DT.canModifyLoadout();

    let overlay = document.getElementById('dt24-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'dt24-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Tàng Kinh Các');
      document.body.appendChild(overlay);
    }

    if (uiState.tab === 'overview') uiState.tab = 'library';
    let tabBody = '';
    if (uiState.tab === 'library') tabBody = renderLibraryTab(hero, hd, DT);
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
            '<div><h2>TÀNG KINH CÁC</h2><small>Bách khoa Đạo Pháp · Bí tịch · Cấp bậc · Nội tại · Cộng Minh</small></div>' +
          '</div>' +
          '<div class="dt24-head-right">' +
            (locked ? '<span class="dt24-pill lock">⚔ Đang giao chiến · Khóa đổi cấu hình</span>' : '<span class="dt24-pill">✦ Có thể lắp / đổi bí tịch</span>') +
            '<span class="dt24-pill">🎒 ' + ownedCount + '/75 bí tịch · 💎 ' + (S.gold || 0) + ' LT · 🪨 ' + (S.mats || 0) + ' VL</span>' +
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
            '<button type="button" class="dt24-tab' + (uiState.tab === 'library' ? ' active' : '') + '" data-tab="library">📚 Bí Tịch & Tra Cứu (' + ownedCount + '/75)</button>' +
            (uiState.tab === 'detail' ? '<button type="button" class="dt24-tab active" data-tab="detail">📖 Chi Tiết & Đột Phá</button>' : '') +
            '<button type="button" class="dt24-tab' + (uiState.tab === 'resonance' ? ' active' : '') + '" data-tab="resonance">✦ Cộng Minh</button>' +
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

    overlay.querySelectorAll('[data-open-shop]').forEach(btn => {
      btn.onclick = () => { uiState.tab = 'library'; uiState.libFilter = 'shop'; setFeedback(null); renderModal(); };
    });

    overlay.querySelectorAll('[data-lib-filter]').forEach(btn => {
      btn.onclick = () => { uiState.libFilter = btn.dataset.libFilter; uiState.daoFilter = 'all'; renderModal(); };
    });

    overlay.querySelectorAll('[data-dao-filter]').forEach(btn => {
      btn.onclick = () => { uiState.daoFilter = btn.dataset.daoFilter; renderModal(); };
    });

    overlay.querySelectorAll('[data-quality-filter]').forEach(btn => {
      btn.onclick = () => { uiState.qualityFilter = btn.dataset.qualityFilter; renderModal(); };
    });

    overlay.querySelectorAll('[data-open-detail]').forEach(btn => {
      btn.onclick = () => { uiState.selectedManualId = btn.dataset.openDetail; uiState.tab = 'detail'; setFeedback(null); renderModal(); };
    });

    const applyRootBtn = overlay.querySelector('#dt26-apply-root');
    if (applyRootBtn) {
      applyRootBtn.onclick = () => {
        const val = overlay.querySelector('#dt26-root-select')?.value;
        if (!val) return;
        const r = DT.equipManual(hero, val, 'main', S);
        setFeedback(r.ok ? '✦ Đã lắp Bản Mệnh Chủ Kinh! Hãy chiến đấu với quái vật để tích kinh nghiệm nâng cấp.' : r.reason, !r.ok);
        renderModal();
      };
    }

    const applySubManualBtn = overlay.querySelector('#dt26-apply-submanual');
    if (applySubManualBtn) {
      applySubManualBtn.onclick = () => {
        const val = overlay.querySelector('#dt26-submanual-select')?.value;
        if (!val) return setFeedback('Hãy chọn một bí tịch Đạo Tự Do đã nhặt được trong danh sách.', true), renderModal();
        const r = DT.equipManual(hero, val, 'subDaoMain', S);
        setFeedback(r.ok ? ('✦ Đã lắp bí tịch vào Đạo Phụ (' + r.dao.name + (r.resonance ? (' · Cộng Minh: ' + r.resonance.name) : '') + ')!') : r.reason, !r.ok);
        renderModal();
      };
    }

    overlay.querySelectorAll('[data-unequip-main]').forEach(btn => {
      btn.onclick = () => {
        const r = DT.unequipManual(hero, 'main', null, S);
        setFeedback(r.ok ? 'Đã tháo Bản Mệnh Chủ Kinh (kinh nghiệm & cấp bậc vẫn được giữ nguyên).' : r.reason, !r.ok);
        renderModal();
      };
    });

    overlay.querySelectorAll('[data-unequip-subdao]').forEach(btn => {
      btn.onclick = () => {
        const r = DT.unequipManual(hero, 'subDaoMain', null, S);
        setFeedback(r.ok ? 'Đã tháo bí tịch Đạo Phụ (kinh nghiệm & cấp bậc vẫn được giữ nguyên).' : r.reason, !r.ok);
        renderModal();
      };
    });

    overlay.querySelectorAll('[data-equip-main]').forEach(btn => {
      btn.onclick = () => {
        const r = DT.equipManual(hero, btn.dataset.equipMain, 'main', S);
        setFeedback(r.ok ? '✦ Đã lắp Bản Mệnh Chủ Kinh (tiến độ cũ được giữ nguyên).' : r.reason, !r.ok);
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
        setFeedback(r.ok ? ('✦ Đã lắp bí tịch vào Đạo Phụ (' + r.dao.name + (r.resonance ? (' · Cộng Minh: ' + r.resonance.name) : '') + ')!') : r.reason, !r.ok);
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
        setFeedback(r.ok ? ('📜 Đã thỉnh bí tịch ' + r.manual.name + ' vào Kho Bí Tịch! Mở Túi Đồ để lắp bí tịch vào nhân vật.') : r.reason, !r.ok);
        renderModal();
      };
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
      if (!hd) continue;
      // Glow if hero has an unequipped owned manual when a main/subDao slot is empty, OR if any manual is ready to break through!
      const hasOwnedRoot = (DT.DATA.MANUALS_BY_DAO[hd.rootDaoId] || []).some(m => hd.manuals[m.id]?.unlocked);
      const hasOwnedFree = DT.DATA.MANUALS.some(m => DT.DATA.DAO_BY_ID[m.daoId]?.kind === 'free' && hd.manuals[m.id]?.unlocked);
      if ((!hd.mainManualId && hasOwnedRoot) || (!hd.subDaoMainId && hasOwnedFree)) return true;
      for (const mid of [hd.mainManualId, ...(hd.subManualIds || []), hd.subDaoMainId, hd.subDaoSubId].filter(Boolean)) {
        if (DT.getBreakthroughStatus(h, mid, S).canBreak) return true;
      }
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
    // V26.1: Đạo Tàng không còn nút/cửa sổ độc lập; phần trang bị nằm ngay trong Túi Đồ.
    document.getElementById('dt25-clock-hud')?.remove();
    document.getElementById('dt24-side-btn')?.remove();
    document.getElementById('dt24-bar-btn')?.remove();
    document.querySelectorAll('.dt24-nav-btn').forEach(btn => btn.remove());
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

    });

    if (global.HHL_HOOKS && typeof global.HHL_HOOKS.register === 'function') {
      global.HHL_HOOKS.register('onBattleEnd', 'v24-daotang-ui-glow', () => syncNavButtons(), 60);
      global.HHL_HOOKS.register('onFloorEnter', 'v24-daotang-ui-mount', () => mountNavButtons(), 60);
      global.HHL_HOOKS.register('afterLoad', 'v26-daotang-ui-load', () => syncNavButtons(), 60);
    }
  }

  global.HHL_DAOTANG_UI = {
    open: (initialTab, heroId) => openDaoTang(initialTab || 'library', heroId),
    openLibrary: heroId => openDaoTang('library', heroId),
    renderInventorySection,
    close: closeDaoTang,
    refresh: () => { if (document.getElementById('dt24-overlay')) renderModal(); syncNavButtons(); }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootUi, { once: true });
  else bootUi();
})(typeof window !== 'undefined' ? window : globalThis);
