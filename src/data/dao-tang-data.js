/* ============================================================================
 * Hồng Hoang Lộ · V24 — Bách Khoa Công Pháp & Đạo Tạng (Data Registry)
 *   • 15 Đạo (5 Đạo Căn Nguyên + 10 Đạo Tự Do)
 *   • 75 Bộ Công Pháp (5 hướng mỗi Đạo: Bản Nguyên · Sát Phạt · Hộ Đạo · Diễn Sinh · Cực Đạo)
 *   • 450 Mốc Cấp (6 cấp mỗi bộ: Đại Sư → Tông Sư → Đại Tông Sư → Vô Thượng → Đạo Giả → Chứng Đạo)
 *   • 50 Tổ Hợp Đạo Cộng Minh (5 nhân vật × 10 Đạo Tự Do, 5 tầng tiến triển)
 *   • 10 Cộng Hưởng Đội Hình giữa 5 Đạo Căn Nguyên
 *   • Lưu theo ID ổn định — không bao giờ dùng tên hiển thị làm khóa save.
 * ============================================================================ */
(function (global) {
  'use strict';

  const RANKS = Object.freeze([
    Object.freeze({ rank: 1, name: 'Đại Sư',      stageLabel: 'Nhất Giai', subtitle: 'Khai mở căn bản',     realmTier: 0, realmName: 'Luyện Khí',  enlightenment: 0,    mastery: 0,    proofs: 0, trial: 'Nhập Môn Thí Luyện' }),
    Object.freeze({ rank: 2, name: 'Tông Sư',     stageLabel: 'Nhị Giai',  subtitle: 'Thông hiểu đạo pháp', realmTier: 1, realmName: 'Trúc Cơ',    enlightenment: 100,  mastery: 100,  proofs: 1, trial: 'Minh Đạo Thí Luyện' }),
    Object.freeze({ rank: 3, name: 'Đại Tông Sư', stageLabel: 'Tam Giai',  subtitle: 'Tự thành hệ thống',   realmTier: 2, realmName: 'Kim Đan',    enlightenment: 250,  mastery: 250,  proofs: 2, trial: 'Diễn Hóa Thí Luyện' }),
    Object.freeze({ rank: 4, name: 'Vô Thượng',   stageLabel: 'Tứ Giai',   subtitle: 'Đạo pháp viên dung',  realmTier: 3, realmName: 'Nguyên Anh', enlightenment: 450,  mastery: 450,  proofs: 3, trial: 'Viên Dung Thí Luyện' }),
    Object.freeze({ rank: 5, name: 'Đạo Giả',     stageLabel: 'Ngũ Giai',  subtitle: 'Chạm đến bản nguyên', realmTier: 4, realmName: 'Hóa Thần',   enlightenment: 700,  mastery: 700,  proofs: 4, trial: 'Đạo Kiếp' }),
    Object.freeze({ rank: 6, name: 'Chứng Đạo',   stageLabel: 'Lục Giai',  subtitle: 'Tự thành một đạo',    realmTier: 5, realmName: 'Đăng Thiên', enlightenment: 1000, mastery: 1000, proofs: 5, trial: 'Chứng Đạo Kiếp' })
  ]);

  const MAX_SUB_DAO_RANK = 5; // Đạo Phụ tối đa cấp 5 — Đạo Giả (không thể Chứng Đạo)

  const QUALITIES = Object.freeze({
    hoang: { id: 'hoang', name: 'Hoàng', color: '#d7c287', bg: 'rgba(215,194,135,.14)', shards: 2, goldCost: 45,  matCost: 1, note: 'Cơ chế nền tảng, dễ tu luyện' },
    huyen: { id: 'huyen', name: 'Huyền', color: '#7ad4b5', bg: 'rgba(122,212,181,.15)', shards: 2, goldCost: 75,  matCost: 2, note: 'Có nội tại phụ trợ và tương tác' },
    dia:   { id: 'dia',   name: 'Địa',   color: '#7ab8ff', bg: 'rgba(122,184,255,.16)', shards: 3, goldCost: 115, matCost: 3, note: 'Có chuỗi cơ chế và biến đổi chiến đấu' },
    thien: { id: 'thien', name: 'Thiên', color: '#d996ff', bg: 'rgba(217,150,255,.16)', shards: 3, goldCost: 170, matCost: 5, note: 'Có quy tắc riêng, cơ chế đặc biệt' },
    sieu:  { id: 'sieu',  name: 'Siêu',  color: '#ffbe66', bg: 'rgba(255,190,102,.18)', shards: 4, goldCost: 240, matCost: 7, note: 'Biến đổi bản chất vận hành của Đạo' }
  });

  const STAT_CAPS = Object.freeze({
    atkPct: 35,
    hpPct: 35,
    defPct: 30,
    spdPct: 25,
    critPct: 15,
    penPct: 30,
    healPct: 30,
    dmgRedPct: 25,
    ctrlPct: 25,
    energyPct: 35,
    dodgePct: 20,
    resMax: 45
  });

  const EQUIP_RULES = Object.freeze({
    mainDaoMainStatMult: 1.0,
    mainDaoSubStatMult: 0.35,
    mainDaoSubPassiveRanks: Object.freeze([2, 4, 6]),
    mainDaoMaxSubs: 2,
    subDaoMainStatMult: 0.55,
    subDaoSubStatMult: 0.20,
    subDaoSubPassiveRanks: Object.freeze([2, 4]),
    subDaoMaxSubs: 1
  });

  const RESONANCE_TIERS = Object.freeze([
    Object.freeze({ rank: 1, name: 'Đồng Nguyên',    summary: 'Bổ sung tài nguyên hoặc hiệu suất vận hành cho Chủ Tu' }),
    Object.freeze({ rank: 2, name: 'Dẫn Đạo',        summary: 'Cho phép tài nguyên Chủ Tu và Phụ Tu tương tác lẫn nhau' }),
    Object.freeze({ rank: 3, name: 'Hợp Thức',       summary: 'Kích hoạt phản ứng mới giữa cơ chế hai Đạo (1 lần/vòng)' }),
    Object.freeze({ rank: 4, name: 'Hóa Vực',        summary: 'Thay đổi phương thức vận hành cơ chế cốt lõi của Chủ Tu' }),
    Object.freeze({ rank: 5, name: 'Song Đạo Chân Ý', summary: 'Mở nội tại kết hợp tối cao của cặp Chủ–Phụ' })
  ]);

  const DAOS = Object.freeze([
    // 5 Đạo Căn Nguyên
    { id: 'thanh_lien_kiem', name: 'Thanh Liên Kiếm Đạo', title: 'Kiếm Ý Luân Hồi',    kind: 'root', owner: 'Hàn Phong',   sigil: '劍', color: '#5cf4b8', resource: 'Kiếm Ý',       summary: 'Kiếm Ý, kiếm thức Truy–Phá–Hộ, kiếm phổ, kiếm vực và phản ứng theo sơ hở.' },
    { id: 'thuy_nguyet_y',   name: 'Thủy Nguyệt Y Đạo',   title: 'Thủy Nguyệt Hồi Âm', kind: 'root', owner: 'Liễu Nguyệt', sigil: '月', color: '#7ce0ff', resource: 'Dư Âm',        summary: 'Bình Hồi Âm lưu giữ hành động đồng đội, tái hiện, chuyển hóa và liên kết.' },
    { id: 'tran_nhac_the',   name: 'Trấn Nhạc Thể Đạo',   title: 'Trấn Nhạc Bất Động', kind: 'root', owner: 'Thạch Cương', sigil: '山', color: '#f0b86b', resource: 'Sơn Thế',      summary: 'Khí huyết, Sơn Thế, hấp thụ sát thương, chuyển hóa Áp Lực và Pháp Thân.' },
    { id: 'xich_viem_phap',  name: 'Xích Viêm Pháp Đạo',  title: 'Tam Muội Tân Lô',    kind: 'root', owner: 'Diệm Linh',   sigil: '炎', color: '#ff7d57', resource: 'Nhiệt Lượng',  summary: 'Tâm Lô, Nhiệt lượng, Áp suất, Hỏa Ấn và phản ứng dây chuyền.' },
    { id: 'cuu_cung_tran',   name: 'Cửu Cung Trận Đạo',   title: 'Cửu Cung Thiên Đồ',  kind: 'root', owner: 'Tạ Vân Chi',  sigil: '陣', color: '#d7a8ff', resource: 'Trận Lực',     summary: 'Điểm neo, trận thức, Thiên Cơ dự đoán, điều khiển chiến trường và quy luật.' },
    // 10 Đạo Tự Do
    { id: 'kiem_dao',        name: 'Kiếm Đạo',            title: 'Vạn Kiếm Quy Tông',  kind: 'free', owner: null,          sigil: '鋒', color: '#8af5d2', resource: 'Kiếm Khí',     summary: 'Phi kiếm, kiếm khí, quỹ đạo ngự kiếm và cấu trúc kiếm trận phổ quát.' },
    { id: 'the_dao',         name: 'Thể Đạo',             title: 'Bách Luyện Bất Diệt', kind: 'free', owner: null,         sigil: '體', color: '#e5a45b', resource: 'Thể Nguyên',   summary: 'Rèn thân thể thành pháp bảo sống: cốt cách, huyết hải, thân pháp và thích ứng.' },
    { id: 'can_chien_dao',   name: 'Cận Chiến Đạo',       title: 'Bát Cực Chiến Tôn',  kind: 'free', owner: null,          sigil: '拳', color: '#ff9468', resource: 'Chiến Thế',    summary: 'Quyền chưởng áp sát, liên kích Bát Cực, phá thế và áp chế cự ly gần.' },
    { id: 'phap_dao',        name: 'Pháp Đạo',            title: 'Vạn Tượng Nguyên Pháp', kind: 'free', owner: null,       sigil: '法', color: '#78b8ff', resource: 'Pháp Lực',     summary: 'Pháp thuật ngũ hành, thiên tượng, linh lực tuần hoàn và cấm thuật.' },
    { id: 'tran_dao',        name: 'Trận Đạo',            title: 'Vô Tướng Thiên Cục', kind: 'free', owner: null,          sigil: '局', color: '#b99bff', resource: 'Trận Văn',     summary: 'Địa mạch, khốn linh kết giới, tụ linh, cơ quan trận và trận đồ biến cục.' },
    { id: 'hu_khong_dao',    name: 'Hư Không Đạo',        title: 'Thái Hư Vô Ngân',    kind: 'free', owner: null,          sigil: '空', color: '#9ea8ff', resource: 'Không Ngân',   summary: 'Tọa độ không gian, xuyên thấu phòng ngự, thuấn bộ né đòn và hư giới lưu trữ.' },
    { id: 'thoi_gian_dao',   name: 'Thời Gian Đạo',       title: 'Vạn Kiếp Thời Luân', kind: 'free', owner: null,          sigil: '時', color: '#ffe184', resource: 'Thời Ấn',      summary: 'Điều chỉnh nhịp hành động, tích thời gia tốc, trì hoãn tổn thất và chu kỳ.' },
    { id: 'sinh_menh_dao',   name: 'Sinh Mệnh Đạo',       title: 'Vạn Linh Trường Sinh', kind: 'free', owner: null,        sigil: '生', color: '#6ee893', resource: 'Sinh Nguyên',  summary: 'Sinh trưởng, hồi phục kéo dài, sinh cơ, mộc linh trói buộc và cộng sinh.' },
    { id: 'nhan_qua_dao',    name: 'Nhân Quả Đạo',        title: 'Thiên Cơ Nhân Quả',  kind: 'free', owner: null,          sigil: '因', color: '#f29be0', resource: 'Nhân Quả Ấn',  summary: 'Đặt dấu nhân quả, nghiệp kính phản chiếu, liên kết nhân duyên và phản ứng điều kiện.' },
    { id: 'loi_dao',         name: 'Lôi Đạo',             title: 'Cửu Tiêu Lôi Tôn',   kind: 'free', owner: null,          sigil: '雷', color: '#93d8ff', resource: 'Lôi Nguyên',   summary: 'Nhịp chiến đấu tốc độ cao, tích điện, dẫn lôi, Lôi Bạo và phá tụ lực.' }
  ]);

  const PARTY_SYNERGIES = Object.freeze([
    { id: 'syn_kiem_y',    pair: ['Hàn Phong', 'Liễu Nguyệt'], name: 'Kiếm + Y · Kiếm Âm Cộng Hưởng',    desc: 'Kiếm thức của Hàn Phong được Bình Hồi Âm ghi lại, kích hoạt thêm 12% sát thương Hồi Âm (1 lần/vòng).', fx: { trigger: 'onHit', type: 'followup_strike', value: 0.12, cap: '1/vòng' } },
    { id: 'syn_kiem_the',  pair: ['Hàn Phong', 'Thạch Cương'], name: 'Kiếm + Thể · Sơn Kiếm Đồng Phản',   desc: 'Khi Thạch Cương chịu đòn bảo hộ đội, Hàn Phong nhận +6 Linh lực & +10% ST đòn kế tiếp (1 lần/vòng).', fx: { trigger: 'onDamaged', type: 'energy_refund', value: 6, cap: '1/vòng' } },
    { id: 'syn_kiem_phap', pair: ['Hàn Phong', 'Diệm Linh'],   name: 'Kiếm + Pháp · Viêm Mang Phụ Kiếm',  desc: 'Đòn đánh của Hàn Phong có thể đính kèm 1 tầng Hỏa Ấn lên mục tiêu (1 lần/vòng).', fx: { trigger: 'onHit', type: 'mark_stack', mark: 'Hỏa Ấn', value: 0.04, maxStacks: 3, cap: '1/vòng' } },
    { id: 'syn_kiem_tran', pair: ['Hàn Phong', 'Tạ Vân Chi'],  name: 'Kiếm + Trận · Điểm Neo Dẫn Kiếm',   desc: 'Điểm neo của Tạ Vân Chi dẫn hướng kiếm thức, tăng +8% xuyên giáp cho Hàn Phong.', fx: { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.08, cap: 'cố định' } },
    { id: 'syn_y_the',     pair: ['Liễu Nguyệt', 'Thạch Cương'], name: 'Y + Thể · Áp Lực Hóa Sinh Âm',    desc: 'Khi Liễu Nguyệt hồi phục, Thạch Cương nhận thêm Linh Thuẫn bằng 6% Máu tối đa (1 lần/vòng).', fx: { trigger: 'onHeal', type: 'shield_ally_low', value: 0.06, cap: '1/vòng' } },
    { id: 'syn_y_phap',    pair: ['Liễu Nguyệt', 'Diệm Linh'], name: 'Y + Pháp · Hỏa Ấn Tái Âm',          desc: 'Kích nổ Hỏa Ấn đồng thời hồi 4% HP cho đồng đội yếu nhất (1 lần/vòng).', fx: { trigger: 'onHit', type: 'regen_round', value: 0.04, cap: '1/vòng' } },
    { id: 'syn_y_tran',    pair: ['Liễu Nguyệt', 'Tạ Vân Chi'], name: 'Y + Trận · Điểm Neo Cứu Nguy',     desc: 'Điểm neo ưu tiên dẫn truyền hồi phục, tăng +10% hiệu suất chữa trị cho đồng đội dưới 50% HP.', fx: { trigger: 'onHeal', type: 'overheal_shield', value: 0.15, cap: '1/vòng' } },
    { id: 'syn_the_phap',  pair: ['Thạch Cương', 'Diệm Linh'], name: 'Thể + Pháp · Trấn Áp Ổn Lô',        desc: 'Áp Lực của Thạch Cương ổn định Tâm Lô, giúp Diệm Linh nhận +8% sát thương pháp thuật khi Thạch Cương còn Khiên.', fx: { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.08, cap: '1/vòng' } },
    { id: 'syn_the_tran',  pair: ['Thạch Cương', 'Tạ Vân Chi'], name: 'Thể + Trận · Sơn Thế Hộ Neo',      desc: 'Sơn Thế trở thành điểm neo bảo hộ, toàn đội giảm thêm 5% sát thương nhận vào.', fx: { trigger: 'onDamaged', type: 'shield_self', value: 0.04, cap: '1/vòng' } },
    { id: 'syn_phap_tran', pair: ['Diệm Linh', 'Tạ Vân Chi'],  name: 'Pháp + Trận · Hỏa Văn Nhập Trận',   desc: 'Hỏa Ấn trở thành một phần trận thức, tăng 10% sát thương lan sang mục tiêu phụ (1 lần/vòng).', fx: { trigger: 'onHit', type: 'splash_dmg', value: 0.10, cap: '1/vòng' } }
  ]);

  // 50 Tổ Hợp Đạo Cộng Minh (5 Chủ Tu × 10 Đạo Tự Do)
  function mkRes(rootDaoId, subDaoId, name, desc, resA, dmgB, utilC, fx) {
    return Object.freeze({
      id: rootDaoId + '__' + subDaoId,
      rootDaoId,
      subDaoId,
      name,
      desc,
      resourceSupport: resA,
      damageSupport: dmgB,
      utilitySupport: utilC,
      triggerLimit: fx.cap || '1 lần/vòng',
      fx: Object.freeze(fx),
      tiers: Object.freeze([
        { rank: 1, title: 'Đồng Nguyên',    effect: resA },
        { rank: 2, title: 'Dẫn Đạo',        effect: 'Tài nguyên hai Đạo tương thông: ' + resA },
        { rank: 3, title: 'Hợp Thức',       effect: dmgB + ' (' + (fx.cap || '1 lần/vòng') + ').' },
        { rank: 4, title: 'Hóa Vực',        effect: utilC },
        { rank: 5, title: 'Song Đạo Chân Ý', effect: name + ': ' + desc }
      ])
    });
  }

  const RESONANCES = Object.freeze([
    // Hàn Phong — Thanh Liên Kiếm Đạo × 10 Đạo Tự Do
    mkRes('thanh_lien_kiem', 'kiem_dao',      'Vạn Kiếm Thanh Liên',  'Phi kiếm mang theo Kiếm Thức Truy/Phá/Hộ, kích hoạt truy kiếm phụ 18% ATK (1/vòng).',            '+4 Linh lực khi xuất kiếm thức',       'Phi kiếm truy kích +18% ATK',          'Đổi mục tiêu phi kiếm khi hạ địch',          { trigger: 'onHit',     type: 'followup_strike', value: 0.18, cap: '1/vòng' }),
    mkRes('thanh_lien_kiem', 'the_dao',       'Kiếm Cốt Đồng Tu',     'Một phần Kiếm Ý chuyển thành Linh Thuẫn 6% HP và phản kích 22% ATK khi chịu đòn (1/vòng).',       'Chịu đòn khi có khiên nhận +4 Linh lực', 'Phản kích kiếm cốt 22% ATK',          'Tạo Linh Thuẫn 6% HP & chống gián đoạn',     { trigger: 'onDamaged', type: 'riposte_dmg',     value: 0.22, cap: '1/vòng' }),
    mkRes('thanh_lien_kiem', 'can_chien_dao', 'Kiếm Quyền Hợp Nhất',  'Đánh liên tiếp tích Chiến Thế phá giáp +10% và nối tiếp 1 kiếm kích 16% ATK (1/vòng).',           'Liên kích tích +4 Linh lực',            'Nối tiếp kiếm kích +16% ATK & phá giáp', 'Áp chế làm suy yếu phản kích địch',          { trigger: 'onHit',     type: 'bonus_vs_shield', value: 0.14, cap: '1/vòng' }),
    mkRes('thanh_lien_kiem', 'phap_dao',      'Ngũ Hành Kiếm Khí',    'Kiếm thức mang linh khí Ngũ Hành gây thêm 14% sát thương khắc chế và đính Thiêu Đốt (1/vòng).',    'Hồi +5 Linh lực khi đánh khắc chế',    'Kiếm khí nguyên tố +14% ST & Thiêu Đốt', 'Chuyển hệ linh lực tránh kháng tính',        { trigger: 'onHit',     type: 'dot_burn',        value: 0.14, cap: '1/vòng' }),
    mkRes('thanh_lien_kiem', 'tran_dao',      'Thiên Kiếm Trận',      'Phi kiếm tạo điểm neo khóa mục tiêu, đánh dấu sơ hở tăng +14% sát thương truy kích (1/vòng).',    'Điểm neo hoàn +4 Linh lực mỗi vòng',   'Khóa mục tiêu tăng +14% ST truy kích',  'Khóa tụ lực kẻ địch bị đánh dấu',            { trigger: 'onHit',     type: 'disrupt_charge',  value: 0.14, cap: '1/vòng' }),
    mkRes('thanh_lien_kiem', 'hu_khong_dao',  'Hư Không Kiếm Vực',    'Kiếm thức lưu tọa độ Không Ngân, xuyên thêm 14% phòng ngự và truy kích từ hư không (1/vòng).',    'Tiết kiệm chi phí kiếm thức (+5 NL)',  'Xuyên giáp +14% & truy kích Không Ngân', 'Tích tọa độ Không Ngân tối đa 3 tầng',       { trigger: 'onHit',     type: 'mark_stack', mark: 'Không Ngân', value: 0.06, maxStacks: 3, cap: '1/vòng' }),
    mkRes('thanh_lien_kiem', 'thoi_gian_dao', 'Nhất Tức Kiếm',        'Kiếm Ý tích lũy theo chu kỳ Thời Ấn, tăng +8 Tốc và tung đòn truy tốc +15% ST (1/vòng).',         'Cuối chu kỳ nhận +6 Linh lực',          'Đòn sau tăng tốc gây +15% ST',          'Điều chỉnh nhịp hành động nhanh hơn',        { trigger: 'onHit',     type: 'bonus_vs_unmarked', value: 0.15, cap: '1/vòng' }),
    mkRes('thanh_lien_kiem', 'sinh_menh_dao', 'Sinh Sinh Kiếm Ý',     'Khi bảo vệ đồng đội hoặc ra đòn, hồi 4% HP bản thân và hoàn +5 Linh lực (1/vòng).',               'Hoàn +5 Linh lực khi bảo vệ/tấn công', 'Tăng +10% ST khi HP trên 70%',          'Hồi phục 4% HP mỗi vòng giao chiến',         { trigger: 'onRoundStart', type: 'regen_round',  value: 0.04, cap: '1/vòng' }),
    mkRes('thanh_lien_kiem', 'nhan_qua_dao',  'Nhân Quả Kiếm Ấn',     'Đặt dấu nhân quả lên hành động Boss; khi địch công kích liền phản trảm 24% ATK (1/vòng).',        'Kích hoạt dấu nhận +5 Linh lực',       'Phản trảm Nhân Quả 24% ATK',            'Tự động ghi dấu mục tiêu vừa ra tay',        { trigger: 'onDamaged', type: 'riposte_dmg',     value: 0.24, cap: '1/vòng' }),
    mkRes('thanh_lien_kiem', 'loi_dao',       'Lôi Kiếm Hợp Nhất',    'Kiếm thức mang Lôi Ấn; tích đủ 3 tầng kích nổ Lôi Bạo 28% ATK và lan địch kề bên (1/vòng).',      'Đòn kiếm tích +5 Lôi Nguyên/NL',       'Đủ 3 Lôi Ấn nổ Lôi Bạo +28% ATK',       'Làm suy yếu tụ lực bằng điện lôi',           { trigger: 'onHit',     type: 'detonate_mark', mark: 'Lôi Ấn', value: 0.28, maxStacks: 3, cap: '1/vòng' }),

    // Liễu Nguyệt — Thủy Nguyệt Y Đạo × 10 Đạo Tự Do
    mkRes('thuy_nguyet_y', 'kiem_dao',      'Hồi Âm Kiếm',       'Chiến Âm chuyển thành phi kiếm truy kích 18% ATK lên mục tiêu yếu nhất (1/vòng).',              'Hồi phục tích +4 Linh lực',             'Chuyển Chiến Âm thành phi kiếm 18% ATK', 'Tấn công phụ sau khi chữa trị',              { trigger: 'onHeal',    type: 'followup_strike', value: 0.18, cap: '1/vòng' }),
    mkRes('thuy_nguyet_y', 'the_dao',       'Hộ Sinh Thể Mạch',  'Hồi Âm chuyển hóa thành Linh Thuẫn 7% HP cho đồng đội được trị liệu (1/vòng).',                 'Khiên tạo thêm +4 Linh lực',            'Tăng sức chống chịu toàn đội',          'Chuyển Hồi Âm thành khiên 7% HP',            { trigger: 'onHeal',    type: 'shield_ally_low', value: 0.07, cap: '1/vòng' }),
    mkRes('thuy_nguyet_y', 'can_chien_dao', 'Chiến Y Hợp Kích',  'Lưu đòn cận chiến thành Chiến Âm, đòn đánh kế tiếp gây +14% ST và phá thế địch (1/vòng).',      'Đánh trúng tích +5 Linh lực',           'Chiến Âm cận chiến +14% ST',            'Làm yếu kẻ địch vừa bị tấn công',            { trigger: 'onHit',     type: 'weak_foe',        value: 0.14, cap: '1/vòng' }),
    mkRes('thuy_nguyet_y', 'phap_dao',      'Nguyên Tố Hồi Âm',  'Chiến Âm và Sinh Âm mang linh khí Ngũ Hành: tăng +12% hồi phục và lan 12% ST phép (1/vòng).',   'Hồi +5 Linh lực khi kích hoạt âm',     'Lan 12% sát thương nguyên tố',          'Thanh tẩy bất lợi kèm hồi máu',              { trigger: 'onHit',     type: 'splash_dmg',      value: 0.12, cap: '1/vòng' }),
    mkRes('thuy_nguyet_y', 'tran_dao',      'Vạn Linh Hồi Trận', 'Hồi Âm truyền qua điểm neo, tự động cấp Linh Thuẫn 6% HP cho đồng đội dưới 40% HP (1/vòng).',   'Điểm neo hồi +4 Linh lực mỗi vòng',    'Cường hóa đội hình trong trận',         'Cứu nguy đồng đội nguy kịch bằng khiên',     { trigger: 'onRoundStart', type: 'shield_ally_low', value: 0.06, cap: '1/vòng' }),
    mkRes('thuy_nguyet_y', 'hu_khong_dao',  'Không Gian Bình',   'Lưu Hồi Âm tại tọa độ không gian, giúp né đòn chí mạng nhẹ và giải phóng từ xa (1/vòng).',      'Lưu trữ không gian hoàn +5 Linh lực',   'Đòn Chiến Âm xuyên 12% giáp',           'Tăng độ né và cứu nguy xuyên vị trí',        { trigger: 'onDamaged', type: 'dodge_phase',     value: 0.12, cap: '1/vòng' }),
    mkRes('thuy_nguyet_y', 'thoi_gian_dao', 'Thời Âm Luân Sinh', 'Hồi Âm tích trữ theo chu kỳ Thời Ấn, tăng tốc độ hồi phục và giảm 10% ST nhận vào (1/vòng).',   'Đầu vòng tích +5 Linh lực',             'Đòn cuối chu kỳ +12% hiệu quả',         'Trì hoãn sát thương nhận vào 10%',           { trigger: 'onDamaged', type: 'shield_self',     value: 0.06, cap: '1/vòng' }),
    mkRes('thuy_nguyet_y', 'sinh_menh_dao', 'Vạn Sinh Hồi Hải',  'Sinh Âm chuyển thành Sinh Nguyên; 40% lượng hồi phục dư tự động biến thành Linh Thuẫn (1/vòng).','Hồi phục tích +6 Sinh Nguyên/NL',       'Duy trì sinh mệnh bền bỉ toàn đội',     'Chuyển 40% hồi máu dư thành Linh Thuẫn',     { trigger: 'onHeal',    type: 'overheal_shield', value: 0.40, cap: '1/vòng' }),
    mkRes('thuy_nguyet_y', 'nhan_qua_dao',  'Hồi Âm Nhân Quả',   'Ghi nhận đòn đánh kẻ địch vào Bình; đồng đội bị đánh nhận hồi phục 5% HP tức thì (1/vòng).',    'Ghi nhận đòn địch nhận +4 Linh lực',   'Đặt dấu Nghiệp tăng 10% ST lên địch',   'Tự hồi 5% HP ngay sau khi chịu đòn',         { trigger: 'onDamaged', type: 'regen_round',     value: 0.05, cap: '1/vòng' }),
    mkRes('thuy_nguyet_y', 'loi_dao',       'Lôi Âm',            'Chiến Âm đặt dấu Lôi Ấn; Sinh Âm giải phóng điện lôi đánh phụ 16% ATK và giảm tụ lực (1/vòng).', 'Giải phóng âm tích +5 Linh lực',       'Điện lôi hỗ trợ +16% ATK & Lôi Ấn',     'Khống chế nhẹ địch đang tụ lực',             { trigger: 'onHeal',    type: 'disrupt_charge',  value: 0.16, cap: '1/vòng' }),

    // Thạch Cương — Trấn Nhạc Thể Đạo × 10 Đạo Tự Do
    mkRes('tran_nhac_the', 'kiem_dao',      'Sơn Kiếm Phản Kích',    'Sơn Thế cường hóa kiếm phản kích, gây 26% ATK + DEF khi chịu đòn hoặc Hộ Thể (1/vòng).',        'Chặn đòn tích +5 Linh lực',            'Kiếm phản kích 26% ATK + DEF',          'Tạo lớp kiếm thuẫn khi phòng thủ',           { trigger: 'onDamaged', type: 'riposte_dmg',     value: 0.26, cap: '1/vòng' }),
    mkRes('tran_nhac_the', 'the_dao',       'Song Thể Đồng Nguyên',  'Thể Nguyên và Khí Huyết tương trợ: đầu mỗi vòng tạo Linh Thuẫn 7% HP & hồi 3% HP (1/vòng).',    'Chịu đòn tích +5 Thể Nguyên/NL',       'Sát thương tăng theo HP tối đa',        'Tạo khiên 7% HP + hồi 3% HP mỗi vòng',       { trigger: 'onRoundStart', type: 'shield_self',  value: 0.07, cap: '1/vòng' }),
    mkRes('tran_nhac_the', 'can_chien_dao', 'Sơn Hà Quyền',          'Áp Lực chuyển thành Chiến Thế, đòn quyền phá thêm 15% giáp và làm suy yếu địch (1/vòng).',      'Hấp thụ sát thương nhận +5 Linh lực',  'Quyền kình phá giáp +15% & suy yếu',    'Chuyển áp lực thành phản công cận chiến',    { trigger: 'onHit',     type: 'weak_foe',        value: 0.15, cap: '1/vòng' }),
    mkRes('tran_nhac_the', 'phap_dao',      'Ngũ Hành Thể Pháp',     'Tạo lớp linh giáp ngũ hành giảm 10% sát thương phép và thiêu đốt kẻ tấn công (1/vòng).',        'Hấp thụ pháp thuật nhận +5 Linh lực',  'Phản chấn nguyên tố +14% ST',           'Giảm sát thương diện rộng và thanh lọc',     { trigger: 'onDamaged', type: 'dot_burn',        value: 0.14, cap: '1/vòng' }),
    mkRes('tran_nhac_the', 'tran_dao',      'Trấn Nhạc Đại Trận',    'Pháp Thân trở thành điểm neo bảo hộ, chia sẻ Linh Thuẫn 6% HP cho đồng đội yếu nhất (1/vòng).', 'Hộ trận hồi +4 Linh lực mỗi vòng',     'Cường hóa toàn đội đứng sau lá chắn',   'Chia sẻ khiên bảo hộ 6% HP cho đồng đội',    { trigger: 'onGuard',   type: 'shield_ally_low', value: 0.06, cap: '1/vòng' }),
    mkRes('tran_nhac_the', 'hu_khong_dao',  'Hư Sơn Pháp Thân',      'Chuyển một phần áp lực sang kết giới không gian, làm lệch 14% sát thương đơn thể (1/vòng).',    'Lệch đòn tích +5 Linh lực',            'Phản kích xuyên không 18% ATK',         'Kết giới hư không giảm đòn chí mạng',        { trigger: 'onDamaged', type: 'dodge_phase',     value: 0.14, cap: '1/vòng' }),
    mkRes('tran_nhac_the', 'thoi_gian_dao', 'Bất Động Thời Khắc',    'Duy trì lớp bảo hộ lâu hơn và giảm 12% sát thương từ đòn đánh nặng đầu vòng (1/vòng).',         'Cuối vòng còn khiên nhận +5 Linh lực', 'Đòn phản công ưu tiên nhịp hành động',  'Kéo dài thời lượng khiên & chống khống chế', { trigger: 'onGuard',   type: 'shield_self',     value: 0.08, cap: '1/vòng' }),
    mkRes('tran_nhac_the', 'sinh_menh_dao', 'Khí Huyết Trường Sinh', 'Sinh Nguyên cường hóa Khí Huyết: cuối mỗi vòng hồi 5% HP tối đa khi máu dưới 70% (1/vòng).',    'Hồi máu tích +5 Linh lực',             'Càng đánh lâu sức bền càng cao',        'Tự hồi phục 5% HP mỗi vòng chiến đấu',       { trigger: 'onRoundStart', type: 'regen_round',  value: 0.05, cap: '1/vòng' }),
    mkRes('tran_nhac_the', 'nhan_qua_dao',  'Hộ Đạo Nhân Quả',       'Kẻ đánh Thạch Cương hoặc đồng đội bị ghi Dấu Nghiệp, chịu thêm 15% sát thương (1/vòng).',       'Ghi dấu địch nhận +5 Linh lực',        'Kẻ tấn công chịu thêm +15% ST kế tiếp', 'Bảo hộ phản chiếu nghiệp lực',               { trigger: 'onDamaged', type: 'mark_stack', mark: 'Dấu Nghiệp', value: 0.06, maxStacks: 3, cap: '1/vòng' }),
    mkRes('tran_nhac_the', 'loi_dao',       'Trấn Lôi Thể',          'Áp Lực chuyển thành lôi phản kích 24% ATK và đặt Lôi Ấn làm gián đoạn địch (1/vòng).',          'Hấp thụ đòn nhận +5 Lôi Nguyên/NL',    'Lôi phản kích 24% ATK + Lôi Ấn',        'Sốc điện làm chậm kẻ tấn công',              { trigger: 'onDamaged', type: 'riposte_dmg',     value: 0.24, cap: '1/vòng' }),

    // Diệm Linh — Xích Viêm Pháp Đạo × 10 Đạo Tự Do
    mkRes('xich_viem_phap', 'kiem_dao',      'Hỏa Kiếm',             'Kiếm khí kích nổ Hỏa Ấn đang có trên mục tiêu gây thêm 24% ATK sát thương nổ (1/vòng).',        'Kích nổ ấn hoàn +5 Linh lực',           'Kiếm hỏa kích nổ Hỏa Ấn +24% ATK',      'Tập trung kết liễu mục tiêu đơn thể',        { trigger: 'onHit',     type: 'detonate_mark', mark: 'Hỏa Ấn', value: 0.24, maxStacks: 3, cap: '1/vòng' }),
    mkRes('xich_viem_phap', 'the_dao',       'Hỏa Luyện Thân',       'Nhiệt lượng chuyển hóa thành Thể Nguyên, cấp Linh Thuẫn 6% HP sau khi tung phép (1/vòng).',     'Tung pháp thuật tạo +4 Linh lực',       'Tăng sức chống chịu khi nén lò',        'Tạo Hỏa Thuẫn 6% HP chống sốc sát thương',   { trigger: 'onHit',     type: 'shield_self',     value: 0.06, cap: '1/vòng' }),
    mkRes('xich_viem_phap', 'can_chien_dao', 'Cận Hỏa Bạo Phát',     'Đòn áp sát đặt ngay 1 Hỏa Ấn và gây thêm 15% sát thương lên mục tiêu có khiên (1/vòng).',       'Áp sát tích +5 Nhiệt/Linh lực',         'Phá khiên +15% ST & đính Hỏa Ấn',       'Gây áp lực cận chiến phá thế địch',          { trigger: 'onHit',     type: 'bonus_vs_shield', value: 0.15, cap: '1/vòng' }),
    mkRes('xich_viem_phap', 'phap_dao',      'Song Nguyên Phản Ứng', 'Hai hệ nguyên tố cộng hưởng gây nổ lan 16% sát thương sang mục tiêu phụ gần nhất (1/vòng).',    'Phản ứng nguyên tố hồi +6 Linh lực',    'Nổ lan Song Nguyên +16% ST diện rộng',  'Tối ưu hóa dọn quái đa mục tiêu',            { trigger: 'onHit',     type: 'splash_dmg',      value: 0.16, cap: '1/vòng' }),
    mkRes('xich_viem_phap', 'tran_dao',      'Hỏa Trận',             'Hỏa Vực hóa điểm neo duy trì Thiêu Đốt và giảm 10% Phòng ngự mục tiêu trúng phép (1/vòng).',    'Trận hỏa hồi +4 Linh lực mỗi vòng',    'Thiêu Đốt kéo dài & giảm phòng ngự',    'Kiểm soát toàn sân bằng Hỏa Trận',           { trigger: 'onHit',     type: 'dot_burn',        value: 0.14, cap: '1/vòng' }),
    mkRes('xich_viem_phap', 'hu_khong_dao',  'Hư Không Dẫn Hỏa',     'Hỏa Ấn xuyên qua không gian, bỏ qua thêm 14% phòng ngự và lan qua tọa độ (1/vòng).',            'Xuyên không hoàn +5 Linh lực',          'Hỏa pháp xuyên 14% phòng ngự',          'Bắn xuyên qua lớp khiên phòng hộ',           { trigger: 'onHit',     type: 'mark_stack', mark: 'Không Ngân', value: 0.06, maxStacks: 3, cap: '1/vòng' }),
    mkRes('xich_viem_phap', 'thoi_gian_dao', 'Hỏa Kiếp Luân Hồi',    'Điều chỉnh chu kỳ tích nhiệt – xả lửa: đòn đầu trận & mỗi 2 vòng tăng +16% ST (1/vòng).',       'Cuối chu kỳ nhiệt nhận +6 Linh lực',    'Xả lửa đúng chu kỳ +16% ST',            'Giảm nguy cơ quá tải Tâm Lô',                { trigger: 'onHit',     type: 'bonus_vs_unmarked', value: 0.16, cap: '1/vòng' }),
    mkRes('xich_viem_phap', 'sinh_menh_dao', 'Hỏa Sinh Mộc',         'Hồi Lô tạo Sinh Nguyên, mỗi lần xả phép hồi 4% HP và tăng độ bền đội hình (1/vòng).',           'Hồi Lô hoàn +5 Linh lực',               'Ổn định sát thương duy trì dài trận',   'Tự hồi 4% HP khi vận hành Tâm Lô',           { trigger: 'onRoundStart', type: 'regen_round',  value: 0.04, cap: '1/vòng' }),
    mkRes('xich_viem_phap', 'nhan_qua_dao',  'Hỏa Ấn Nhân Quả',      'Khi kẻ mang Hỏa Ấn tấn công, ấn tự bùng cháy gây 20% ATK phản sát thương (1/vòng).',            'Kích hoạt ấn hoàn +5 Linh lực',         'Hỏa Ấn tự phản cháy 20% ATK',           'Trừng phạt kẻ địch hành động liên tục',      { trigger: 'onDamaged', type: 'riposte_dmg',     value: 0.20, cap: '1/vòng' }),
    mkRes('xich_viem_phap', 'loi_dao',       'Lôi Hỏa Đồng Lô',      'Điện lôi xúc tác Hỏa Ấn tạo Lôi Hỏa Bạo lan 18% ST và phá tụ lực địch (1/vòng).',               'Phản ứng Lôi–Hỏa tích +6 Linh lực',     'Lôi Hỏa Bạo diện rộng +18% ST',         'Sốc điện ngắt tụ lực Boss',                  { trigger: 'onHit',     type: 'splash_dmg',      value: 0.18, cap: '1/vòng' }),

    // Tạ Vân Chi — Cửu Cung Trận Đạo × 10 Đạo Tự Do
    mkRes('cuu_cung_tran', 'kiem_dao',      'Kiếm Trận',          'Phi kiếm trở thành điểm neo sát phạt, tự động tung 1 kiếm quang 18% ATK mỗi lượt (1/vòng).',    'Điểm neo kiếm hồi +4 Linh lực',         'Kiếm quang từ điểm neo +18% ATK',       'Khóa mục tiêu tập trung hỏa lực',            { trigger: 'onHit',     type: 'followup_strike', value: 0.18, cap: '1/vòng' }),
    mkRes('cuu_cung_tran', 'the_dao',       'Trấn Môn Thể',       'Đồng đội trở thành điểm neo bảo hộ: cấp Linh Thuẫn 6% HP cho đồng đội yếu nhất (1/vòng).',      'Hộ trận tích +4 Linh lực',              'Tăng sức bền toàn đội hình',            'Điểm neo bảo hộ +6% HP khiên',               { trigger: 'onRoundStart', type: 'shield_ally_low', value: 0.06, cap: '1/vòng' }),
    mkRes('cuu_cung_tran', 'can_chien_dao', 'Bát Môn Chiến Trận', 'Hành động công kích kích hoạt trận thức phá giáp +14% và làm suy yếu địch (1/vòng).',           'Kích hoạt trận nhận +5 Linh lực',       'Trận thức phá giáp +14% & suy yếu',     'Khống chế nhịp ra đòn của kẻ địch',          { trigger: 'onHit',     type: 'weak_foe',        value: 0.14, cap: '1/vòng' }),
    mkRes('cuu_cung_tran', 'phap_dao',      'Nguyên Tố Trận',     'Điểm neo mang thuộc tính Ngũ Hành, kích hoạt sát thương lan 15% ATK mỗi vòng (1/vòng).',        'Ngũ hành trận hồi +5 Linh lực',         'Trận nguyên tố lan +15% ATK',           'Tạo phản ứng nguyên tố phối hợp đội',        { trigger: 'onHit',     type: 'splash_dmg',      value: 0.15, cap: '1/vòng' }),
    mkRes('cuu_cung_tran', 'tran_dao',      'Vô Cực Thiên Đồ',    'Hai lớp trận thức hợp nhất: tăng +10% sát thương & giảm 6% ST cho toàn đội (1/vòng).',          'Song trận tích +6 Trận Lực/NL',         'Toàn đội +10% ST trong đại trận',       'Duy trì đồng thời hai lớp trận',             { trigger: 'onRoundStart', type: 'team_buff',    value: 0.10, cap: '1/vòng' }),
    mkRes('cuu_cung_tran', 'hu_khong_dao',  'Hư Không Trận Môn',  'Tọa độ không gian hóa thành điểm neo: xuyên 14% giáp và làm lệch đòn đơn thể (1/vòng).',        'Dịch chuyển neo hoàn +5 Linh lực',      'Trận quang xuyên 14% phòng ngự',        'Chuyển dịch sát thương qua trận môn',        { trigger: 'onDamaged', type: 'dodge_phase',     value: 0.12, cap: '1/vòng' }),
    mkRes('cuu_cung_tran', 'thoi_gian_dao', 'Thời Luân Trận',     'Điểm neo điều chỉnh thứ tự phản ứng: tăng tốc hành động và phá nhịp tụ lực địch (1/vòng).',     'Đầu vòng tích +6 Thời Ấn/NL',           'Ưu tiên ra đòn +14% ST mở màn',         'Làm chậm kẻ địch đang tụ lực',               { trigger: 'onHit',     type: 'disrupt_charge',  value: 0.14, cap: '1/vòng' }),
    mkRes('cuu_cung_tran', 'sinh_menh_dao', 'Vạn Sinh Hộ Trận',   'Trận pháp phân phối Sinh Nguyên: cuối vòng hồi 4% HP cho đồng đội có máu thấp nhất (1/vòng).',  'Sinh trận tích +5 Linh lực',            'Duy trì đội hình vượt trận dài',        'Hồi phục 4% HP mỗi vòng qua điểm neo',       { trigger: 'onRoundStart', type: 'regen_round',  value: 0.04, cap: '1/vòng' }),
    mkRes('cuu_cung_tran', 'nhan_qua_dao',  'Nhân Quả Thiên Cục', 'Trận thức kích hoạt theo hành động đã ghi: khi địch tấn công liền phản trận 22% ATK (1/vòng).', 'Dự đoán trúng hoàn +6 Linh lực',        'Phản trận Nhân Quả 22% ATK',            'Biến đòn đánh Boss thành cơ hội phản công',  { trigger: 'onDamaged', type: 'riposte_dmg',     value: 0.22, cap: '1/vòng' }),
    mkRes('cuu_cung_tran', 'loi_dao',       'Cửu Tiêu Lôi Trận',  'Các điểm neo truyền Lôi Nguyên tạo mạng lôi kích 18% ATK lan và phá khiên địch (1/vòng).',      'Lôi trận tích +5 Linh lực',             'Mạng lôi kích lan +18% ATK',            'Phá khiên và gián đoạn tụ lực',              { trigger: 'onHit',     type: 'bonus_vs_shield', value: 0.16, cap: '1/vòng' })
  ]);

  function L(rank, stats, passiveName, passiveDesc, fx, trialCondition) {
    return Object.freeze({
      rank,
      stats: Object.freeze(stats),
      passiveName,
      passiveDesc,
      fx: Object.freeze(fx),
      trialCondition
    });
  }

  function M(id, daoId, name, role, quality, source, summary, levels) {
    return Object.freeze({
      id, daoId, name, role, quality, source, summary,
      levels: Object.freeze(levels)
    });
  }

  const MANUALS = [
    /* ========================================================================
     * ĐẠO 1 — THANH LIÊN KIẾM ĐẠO (Hàn Phong)
     * ====================================================================== */
    M('tl_ban_nguyen', 'thanh_lien_kiem', 'Thanh Liên Bản Nguyên Kinh', 'Bản Nguyên', 'hoang', 'Khởi đầu · Truyền thừa bản mệnh', 'Xây dựng nền móng Kiếm Ý, tuần hoàn Kiếm Tàn và quy luật Tam Kiếm.', [
      L(1, { atkPct: 2, spdPct: 1, energyPct: 5 }, 'Kiếm Tâm Sơ Khai', 'Đánh thường trúng mục tiêu nhận 4 Kiếm Ý; đánh trúng sơ hở nhận thêm 3.', { trigger: 'onHit', type: 'gain_res', value: 5, cap: '1/lượt' }, 'Thực hiện 3 đòn kiếm thức cơ bản'),
      L(2, { atkPct: 2, critPct: 2, resMax: 10 },  'Kiếm Ý Tuần Hoàn', 'Mỗi lần tiêu hao Kiếm Ý, 20% giá trị được ghi thành Kiếm Tàn hỗ trợ chu kỳ sau.', { trigger: 'onHit', type: 'energy_refund', value: 6, cap: '1/vòng' }, 'Khai thác sơ hở & tích Kiếm Ý đúng nhịp'),
      L(3, { atkPct: 3, penPct: 3 },               'Tam Kiếm Quy Nguyên', 'Dùng đủ chuỗi kiếm hợp nhất 3 Kiếm Tàn thành 1 Kiếm Ý Hoàn cường hóa sát thương.', { trigger: 'onHit', type: 'mark_stack', mark: 'Kiếm Tàn', value: 0.05, maxStacks: 3, cap: '1/vòng' }, 'Hoàn thành 3 chuỗi kiếm thức liên hoàn'),
      L(4, { spdPct: 3, atkPct: 3, energyPct: 10 },'Kiếm Mạch Thông Thiên', 'Kiếm Ý dư thừa khi đầy tích thành Ấn Dư Kiếm (tối đa 3 tầng), tăng sát thương.', { trigger: 'onHit', type: 'gain_res', value: 8, cap: '1/vòng' }, 'Vượt thử thách Kiếm Vực & giữ nhịp Kiếm Ý'),
      L(5, { atkPct: 4, critPct: 3, penPct: 3 },   'Tâm Kiếm Hợp Nhất', 'Dùng kiếm thức đúng điểm yếu Boss hoàn chi phí và kích hoạt phản ứng kiếm phụ.', { trigger: 'onHit', type: 'followup_strike', value: 0.20, cap: '1/vòng' }, 'Vượt Kiếm Kiếp & lĩnh ngộ bản nguyên'),
      L(6, { atkPct: 5, spdPct: 3, resMax: 20 },   'Thanh Liên Kiếm Tâm', 'Chọn quy luật Truy Mệnh / Phá Hư / Tĩnh Hộ cường hóa toàn bộ kiếm thức (đổi khi Boss đổi pha).', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.16, cap: '1/trận' }, 'Tự kiến tạo quy luật Thanh Liên & vượt Chứng Đạo Kiếp')
    ]),
    M('tl_tram_hu', 'thanh_lien_kiem', 'Trảm Hư Sát Kiếm Kinh', 'Sát Phạt', 'huyen', 'Boss đặc biệt · Thủ Lĩnh Tầng', 'Đơn mục tiêu, xuyên giáp, phá khiên và kết liễu Boss bằng Kiếm Thương.', [
      L(1, { atkPct: 3, penPct: 2 },  'Trảm Hư', 'Đòn đánh đầu tiên lên kẻ địch chưa bị đánh dấu gây thêm 5% sát thương.', { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.06, cap: '1/mục tiêu' }, 'Đánh phủ đầu 3 kẻ địch chưa bị đánh dấu'),
      L(2, { atkPct: 3, critPct: 2 }, 'Phá Giáp Kiếm Ý', 'Đòn Phá bỏ qua thêm 8% phòng ngự mục tiêu có khiên hoặc đang tụ lực.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.10, cap: 'cố định' }, 'Phá khiên hoặc phá tụ lực của địch'),
      L(3, { atkPct: 4, critPct: 3 }, 'Truy Mệnh Liên Trảm', 'Đánh mục tiêu đã bị đánh dấu gây thêm 12% sát thương.', { trigger: 'onHit', type: 'bonus_vs_low_hp', value: 0.12, threshold: 0.65, cap: '1/vòng' }, 'Khai thác mục tiêu bị suy yếu/đánh dấu'),
      L(4, { penPct: 5, atkPct: 3 },  'Nhất Kiếm Khai Môn', 'Đánh trúng sơ hở tạo 1 tầng Kiếm Thương (tối đa 3 tầng, mỗi tầng +3% ST kiếm).', { trigger: 'onHit', type: 'mark_stack', mark: 'Kiếm Thương', value: 0.04, maxStacks: 3, cap: '1/lượt' }, 'Tích đủ 3 tầng Kiếm Thương lên Boss'),
      L(5, { atkPct: 5, critPct: 4 }, 'Trảm Đạo', 'Mục tiêu dưới 35% HP chịu thêm 18% sát thương và ưu tiên xuyên qua khiên.', { trigger: 'onHit', type: 'bonus_vs_low_hp', value: 0.18, threshold: 0.35, cap: 'cố định' }, 'Kết liễu Thủ Lĩnh dưới ngưỡng sinh lực'),
      L(6, { atkPct: 6, penPct: 5 },  'Nhất Kiếm Trảm Hư', '1 lần/trận tụ toàn bộ Kiếm Thương tung kiếm cuối (+8% ST mỗi tầng Kiếm Thương).', { trigger: 'onHit', type: 'detonate_mark', mark: 'Kiếm Thương', value: 0.32, maxStacks: 3, cap: '1/trận' }, 'Hoàn tất chuỗi Phá → Kiếm Thương → Trảm Hư')
    ]),
    M('tl_bat_diet', 'thanh_lien_kiem', 'Bất Diệt Thanh Liên Hộ Kiếm Phổ', 'Hộ Đạo', 'dia', 'Bí cảnh cổ đại · Đàn Kiếm Cổ', 'Phòng thủ, phản kích bằng Kiếm Thuẫn, bảo vệ đồng đội và giữ mạng.', [
      L(1, { defPct: 3, hpPct: 2 },               'Hộ Kiếm', 'Mỗi lần dùng Phòng Thủ nhận Linh Kiếm Thuẫn bằng 3% HP tối đa.', { trigger: 'onGuard', type: 'shield_self', value: 0.05, cap: '1/vòng' }, 'Dùng Hộ Thể tạo Kiếm Thuẫn'),
      L(2, { defPct: 3, ctrlPct: 3 },             'Thủ Trung Tàng Kiếm', 'Bị tấn công trong lúc có Linh Kiếm Thuẫn tích thêm 3 Kiếm Ý/Linh lực.', { trigger: 'onDamaged', type: 'energy_refund', value: 5, cap: '1/vòng' }, 'Chịu đòn thành công khi có Kiếm Thuẫn'),
      L(3, { hpPct: 4, defPct: 4 },               'Kiếm Thuẫn Phản Chấn', 'Khi Linh Kiếm Thuẫn chịu đòn vỡ, phản kích bằng 40% Công kích lên kẻ đánh.', { trigger: 'onDamaged', type: 'riposte_dmg', value: 0.35, cap: '1/vòng' }, 'Phản chấn kẻ địch bằng Kiếm Thuẫn'),
      L(4, { defPct: 5, dmgRedPct: 2 },           'Tam Kiếm Hộ Mệnh', 'Hộ Kiếm cường hóa khiên thêm 50% và tăng tốc nhịp phản đòn.', { trigger: 'onGuard', type: 'shield_self', value: 0.08, cap: '1/vòng' }, 'Bảo toàn sinh lực qua đòn diện rộng'),
      L(5, { hpPct: 5, defPct: 5 },               'Kiếm Vệ Hộ Chủ', 'Đồng đội dưới 30% HP bị đánh tự nhận Kiếm Thuẫn 5% HP (1 lần/vòng).', { trigger: 'onRoundStart', type: 'shield_ally_low', value: 0.06, cap: '1/vòng' }, 'Cứu nguy đồng đội dưới ngưỡng sinh tử'),
      L(6, { hpPct: 7, defPct: 6, ctrlPct: 4 },   'Thanh Liên Bất Diệt', 'Lần đầu nhận đòn chí mạng trong trận tự ngăn sát thương vượt ngưỡng sống sót và hồi Kiếm Ý (1/trận).', { trigger: 'onLethal', type: 'survive_lethal', value: 0.15, cap: '1/trận' }, 'Vượt qua đòn chí mạng bằng Hộ Kiếm')
    ]),
    M('tl_lien_hoan', 'thanh_lien_kiem', 'Vạn Kiếm Liên Hoàn Kinh', 'Diễn Sinh', 'thien', 'Sự kiện đặc biệt · Bia Kiếm Liên Hoàn', 'Liên kích, ghép kiếm thức, lưu thức giảm chi phí và điều khiển thứ tự hành động.', [
      L(1, { spdPct: 3, atkPct: 1 },              'Liên Kiếm', 'Hai kỹ năng/kiếm thức liên tiếp nhận thêm 3 Kiếm Ý/Linh lực.', { trigger: 'onHit', type: 'energy_refund', value: 4, cap: '1/vòng' }, 'Thực hiện chuỗi đánh liên tiếp'),
      L(2, { spdPct: 3, critPct: 2 },             'Song Thức', 'Ghép chuỗi Truy→Phá (Trảm Hư) hoặc Phá→Truy (Phá Mệnh) tăng +10% ST.', { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.10, cap: '1/vòng' }, 'Kích hoạt 2 chuỗi Song Thức'),
      L(3, { atkPct: 3, spdPct: 3 },              'Tam Thức Biến Hóa', 'Hoàn thành nhịp ba thức tạo Tam Kiếm Quy Tâm gây sát thương kèm Linh Thuẫn.', { trigger: 'onHit', type: 'shield_self', value: 0.04, cap: '1/vòng' }, 'Vận hành trọn chu kỳ Tam Thức'),
      L(4, { spdPct: 4, energyPct: 4 },           'Lưu Thức', 'Lưu chuỗi kiếm hiệu quả để tái kích hoạt với chi phí giảm 20%.', { trigger: 'onHit', type: 'energy_refund', value: 7, cap: '1/vòng' }, 'Lưu và tái sử dụng chuỗi kiếm thành công'),
      L(5, { atkPct: 4, spdPct: 4 },              'Kiếm Thức Vô Gian', 'Hoàn thành chuỗi ba thức kích hoạt kiếm thức thứ tư tự động với 60% hiệu quả (1/chu kỳ).', { trigger: 'onHit', type: 'followup_strike', value: 0.24, cap: '1/vòng' }, 'Đạt nhịp đánh không gián đoạn'),
      L(6, { spdPct: 5, atkPct: 5, resMax: 10 },  'Vạn Kiếm Quy Nhất', 'Mở ô Kiếm Phổ tối thượng tự chọn thứ tự Mở đầu – Trung gian – Kết thúc.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.18, cap: '1/trận' }, 'Hoàn thiện Kiếm Phổ Liên Hoàn')
    ]),
    M('tl_vo_danh', 'thanh_lien_kiem', 'Vô Danh Kiếm Đạo Chân Kinh', 'Cực Đạo', 'sieu', 'Chứng Đạo Thí Luyện · Vô Danh Kiếm Thư', 'Hợp nhất và biến đổi mọi trường phái kiếm thành Vô Danh Nhất Kiếm.', [
      L(1, { atkPct: 2, spdPct: 2 },              'Vô Danh Kiếm Ý', 'Né đòn và bảo vệ đồng đội cũng tích lũy Kiếm Ý.', { trigger: 'onGuard', type: 'gain_res', value: 6, cap: '1/vòng' }, 'Tích Kiếm Ý qua cả công lẫn thủ'),
      L(2, { atkPct: 3, defPct: 2 },              'Vạn Kiếm Đồng Nguyên', 'Chuyển 20% hiệu quả kiếm thức hiện tại sang kiếm thức kế tiếp.', { trigger: 'onHit', type: 'stance_shift', value: 0.10, cap: '1/vòng' }, 'Chuyển hóa nhịp giữa công và thủ'),
      L(3, { atkPct: 3, critPct: 3 },             'Kiếm Phổ Tự Biên', 'Mỗi trận chọn cấu trúc kiếm phổ: Sát Phạt, Phòng Hộ hoặc Hỗn Hợp.', { trigger: 'onBattleStart', type: 'stance_shift', value: 0.12, cap: '1/trận' }, 'Thiết lập cấu trúc kiếm phổ tự biên'),
      L(4, { atkPct: 4, spdPct: 3, penPct: 3 },   'Vô Tướng Kiếm Thức', 'Kiếm thức tự đổi mục tiêu khi địch cũ đã gục, không mất đòn.', { trigger: 'onHit', type: 'splash_dmg', value: 0.14, cap: '1/vòng' }, 'Chuyển mục tiêu mượt qua nhiều kẻ địch'),
      L(5, { atkPct: 5, critPct: 4 },             'Nhất Niệm Hóa Kiếm', '1 lần/trận chuyển hành động phòng thủ thành kiếm phản kích cường hóa.', { trigger: 'onGuard', type: 'riposte_dmg', value: 0.42, cap: '1/trận' }, 'Phản kích chí mạng từ thế thủ'),
      L(6, { atkPct: 6, spdPct: 4, penPct: 4 },   'Vô Danh Nhất Kiếm', 'Kiếm Phổ tối thượng tự chọn Mở đầu · Biến hóa · Kết thúc · Phản ứng với 1 lần đại tuyệt học.', { trigger: 'onHit', type: 'ultimate_rule', value: 0.25, cap: '1/trận' }, 'Hoàn thành Kiếm Kiếp và đủ 3 phản ứng kiếm phổ')
    ]),

    /* ========================================================================
     * ĐẠO 2 — THỦY NGUYỆT Y ĐẠO (Liễu Nguyệt)
     * ====================================================================== */
    M('tn_ban_nguyen', 'thuy_nguyet_y', 'Thủy Nguyệt Bản Nguyên Kinh', 'Bản Nguyên', 'hoang', 'Khởi đầu · Truyền thừa bản mệnh', 'Mở rộng Bình Hồi Âm từ 1 ô lên 3 ô và xây dựng Thủy Nguyệt Đại Phổ.', [
      L(1, { hpPct: 3, healPct: 4 },                'Nhất Bình Lưu Âm', 'Mở ô lưu trữ hành động đồng đội trong Bình Hồi Âm.', { trigger: 'onHeal', type: 'gain_res', value: 5, cap: '1/vòng' }, 'Lưu và giải phóng Hồi Âm cơ bản'),
      L(2, { hpPct: 3, spdPct: 2, resMax: 10 },     'Phân Âm', 'Phân loại thành Chiến Âm · Sinh Âm · Hộ Âm · Phúc Âm tùy chọn tái hiện.', { trigger: 'onHeal', type: 'energy_refund', value: 6, cap: '1/vòng' }, 'Sử dụng đa dạng các loại Hồi Âm'),
      L(3, { healPct: 5, defPct: 2 },               'Song Bình Hợp Âm', 'Mở ô thứ hai ghép 2 Hồi Âm thành hiệu ứng phức hợp.', { trigger: 'onHeal', type: 'overheal_shield', value: 0.25, cap: '1/vòng' }, 'Ghép đôi Hồi Âm tạo hiệu ứng kép'),
      L(4, { hpPct: 4, energyPct: 5 },              'Vạn Linh Hồi Hải', 'Mở ô thứ ba; Hồi Âm truyền 30% hiệu quả phụ sang đồng đội liên kết.', { trigger: 'onHeal', type: 'shield_ally_low', value: 0.06, cap: '1/vòng' }, 'Truyền Hồi Âm giữa các đồng đội'),
      L(5, { healPct: 6, ctrlPct: 4 },              'Hồi Âm Biến Chất', 'Đổi Hồi Âm linh hoạt: tập trung, phân tán hoặc cứu nguy.', { trigger: 'onHeal', type: 'cleanse_debuff', value: 1, cap: '1/vòng' }, 'Ứng biến Hồi Âm khi đội gặp nguy'),
      L(6, { hpPct: 6, healPct: 7, resMax: 15 },    'Thủy Nguyệt Đại Phổ', 'Thiết lập chu trình ghi nhận – lưu giữ – chuyển hóa – giải phóng toàn đội.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.18, cap: '1/trận' }, 'Lưu và tái hiện đủ 4 loại Âm trong thực chiến')
    ]),
    M('tn_tram_nguyet', 'thuy_nguyet_y', 'Trầm Nguyệt Chiến Âm Kinh', 'Sát Phạt', 'huyen', 'Boss đặc biệt · Hàn Uyên Băng Cốc', 'Chuyển hóa Hồi Âm thành công kích Chiến Âm sắc bén và đòn Hồi Âm Sát.', [
      L(1, { atkPct: 2, energyPct: 5 }, 'Chiến Âm', 'Lưu lại một phần sát thương đồng đội gây ra thành Chiến Âm.', { trigger: 'onHit', type: 'gain_res', value: 5, cap: '1/vòng' }, 'Ghi nhận Chiến Âm từ đồng đội'),
      L(2, { atkPct: 3, critPct: 2 },   'Trầm Nguyệt', 'Giải phóng Chiến Âm lên mục tiêu hiện tại thay vì mục tiêu cũ.', { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.09, cap: '1/vòng' }, 'Tái hướng Chiến Âm trúng địch mới'),
      L(3, { atkPct: 3, penPct: 3 },    'Âm Trảm', 'Ghép hai Chiến Âm gây thêm sát thương xuyên giáp.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.12, cap: '1/vòng' }, 'Ghép Chiến Âm phá khiên kẻ địch'),
      L(4, { atkPct: 4, spdPct: 3 },    'Chiến Âm Nối Tiếp', 'Chiến Âm tạo Dấu Âm trên địch khiến đòn kế tiếp của đồng đội tăng +8% ST.', { trigger: 'onHit', type: 'mark_stack', mark: 'Dấu Âm', value: 0.05, maxStacks: 3, cap: '1/vòng' }, 'Đánh dấu Dấu Âm hỗ trợ đồng đội'),
      L(5, { atkPct: 5, critPct: 4 },   'Vạn Âm Truy Sát', 'Chiến Âm lan sang mục tiêu phụ khi mục tiêu chính đủ 2 tầng Dấu Âm.', { trigger: 'onHit', type: 'splash_dmg', value: 0.18, cap: '1/vòng' }, 'Lan Chiến Âm trúng nhiều mục tiêu'),
      L(6, { atkPct: 6, penPct: 4 },    'Trầm Nguyệt Diệt Âm', 'Hợp nhất tối đa 3 Chiến Âm tung đòn Hồi Âm Sát xuyên phòng ngự.', { trigger: 'onHit', type: 'detonate_mark', mark: 'Dấu Âm', value: 0.30, maxStacks: 3, cap: '1/trận' }, 'Hợp nhất Chiến Âm kết liễu Thủ Lĩnh')
    ]),
    M('tn_nguyet_anh', 'thuy_nguyet_y', 'Nguyệt Ảnh Hộ Sinh Kinh', 'Hộ Đạo', 'dia', 'Nhiệm vụ đồng hành · Liễu Nguyệt', 'Chuyển Sinh Âm thành Linh Thuẫn, cứu nguy khẩn cấp và giữ mạng đồng đội.', [
      L(1, { hpPct: 3, defPct: 2 },             'Sinh Âm', 'Lưu lại một phần giá trị hồi máu đã thực hiện.', { trigger: 'onHeal', type: 'gain_res', value: 5, cap: '1/vòng' }, 'Tích lũy Sinh Âm qua chữa trị'),
      L(2, { hpPct: 3, healPct: 5 },            'Nguyệt Thuẫn', 'Chuyển Hồi Âm thành Linh Thuẫn bằng 50% giá trị hồi phục được lưu.', { trigger: 'onHeal', type: 'overheal_shield', value: 0.35, cap: '1/vòng' }, 'Tạo Nguyệt Thuẫn bảo vệ đội'),
      L(3, { defPct: 4, dmgRedPct: 2 },         'Hộ Âm Liên Kết', 'Đồng đội được bảo hộ nhận hồi phục nhỏ khi bị tấn công.', { trigger: 'onDamaged', type: 'regen_round', value: 0.04, cap: '1/vòng' }, 'Kích hoạt hồi phục phản ứng khi chịu đòn'),
      L(4, { hpPct: 5, ctrlPct: 4 },            'Nguyệt Ảnh Hộ Mệnh', 'Đồng đội dưới 30% HP tự ưu tiên nhận Sinh Âm hồi phục.', { trigger: 'onRoundStart', type: 'shield_ally_low', value: 0.07, cap: '1/vòng' }, 'Cứu đồng đội dưới 30% HP'),
      L(5, { healPct: 7, defPct: 4 },           'Vạn Nguyệt Hộ Sinh', 'Phân phối hồi phục và khiên theo mức nguy cấp cho 2 đồng đội ưu tiên.', { trigger: 'onHeal', type: 'shield_ally_low', value: 0.08, cap: '1/vòng' }, 'Giữ vững toàn đội qua đòn Boss'),
      L(6, { hpPct: 7, defPct: 6, ctrlPct: 5 }, 'Thủy Nguyệt Bất Diệt', '1 lần/trận cứu đồng đội sắp gục bằng Hộ Âm + Sinh Âm + thanh tẩy bất lợi.', { trigger: 'onLethal', type: 'survive_lethal', value: 0.18, cap: '1/trận' }, 'Vượt ngưỡng sinh tử bằng Thủy Nguyệt Bất Diệt')
    ]),
    M('tn_van_linh', 'thuy_nguyet_y', 'Vạn Linh Hồi Âm Điển', 'Diễn Sinh', 'thien', 'Bí cảnh cổ đại · Cổ Kính Hồ', 'Liên kết đa tuyến truyền âm giữa các đồng đội thành mạng lưới Vạn Linh.', [
      L(1, { spdPct: 2, energyPct: 3 }, 'Dẫn Âm', 'Lưu hành động của đồng đội khác vào Bình Hồi Âm.', { trigger: 'onHeal', type: 'energy_refund', value: 5, cap: '1/vòng' }, 'Dẫn truyền hành động đồng đội'),
      L(2, { spdPct: 3, energyPct: 4 }, 'Liên Âm', 'Ghép hai Hồi Âm cùng loại tăng cường hiệu quả.', { trigger: 'onHeal', type: 'team_buff', value: 0.06, cap: '1/vòng' }, 'Cộng hưởng Liên Âm trong trận'),
      L(3, { energyPct: 5, defPct: 2 }, 'Đa Tuyến Truyền Âm', 'Chia hiệu quả Hồi Âm thành 3 tuyến: sát thương, hồi phục, hỗ trợ.', { trigger: 'onRoundStart', type: 'team_buff', value: 0.08, cap: '1/vòng' }, 'Vận hành đồng thời đa tuyến hỗ trợ'),
      L(4, { spdPct: 4, hpPct: 3 },     'Âm Mạng Tự Động', 'Đặt điều kiện tự động lưu Âm khi đồng đội ra đòn (1 lần/vòng).', { trigger: 'onRoundStart', type: 'gain_res', value: 7, cap: '1/vòng' }, 'Tự động thu Âm theo điều kiện'),
      L(5, { healPct: 5, energyPct: 6 },'Vạn Linh Đồng Âm', 'Ba đồng đội thành điểm neo truyền Hồi Âm qua lại.', { trigger: 'onHeal', type: 'team_buff', value: 0.11, cap: '1/vòng' }, 'Kết nối điểm neo toàn đội'),
      L(6, { spdPct: 5, energyPct: 7 },'Vạn Linh Đại Hồi Hải', 'Mạng lưới toàn đội còn sống truyền Hồi Âm theo thứ tự ưu tiên.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.16, cap: '1/trận' }, 'Hoàn thiện mạng lưới Vạn Linh')
    ]),
    M('tn_luan_sinh', 'thuy_nguyet_y', 'Luân Sinh Y Đạo Chân Kinh', 'Cực Đạo', 'sieu', 'Chứng Đạo Thí Luyện · Dược Kinh Vô Tự', 'Sinh Tử Luân Chuyển, thanh tẩy Nghịch Âm và Đại Hồi Sinh Phổ.', [
      L(1, { hpPct: 2, healPct: 3 },                 'Luân Sinh', 'Khi hồi phục đồng đội, tích lũy Sinh Văn.', { trigger: 'onHeal', type: 'gain_res', value: 5, cap: '1/vòng' }, 'Tích lũy Sinh Văn qua trị liệu'),
      L(2, { healPct: 4, defPct: 2 },                'Sinh Văn Chuyển Hóa', 'Chuyển Sinh Văn thành hồi máu hoặc Linh Thuẫn.', { trigger: 'onHeal', type: 'shield_self', value: 0.05, cap: '1/vòng' }, 'Chuyển hóa Sinh Văn linh hoạt'),
      L(3, { hpPct: 4, energyPct: 4 },               'Sinh Tử Luân Chuyển', 'Hồi phục dư thừa chuyển thẳng thành Linh Thuẫn, không lãng phí.', { trigger: 'onHeal', type: 'overheal_shield', value: 0.45, cap: '1/vòng' }, 'Biến lượng máu hồi dư thành lá chắn'),
      L(4, { healPct: 5, ctrlPct: 4 },               'Nghịch Âm', 'Ghi lại bất lợi đồng đội vừa chịu để thanh tẩy và chuyển thành buff.', { trigger: 'onHeal', type: 'cleanse_debuff', value: 1, cap: '1/vòng' }, 'Thanh tẩy bất lợi bằng Nghịch Âm'),
      L(5, { hpPct: 5, healPct: 6 },                 'Vạn Tượng Hồi Sinh', 'Hồi Âm tự biến đổi theo vai trò đồng đội (Công / Thủ / Hồi phục).', { trigger: 'onHeal', type: 'team_buff', value: 0.12, cap: '1/vòng' }, 'Điều phối Hồi Âm theo từng vai trò'),
      L(6, { hpPct: 7, healPct: 7, energyPct: 5 },   'Nhất Niệm Luân Sinh', '1 lần/trận tạo Đại Hồi Sinh Phổ thi triển liên tiếp Hộ Âm + Sinh Âm + thanh tẩy.', { trigger: 'onHeal', type: 'ultimate_rule', value: 0.22, cap: '1/trận' }, 'Cứu nguy và phản công bằng Hồi Âm trong cùng 1 trận')
    ]),

    /* ========================================================================
     * ĐẠO 3 — TRẤN NHẠC THỂ ĐẠO (Thạch Cương)
     * ====================================================================== */
    M('tr_ban_nguyen', 'tran_nhac_the', 'Trấn Nhạc Bản Nguyên Thể Kinh', 'Bản Nguyên', 'hoang', 'Khởi đầu · Truyền thừa bản mệnh', 'Tích Sơn Thế, tách Khí Huyết & Áp Lực, lập vùng Trấn Nhạc giảm sát thương toàn đội.', [
      L(1, { hpPct: 4, defPct: 2 },                'Sơn Thế Sơ Khai', 'Dùng Phòng Thủ tích lũy Sơn Thế & Linh Thuẫn 5% HP.', { trigger: 'onGuard', type: 'shield_self', value: 0.05, cap: '1/vòng' }, 'Phòng thủ tích lũy Sơn Thế'),
      L(2, { hpPct: 4, defPct: 3 },                'Khí Huyết Tụ Sơn', 'Tách Sơn Thế (bảo hộ) và Khí Huyết (chuyển hóa) tăng hiệu suất.', { trigger: 'onDamaged', type: 'gain_res', value: 6, cap: '1/vòng' }, 'Chịu đòn duy trì cả Sơn Thế lẫn Khí Huyết'),
      L(3, { hpPct: 5, dmgRedPct: 3 },             'Tích Áp', 'Ngăn đòn đánh mạnh tích Áp Lực chuyển thành khiên hoặc phản kích.', { trigger: 'onDamaged', type: 'riposte_dmg', value: 0.20, cap: '1/vòng' }, 'Hấp thụ đòn mạnh tạo Áp Lực'),
      L(4, { hpPct: 6, defPct: 4 },                'Sơn Hà Đồng Tồn', 'Chia sẻ một phần Sơn Thế bảo hộ đồng đội bị đe dọa.', { trigger: 'onGuard', type: 'shield_ally_low', value: 0.06, cap: '1/vòng' }, 'Bảo hộ đồng đội bằng Sơn Thế'),
      L(5, { hpPct: 7, ctrlPct: 5 },               'Thể Đạo Thành Vực', 'Lập vùng Trấn Nhạc giảm sát thương diện rộng cho toàn đội.', { trigger: 'onRoundStart', type: 'team_buff', value: 0.08, cap: '1/vòng' }, 'Giữ vững đội hình dưới đòn AOE Boss'),
      L(6, { hpPct: 9, defPct: 6, dmgRedPct: 4 },  'Trấn Nhạc Bất Động', 'Chọn Đại Quy Luật đầu trận (Hấp Thụ / Phản Chấn / Hộ Trận), đổi được khi Boss đổi pha.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.16, cap: '1/trận' }, 'Hấp thụ, kiểm soát Sơn Băng và phản công cứu đội')
    ]),
    M('tr_son_bang', 'tran_nhac_the', 'Sơn Băng Phá Thế Kinh', 'Sát Phạt', 'huyen', 'Boss đặc biệt · Vạn Cốt Hoang Nguyên', 'Tiêu hao Sơn Thế & Áp Lực phá khiên, tích Địa Mạch Chấn Động và giáng đòn Sơn Hà.', [
      L(1, { atkPct: 2, hpPct: 3 },   'Khai Sơn', 'Tiêu hao Sơn Thế tăng sát thương đòn đánh kế tiếp.', { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.08, cap: '1/vòng' }, 'Tung đòn Khai Sơn phá thế địch'),
      L(2, { atkPct: 3, penPct: 2 },  'Phá Sơn', 'Đòn đánh lên mục tiêu có khiên gây thêm 8% sát thương phá khiên.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.12, cap: 'cố định' }, 'Phá lớp khiên của địch'),
      L(3, { atkPct: 4, critPct: 2 }, 'Sơn Băng', 'Tiêu hao Áp Lực cường hóa đòn đánh theo áp lực đã tích.', { trigger: 'onHit', type: 'bonus_vs_low_hp', value: 0.14, threshold: 0.6, cap: '1/vòng' }, 'Chuyển Áp Lực thành đòn Sơn Băng'),
      L(4, { atkPct: 4, penPct: 4 },  'Địa Mạch Chấn Động', 'Đòn đánh tích Chấn Động (tối đa 3 tầng), đủ 3 tầng giảm Phòng địch.', { trigger: 'onHit', type: 'mark_stack', mark: 'Chấn Động', value: 0.05, maxStacks: 3, cap: '1/lượt' }, 'Tích đủ 3 tầng Chấn Động'),
      L(5, { atkPct: 5, critPct: 4 }, 'Vạn Sơn Áp Đỉnh', 'Đòn lên mục tiêu bị Chấn Động chuyển một phần thành hiệu ứng phá thế/tụ lực.', { trigger: 'onHit', type: 'disrupt_charge', value: 0.15, cap: '1/vòng' }, 'Phá tụ lực Boss bằng Vạn Sơn'),
      L(6, { atkPct: 7, penPct: 5 },  'Sơn Hà Phá Thiên', 'Giải phóng toàn bộ Sơn Thế & Áp Lực thành đòn Trấn Sơn có trần cân bằng.', { trigger: 'onHit', type: 'detonate_mark', mark: 'Chấn Động', value: 0.32, maxStacks: 3, cap: '1/trận' }, 'Tung đòn Sơn Hà Phá Thiên dứt điểm Boss')
    ]),
    M('tr_bat_dong', 'tran_nhac_the', 'Bất Động Hộ Thể Chân Kinh', 'Hộ Đạo', 'dia', 'Nhiệm vụ đồng hành · Thạch Cương', 'Thạch Thân giảm thương, Hộ Thân Phản Chấn và lớp phòng ngự ba tầng Bất Động.', [
      L(1, { defPct: 3, hpPct: 3 },         'Thạch Thân', 'Khi Phòng Thủ giảm thêm 5% sát thương nhận vào.', { trigger: 'onGuard', type: 'shield_self', value: 0.06, cap: '1/vòng' }, 'Đỡ đòn bằng Thạch Thân'),
      L(2, { defPct: 4, ctrlPct: 3 },       'Bất Động', 'Bị đánh trong tư thế phòng thủ tích thêm Sơn Thế & Linh lực.', { trigger: 'onDamaged', type: 'energy_refund', value: 6, cap: '1/vòng' }, 'Chịu đòn không lùi bước'),
      L(3, { hpPct: 5, dmgRedPct: 3 },      'Hộ Thân Phản Chấn', 'Lưu sát thương hấp thụ thành Áp Lực chờ phản kích.', { trigger: 'onDamaged', type: 'riposte_dmg', value: 0.25, cap: '1/vòng' }, 'Hấp thụ và phản chấn kẻ tấn công'),
      L(4, { defPct: 5, hpPct: 5 },         'Tam Sơn Hộ Thể', 'Chọn Hộ Sơn, Trấn Sơn hoặc Phản Sơn đầu mỗi trận.', { trigger: 'onBattleStart', type: 'stance_shift', value: 0.12, cap: '1/trận' }, 'Vận dụng Tam Sơn Hộ Thể'),
      L(5, { ctrlPct: 5, dmgRedPct: 4 },    'Vạn Sơn Bất Động', 'Khi HP thấp ưu tiên tự chuyển Sơn Thế thành Linh Thuẫn dày.', { trigger: 'onDamaged', type: 'shield_self', value: 0.08, cap: '1/vòng' }, 'Vững vàng khi máu xuống thấp'),
      L(6, { hpPct: 8, defPct: 7 },         'Bất Động Thiên Địa', 'Lớp phòng ngự ba tầng (Khiên → Giảm ST → Chuyển ST), sống sót 1 lần chí mạng.', { trigger: 'onLethal', type: 'survive_lethal', value: 0.18, cap: '1/trận' }, 'Vận hành phòng ngự ba tầng Bất Động')
    ]),
    M('tr_khi_huyet', 'tran_nhac_the', 'Khí Huyết Chuyển Sinh Điển', 'Diễn Sinh', 'thien', 'Bí cảnh cổ đại · Huyết Thạch Quật', 'Mở Tam Mạch (Sinh · Chiến · Hộ) tự tuần hoàn Khí Huyết và Huyết Ấn.', [
      L(1, { hpPct: 3, atkPct: 2 },             'Khí Huyết', 'Tích Khí Huyết khi giao chiến và hấp thụ sát thương.', { trigger: 'onDamaged', type: 'gain_res', value: 5, cap: '1/vòng' }, 'Tích tụ Khí Huyết qua thực chiến'),
      L(2, { hpPct: 4, atkPct: 2 },             'Huyết Lực Chuyển Hóa', 'Chuyển Khí Huyết thành hồi phục hoặc tăng Công.', { trigger: 'onRoundStart', type: 'regen_round', value: 0.03, cap: '1/vòng' }, 'Chuyển hóa Khí Huyết linh hoạt'),
      L(3, { atkPct: 3, defPct: 3 },            'Tam Mạch', 'Mở Sinh Mạch (hồi HP), Chiến Mạch (+Công), Hộ Mạch (+Thủ).', { trigger: 'onHit', type: 'stance_shift', value: 0.10, cap: '1/vòng' }, 'Vận hành đủ ba mạch Khí Huyết'),
      L(4, { hpPct: 5, energyPct: 4 },          'Khí Huyết Tự Tuần Hoàn', 'Hoàn lại một phần Khí Huyết & Linh lực khi chuyển hóa đúng hướng.', { trigger: 'onHit', type: 'energy_refund', value: 7, cap: '1/vòng' }, 'Duy trì tuần hoàn Khí Huyết'),
      L(5, { atkPct: 4, hpPct: 6 },             'Huyết Hải Trấn Thể', 'Máu cao tăng chống gián đoạn; máu thấp ưu tiên chuyển sang Sinh Mạch hồi phục.', { trigger: 'onRoundStart', type: 'regen_round', value: 0.05, cap: '1/vòng' }, 'Thích ứng giữa công và hồi phục'),
      L(6, { hpPct: 8, atkPct: 5, defPct: 5 },  'Vạn Huyết Quy Nguyên', 'Chuyển đổi tự do giữa Tam Mạch và kết tụ Huyết Ấn tối thượng.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.18, cap: '1/trận' }, 'Khai mở Huyết Ấn Quy Nguyên')
    ]),
    M('tr_phap_than', 'tran_nhac_the', 'Thiên Địa Trấn Nhạc Pháp Thân', 'Cực Đạo', 'sieu', 'Chứng Đạo Thí Luyện · Cổ Sơn Pháp Tượng', 'Hóa sinh Pháp Thân thừa áp, lập 3 điểm neo Bảo Hộ – Hấp Thụ – Phản Kích.', [
      L(1, { hpPct: 3, defPct: 2 },                'Pháp Thân Hư Ảnh', 'Hiện Pháp Thân hỗ trợ tăng lượng hấp thụ sát thương.', { trigger: 'onBattleStart', type: 'shield_self', value: 0.06, cap: '1/trận' }, 'Triệu hóa Pháp Thân Hư Ảnh'),
      L(2, { hpPct: 4, defPct: 3 },                'Pháp Thân Thừa Áp', 'Pháp Thân lưu giữ Áp Lực thay bản thể.', { trigger: 'onDamaged', type: 'gain_res', value: 7, cap: '1/vòng' }, 'Dùng Pháp Thân gánh sát thương'),
      L(3, { hpPct: 5, dmgRedPct: 3 },             'Tam Sơn Pháp Thân', 'Chọn hình thái Hộ Sơn, Trấn Sơn hoặc Phản Sơn.', { trigger: 'onGuard', type: 'riposte_dmg', value: 0.28, cap: '1/vòng' }, 'Chuyển đổi hình thái Pháp Thân'),
      L(4, { defPct: 5, hpPct: 5 },                'Trấn Vực Đa Điểm', 'Mở 3 điểm neo: Bảo Hộ, Hấp Thụ và Phản Kích.', { trigger: 'onRoundStart', type: 'shield_ally_low', value: 0.06, cap: '1/vòng' }, 'Vận hành Trấn Vực Đa Điểm'),
      L(5, { hpPct: 6, defPct: 5 },                'Sơn Hà Cộng Sinh', 'Chuyển quyền bảo hộ giữa đồng đội theo mức sát thương vừa chịu.', { trigger: 'onDamaged', type: 'shield_ally_low', value: 0.07, cap: '1/vòng' }, 'Bảo vệ luân phiên cả đội hình'),
      L(6, { hpPct: 9, defPct: 7, dmgRedPct: 5 },  'Thiên Địa Trấn Nhạc', 'Pháp Thân hợp nhất chiến trường, 3 điểm neo cùng vận hành bảo vệ toàn đội.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.20, cap: '1/trận' }, 'Hợp nhất Thiên Địa Trấn Nhạc Pháp Thân')
    ]),

    /* ========================================================================
     * ĐẠO 4 — XÍCH VIÊM PHÁP ĐẠO (Diệm Linh)
     * ====================================================================== */
    M('xv_tam_lo', 'xich_viem_phap', 'Tam Muội Tâm Lô Kinh', 'Bản Nguyên', 'hoang', 'Khởi đầu · Truyền thừa bản mệnh', 'Điều khiển Tâm Lô, Nhiệt Lượng – Áp Suất, Song Cực Điều Lô và Hỏa Vực.', [
      L(1, { atkPct: 3, energyPct: 3 }, 'Linh Hỏa Tâm Lô', 'Mở thanh Nhiệt Lượng và Áp Suất vận hành độc lập.', { trigger: 'onHit', type: 'gain_res', value: 6, cap: '1/lượt' }, 'Tích nhiệt và vận hành Tâm Lô'),
      L(2, { atkPct: 3, spdPct: 2 },    'Song Cực Điều Lô', 'Chuyển linh hoạt giữa Tụ Hỏa (đơn thể) và Tán Hỏa (diện rộng).', { trigger: 'onHit', type: 'stance_shift', value: 0.09, cap: '1/vòng' }, 'Chuyển đổi giữa Tụ Hỏa và Tán Hỏa'),
      L(3, { atkPct: 4, energyPct: 4 }, 'Cửu Chuyển', 'Lưu ba bước vận hành lò liên tiếp thành một công thức.', { trigger: 'onHit', type: 'energy_refund', value: 6, cap: '1/vòng' }, 'Hoàn thành chu kỳ Cửu Chuyển'),
      L(4, { atkPct: 4, defPct: 3 },    'Hỏa Vực Điều Lô', 'Biến chiến trường thành Xích Vực, Viêm Vực hoặc Lô Vực.', { trigger: 'onHit', type: 'dot_burn', value: 0.12, cap: '1/vòng' }, 'Khai mở Hỏa Vực áp chế địch'),
      L(5, { atkPct: 5, spdPct: 3 },    'Thiên Địa Đồng Lô', 'Đồng đội trở thành chất xúc tác gia tăng phản ứng Tâm Lô.', { trigger: 'onHit', type: 'splash_dmg', value: 0.16, cap: '1/vòng' }, 'Phối hợp đồng đội kích hoạt lò'),
      L(6, { atkPct: 7, energyPct: 6 }, 'Tam Muội Tân Lô', 'Thiết kế Đại Công Thức gồm chuẩn bị – nén – phản ứng – xả lò an toàn.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.18, cap: '1/trận' }, 'Vận hành đủ 3 phản ứng không quá tải mất kiểm soát')
    ]),
    M('xv_phan_thien', 'xich_viem_phap', 'Phần Thiên Viêm Pháp Kinh', 'Sát Phạt', 'huyen', 'Boss đặc biệt · Xích Viêm Hỏa Vực', 'Đặt Hỏa Ấn, kích nổ Bạo Viêm, lan Viêm Hải và chuỗi nổ 3 giai đoạn Phần Thiên.', [
      L(1, { atkPct: 3, critPct: 2 }, 'Hỏa Cầu', 'Đòn pháp thuật đặt 1 tầng Hỏa Ấn lên mục tiêu.', { trigger: 'onHit', type: 'mark_stack', mark: 'Hỏa Ấn', value: 0.04, maxStacks: 3, cap: '1/lượt' }, 'Đặt Hỏa Ấn bằng pháp thuật'),
      L(2, { atkPct: 3, critPct: 3 }, 'Bạo Viêm', 'Kích nổ Hỏa Ấn gây sát thương tức thời.', { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.10, cap: '1/vòng' }, 'Kích nổ Bạo Viêm'),
      L(3, { atkPct: 4, penPct: 3 },  'Phần Thiên', 'Khi mục tiêu có 3 Hỏa Ấn, kích nổ gây thêm sát thương xuyên giáp.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.14, cap: '1/vòng' }, 'Kích nổ mục tiêu đủ 3 Hỏa Ấn'),
      L(4, { atkPct: 5, critPct: 4 }, 'Viêm Hải', 'Hỏa Ấn nổ lan 40% sát thương sang mục tiêu phụ gần nhất.', { trigger: 'onHit', type: 'splash_dmg', value: 0.18, cap: '1/vòng' }, 'Lan lửa Viêm Hải trúng nhiều địch'),
      L(5, { atkPct: 6, penPct: 4 },  'Thiên Hỏa Truy Mệnh', 'Địch trúng nổ 3 Hỏa Ấn nhận tầng Thiên Hỏa chịu thêm sát thương phép.', { trigger: 'onHit', type: 'dot_burn', value: 0.16, cap: '1/vòng' }, 'Thiêu đốt Boss bằng Thiên Hỏa'),
      L(6, { atkPct: 8, critPct: 5 }, 'Phần Thiên Luân Hỏa', 'Tích tụ Hỏa Ấn kích nổ chuỗi 3 giai đoạn: Nổ → Lan → Thiêu.', { trigger: 'onHit', type: 'detonate_mark', mark: 'Hỏa Ấn', value: 0.34, maxStacks: 3, cap: '1/trận' }, 'Tung Phần Thiên Luân Hỏa hủy diệt')
    ]),
    M('xv_hoi_lo', 'xich_viem_phap', 'Hồi Lô Hộ Mệnh Kinh', 'Hộ Đạo', 'dia', 'Nhiệm vụ đồng hành · Diệm Linh', 'Chuyển Nhiệt Lượng thành Linh Thuẫn, Hạ Nhiệt chống quá tải và bảo hộ đồng đội.', [
      L(1, { hpPct: 2, defPct: 2 },        'Hồi Lô', 'Chuyển một phần Nhiệt lượng thành Linh Thuẫn 5% HP.', { trigger: 'onGuard', type: 'shield_self', value: 0.05, cap: '1/vòng' }, 'Chuyển nhiệt thành Linh Thuẫn'),
      L(2, { hpPct: 3, energyPct: 3 },     'Hạ Nhiệt', 'Giảm áp suất lò ngăn quá tải và hồi +5 Linh lực.', { trigger: 'onGuard', type: 'energy_refund', value: 6, cap: '1/vòng' }, 'Kiểm soát áp suất Tâm Lô'),
      L(3, { defPct: 4, hpPct: 3 },        'Hỏa Mệnh', 'Khi HP thấp, Hồi Lô ưu tiên tạo khiên dày thay vì xả sát thương.', { trigger: 'onDamaged', type: 'shield_self', value: 0.07, cap: '1/vòng' }, 'Kích hoạt Hỏa Mệnh khi máu thấp'),
      L(4, { hpPct: 5, ctrlPct: 4 },       'Dưỡng Lô', 'Hồi Lô thanh tẩy 1 hiệu ứng Thiêu Đốt hoặc giảm chỉ số.', { trigger: 'onGuard', type: 'cleanse_debuff', value: 1, cap: '1/vòng' }, 'Thanh lọc bất lợi bằng Dưỡng Lô'),
      L(5, { defPct: 5, healPct: 4 },      'Hỏa Lô Hộ Đội', 'Chuyển Hỏa Thuẫn bảo vệ đồng đội có HP thấp nhất.', { trigger: 'onRoundStart', type: 'shield_ally_low', value: 0.06, cap: '1/vòng' }, 'Bảo hộ đồng đội yếu máu'),
      L(6, { hpPct: 7, defPct: 6 },        'Nhân Hỏa Bất Diệt', '1 lần/trận chuyển trạng thái nguy cấp/quá tải thành Hồi Lô bảo vệ toàn đội.', { trigger: 'onLethal', type: 'survive_lethal', value: 0.16, cap: '1/trận' }, 'Chuyển hóa quá tải thành Nhân Hỏa Bất Diệt')
    ]),
    M('xv_hoa_an', 'xich_viem_phap', 'Hỏa Ấn Diễn Sinh Điển', 'Diễn Sinh', 'thien', 'Bí cảnh cổ đại · Luyện Đan Di Tích', 'Tam Phản Ứng (Bạo Viêm · Thiêu Mạch · Hồi Lô), ghép hai giai đoạn và Hỏa Phổ.', [
      L(1, { atkPct: 2, energyPct: 5 }, 'Hỏa Ấn', 'Pháp thuật trúng đích đặt dấu Hỏa Ấn.', { trigger: 'onHit', type: 'mark_stack', mark: 'Hỏa Ấn', value: 0.04, maxStacks: 3, cap: '1/lượt' }, 'Đính dấu Hỏa Ấn đều đặn'),
      L(2, { atkPct: 2, spdPct: 2 },    'Tam Phản Ứng', 'Mở ba hướng phản ứng: Bạo Viêm, Thiêu Mạch và Hồi Lô.', { trigger: 'onHit', type: 'dot_burn', value: 0.10, cap: '1/vòng' }, 'Kích hoạt cả 3 phản ứng Hỏa'),
      L(3, { atkPct: 3, critPct: 3 },   'Phản Ứng Hai Giai Đoạn', 'Ghép Thiêu Mạch→Bạo Viêm hoặc Bạo Viêm→Hồi Lô tạo hiệu quả kép.', { trigger: 'onHit', type: 'followup_strike', value: 0.16, cap: '1/vòng' }, 'Ghép phản ứng hai giai đoạn'),
      L(4, { atkPct: 4, energyPct: 4 }, 'Hỏa Phổ', 'Lưu ba công thức phản ứng và chọn công thức đầu trận.', { trigger: 'onBattleStart', type: 'stance_shift', value: 0.12, cap: '1/trận' }, 'Xây dựng cuốn Hỏa Phổ'),
      L(5, { atkPct: 5, energyPct: 6 }, 'Vạn Hỏa Hợp Lô', 'Kích hoạt hai phản ứng trong cùng chu trình khi đủ tài nguyên.', { trigger: 'onHit', type: 'splash_dmg', value: 0.18, cap: '1/vòng' }, 'Vận hành Vạn Hỏa Hợp Lô'),
      L(6, { atkPct: 6, critPct: 4 },   'Hỏa Phổ Vô Cực', 'Thiết kế công thức gồm nguyên liệu, phản ứng chính, phụ và xử lý nhiệt dư.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.20, cap: '1/trận' }, 'Hoàn thiện Hỏa Phổ Vô Cực')
    ]),
    M('xv_cuu_kiep', 'xich_viem_phap', 'Cửu Kiếp Hỏa Lô Chân Kinh', 'Cực Đạo', 'sieu', 'Chứng Đạo Thí Luyện · Cửu Kiếp Hỏa Đỉnh', 'Tích Hỏa Nguyên, chủ động khống chế Kiếp Hỏa và hóa Thiên–Địa–Nhân Hỏa Tướng.', [
      L(1, { atkPct: 2, hpPct: 2 },             'Hỏa Nguyên', 'Phản ứng đúng điều kiện tích lũy Hỏa Nguyên.', { trigger: 'onHit', type: 'gain_res', value: 6, cap: '1/vòng' }, 'Tích tụ Hỏa Nguyên'),
      L(2, { atkPct: 3, defPct: 2 },            'Khống Áp', 'Chuyển đổi áp suất trước khi lò chạm ngưỡng quá tải.', { trigger: 'onRoundStart', type: 'shield_self', value: 0.04, cap: '1/vòng' }, 'Giữ lò ổn định qua nhiều vòng'),
      L(3, { atkPct: 4, critPct: 2 },           'Kiếp Hỏa', 'Chủ động chọn Dẫn Kiếp, Tản Kiếp hoặc Hồi Kiếp khi đủ áp suất.', { trigger: 'onHit', type: 'bonus_vs_low_hp', value: 0.15, threshold: 0.5, cap: '1/vòng' }, 'Điều khiển Kiếp Hỏa đúng thời điểm'),
      L(4, { atkPct: 4, hpPct: 4 },             'Cửu Kiếp Tuần Hoàn', 'Vượt Kiếp Hỏa tạo Kiếp Ấn giảm rủi ro chu kỳ kế tiếp.', { trigger: 'onHit', type: 'energy_refund', value: 8, cap: '1/vòng' }, 'Tạo Kiếp Ấn tuần hoàn'),
      L(5, { atkPct: 5, energyPct: 5 },         'Vạn Hỏa Hóa Tướng', 'Chọn Thiên Hỏa Tướng, Địa Hỏa Tướng hoặc Nhân Hỏa Tướng.', { trigger: 'onBattleStart', type: 'stance_shift', value: 0.15, cap: '1/trận' }, 'Hóa sinh Hỏa Tướng chủ đạo'),
      L(6, { atkPct: 8, hpPct: 4, energyPct: 5 },'Cửu Kiếp Tân Lô', 'Thiết kế trọn chu kỳ Hỏa Kiếp, chủ động chuyển hóa hậu quả thành bộc phát.', { trigger: 'onHit', type: 'ultimate_rule', value: 0.24, cap: '1/trận' }, 'Hoàn tất Cửu Kiếp Tân Lô không quá tải')
    ]),

    /* ========================================================================
     * ĐẠO 5 — CỬU CUNG TRẬN ĐẠO (Tạ Vân Chi)
     * ====================================================================== */
    M('cc_thien_co', 'cuu_cung_tran', 'Cửu Cung Thiên Cơ Kinh', 'Bản Nguyên', 'hoang', 'Khởi đầu · Truyền thừa bản mệnh', 'Mở 3 điểm neo cơ bản, dự đoán Thiên Cơ, Bát Quái Phân Thế và Cửu Cung Thiên Đồ.', [
      L(1, { spdPct: 2, energyPct: 3 }, 'Cửu Cung Sơ Đồ', 'Mở ba điểm neo cơ bản trên chiến trường.', { trigger: 'onBattleStart', type: 'gain_res', value: 6, cap: '1/trận' }, 'Thiết lập 3 điểm neo cơ bản'),
      L(2, { spdPct: 3, defPct: 2 },    'Thiên Cơ Dự Đoán', 'Đọc ý đồ hành động kế tiếp của địch, tăng +8% hiệu quả khắc chế.', { trigger: 'onHit', type: 'disrupt_charge', value: 0.10, cap: '1/vòng' }, 'Đọc ý đồ & phản chế địch'),
      L(3, { spdPct: 3, energyPct: 4 }, 'Bát Quái Phân Thế', 'Chuyển điểm neo thành thế Công, Thủ hoặc Khống Chế.', { trigger: 'onRoundStart', type: 'team_buff', value: 0.08, cap: '1/vòng' }, 'Chuyển đổi linh hoạt ba thế trận'),
      L(4, { spdPct: 4, ctrlPct: 3 },   'Thiên Cơ Liên Động', 'Khi dự đoán trúng, điểm neo tự thích ứng cấp khiên/buff.', { trigger: 'onRoundStart', type: 'shield_ally_low', value: 0.05, cap: '1/vòng' }, 'Dự đoán đúng hành động Boss'),
      L(5, { spdPct: 5, energyPct: 5 }, 'Cửu Cung Luân Chuyển', 'Ba điểm neo phối hợp thành quy luật trận pháp tự tuần hoàn.', { trigger: 'onRoundStart', type: 'energy_refund', value: 8, cap: '1/vòng' }, 'Luân chuyển trọn 3 điểm neo'),
      L(6, { spdPct: 6, energyPct: 6 }, 'Cửu Cung Thiên Đồ', 'Tự thiết lập bản đồ trận pháp với vị trí, điều kiện kích hoạt và quy luật phản ứng.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.18, cap: '1/trận' }, 'Dùng đủ 3 chức năng điểm neo & dự đoán đúng 3 lần Boss')
    ]),
    M('cc_sat_tran', 'cuu_cung_tran', 'Thiên Diễn Sát Trận Kinh', 'Sát Phạt', 'huyen', 'Boss đặc biệt · Cửu Thiên Lôi Trì', 'Đặt điểm neo sát phạt, Phong Tỏa Trận khóa vùng và Thiên Địa Sát Đồ 3 giai đoạn.', [
      L(1, { atkPct: 2, spdPct: 2 },   'Sát Trận', 'Đặt điểm neo sát phạt lên mục tiêu.', { trigger: 'onHit', type: 'mark_stack', mark: 'Sát Neo', value: 0.04, maxStacks: 3, cap: '1/lượt' }, 'Đặt Sát Neo lên kẻ địch'),
      L(2, { atkPct: 3, penPct: 2 },   'Thiên Diễn Truy Kích', 'Khi mục tiêu đổi trạng thái, trận pháp truy kích thêm 1 lần.', { trigger: 'onHit', type: 'followup_strike', value: 0.14, cap: '1/vòng' }, 'Kích hoạt truy kích trận pháp'),
      L(3, { atkPct: 4, critPct: 2 },  'Tam Tài Sát Trận', 'Ba điểm neo cùng hướng tạo sát thương bổ sung.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.13, cap: '1/vòng' }, 'Hội tụ Tam Tài Sát Trận'),
      L(4, { atkPct: 4, ctrlPct: 3 },  'Phong Tỏa Trận', 'Khóa vùng hạn chế tốc độ và làm chậm tụ lực mục tiêu.', { trigger: 'onHit', type: 'disrupt_charge', value: 0.14, cap: '1/vòng' }, 'Phong tỏa tụ lực của địch'),
      L(5, { atkPct: 5, penPct: 4 },   'Thiên Diễn Tuyệt Sát', 'Ba điểm neo cùng đánh dấu 1 mục tiêu kích thêm 1 đợt trận quang.', { trigger: 'onHit', type: 'followup_strike', value: 0.22, cap: '1/vòng' }, 'Hội tụ 3 điểm neo công kích Boss'),
      L(6, { atkPct: 7, spdPct: 4 },   'Thiên Địa Sát Đồ', 'Trận sát phạt 3 giai đoạn: Khóa vùng → Tích Trận Lực → Giải phóng công kích.', { trigger: 'onHit', type: 'detonate_mark', mark: 'Sát Neo', value: 0.30, maxStacks: 3, cap: '1/trận' }, 'Triển khai trọn Thiên Địa Sát Đồ')
    ]),
    M('cc_ho_tran', 'cuu_cung_tran', 'Huyền Môn Hộ Trận Kinh', 'Hộ Đạo', 'dia', 'Nhiệm vụ đồng hành · Tạ Vân Chi', 'Lưỡng Nghi – Tam Tài Hộ Trận chia sẻ khiên, chuyển thế hấp thụ và cứu nguy tự động.', [
      L(1, { defPct: 3, hpPct: 2 },             'Hộ Trận', 'Tạo điểm neo bảo hộ một đồng đội.', { trigger: 'onGuard', type: 'shield_ally_low', value: 0.05, cap: '1/vòng' }, 'Dựng Hộ Trận cho đồng đội'),
      L(2, { defPct: 3, ctrlPct: 3 },           'Lưỡng Nghi Hộ Trận', 'Hai điểm neo liên kết chia sẻ một phần khiên.', { trigger: 'onGuard', type: 'shield_self', value: 0.06, cap: '1/vòng' }, 'Liên kết khiên Lưỡng Nghi'),
      L(3, { defPct: 4, hpPct: 4 },             'Tam Tài Hộ Trận', 'Ba điểm neo phân phối bảo hộ đều toàn đội.', { trigger: 'onRoundStart', type: 'shield_ally_low', value: 0.05, cap: '1/vòng' }, 'Duy trì Tam Tài Hộ Trận'),
      L(4, { dmgRedPct: 3, defPct: 5 },         'Huyền Môn Chuyển Thế', 'Tự đổi từ bảo hộ sang hấp thụ khi đội nhận sát thương lớn.', { trigger: 'onDamaged', type: 'shield_self', value: 0.07, cap: '1/vòng' }, 'Chuyển thế hấp thụ đòn mạnh'),
      L(5, { hpPct: 5, defPct: 5 },             'Vạn Tượng Hộ Mệnh', 'Đặt điều kiện cứu nguy tự động cho đồng đội nguy kịch.', { trigger: 'onRoundStart', type: 'shield_ally_low', value: 0.08, cap: '1/vòng' }, 'Kích hoạt cứu nguy tự động'),
      L(6, { hpPct: 7, defPct: 7, ctrlPct: 4 }, 'Huyền Môn Bất Phá', 'Lớp bảo hộ đa tầng chuyển đổi Khiên / Giảm ST / Chống khống chế theo tình thế.', { trigger: 'onLethal', type: 'survive_lethal', value: 0.16, cap: '1/trận' }, 'Bảo toàn đội hình bằng Huyền Môn Bất Phá')
    ]),
    M('cc_bat_quai', 'cuu_cung_tran', 'Bát Quái Liên Hoàn Trận Điển', 'Diễn Sinh', 'thien', 'Bí cảnh cổ đại · Bát Quái Cổ Đàn', 'Tám trận vị tương sinh, luân chuyển không phá trận và Liên Hoàn Thiên Cục.', [
      L(1, { spdPct: 2, energyPct: 2 }, 'Bát Quái', 'Mở tám loại trận vị cơ bản.', { trigger: 'onBattleStart', type: 'gain_res', value: 5, cap: '1/trận' }, 'Bố trí trận vị Bát Quái'),
      L(2, { spdPct: 3, atkPct: 2 },    'Lưỡng Nghi Sinh Tứ Tượng', 'Ghép hai trận vị tạo hiệu ứng cộng hưởng.', { trigger: 'onHit', type: 'team_buff', value: 0.07, cap: '1/vòng' }, 'Ghép trận vị Tứ Tượng'),
      L(3, { energyPct: 5, defPct: 2 }, 'Tứ Tượng Tương Sinh', 'Bốn điểm neo truyền Trận Lực qua lại giảm tiêu hao.', { trigger: 'onRoundStart', type: 'energy_refund', value: 6, cap: '1/vòng' }, 'Truyền Trận Lực qua 4 điểm neo'),
      L(4, { spdPct: 4, energyPct: 4 }, 'Bát Quái Luân Chuyển', 'Đổi trận vị giữa các vòng không cần phá trận cũ.', { trigger: 'onRoundStart', type: 'stance_shift', value: 0.11, cap: '1/vòng' }, 'Luân chuyển trận vị liên hoàn'),
      L(5, { energyPct: 6, ctrlPct: 3 },'Liên Hoàn Thiên Cục', 'Một điểm neo kích hoạt truyền hiệu ứng tới điểm neo liền kề.', { trigger: 'onHit', type: 'splash_dmg', value: 0.16, cap: '1/vòng' }, 'Kích hoạt dây chuyền Thiên Cục'),
      L(6, { spdPct: 5, energyPct: 7 }, 'Bát Quái Vô Cực', 'Tự sắp xếp 8 trận vị thành trận thức riêng kết hợp công – thủ – khống – hỗ trợ.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.18, cap: '1/trận' }, 'Hoàn thiện Bát Quái Vô Cực')
    ]),
    M('cc_vo_cuc', 'cuu_cung_tran', 'Vô Cực Thiên Đồ Chân Kinh', 'Cực Đạo', 'sieu', 'Chứng Đạo Thí Luyện · Vô Cực Đồ Lục', 'Ghi nhớ bố cục, Đa Trận Đồng Tồn, Trận Pháp Phản Ứng và Đại Trận Vô Cực.', [
      L(1, { spdPct: 2, resMax: 5 },               'Thiên Đồ', 'Ghi nhớ một bố cục trận pháp đã sử dụng.', { trigger: 'onBattleStart', type: 'gain_res', value: 6, cap: '1/trận' }, 'Lưu bố cục Thiên Đồ'),
      L(2, { spdPct: 3, energyPct: 3 },            'Thiên Đồ Biến Đổi', 'Thay đổi một điểm neo mà không phá toàn trận.', { trigger: 'onRoundStart', type: 'stance_shift', value: 0.09, cap: '1/vòng' }, 'Chuyển điểm neo không mất nhịp'),
      L(3, { atkPct: 2, defPct: 2, spdPct: 2 },    'Đa Trận Đồng Tồn', 'Duy trì đồng thời hai lớp trận pháp khác chức năng.', { trigger: 'onRoundStart', type: 'team_buff', value: 0.10, cap: '1/vòng' }, 'Vận hành song trận đồng thời'),
      L(4, { spdPct: 4, energyPct: 4 },            'Trận Pháp Phản Ứng', 'Kích hoạt phản trận khi Boss thực hiện hành động xác định.', { trigger: 'onDamaged', type: 'riposte_dmg', value: 0.24, cap: '1/vòng' }, 'Đặt bẫy phản ứng trúng đòn Boss'),
      L(5, { atkPct: 3, defPct: 3, spdPct: 4 },    'Thiên Địa Đồng Đồ', 'Một trận thức tác động đồng thời lên đội hình và kẻ địch.', { trigger: 'onHit', type: 'weak_foe', value: 0.14, cap: '1/vòng' }, 'Khai mở Thiên Địa Đồng Đồ'),
      L(6, { spdPct: 6, energyPct: 7, resMax: 15 },'Vô Cực Thiên Đồ', 'Đại trận tối thượng 3 quy tắc chính + 3 phản ứng + tuyệt học kết trận.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.22, cap: '1/trận' }, 'Kiến tạo Vô Cực Thiên Đồ hoàn chỉnh')
    ]),

    /* ========================================================================
     * ĐẠO 6 — KIẾM ĐẠO (Tự Do · Vạn Kiếm Quy Tông)
     * ====================================================================== */
    M('kd_van_kiem', 'kiem_dao', 'Vạn Kiếm Bản Nguyên Kinh', 'Bản Nguyên', 'hoang', 'Cửa hàng bí mật · Tàng Kinh Các', 'Xây dựng Kiếm Khí và mở rộng số lượng phi kiếm điều khiển song hành.', [
      L(1, { atkPct: 2, spdPct: 2, resMax: 10 }, 'Kiếm Khí Sơ Sinh', 'Đòn đánh trúng mục tiêu tạo 3 Kiếm Khí/Linh lực.', { trigger: 'onHit', type: 'gain_res', value: 4, cap: '1/lượt' }, 'Tích tụ Kiếm Khí qua thực chiến'),
      L(2, { atkPct: 2, spdPct: 3 },             'Dưỡng Kiếm', 'Kiếm Khí chưa tiêu hao tăng 5% hiệu suất đòn phi kiếm kế tiếp.', { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.08, cap: '1/vòng' }, 'Tích Kiếm Khí tung đòn Dưỡng Kiếm'),
      L(3, { atkPct: 3, energyPct: 4 },          'Song Kiếm Đồng Xuất', 'Điều khiển 2 phi kiếm đồng thời (1 công, 1 hỗ trợ).', { trigger: 'onHit', type: 'followup_strike', value: 0.14, cap: '1/vòng' }, 'Xuất Song Kiếm công thủ toàn diện'),
      L(4, { atkPct: 4, spdPct: 3, resMax: 15 }, 'Vạn Kiếm Phân Tức', 'Điều khiển 5 phi kiếm chia hai hướng mục tiêu.', { trigger: 'onHit', type: 'splash_dmg', value: 0.15, cap: '1/vòng' }, 'Phân tách phi kiếm đánh đa mục tiêu'),
      L(5, { atkPct: 5, critPct: 3 },            'Kiếm Khí Tự Tuần', 'Phi kiếm tự thu hồi một phần Kiếm Khí khi hoàn tất hành động.', { trigger: 'onHit', type: 'energy_refund', value: 8, cap: '1/vòng' }, 'Hoàn tất Song Đạo Chân Ý Kiếm Khí'),
      L(6, { atkPct: 6, spdPct: 4, resMax: 20 }, 'Vạn Kiếm Quy Tông', 'Triển khai hệ phi kiếm đa tầng gồm Kiếm Chủ – Kiếm Phụ – Kiếm Hộ.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.18, cap: '1/trận' }, 'Làm chủ Vạn Kiếm Quy Tông')
    ]),
    M('kd_pha_quan', 'kiem_dao', 'Phá Quân Kiếm Kinh', 'Sát Phạt', 'huyen', 'Boss đặc biệt · Hộ Vệ Cổ Trận', 'Chuyên xuyên giáp, phá khiên, ngắt tụ lực và tích Phá Giáp.', [
      L(1, { atkPct: 3, penPct: 2 },  'Phá Quân', 'Đánh mục tiêu có khiên gây thêm 6% sát thương lên khiên.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.08, cap: 'cố định' }, 'Phá lớp khiên bằng Phá Quân'),
      L(2, { atkPct: 3, critPct: 2 }, 'Phá Giáp', 'Đánh trúng cùng mục tiêu tích Phá Giáp (tối đa 3 tầng).', { trigger: 'onHit', type: 'mark_stack', mark: 'Phá Giáp', value: 0.04, maxStacks: 3, cap: '1/lượt' }, 'Tích đủ 3 tầng Phá Giáp'),
      L(3, { atkPct: 4, penPct: 3 },  'Liệt Giáp', 'Đủ 3 tầng Phá Giáp khiến đòn kế tiếp bỏ qua thêm 12% Phòng.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.14, cap: '1/vòng' }, 'Xuyên giáp bằng Liệt Giáp'),
      L(4, { atkPct: 4, critPct: 4 }, 'Phá Quân Trảm', 'Đánh địch đang tụ lực gây thêm 15% ST và phá tiến độ tụ lực.', { trigger: 'onHit', type: 'disrupt_charge', value: 0.15, cap: '1/vòng' }, 'Ngắt tụ lực bằng Phá Quân Trảm'),
      L(5, { atkPct: 5, penPct: 5 },  'Vạn Quân Phá Thế', 'Phá khiên thành công lan kiếm khí sang mục tiêu phụ.', { trigger: 'onHit', type: 'splash_dmg', value: 0.18, cap: '1/vòng' }, 'Phá khiên lan sát thương'),
      L(6, { atkPct: 7, penPct: 6 },  'Nhất Kiếm Phá Quân', '1 lần/trận tiêu hao toàn bộ Phá Giáp gây sát thương xuyên giáp cực mạnh.', { trigger: 'onHit', type: 'detonate_mark', mark: 'Phá Giáp', value: 0.32, maxStacks: 3, cap: '1/trận' }, 'Tung Nhất Kiếm Phá Quân')
    ]),
    M('kd_thanh_phong', 'kiem_dao', 'Thanh Phong Ngự Kiếm Quyết', 'Hộ Đạo', 'dia', 'Sự kiện đặc biệt · Thanh Phong Kiếm Các', 'Tốc độ cực nhanh, ngự kiếm đánh phụ không tốn hành động và đổi mục tiêu linh hoạt.', [
      L(1, { spdPct: 3, atkPct: 1 },  'Thanh Phong', 'Đánh trúng nhận tầng Phong Thế tăng nhịp đánh.', { trigger: 'onHit', type: 'gain_res', value: 4, cap: '1/vòng' }, 'Tích Phong Thế qua tốc chiến'),
      L(2, { spdPct: 4, critPct: 2 }, 'Ngự Kiếm', 'Phi kiếm tấn công phụ không cần tốn lượt đánh thường.', { trigger: 'onHit', type: 'followup_strike', value: 0.12, cap: '1/vòng' }, 'Kích hoạt Ngự Kiếm truy kích'),
      L(3, { spdPct: 4, atkPct: 2 },  'Truy Phong', 'Đánh mục tiêu bị đánh dấu tăng tốc độ phi kiếm kế tiếp.', { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.10, cap: '1/vòng' }, 'Truy kích tốc độ cao'),
      L(4, { spdPct: 5, critPct: 3 }, 'Thanh Phong Liên Kích', 'Phi kiếm truy kích phụ sau đòn đánh mục tiêu đánh dấu (1/vòng).', { trigger: 'onHit', type: 'followup_strike', value: 0.18, cap: '1/vòng' }, 'Hoàn tất Thanh Phong Liên Kích'),
      L(5, { spdPct: 6, atkPct: 3 },  'Ngự Kiếm Vô Ngân', 'Tự động đổi mục tiêu phi kiếm khi mục tiêu cũ bị hạ gục.', { trigger: 'onHit', type: 'splash_dmg', value: 0.16, cap: '1/vòng' }, 'Ngự kiếm truy sát không trượt nhịp'),
      L(6, { spdPct: 7, atkPct: 4 },  'Thiên Lý Ngự Kiếm', '1 phi kiếm chủ đạo và 4 phi kiếm phụ tự điều chỉnh mục tiêu ưu tiên.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.18, cap: '1/trận' }, 'Làm chủ Thiên Lý Ngự Kiếm')
    ]),
    M('kd_kiem_tam', 'kiem_dao', 'Kiếm Tâm Hộ Thể Kinh', 'Diễn Sinh', 'dia', 'Bí cảnh cổ đại · Kiếm Trủng', 'Dùng kiếm khí lập Kiếm Thuẫn, phản kích và bảo hộ đồng đội yếu nhất.', [
      L(1, { defPct: 2, hpPct: 2 },             'Kiếm Tâm Hộ Thể', 'Khi Phòng Thủ tạo một lớp Kiếm Thuẫn 5% HP.', { trigger: 'onGuard', type: 'shield_self', value: 0.05, cap: '1/vòng' }, 'Dựng Kiếm Thuẫn phòng thủ'),
      L(2, { defPct: 3, ctrlPct: 2 },           'Kiếm Khí Hộ Thân', 'Kiếm Thuẫn giảm thêm sát thương từ đòn đánh đầu tiên mỗi vòng.', { trigger: 'onDamaged', type: 'shield_self', value: 0.04, cap: '1/vòng' }, 'Đỡ đòn đầu vòng bằng Kiếm Khí'),
      L(3, { defPct: 4, atkPct: 2 },            'Thủ Kiếm Phản Kích', 'Bị đánh khi có Kiếm Thuẫn lập tức phản kích bằng kiếm khí.', { trigger: 'onDamaged', type: 'riposte_dmg', value: 0.25, cap: '1/vòng' }, 'Phản kích từ Kiếm Thuẫn'),
      L(4, { defPct: 5, dmgRedPct: 3 },         'Kiếm Trận Hộ Thân', 'Phi kiếm chưa dùng chuyển sang hộ vệ giảm sát thương.', { trigger: 'onGuard', type: 'shield_self', value: 0.07, cap: '1/vòng' }, 'Triển khai Kiếm Trận Hộ Thân'),
      L(5, { hpPct: 5, defPct: 5 },             'Vạn Kiếm Thủ Tâm', '1 lần/vòng phi kiếm hộ thể chặn đòn cho đồng đội yếu máu nhất.', { trigger: 'onRoundStart', type: 'shield_ally_low', value: 0.06, cap: '1/vòng' }, 'Bảo hộ đồng đội bằng Vạn Kiếm'),
      L(6, { hpPct: 7, defPct: 6, ctrlPct: 4 }, 'Kiếm Tâm Bất Diệt', 'Triển khai vùng kiếm hộ chuyển một phần công kích địch thành kiếm khí.', { trigger: 'onLethal', type: 'survive_lethal', value: 0.15, cap: '1/trận' }, 'Đứng vững bằng Kiếm Tâm Bất Diệt')
    ]),
    M('kd_vo_cuc', 'kiem_dao', 'Vô Cực Kiếm Điển', 'Cực Đạo', 'thien', 'Chứng Đạo Thí Luyện · Vô Cực Kiếm Bi', 'Kết hợp kiếm phổ biến hóa, sắp xếp 3 kiếm thức và thích ứng pha Boss.', [
      L(1, { atkPct: 2, spdPct: 2 },              'Kiếm Phổ', 'Lưu lại hai kiếm thức đã học tăng sát thương mở màn.', { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.07, cap: '1/vòng' }, 'Lưu kiếm thức vào Kiếm Phổ'),
      L(2, { atkPct: 3, spdPct: 2 },              'Kiếm Thức Biến Hóa', 'Kiếm thức nhận thêm thuộc tính phụ từ kiếm thức khác.', { trigger: 'onHit', type: 'stance_shift', value: 0.09, cap: '1/vòng' }, 'Biến hóa kiếm thức trong thực chiến'),
      L(3, { atkPct: 3, critPct: 3 },             'Kiếm Phổ Liên Hoàn', 'Kết hợp 2 kiếm thức tung đòn đánh liên hoàn.', { trigger: 'onHit', type: 'followup_strike', value: 0.17, cap: '1/vòng' }, 'Hoàn tất chuỗi Kiếm Phổ Liên Hoàn'),
      L(4, { atkPct: 4, spdPct: 3, penPct: 2 },   'Vô Cực Kiếm Thức', 'Chọn 3 kiếm thức sắp xếp thứ tự kích hoạt xuyên giáp.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.15, cap: '1/vòng' }, 'Vận hành Vô Cực Kiếm Thức'),
      L(5, { atkPct: 5, spdPct: 4 },              'Kiếm Đạo Vô Tướng', 'Điều chỉnh thành phần kiếm phổ ngay khi Boss chuyển pha.', { trigger: 'onHit', type: 'energy_refund', value: 8, cap: '1/vòng' }, 'Thích ứng pha Boss bằng Kiếm Vô Tướng'),
      L(6, { atkPct: 7, spdPct: 4, penPct: 4 },   'Kiếm Điển Tự Thành', 'Hợp nhất Kiếm Khí – Kiếm Thức – Kiếm Trận thành kiếm thuật tối thượng.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.22, cap: '1/trận' }, 'Kiến tạo Vô Cực Kiếm Điển')
    ]),

    /* ========================================================================
     * ĐẠO 7 — THỂ ĐẠO (Tự Do · Bách Luyện Bất Diệt)
     * ====================================================================== */
    M('td_bach_luyen', 'the_dao', 'Bách Luyện Thể Kinh', 'Bản Nguyên', 'hoang', 'Cửa hàng bí mật · Tàng Kinh Các', 'Rèn thể chất tổng thể, tích Thể Nguyên và Cường Thể tuần hoàn.', [
      L(1, { hpPct: 3, defPct: 2 },                'Bách Luyện', 'Giao chiến tích Thể Nguyên tăng sức bền thân thể.', { trigger: 'onDamaged', type: 'gain_res', value: 4, cap: '1/vòng' }, 'Hoàn thành rèn thân qua giao chiến'),
      L(2, { hpPct: 4, defPct: 2 },                'Cốt Cách Cường Hóa', 'Giảm hiệu quả bất lợi thể chất và hồi nhỏ khi chịu đòn.', { trigger: 'onDamaged', type: 'cleanse_debuff', value: 1, cap: '1/vòng' }, 'Kháng bất lợi bằng Cốt Cách'),
      L(3, { hpPct: 5, atkPct: 2 },                'Gân Cốt Tương Sinh', 'Trên 70% HP tăng Phòng; dưới 40% HP tăng Công.', { trigger: 'onHit', type: 'stance_shift', value: 0.10, cap: '1/vòng' }, 'Vận dụng Gân Cốt Tương Sinh'),
      L(4, { hpPct: 6, defPct: 4 },                'Bách Luyện Thành Cương', 'Chịu sát thương tích tầng Cường Thể tạo Linh Thuẫn.', { trigger: 'onDamaged', type: 'shield_self', value: 0.06, cap: '1/vòng' }, 'Đạt trạng thái Thành Cương'),
      L(5, { hpPct: 7, atkPct: 4, ctrlPct: 3 },    'Thể Nguyên Tuần Hoàn', 'Chuyển Cường Thể thành hồi phục nhỏ hoặc phản kích.', { trigger: 'onRoundStart', type: 'regen_round', value: 0.04, cap: '1/vòng' }, 'Tuần hoàn Thể Nguyên liên tục'),
      L(6, { hpPct: 9, defPct: 6, atkPct: 5 },     'Bách Luyện Bất Diệt', 'Chọn trọng tâm rèn luyện Xương / Gân / Huyết / Tạng đầu trận.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.18, cap: '1/trận' }, 'Đạt cảnh giới Bách Luyện Bất Diệt')
    ]),
    M('td_kim_cang', 'the_dao', 'Kim Cang Bá Thể Kinh', 'Hộ Đạo', 'huyen', 'Boss đặc biệt · Cổ Tượng Kim Cang', 'Phòng ngự thép, giảm sát thương đơn thể nặng và chấn động giảm Công địch.', [
      L(1, { defPct: 3, hpPct: 2 },             'Kim Cang Bì', 'Giảm thêm sát thương vật lý nhận vào.', { trigger: 'onGuard', type: 'shield_self', value: 0.05, cap: '1/vòng' }, 'Chịu đòn bằng Kim Cang Bì'),
      L(2, { defPct: 4, ctrlPct: 3 },           'Thiết Cốt', 'Giảm thời gian chịu hiệu ứng khống chế nhẹ.', { trigger: 'onDamaged', type: 'cleanse_debuff', value: 1, cap: '1/vòng' }, 'Chống khống chế bằng Thiết Cốt'),
      L(3, { hpPct: 4, defPct: 4 },             'Bá Thể', 'Đầu trận / khi đầy HP nhận lớp phòng hộ 5% HP tối đa.', { trigger: 'onBattleStart', type: 'shield_self', value: 0.07, cap: '1/trận' }, 'Khai mở Bá Thể'),
      L(4, { defPct: 5, dmgRedPct: 3 },         'Kim Cang Bất Hoại', '1 lần/vòng giảm mạnh sát thương từ đòn đánh đơn thể nặng.', { trigger: 'onDamaged', type: 'shield_self', value: 0.06, cap: '1/vòng' }, 'Đỡ trọn đòn nặng của Boss'),
      L(5, { hpPct: 6, defPct: 5 },             'Bá Thể Chấn Động', 'Khi nhận đòn nặng tạo chấn động làm giảm Công địch.', { trigger: 'onDamaged', type: 'weak_foe', value: 0.15, cap: '1/vòng' }, 'Phản chấn suy yếu Thủ Lĩnh'),
      L(6, { hpPct: 8, defPct: 7, ctrlPct: 5 }, 'Kim Cang Pháp Thể', 'Triển khai Bá Thể hoàn chỉnh chống gián đoạn và cứu mạng 1 lần.', { trigger: 'onLethal', type: 'survive_lethal', value: 0.18, cap: '1/trận' }, 'Chứng ngộ Kim Cang Pháp Thể')
    ]),
    M('td_huyet_hai', 'the_dao', 'Huyết Hải Thể Điển', 'Sát Phạt', 'dia', 'Bí cảnh cổ đại · U Minh Huyết Hải', 'Gây và nhận sát thương tích Huyết Nguyên, bộc phát Huyết Chiến khi máu dưới 50%.', [
      L(1, { hpPct: 3, atkPct: 2 },             'Huyết Mạch', 'Gây và nhận sát thương tích lũy Huyết Nguyên.', { trigger: 'onHit', type: 'gain_res', value: 5, cap: '1/vòng' }, 'Tích Huyết Nguyên qua giao chiến'),
      L(2, { hpPct: 3, atkPct: 3 },             'Huyết Khí Sôi Trào', 'Tiêu hao Huyết Nguyên tăng sát thương đòn đánh.', { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.10, cap: '1/vòng' }, 'Bùng nổ Huyết Khí'),
      L(3, { atkPct: 4, critPct: 2 },           'Huyết Chiến', 'Dưới 50% HP chuyển Huyết Nguyên thành sát thương cao.', { trigger: 'onHit', type: 'stance_shift', value: 0.14, cap: '1/vòng' }, 'Chiến đấu quyết liệt dưới 50% HP'),
      L(4, { hpPct: 4, atkPct: 4 },             'Huyết Hà Tuần Hoàn', 'Kết liễu mục tiêu hoàn lại một phần Huyết Nguyên & 5% HP.', { trigger: 'onHit', type: 'energy_refund', value: 8, cap: '1/vòng' }, 'Tuần hoàn Huyết Hà khi hạ địch'),
      L(5, { atkPct: 5, hpPct: 5, spdPct: 2 },  'Huyết Hải Bất Tức', 'Duy trì trạng thái chiến đấu cường hóa kèm hồi huyết.', { trigger: 'onRoundStart', type: 'regen_round', value: 0.04, cap: '1/vòng' }, 'Duy trì Huyết Hải Bất Tức'),
      L(6, { atkPct: 7, hpPct: 7, critPct: 4 }, 'Vạn Huyết Quy Nhất', 'Phân bổ Huyết Nguyên vào ba nhánh Sinh tồn · Công kích · Bạo phát.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.20, cap: '1/trận' }, 'Hợp nhất Vạn Huyết Quy Nhất')
    ]),
    M('td_du_long', 'the_dao', 'Du Long Thân Pháp', 'Diễn Sinh', 'dia', 'Sự kiện đặc biệt · Long Mạch Thạch Bích', 'Tăng tốc, né đòn tích Long Bộ và hồi thân phản kích chớp nhoáng.', [
      L(1, { spdPct: 3, hpPct: 1 },              'Du Long', 'Né đòn hoặc ra chiêu nhanh tích tầng Long Bộ.', { trigger: 'onDamaged', type: 'dodge_phase', value: 0.08, cap: '1/vòng' }, 'Né tránh thành công bằng Du Long'),
      L(2, { spdPct: 4, dodgePct: 2 },           'Long Bộ', 'Mỗi tầng Long Bộ tăng thêm tỷ lệ né đòn (tối đa 2 tầng).', { trigger: 'onDamaged', type: 'dodge_phase', value: 0.10, cap: '1/vòng' }, 'Duy trì 2 tầng Long Bộ'),
      L(3, { spdPct: 4, atkPct: 2 },             'Hồi Thân Phản Kích', 'Né thành công giúp đòn kế tiếp gây thêm sát thương phản kích.', { trigger: 'onDamaged', type: 'riposte_dmg', value: 0.24, cap: '1/vòng' }, 'Phản kích ngay sau khi né đòn'),
      L(4, { spdPct: 5, dodgePct: 4 },           'Du Long Vô Ảnh', '1 lần/vòng chuyển một đòn đơn thể sang trạng thái né điều kiện.', { trigger: 'onDamaged', type: 'dodge_phase', value: 0.16, cap: '1/vòng' }, 'Thi triển Du Long Vô Ảnh'),
      L(5, { spdPct: 6, atkPct: 3 },             'Long Du Thiên Địa', 'Sau khi né chuyển ưu tiên công kích đánh thẳng điểm yếu.', { trigger: 'onHit', type: 'followup_strike', value: 0.18, cap: '1/vòng' }, 'Kết hợp né và truy kích'),
      L(6, { spdPct: 7, dodgePct: 5, atkPct: 4 },'Vô Thượng Long Thân', 'Thiết lập 3 tư thế Né – Truy – Phản ứng biến hành động đối thủ.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.18, cap: '1/trận' }, 'Đạt cảnh giới Vô Thượng Long Thân')
    ]),
    M('td_the_tang', 'the_dao', 'Bất Diệt Thể Tạng Kinh', 'Cực Đạo', 'thien', 'Chứng Đạo Thí Luyện · Cổ Thân Bí Tàng', 'Rèn ngũ tạng tự điều hòa, kháng bất lợi kéo dài và hồi phục cuối mỗi vòng.', [
      L(1, { hpPct: 3, defPct: 2 },             'Cường Tạng', 'Tăng sức chống chịu trước bất lợi kéo dài.', { trigger: 'onRoundStart', type: 'regen_round', value: 0.02, cap: '1/vòng' }, 'Chống chịu bất lợi qua nhiều vòng'),
      L(2, { hpPct: 4, ctrlPct: 3 },            'Tự Điều', 'Giảm nhẹ hiệu quả bất lợi lặp lại nhiều lần.', { trigger: 'onDamaged', type: 'cleanse_debuff', value: 1, cap: '1/vòng' }, 'Tự hóa giải bất lợi'),
      L(3, { hpPct: 5, defPct: 3 },             'Ngũ Tạng Hợp Nhất', 'Mở mạch điều hòa Sinh Mệnh – Năng Lượng – Thể Nguyên.', { trigger: 'onRoundStart', type: 'energy_refund', value: 6, cap: '1/vòng' }, 'Điều hòa Ngũ Tạng'),
      L(4, { hpPct: 6, ctrlPct: 4 },            'Bất Diệt Chu Kỳ', 'Cuối mỗi vòng hồi lượng HP ổn định khi không bị khống chế nặng.', { trigger: 'onRoundStart', type: 'regen_round', value: 0.05, cap: '1/vòng' }, 'Duy trì hồi phục Bất Diệt'),
      L(5, { hpPct: 7, defPct: 5 },             'Thể Tạng Tự Sinh', 'Làm suy yếu hiệu ứng giảm chỉ số và hồi tạo khiên nhẹ.', { trigger: 'onRoundStart', type: 'shield_self', value: 0.06, cap: '1/vòng' }, 'Thích ứng dài hạn trước Boss'),
      L(6, { hpPct: 9, defPct: 6, ctrlPct: 5 }, 'Bất Diệt Thể Tạng', 'Hệ thống thích ứng Phòng ngự – Hồi phục – Chống bất lợi tùy chỉnh theo Boss.', { trigger: 'onLethal', type: 'survive_lethal', value: 0.20, cap: '1/trận' }, 'Hoàn thiện Bất Diệt Thể Tạng')
    ]),

    /* ========================================================================
     * ĐẠO 8 — CẬN CHIẾN ĐẠO (Tự Do · Bát Cực Chiến Tôn)
     * ====================================================================== */
    M('ccn_bat_cuc', 'can_chien_dao', 'Bát Cực Chiến Điển', 'Bản Nguyên', 'hoang', 'Cửa hàng bí mật · Tàng Kinh Các', 'Tích Chiến Thế qua liên kích, phân 8 thế Công–Thủ–Phản–Phá và chuỗi 3 đòn.', [
      L(1, { atkPct: 3, spdPct: 2 },              'Chiến Thế', 'Đánh trúng tích 1 tầng Chiến Thế tăng hiệu quả cận chiến.', { trigger: 'onHit', type: 'gain_res', value: 5, cap: '1/lượt' }, 'Tích Chiến Thế bằng cận chiến'),
      L(2, { atkPct: 3, critPct: 2 },             'Bát Cực', 'Vận dụng linh hoạt thế Công, Thủ, Phản, Phá.', { trigger: 'onHit', type: 'stance_shift', value: 0.09, cap: '1/vòng' }, 'Chuyển đổi thế Bát Cực'),
      L(3, { atkPct: 4, spdPct: 3 },              'Liên Hoàn Bát Cực', 'Hai đòn cận chiến liên tiếp tạo truy kích phối hợp.', { trigger: 'onHit', type: 'followup_strike', value: 0.16, cap: '1/vòng' }, 'Tung chuỗi Liên Hoàn Bát Cực'),
      L(4, { atkPct: 4, penPct: 3 },              'Chiến Thế Áp Chế', 'Đánh liên tục làm suy yếu sức phản công của mục tiêu.', { trigger: 'onHit', type: 'weak_foe', value: 0.14, cap: '1/vòng' }, 'Áp chế kẻ địch bằng Chiến Thế'),
      L(5, { atkPct: 5, spdPct: 4 },              'Bát Cực Hợp Nhất', 'Thực hiện chuỗi 3 hiệu ứng khác nhau nối tiếp.', { trigger: 'onHit', type: 'followup_strike', value: 0.22, cap: '1/vòng' }, 'Hoàn thành chuỗi Bát Cực Hợp Nhất'),
      L(6, { atkPct: 7, spdPct: 5, critPct: 4 },  'Bát Cực Chiến Tôn', 'Tự thiết kế chuỗi chiến đấu Khai Thế – Đoạt Thế – Kết Thế.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.20, cap: '1/trận' }, 'Chứng đắc Bát Cực Chiến Tôn')
    ]),
    M('ccn_liet_son', 'can_chien_dao', 'Liệt Sơn Quyền Kinh', 'Sát Phạt', 'huyen', 'Boss đặc biệt · Yêu Vương Sơn Lĩnh', 'Quyền kình phá khiên, tích Chấn Kình giảm Phòng và Nhất Quyền Khai Thiên.', [
      L(1, { atkPct: 3, hpPct: 1 },   'Liệt Sơn Quyền', 'Đòn quyền tăng sát thương lên mục tiêu có khiên.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.10, cap: 'cố định' }, 'Đánh vỡ khiên bằng Liệt Sơn Quyền'),
      L(2, { atkPct: 3, penPct: 2 },  'Khai Sơn', 'Đánh liên tiếp tăng xuyên giáp đòn kế tiếp.', { trigger: 'onHit', type: 'mark_stack', mark: 'Chấn Kình', value: 0.04, maxStacks: 3, cap: '1/lượt' }, 'Tích Chấn Kình bằng Khai Sơn'),
      L(3, { atkPct: 4, critPct: 2 }, 'Chấn Sơn', 'Đánh trúng tạo Chấn Kình làm giảm Phòng địch.', { trigger: 'onHit', type: 'weak_foe', value: 0.12, cap: '1/vòng' }, 'Giảm Phòng địch bằng Chấn Sơn'),
      L(4, { atkPct: 5, penPct: 3 },  'Liệt Địa', 'Đòn quyền tạo chấn động lan sát thương sang địch kề bên.', { trigger: 'onHit', type: 'splash_dmg', value: 0.16, cap: '1/vòng' }, 'Gây chấn động Liệt Địa đa mục tiêu'),
      L(5, { atkPct: 5, critPct: 4 }, 'Sơn Hà Quyền Ý', 'Kích nổ Chấn Kình phá thế tụ lực của địch.', { trigger: 'onHit', type: 'disrupt_charge', value: 0.16, cap: '1/vòng' }, 'Phá thế Boss bằng Sơn Hà Quyền Ý'),
      L(6, { atkPct: 8, penPct: 5 },  'Nhất Quyền Khai Thiên', 'Giải phóng toàn bộ Chấn Kình tung quyền tối thượng.', { trigger: 'onHit', type: 'detonate_mark', mark: 'Chấn Kình', value: 0.34, maxStacks: 3, cap: '1/trận' }, 'Tung Nhất Quyền Khai Thiên')
    ]),
    M('ccn_pha_giap', 'can_chien_dao', 'Phá Giáp Thủ Kinh', 'Diễn Sinh', 'dia', 'Bí cảnh cổ đại · Võ Đạo Cổ Điện', 'Điểm Mạch khóa tốc độ, Tỏa Cốt làm yếu phản kích và ngắt tụ lực địch.', [
      L(1, { atkPct: 2, penPct: 3 },  'Phá Giáp', 'Đòn cận chiến có thêm hiệu quả xuyên giáp.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.09, cap: 'cố định' }, 'Phá giáp mục tiêu phòng thủ cao'),
      L(2, { atkPct: 3, penPct: 3 },  'Điểm Mạch', 'Đánh trúng cùng mục tiêu tích dấu Điểm Mạch (tối đa 3).', { trigger: 'onHit', type: 'mark_stack', mark: 'Điểm Mạch', value: 0.04, maxStacks: 3, cap: '1/lượt' }, 'Tích đủ 3 dấu Điểm Mạch'),
      L(3, { atkPct: 4, ctrlPct: 2 }, 'Phong Mạch', 'Đủ 3 dấu Điểm Mạch làm giảm Tốc & suy yếu mục tiêu.', { trigger: 'onHit', type: 'weak_foe', value: 0.14, cap: '1/vòng' }, 'Phong tỏa mạch khí địch'),
      L(4, { atkPct: 4, penPct: 4 },  'Tỏa Cốt', 'Làm suy yếu khả năng phản kích và xuyên qua lớp giáp.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.16, cap: '1/vòng' }, 'Khóa phản kích bằng Tỏa Cốt'),
      L(5, { atkPct: 5, ctrlPct: 4 }, 'Phá Thế Thần Thủ', '1 lần/vòng tiêu hao Điểm Mạch ngắt đòn đang tụ lực.', { trigger: 'onHit', type: 'disrupt_charge', value: 0.18, cap: '1/vòng' }, 'Ngắt tụ lực bằng Phá Thế Thần Thủ'),
      L(6, { atkPct: 7, penPct: 6 },  'Vạn Mạch Quy Hư', 'Tự chọn nhánh phá giáp, phong mạch hoặc ngắt tụ lực khi đủ điều kiện.', { trigger: 'onHit', type: 'detonate_mark', mark: 'Điểm Mạch', value: 0.30, maxStacks: 3, cap: '1/trận' }, 'Làm chủ Vạn Mạch Quy Hư')
    ]),
    M('ccn_du_bo', 'can_chien_dao', 'Du Bộ Chiến Kinh', 'Hộ Đạo', 'dia', 'Sự kiện đặc biệt · Hành Giả Quán Trà', 'Tư thế Tiến–Thủ–Thoái, né tránh tích Phản Bộ và khóa thế bằng tốc độ.', [
      L(1, { spdPct: 3, dodgePct: 2 },           'Bộ Pháp', 'Hành động sau khi né tăng thêm sát thương.', { trigger: 'onDamaged', type: 'dodge_phase', value: 0.08, cap: '1/vòng' }, 'Né đòn bằng Bộ Pháp'),
      L(2, { spdPct: 4, atkPct: 1 },             'Tiến Thối', 'Chọn tư thế Tiến / Thủ / Thoái phù hợp nhịp trận.', { trigger: 'onHit', type: 'stance_shift', value: 0.09, cap: '1/vòng' }, 'Đổi tư thế Tiến–Thủ–Thoái'),
      L(3, { spdPct: 4, dodgePct: 3 },           'Hoán Vị', 'Chuyển đổi vị trí Tiền–Hậu tuyến bảo vệ đồng đội.', { trigger: 'onGuard', type: 'shield_ally_low', value: 0.05, cap: '1/vòng' }, 'Hoán vị hỗ trợ đồng đội'),
      L(4, { spdPct: 5, defPct: 2 },             'Vô Ảnh Bộ', 'Sau khi né tích Phản Bộ lập tức phản công.', { trigger: 'onDamaged', type: 'riposte_dmg', value: 0.25, cap: '1/vòng' }, 'Phản công từ Vô Ảnh Bộ'),
      L(5, { spdPct: 6, atkPct: 3 },             'Bộ Định Chiến Thế', 'Dùng tốc độ khóa mục tiêu vào thế bất lợi.', { trigger: 'onHit', type: 'disrupt_charge', value: 0.14, cap: '1/vòng' }, 'Định đoạt chiến thế bằng tốc độ'),
      L(6, { spdPct: 7, dodgePct: 5, defPct: 3 },'Du Bộ Vô Cực', 'Chuyển đổi tự do 3 tư thế tiếp cận – phòng thủ – phản công.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.18, cap: '1/trận' }, 'Đạt cảnh giới Du Bộ Vô Cực')
    ]),
    M('ccn_chien_than', 'can_chien_dao', 'Chiến Thần Vô Song Điển', 'Cực Đạo', 'thien', 'Chứng Đạo Thí Luyện · Chiến Thần Đài', 'Tích Chiến Ý cường hóa toàn đội, cộng hưởng đòn hỗ trợ và phong cách Vô Song.', [
      L(1, { atkPct: 2, hpPct: 2 },             'Chiến Tâm', 'Tích lũy Chiến Ý khi tham gia liên kích.', { trigger: 'onHit', type: 'gain_res', value: 5, cap: '1/vòng' }, 'Tích Chiến Ý qua giao chiến'),
      L(2, { atkPct: 3, spdPct: 2 },            'Chiến Hồn', 'Chiến Ý chuyển thành tầng tăng Công hoặc Phòng.', { trigger: 'onHit', type: 'stance_shift', value: 0.10, cap: '1/vòng' }, 'Khai mở Chiến Hồn'),
      L(3, { atkPct: 4, hpPct: 3 },             'Chiến Vực', 'Khi Chiến Ý đủ ngưỡng tăng sát thương cho toàn đội.', { trigger: 'onRoundStart', type: 'team_buff', value: 0.08, cap: '1/vòng' }, 'Triển khai Chiến Vực'),
      L(4, { atkPct: 4, spdPct: 3, defPct: 3 }, 'Chiến Thần Hợp Thể', 'Cộng hưởng hành động đồng đội tung thêm 1 đòn hỗ trợ.', { trigger: 'onHit', type: 'followup_strike', value: 0.20, cap: '1/vòng' }, 'Hợp kích Chiến Thần Hợp Thể'),
      L(5, { atkPct: 5, hpPct: 5 },             'Vô Song Chiến Ý', 'Các đòn đánh khác loại trong chu kỳ gia tăng hiệu quả lẫn nhau.', { trigger: 'onHit', type: 'bonus_vs_low_hp', value: 0.16, threshold: 0.5, cap: '1/vòng' }, 'Phát huy Vô Song Chiến Ý'),
      L(6, { atkPct: 7, spdPct: 4, hpPct: 6 },  'Chiến Thần Vô Song', 'Chọn phong cách chủ đạo Liên Kích / Phá Thế / Phản Chiến.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.22, cap: '1/trận' }, 'Chứng ngộ Chiến Thần Vô Song')
    ]),

    /* ========================================================================
     * ĐẠO 9 — PHÁP ĐẠO (Tự Do · Vạn Tượng Nguyên Pháp)
     * ====================================================================== */
    M('pd_van_tuong', 'phap_dao', 'Vạn Tượng Nguyên Pháp Kinh', 'Bản Nguyên', 'hoang', 'Cửa hàng bí mật · Tàng Kinh Các', 'Khai mở Pháp Căn, phối hợp Song Nguyên Tố và Vạn Tượng Pháp Luân.', [
      L(1, { atkPct: 2, resMax: 5 },       'Pháp Căn', 'Mở hệ nguyên tố chính tích tụ Pháp Lực.', { trigger: 'onHit', type: 'gain_res', value: 5, cap: '1/lượt' }, 'Khởi động Pháp Căn'),
      L(2, { atkPct: 3, energyPct: 3 },    'Nguyên Tố Cộng Hưởng', 'Pháp thuật liên tiếp tăng hiệu suất và hoàn Pháp Lực.', { trigger: 'onHit', type: 'energy_refund', value: 6, cap: '1/vòng' }, 'Tạo cộng hưởng nguyên tố'),
      L(3, { atkPct: 3, spdPct: 2 },       'Song Nguyên Tố', 'Trang bị hai hệ nguyên tố kích hoạt hiệu ứng lan.', { trigger: 'onHit', type: 'splash_dmg', value: 0.12, cap: '1/vòng' }, 'Phối hợp Song Nguyên Tố'),
      L(4, { atkPct: 4, energyPct: 4 },    'Ngũ Hành Biến Hóa', 'Chuyển đổi linh hoạt giữa Kim–Mộc–Thủy–Hỏa–Thổ.', { trigger: 'onHit', type: 'dot_burn', value: 0.12, cap: '1/vòng' }, 'Vận hành Ngũ Hành Biến Hóa'),
      L(5, { atkPct: 5, critPct: 3 },      'Vạn Tượng Pháp Luân', 'Các nguyên tố tạo phản ứng bổ sung khi đánh nối tiếp.', { trigger: 'onHit', type: 'splash_dmg', value: 0.18, cap: '1/vòng' }, 'Kích hoạt Vạn Tượng Pháp Luân'),
      L(6, { atkPct: 7, resMax: 15 },      'Vạn Tượng Nguyên Pháp', 'Tự thiết kế pháp thuật từ nguyên tố, hình thức thi triển và kết thúc.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.20, cap: '1/trận' }, 'Chứng ngộ Vạn Tượng Nguyên Pháp')
    ]),
    M('pd_ngu_hanh', 'phap_dao', 'Ngũ Hành Pháp Điển', 'Diễn Sinh', 'huyen', 'Bí cảnh cổ đại · Ngũ Hành Cổ Đàn', 'Vận dụng Tương Sinh – Tương Khắc và Ngũ Hành Đại Trận liên hoàn.', [
      L(1, { atkPct: 2, energyPct: 2 }, 'Ngũ Hành Nhập Môn', 'Mở năm nguyên tố cơ bản tăng ổn định pháp thuật.', { trigger: 'onHit', type: 'gain_res', value: 4, cap: '1/vòng' }, 'Vận hành Ngũ Hành cơ bản'),
      L(2, { atkPct: 3, defPct: 2 },    'Tương Sinh', 'Nguyên tố tương sinh tăng hiệu suất chiêu kế tiếp.', { trigger: 'onHit', type: 'energy_refund', value: 6, cap: '1/vòng' }, 'Kích hoạt Ngũ Hành Tương Sinh'),
      L(3, { atkPct: 3, ctrlPct: 2 },   'Tương Khắc', 'Đánh đúng hệ khắc chế tăng thêm 10% sát thương.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.12, cap: 'cố định' }, 'Khai thác Ngũ Hành Tương Khắc'),
      L(4, { atkPct: 4, spdPct: 2 },    'Ngũ Hành Luân Chuyển', 'Đổi hệ nguyên tố không mất dấu ấn đã tích.', { trigger: 'onHit', type: 'mark_stack', mark: 'Ngũ Hành Ấn', value: 0.05, maxStacks: 3, cap: '1/lượt' }, 'Luân chuyển đủ ngũ hành'),
      L(5, { atkPct: 5, energyPct: 5 }, 'Ngũ Hành Đại Trận', 'Kết nối năm nguyên tố thành chuỗi phản ứng toàn sân.', { trigger: 'onHit', type: 'splash_dmg', value: 0.18, cap: '1/vòng' }, 'Lập Ngũ Hành Đại Trận'),
      L(6, { atkPct: 7, resMax: 15 },   'Ngũ Hành Quy Nhất', 'Chọn 1 nguyên tố chủ đạo và 2 nguyên tố phụ lập chu kỳ riêng.', { trigger: 'onHit', type: 'detonate_mark', mark: 'Ngũ Hành Ấn', value: 0.30, maxStacks: 3, cap: '1/trận' }, 'Hợp nhất Ngũ Hành Quy Nhất')
    ]),
    M('pd_thien_tuong', 'phap_dao', 'Thiên Tượng Thần Pháp', 'Sát Phạt', 'dia', 'Boss đặc biệt · Lôi Vũ Yêu Tôn', 'Triệu gọi Gió – Mưa – Sương – Sấm làm biến đổi chiến trường hỗ trợ pháp thuật.', [
      L(1, { atkPct: 2, spdPct: 2 },  'Thiên Tượng', 'Pháp thuật tạo hiệu ứng thời tiết tăng nhẹ sát thương.', { trigger: 'onHit', type: 'dot_burn', value: 0.08, cap: '1/vòng' }, 'Khởi phát Thiên Tượng'),
      L(2, { atkPct: 3, ctrlPct: 2 }, 'Phong Vũ', 'Mở trạng thái Gió, Mưa, Sương và Sấm làm yếu địch.', { trigger: 'onHit', type: 'weak_foe', value: 0.10, cap: '1/vòng' }, 'Triệu gọi Phong Vũ'),
      L(3, { atkPct: 3, spdPct: 3 },  'Thiên Khí Biến Hóa', 'Thiên tượng khuếch đại sát thương lan.', { trigger: 'onHit', type: 'splash_dmg', value: 0.14, cap: '1/vòng' }, 'Chuyển hóa Thiên Khí'),
      L(4, { atkPct: 4, ctrlPct: 3 }, 'Thiên Địa Dị Tượng', '1 lần/vòng biến đổi môi trường ngắt nhịp tụ lực địch.', { trigger: 'onHit', type: 'disrupt_charge', value: 0.14, cap: '1/vòng' }, 'Gây Thiên Địa Dị Tượng'),
      L(5, { atkPct: 5, resMax: 10 }, 'Thiên Tượng Đại Pháp', 'Duy trì thiên tượng nhiều lượt cường hóa toàn đội.', { trigger: 'onRoundStart', type: 'team_buff', value: 0.10, cap: '1/vòng' }, 'Duy trì Thiên Tượng Đại Pháp'),
      L(6, { atkPct: 7, spdPct: 4 },  'Chưởng Thiên Tượng', 'Kết hợp hai thiên tượng thành đại pháp thuật riêng.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.20, cap: '1/trận' }, 'Chưởng khống Thiên Tượng')
    ]),
    M('pd_linh_luc', 'phap_dao', 'Linh Lực Chuyển Hóa Kinh', 'Hộ Đạo', 'dia', 'Sự kiện đặc biệt · Linh Tuyền Cổ Động', 'Ngưng tụ và tuần hoàn Pháp Lực, chuyển Pháp Lực thành Linh Thuẫn hoặc Công.', [
      L(1, { resMax: 10, atkPct: 1 },                  'Linh Lực Ngưng Tụ', 'Đánh thường hồi thêm Pháp Lực / Linh lực.', { trigger: 'onHit', type: 'energy_refund', value: 6, cap: '1/lượt' }, 'Ngưng tụ Linh Lực đều đặn'),
      L(2, { energyPct: 4, spdPct: 2 },                'Linh Lực Tuần Hoàn', 'Dùng pháp thuật liên tiếp giảm chi phí lượt sau.', { trigger: 'onHit', type: 'energy_refund', value: 8, cap: '1/vòng' }, 'Duy trì Linh Lực Tuần Hoàn'),
      L(3, { resMax: 15, atkPct: 2 },                  'Chuyển Lực', 'Chuyển một phần Pháp Lực thành Linh Thuẫn 5% HP.', { trigger: 'onGuard', type: 'shield_self', value: 0.06, cap: '1/vòng' }, 'Chuyển Pháp Lực thành khiên'),
      L(4, { energyPct: 5, hpPct: 2 },                 'Linh Hải Co Giãn', 'Điều chỉnh tỷ lệ Pháp Lực cho Công / Thủ / Hỗ trợ.', { trigger: 'onRoundStart', type: 'stance_shift', value: 0.10, cap: '1/vòng' }, 'Cân bằng Linh Hải'),
      L(5, { atkPct: 4, energyPct: 6 },                'Linh Lực Phản Chuyển', 'Thu hồi chi phí khi công kích gặp khiên dày.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.14, cap: '1/vòng' }, 'Phản chuyển linh lực trước khiên'),
      L(6, { atkPct: 6, resMax: 20, energyPct: 7 },    'Linh Hải Vô Cực', 'Hệ thống chuyển hóa linh lực ba nhánh Công – Thủ – Hồi phục.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.18, cap: '1/trận' }, 'Khai mở Linh Hải Vô Cực')
    ]),
    M('pd_cam_thuat', 'phap_dao', 'Cấm Thuật Pháp Điển', 'Cực Đạo', 'sieu', 'Chứng Đạo Thí Luyện · Cấm Tàng Thư Khố', 'Sức mạnh bộc phát cực cao đi kèm kiểm soát phản phệ thông minh.', [
      L(1, { atkPct: 3, hpPct: 1 },   'Cấm Thuật', 'Đòn đánh đầu tiên bùng phát sát thương cao (+9%).', { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.09, cap: '1/vòng' }, 'Thử nghiệm Cấm Thuật cơ bản'),
      L(2, { atkPct: 3, resMax: 10 }, 'Đổi Mệnh', 'Đánh đổi thêm linh lực cường hóa chiêu mạnh hơn.', { trigger: 'onHit', type: 'bonus_vs_low_hp', value: 0.12, threshold: 0.6, cap: '1/vòng' }, 'Vận dụng Đổi Mệnh đúng lúc'),
      L(3, { atkPct: 4, critPct: 2 }, 'Nghịch Pháp', 'Bỏ qua một phần phòng ngự và kháng nguyên tố địch.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.16, cap: '1/vòng' }, 'Thi triển Nghịch Pháp xuyên kháng'),
      L(4, { atkPct: 5, ctrlPct: 3 }, 'Phản Phệ Kiểm Soát', 'Chuyển hóa phản phệ thành thanh lọc bất lợi.', { trigger: 'onGuard', type: 'cleanse_debuff', value: 1, cap: '1/vòng' }, 'Kiểm soát phản phệ an toàn'),
      L(5, { atkPct: 6, hpPct: 3 },   'Cấm Thuật Tự Thành', 'Chọn đánh đổi Sinh lực / Pháp lực / Tốc để cường hóa sát thương.', { trigger: 'onHit', type: 'splash_dmg', value: 0.22, cap: '1/vòng' }, 'Làm chủ Cấm Thuật Tự Thành'),
      L(6, { atkPct: 8, resMax: 15 }, 'Vạn Pháp Cấm Kinh', 'Tạo Cấm Thuật riêng với hiệu ứng hủy diệt trong giới hạn giải phản phệ.', { trigger: 'onHit', type: 'ultimate_rule', value: 0.25, cap: '1/trận' }, 'Hoàn thiện Vạn Pháp Cấm Kinh')
    ]),

    /* ========================================================================
     * ĐẠO 10 — TRẬN ĐẠO (Tự Do · Vô Tướng Thiên Cục)
     * ====================================================================== */
    M('trd_dia_mach', 'tran_dao', 'Địa Mạch Trận Kinh', 'Bản Nguyên', 'hoang', 'Cửa hàng bí mật · Tàng Kinh Các', 'Nhận biết địa thế, lập Tam Mạch Công–Thủ–Hồi và Đại Địa Trận Vực.', [
      L(1, { defPct: 2, resMax: 5 },             'Địa Mạch', 'Lập điểm neo địa mạch tăng phòng hộ cơ bản.', { trigger: 'onBattleStart', type: 'shield_self', value: 0.05, cap: '1/trận' }, 'Lập điểm neo Địa Mạch'),
      L(2, { defPct: 3, energyPct: 3 },          'Mạch Trận', 'Điểm neo truyền Trận Lực hồi +5 Linh lực mỗi vòng.', { trigger: 'onRoundStart', type: 'energy_refund', value: 5, cap: '1/vòng' }, 'Kết nối Mạch Trận'),
      L(3, { defPct: 4, hpPct: 2 },              'Tam Mạch', 'Lập ba mạch Công – Thủ – Hồi hỗ trợ toàn đội.', { trigger: 'onRoundStart', type: 'team_buff', value: 0.07, cap: '1/vòng' }, 'Vận hành Tam Mạch'),
      L(4, { defPct: 4, resMax: 10 },            'Địa Mạch Luân Chuyển', 'Điều chuyển hiệu quả linh hoạt giữa 3 mạch.', { trigger: 'onRoundStart', type: 'regen_round', value: 0.03, cap: '1/vòng' }, 'Luân chuyển Địa Mạch'),
      L(5, { defPct: 5, energyPct: 5 },          'Đại Địa Trận Vực', 'Biến địa hình thành trận vực bảo hộ đồng đội yếu.', { trigger: 'onRoundStart', type: 'shield_ally_low', value: 0.06, cap: '1/vòng' }, 'Khai mở Đại Địa Trận Vực'),
      L(6, { defPct: 7, hpPct: 5, resMax: 15 },  'Vô Tướng Địa Mạch', 'Trận đồ địa mạch tự thích nghi phạm vi và truyền lực.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.18, cap: '1/trận' }, 'Đạt Vô Tướng Địa Mạch')
    ]),
    M('trd_khon_linh', 'tran_dao', 'Khốn Linh Trận Phổ', 'Sát Phạt', 'huyen', 'Boss đặc biệt · Khốn Ma Tháp', 'Đặt dấu phong tỏa Tỏa Vị, giảm tốc địch và khóa hành động tụ lực.', [
      L(1, { ctrlPct: 2, spdPct: 1 },  'Khốn Linh', 'Đặt dấu phong tỏa lên mục tiêu.', { trigger: 'onHit', type: 'mark_stack', mark: 'Khốn Ấn', value: 0.04, maxStacks: 3, cap: '1/lượt' }, 'Đặt dấu Khốn Linh'),
      L(2, { ctrlPct: 3, resMax: 5 },  'Tỏa Vị', 'Hạn chế cơ động và làm yếu đòn đánh địch bị đánh dấu.', { trigger: 'onHit', type: 'weak_foe', value: 0.10, cap: '1/vòng' }, 'Tỏa Vị mục tiêu nguy hiểm'),
      L(3, { ctrlPct: 4, defPct: 2 },  'Khốn Trận Liên Hoàn', 'Liên kết nhiều điểm phong tỏa lan sát thương.', { trigger: 'onHit', type: 'splash_dmg', value: 0.13, cap: '1/vòng' }, 'Liên kết Khốn Trận'),
      L(4, { ctrlPct: 5, resMax: 5 },  'Cấm Hành', 'Mục tiêu trong vùng trận bị giảm Tốc và chậm tụ lực.', { trigger: 'onHit', type: 'disrupt_charge', value: 0.15, cap: '1/vòng' }, 'Áp chế tốc độ bằng Cấm Hành'),
      L(5, { ctrlPct: 6, spdPct: 3 },  'Thiên La Địa Võng', 'Mạng điểm neo phong tỏa nhiều kẻ địch cùng lúc.', { trigger: 'onHit', type: 'weak_foe', value: 0.16, cap: '1/vòng' }, 'Bủa lưới Thiên La Địa Võng'),
      L(6, { ctrlPct: 7, resMax: 15 }, 'Khốn Linh Thiên Địa', 'Kết giới 3 lớp: hạn chế cơ động – cản dịch chuyển – khóa tụ lực.', { trigger: 'onHit', type: 'detonate_mark', mark: 'Khốn Ấn', value: 0.28, maxStacks: 3, cap: '1/trận' }, 'Triển khai Khốn Linh Thiên Địa')
    ]),
    M('trd_tu_linh', 'tran_dao', 'Tụ Linh Trận Điển', 'Hộ Đạo', 'dia', 'Bí cảnh cổ đại · Tụ Linh Cốc', 'Tụ Linh tiếp tế năng lượng, hồi lưu tài nguyên dư và phân phối cho toàn đội.', [
      L(1, { energyPct: 3, resMax: 5 },  'Tụ Linh', 'Tạo điểm tụ linh hồi thêm Linh lực đầu vòng.', { trigger: 'onRoundStart', type: 'energy_refund', value: 5, cap: '1/vòng' }, 'Dựng điểm Tụ Linh'),
      L(2, { energyPct: 4, spdPct: 1 },  'Dẫn Linh', 'Chuyển Trận Lực thành tài nguyên hỗ trợ đồng đội.', { trigger: 'onRoundStart', type: 'team_buff', value: 0.06, cap: '1/vòng' }, 'Dẫn truyền linh khí toàn đội'),
      L(3, { defPct: 2, energyPct: 5 },  'Tụ Linh Đa Tầng', 'Hai lớp tụ linh: công kích và phòng hộ song hành.', { trigger: 'onGuard', type: 'shield_self', value: 0.06, cap: '1/vòng' }, 'Duy trì Tụ Linh Đa Tầng'),
      L(4, { energyPct: 6, hpPct: 3 },   'Linh Khí Hồi Lưu', 'Giữ lại một phần năng lượng sau khi xuất tuyệt kỹ.', { trigger: 'onHit', type: 'energy_refund', value: 9, cap: '1/vòng' }, 'Hồi lưu linh khí sau kỹ năng'),
      L(5, { energyPct: 7, spdPct: 3 },  'Vạn Linh Quy Trận', 'Đồng đội liên kết nhận buff theo vai trò riêng.', { trigger: 'onRoundStart', type: 'team_buff', value: 0.11, cap: '1/vòng' }, 'Kết nối Vạn Linh Quy Trận'),
      L(6, { energyPct: 8, resMax: 15 }, 'Tụ Linh Đại Thiên Trận', 'Trận pháp tự phân phối năng lượng cho cả đội theo mức thiếu hụt.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.18, cap: '1/trận' }, 'Khai mở Tụ Linh Đại Thiên Trận')
    ]),
    M('trd_co_quan', 'tran_dao', 'Cơ Quan Trận Sách', 'Diễn Sinh', 'dia', 'Sự kiện đặc biệt · Mặc Gia Di Khố', 'Đặt cơ quan phản ứng điều kiện nối tiếp nhau khi Boss tấn công hoặc dựng khiên.', [
      L(1, { spdPct: 2, resMax: 5 },                 'Cơ Quan', 'Đặt cơ quan trận pháp kích hoạt khi bị tấn công.', { trigger: 'onDamaged', type: 'riposte_dmg', value: 0.18, cap: '1/vòng' }, 'Kích hoạt Cơ Quan bẫy'),
      L(2, { spdPct: 3, atkPct: 2 },                 'Liên Hoàn Cơ Quan', 'Một cơ quan kích hoạt kéo theo đòn phụ.', { trigger: 'onHit', type: 'followup_strike', value: 0.14, cap: '1/vòng' }, 'Kích hoạt Liên Hoàn Cơ Quan'),
      L(3, { atkPct: 2, ctrlPct: 3 },                'Cơ Quan Phân Nhánh', 'Tự chọn nhánh gây thương hoặc phá tụ lực.', { trigger: 'onHit', type: 'disrupt_charge', value: 0.13, cap: '1/vòng' }, 'Vận hành Cơ Quan Phân Nhánh'),
      L(4, { spdPct: 4, energyPct: 4 },              'Cơ Quan Tự Động', 'Tự phản ứng khi Boss dựng khiên hoặc công kích.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.16, cap: '1/vòng' }, 'Cài đặt Cơ Quan Tự Động'),
      L(5, { atkPct: 3, ctrlPct: 5 },                'Thiên Cơ Cơ Quan', 'Liên kết tối đa 3 cơ quan tạo chuỗi phản ứng.', { trigger: 'onDamaged', type: 'riposte_dmg', value: 0.30, cap: '1/vòng' }, 'Xây chuỗi Thiên Cơ Cơ Quan'),
      L(6, { spdPct: 5, energyPct: 7, atkPct: 3 },   'Cơ Quan Vô Tận', 'Chuỗi cơ quan tự thiết kế gồm khởi động – phân nhánh – kết thúc.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.20, cap: '1/trận' }, 'Hoàn thiện Cơ Quan Vô Tận')
    ]),
    M('trd_vo_tuong', 'tran_dao', 'Vô Tướng Trận Đồ Chân Kinh', 'Cực Đạo', 'thien', 'Chứng Đạo Thí Luyện · Vô Tướng Kỳ Bàn', 'Lưu trận đồ mẫu, Đa Trận độc lập và đổi công năng trận ngay giữa pha Boss.', [
      L(1, { resMax: 5, spdPct: 2 },                 'Vô Tướng', 'Lưu một trận đồ mẫu áp dụng ngay đầu trận.', { trigger: 'onBattleStart', type: 'gain_res', value: 6, cap: '1/trận' }, 'Ghi nhớ trận đồ Vô Tướng'),
      L(2, { energyPct: 3, defPct: 2 },              'Biến Trận', 'Đổi một điểm neo mà không phá toàn trận.', { trigger: 'onRoundStart', type: 'stance_shift', value: 0.09, cap: '1/vòng' }, 'Chuyển hóa điểm neo linh hoạt'),
      L(3, { energyPct: 4, atkPct: 2 },              'Đa Trận', 'Duy trì hai trận thức độc lập song song.', { trigger: 'onRoundStart', type: 'team_buff', value: 0.09, cap: '1/vòng' }, 'Duy trì Đa Trận'),
      L(4, { spdPct: 4, energyPct: 4 },              'Vô Tướng Biến Cục', 'Đổi công năng trận giữa trận đấu theo thế địch.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.14, cap: '1/vòng' }, 'Lật thế bằng Biến Cục'),
      L(5, { energyPct: 6, defPct: 3 },              'Thiên Địa Trận Thế', 'Trận pháp vừa hộ đội vừa suy yếu đối phương.', { trigger: 'onRoundStart', type: 'shield_ally_low', value: 0.06, cap: '1/vòng' }, 'Lập Thiên Địa Trận Thế'),
      L(6, { energyPct: 8, spdPct: 5, defPct: 4 },   'Vô Tướng Thiên Cục', 'Trận đồ tối thượng đa bố cục biến đổi theo pha Boss.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.22, cap: '1/trận' }, 'Chưởng khống Vô Tướng Thiên Cục')
    ]),

    /* ========================================================================
     * ĐẠO 11 — HƯ KHÔNG ĐẠO (Tự Do · Thái Hư Vô Ngân)
     * ====================================================================== */
    M('hk_khong_minh', 'hu_khong_dao', 'Không Minh Tâm Kinh', 'Bản Nguyên', 'hoang', 'Bí cảnh cổ đại · Khe Nứt Thái Hư', 'Đánh dấu tọa độ Không Ngân, gấp khúc đường đánh và tạo không gian 3 tọa độ.', [
      L(1, { spdPct: 3, energyPct: 2 },             'Không Minh', 'Đánh dấu tọa độ Không Ngân trên mục tiêu.', { trigger: 'onHit', type: 'mark_stack', mark: 'Không Ngân', value: 0.04, maxStacks: 3, cap: '1/lượt' }, 'Đánh dấu tọa độ Không Minh'),
      L(2, { spdPct: 3, dodgePct: 2 },              'Không Ngân', 'Né đòn về tọa độ đã đánh dấu (1 lần/vòng).', { trigger: 'onDamaged', type: 'dodge_phase', value: 0.10, cap: '1/vòng' }, 'Dịch chuyển né đòn bằng Không Ngân'),
      L(3, { spdPct: 4, atkPct: 2 },                'Không Gian Lưu Vết', 'Mỗi lần ra đòn lưu 1 Không Ngân (tối đa 3 tầng) tăng xuyên giáp.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.12, cap: '1/vòng' }, 'Lưu đủ 3 vết Không Ngân'),
      L(4, { spdPct: 5, defPct: 2 },                'Không Gian Gấp Khúc', 'Kỹ năng bẻ đường đánh truy kích mục tiêu đã đánh dấu.', { trigger: 'onHit', type: 'followup_strike', value: 0.16, cap: '1/vòng' }, 'Truy kích qua không gian gấp khúc'),
      L(5, { spdPct: 6, energyPct: 4 },             'Hư Không Phân Tầng', 'Hai lớp tọa độ giúp vừa né đòn vừa hồi Linh lực.', { trigger: 'onDamaged', type: 'energy_refund', value: 8, cap: '1/vòng' }, 'Chuyển đổi giữa 2 tầng tọa độ'),
      L(6, { spdPct: 7, atkPct: 4, dodgePct: 4 },   'Thái Hư Vô Ngân', 'Không gian riêng 3 tọa độ vận hành song song công – né – phản kích.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.20, cap: '1/trận' }, 'Kiến tạo Thái Hư Vô Ngân')
    ]),
    M('hk_bo_phap', 'hu_khong_dao', 'Hư Không Bộ Pháp', 'Diễn Sinh', 'huyen', 'Sự kiện đặc biệt · Hành Giả Hư Giới', 'Thuấn Bộ né đòn, Vô Ảnh cường hóa đòn sau dịch chuyển và chuỗi 3 đoạn Thái Hư.', [
      L(1, { spdPct: 4, dodgePct: 2 },           'Hư Bộ', 'Sau khi hành động để lại dấu Không Ngân tăng né tránh.', { trigger: 'onDamaged', type: 'dodge_phase', value: 0.09, cap: '1/vòng' }, 'Dùng Hư Bộ né đòn'),
      L(2, { spdPct: 4, ctrlPct: 2 },            'Thuấn Bộ', 'Dịch chuyển ngắn tránh đòn và chống khống chế.', { trigger: 'onDamaged', type: 'cleanse_debuff', value: 1, cap: '1/vòng' }, 'Thoát khống chế bằng Thuấn Bộ'),
      L(3, { spdPct: 5, dodgePct: 3 },           'Liên Không Bộ', 'Duy trì nhịp né liên hoàn theo chu kỳ Không Ngân.', { trigger: 'onDamaged', type: 'dodge_phase', value: 0.14, cap: '1/vòng' }, 'Né liên tiếp bằng Liên Không Bộ'),
      L(4, { spdPct: 6, atkPct: 2 },             'Vô Ảnh', 'Sau khi dịch chuyển đòn kế tiếp gây thêm sát thương xuyên giáp.', { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.14, cap: '1/vòng' }, 'Đánh bất ngờ bằng Vô Ảnh'),
      L(5, { spdPct: 7, dodgePct: 4 },           'Không Bộ Tương Sinh', 'Dịch chuyển đúng lúc tạo khiên nhỏ hoặc phản kích.', { trigger: 'onDamaged', type: 'riposte_dmg', value: 0.26, cap: '1/vòng' }, 'Phản kích tức thì sau dịch chuyển'),
      L(6, { spdPct: 8, dodgePct: 5, atkPct: 3 },'Nhất Bộ Thái Hư', 'Chuỗi dịch chuyển 3 đoạn Né Tránh → Tái Định Vị → Phản Công.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.20, cap: '1/trận' }, 'Hoàn thiện Nhất Bộ Thái Hư')
    ]),
    M('hk_sat_kinh', 'hu_khong_dao', 'Không Ngân Sát Kinh', 'Sát Phạt', 'dia', 'Boss đặc biệt · Hư Không Thú', 'Tạo vết nứt không gian giảm Phòng, xuyên khiên và nổ Thái Hư Diệt Ngân.', [
      L(1, { atkPct: 2, penPct: 2 },  'Không Ngân Trảm', 'Đòn đánh khắc vết nứt không gian lên mục tiêu.', { trigger: 'onHit', type: 'mark_stack', mark: 'Vết Nứt', value: 0.04, maxStacks: 3, cap: '1/lượt' }, 'Khắc vết nứt không gian'),
      L(2, { atkPct: 3, penPct: 3 },  'Hư Trảm', 'Vết nứt tích lũy làm giảm phòng ngự mục tiêu.', { trigger: 'onHit', type: 'weak_foe', value: 0.11, cap: '1/vòng' }, 'Xé giáp bằng Hư Trảm'),
      L(3, { atkPct: 4, critPct: 2 }, 'Không Gian Xuyên Thấu', 'Kỹ năng bỏ qua một phần lớn lớp khiên của địch.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.16, cap: 'cố định' }, 'Đánh xuyên khiên địch'),
      L(4, { atkPct: 5, penPct: 4 },  'Hư Không Bạo Liệt', 'Nổ vết nứt gây sát thương phụ xuyên giáp.', { trigger: 'onHit', type: 'splash_dmg', value: 0.16, cap: '1/vòng' }, 'Kích nổ Hư Không Bạo Liệt'),
      L(5, { atkPct: 6, critPct: 4 }, 'Không Gian Tàn Diệt', 'Hợp nhất nhiều vết nứt tung công kích mạnh lên địch yếu máu.', { trigger: 'onHit', type: 'bonus_vs_low_hp', value: 0.18, threshold: 0.45, cap: '1/vòng' }, 'Hợp nhất vết nứt kết liễu địch'),
      L(6, { atkPct: 8, penPct: 6 },  'Thái Hư Diệt Ngân', 'Kích hoạt chuỗi nứt không gian trên toàn bộ mục tiêu đã đánh dấu.', { trigger: 'onHit', type: 'detonate_mark', mark: 'Vết Nứt', value: 0.34, maxStacks: 3, cap: '1/trận' }, 'Tung Thái Hư Diệt Ngân')
    ]),
    M('hk_khong_gioi', 'hu_khong_dao', 'Không Giới Hộ Thân Kinh', 'Hộ Đạo', 'dia', 'Cửa hàng bí mật · Tàng Kinh Các', 'Lập kết giới làm lệch đòn đơn thể, chuyển sát thương sang kết giới và hộ đội.', [
      L(1, { defPct: 2, spdPct: 2 },              'Không Giới', 'Tạo lớp kết giới không gian 5% HP khi phòng thủ.', { trigger: 'onGuard', type: 'shield_self', value: 0.05, cap: '1/vòng' }, 'Mở kết giới Không Giới'),
      L(2, { defPct: 3, dodgePct: 2 },            'Không Gian Lệch Hướng', 'Làm lệch một phần đòn đánh đơn thể.', { trigger: 'onDamaged', type: 'dodge_phase', value: 0.10, cap: '1/vòng' }, 'Làm lệch đòn đánh địch'),
      L(3, { defPct: 4, hpPct: 3 },               'Hư Giới Hộ Thể', 'Đòn đánh bị lệch chuyển hóa thành Không Ngân / Linh lực.', { trigger: 'onDamaged', type: 'energy_refund', value: 6, cap: '1/vòng' }, 'Chuyển đòn lệch thành tài nguyên'),
      L(4, { defPct: 5, ctrlPct: 3 },             'Không Giới Chuyển Dời', 'Chuyển một phần sát thương sắp nhận sang kết giới (1/vòng).', { trigger: 'onDamaged', type: 'shield_self', value: 0.07, cap: '1/vòng' }, 'Chuyển dời sát thương nặng'),
      L(5, { hpPct: 5, defPct: 5 },               'Hư Giới Song Tầng', 'Duy trì kết giới cho bản thân và lớp bảo hộ cho đồng đội.', { trigger: 'onRoundStart', type: 'shield_ally_low', value: 0.06, cap: '1/vòng' }, 'Duy trì Hư Giới Song Tầng'),
      L(6, { hpPct: 7, defPct: 7, dodgePct: 3 },  'Không Giới Bất Diệt', 'Kết giới chuyển hóa linh hoạt giữa giảm thương – lệch đòn – cứu mạng.', { trigger: 'onLethal', type: 'survive_lethal', value: 0.16, cap: '1/trận' }, 'Đạt Không Giới Bất Diệt')
    ]),
    M('hk_hu_gioi', 'hu_khong_dao', 'Hư Giới Chân Kinh', 'Cực Đạo', 'sieu', 'Chứng Đạo Thí Luyện · Thái Hư Giới Bi', 'Mở Hư Giới lưu trữ kỹ năng, phản chiếu hiệu ứng và kiến tạo Thái Hư Giới.', [
      L(1, { spdPct: 2, resMax: 5 },               'Hư Giới', 'Mở vùng không gian nhỏ tích lũy Không Ngân.', { trigger: 'onBattleStart', type: 'gain_res', value: 6, cap: '1/trận' }, 'Khai mở Hư Giới'),
      L(2, { spdPct: 3, atkPct: 2 },               'Không Gian Lưu Trữ', 'Lưu trữ một kỹ năng hỗ trợ chờ kích hoạt nối tiếp.', { trigger: 'onHit', type: 'followup_strike', value: 0.14, cap: '1/vòng' }, 'Lưu trữ chiêu thức trong Hư Giới'),
      L(3, { spdPct: 3, energyPct: 4 },            'Hư Giới Phân Tầng', 'Tách vùng lưu trữ và vùng chiến đấu tối ưu năng lượng.', { trigger: 'onRoundStart', type: 'energy_refund', value: 7, cap: '1/vòng' }, 'Phân tầng Hư Giới'),
      L(4, { atkPct: 4, defPct: 3 },               'Không Gian Phản Chiếu', 'Tái hiện một hiệu ứng đã lưu với hiệu lực bổ sung.', { trigger: 'onDamaged', type: 'riposte_dmg', value: 0.24, cap: '1/vòng' }, 'Phản chiếu đòn đánh địch'),
      L(5, { spdPct: 5, resMax: 10 },              'Hư Giới Thiên Địa', 'Tạo không gian chiến thuật cá nhân hỗ trợ né và bảo hộ.', { trigger: 'onRoundStart', type: 'team_buff', value: 0.10, cap: '1/vòng' }, 'Mở Hư Giới Thiên Địa'),
      L(6, { spdPct: 7, atkPct: 4, defPct: 3 },    'Thái Hư Giới', 'Kiến tạo Hư Giới 3 quy tắc: Tọa độ – Lưu trữ – Phản ứng.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.22, cap: '1/trận' }, 'Chưởng khống Thái Hư Giới')
    ]),

    /* ========================================================================
     * ĐẠO 12 — THỜI GIAN ĐẠO (Tự Do · Vạn Kiếp Thời Luân)
     * ====================================================================== */
    M('tg_thoi_luan', 'thoi_gian_dao', 'Thời Luân Tâm Kinh', 'Bản Nguyên', 'hoang', 'Bí cảnh cổ đại · Nhật Quỹ Cổ Điện', 'Tích Thời Ấn, điều chỉnh nhịp hành động và chu kỳ Tích Lũy – Gia Tốc – Thu Hồi.', [
      L(1, { spdPct: 3, resMax: 10 },      'Thời Luân', 'Mỗi hành động hoàn thành tích lũy Thời Ấn.', { trigger: 'onHit', type: 'gain_res', value: 5, cap: '1/lượt' }, 'Khởi động Thời Luân'),
      L(2, { spdPct: 3, energyPct: 2 },    'Tích Thời', 'Giữ nhịp không xả kỹ năng vội giúp tích thêm năng lượng.', { trigger: 'onGuard', type: 'energy_refund', value: 7, cap: '1/vòng' }, 'Tích Thời chờ thời cơ'),
      L(3, { spdPct: 4, atkPct: 2 },       'Thời Luân Tương Sinh', 'Chuyển Thời Ấn thành tốc độ hoặc sát thương mở màn.', { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.12, cap: '1/vòng' }, 'Chuyển hóa Thời Ấn'),
      L(4, { spdPct: 5, resMax: 15 },      'Thời Gian Phân Nhánh', 'Đánh dấu hành động giúp tăng hiệu quả chiêu nối tiếp.', { trigger: 'onHit', type: 'followup_strike', value: 0.16, cap: '1/vòng' }, 'Tạo phân nhánh hành động'),
      L(5, { spdPct: 6, energyPct: 4 },    'Thời Luân Chi Chủ', 'Kéo dài buff có lợi và rút ngắn bất lợi trên bản thân.', { trigger: 'onRoundStart', type: 'cleanse_debuff', value: 1, cap: '1/vòng' }, 'Điều phối thời lượng hiệu ứng'),
      L(6, { spdPct: 7, resMax: 20 },      'Vạn Kiếp Thời Luân', 'Chu kỳ 3 giai đoạn Tích Lũy – Gia Tốc – Thu Hồi tối ưu toàn trận.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.20, cap: '1/trận' }, 'Làm chủ chu kỳ Vạn Kiếp Thời Luân')
    ]),
    M('tg_tich_thoi', 'thoi_gian_dao', 'Tích Thời Thân Pháp', 'Diễn Sinh', 'huyen', 'Sự kiện đặc biệt · Đồng Hồ Cát Cổ', 'Tích Thân Thời, gia tốc thứ tự ra chiêu an toàn và kháng làm chậm.', [
      L(1, { spdPct: 3, dodgePct: 1 }, 'Tích Thời', 'Phòng thủ hoặc đánh thường tích một tầng Thân Thời.', { trigger: 'onGuard', type: 'gain_res', value: 6, cap: '1/vòng' }, 'Tích tầng Thân Thời'),
      L(2, { spdPct: 4, defPct: 1 },   'Thân Thời', 'Tiêu hao Thân Thời tăng tốc độ hành động kế tiếp.', { trigger: 'onRoundStart', type: 'stance_shift', value: 0.08, cap: '1/vòng' }, 'Tăng tốc bằng Thân Thời'),
      L(3, { spdPct: 5, dodgePct: 2 }, 'Gia Tốc', 'Đẩy nhịp hành động sớm hơn mà không tạo lượt vô hạn.', { trigger: 'onDamaged', type: 'dodge_phase', value: 0.11, cap: '1/vòng' }, 'Vượt nhịp bằng Gia Tốc'),
      L(4, { spdPct: 6, ctrlPct: 3 },  'Thời Tức Vô Ngân', 'Giảm hiệu quả làm chậm và khống chế nhịp.', { trigger: 'onRoundStart', type: 'cleanse_debuff', value: 1, cap: '1/vòng' }, 'Kháng làm chậm tuyệt đối'),
      L(5, { spdPct: 7, atkPct: 2 },   'Nhất Tức Thiên Lý', 'Hành động sau gia tốc kích hoạt thêm đòn phụ nhanh.', { trigger: 'onHit', type: 'followup_strike', value: 0.18, cap: '1/vòng' }, 'Ra chiêu Nhất Tức Thiên Lý'),
      L(6, { spdPct: 8, dodgePct: 4 }, 'Thân Pháp Vạn Kiếp', 'Chu kỳ Chuẩn bị – Gia tốc – Hồi nhịp tối ưu hóa toàn bộ lượt đánh.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.18, cap: '1/trận' }, 'Đạt Thân Pháp Vạn Kiếp')
    ]),
    M('tg_thuan_tuc', 'thoi_gian_dao', 'Thuấn Tức Sát Kinh', 'Sát Phạt', 'dia', 'Boss đặc biệt · Thời Không Ảo Ảnh', 'Khắc Thời Thương lên địch vừa hành động và dứt điểm bằng Nhất Sát Trong Một Tức.', [
      L(1, { atkPct: 2, spdPct: 2 },             'Thuấn Tức', 'Sát thương tăng khi đánh vào kẻ địch vừa hành động.', { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.08, cap: '1/vòng' }, 'Đánh đúng khoảnh khắc Thuấn Tức'),
      L(2, { atkPct: 3, critPct: 2 },            'Trảm Thời', 'Đánh trúng tạo một dấu Thời Thương (tối đa 3 tầng).', { trigger: 'onHit', type: 'mark_stack', mark: 'Thời Thương', value: 0.04, maxStacks: 3, cap: '1/lượt' }, 'Tích 3 tầng Thời Thương'),
      L(3, { atkPct: 4, spdPct: 3 },             'Thời Khắc Trừng Phạt', 'Mục tiêu mang nhiều Thời Thương chịu thêm sát thương.', { trigger: 'onHit', type: 'bonus_vs_low_hp', value: 0.14, threshold: 0.6, cap: '1/vòng' }, 'Trừng phạt mục tiêu có Thời Thương'),
      L(4, { atkPct: 4, critPct: 4 },            'Trảm Trước Thời Khắc', 'Ưu tiên ngắt nhịp kẻ địch đang tụ lực.', { trigger: 'onHit', type: 'disrupt_charge', value: 0.15, cap: '1/vòng' }, 'Ngắt nhịp tụ lực trước khi địch ra tay'),
      L(5, { atkPct: 5, penPct: 3 },             'Thời Gian Tách Đoạn', 'Mục tiêu bị đánh dấu bị suy yếu ngắn hạn sau khi hành động.', { trigger: 'onHit', type: 'weak_foe', value: 0.15, cap: '1/vòng' }, 'Làm yếu Boss bằng Tách Đoạn'),
      L(6, { atkPct: 7, spdPct: 4, critPct: 4 }, 'Nhất Sát Trong Một Tức', 'Tập hợp Thời Thương tung đòn quyết định theo số dấu đã tích.', { trigger: 'onHit', type: 'detonate_mark', mark: 'Thời Thương', value: 0.32, maxStacks: 3, cap: '1/trận' }, 'Kết liễu bằng Nhất Sát Trong Một Tức')
    ]),
    M('tg_ho_menh', 'thoi_gian_dao', 'Thời Khắc Hộ Mệnh Kinh', 'Hộ Đạo', 'dia', 'Cửa hàng bí mật · Tàng Kinh Các', 'Tạo Thời Hộ trì hoãn sát thương, chuyển hộ sang đồng đội và giảm tổn thất toàn đội.', [
      L(1, { hpPct: 2, defPct: 2 },             'Thời Khắc', 'Khi HP dưới 50% tạo lớp Thời Hộ 5% HP.', { trigger: 'onDamaged', type: 'shield_self', value: 0.05, cap: '1/vòng' }, 'Kích hoạt Thời Hộ dưới 50% HP'),
      L(2, { hpPct: 3, defPct: 3 },             'Trì Hoãn', 'Thời Hộ giảm sát thương đòn đánh kế tiếp.', { trigger: 'onGuard', type: 'shield_self', value: 0.06, cap: '1/vòng' }, 'Trì hoãn sát thương nặng'),
      L(3, { hpPct: 4, ctrlPct: 3 },            'Hộ Thời', 'Làm chậm và hóa giải hiệu ứng giảm chỉ số.', { trigger: 'onDamaged', type: 'cleanse_debuff', value: 1, cap: '1/vòng' }, 'Hóa giải bất lợi bằng Hộ Thời'),
      L(4, { hpPct: 5, defPct: 4 },             'Thời Khắc Cứu Nguy', 'Chuyển một tầng Thời Hộ bảo vệ đồng đội nguy kịch.', { trigger: 'onRoundStart', type: 'shield_ally_low', value: 0.07, cap: '1/vòng' }, 'Cứu đồng đội bằng Thời Hộ'),
      L(5, { hpPct: 6, defPct: 5 },             'Vạn Niệm Hộ Thân', 'Lưu tầng bảo hộ kích hoạt giảm sát thương đúng khoảnh khắc.', { trigger: 'onDamaged', type: 'shield_self', value: 0.08, cap: '1/vòng' }, 'Vững vàng trước đòn Boss'),
      L(6, { hpPct: 8, defPct: 7, ctrlPct: 4 }, 'Thời Gian Bất Diệt', '1 lần/trận mở bảo hộ giảm tổn thất chí mạng (không hồi sinh/tua ngược).', { trigger: 'onLethal', type: 'survive_lethal', value: 0.16, cap: '1/trận' }, 'Vượt ngưỡng tử thần bằng Thời Gian Bất Diệt')
    ]),
    M('tg_thoi_thu', 'thoi_gian_dao', 'Vạn Kiếp Thời Thư', 'Cực Đạo', 'sieu', 'Chứng Đạo Thí Luyện · Thư Các Thời Không', 'Ghi dấu vết hành động, thiết lập chu kỳ không trùng 3 hành động và Thời Ấn đặc biệt.', [
      L(1, { spdPct: 2, energyPct: 2 },            'Thời Thư', 'Ghi nhận một hành động đã hoàn thành tăng +5 Linh lực.', { trigger: 'onHit', type: 'energy_refund', value: 5, cap: '1/vòng' }, 'Ghi dấu hành động đầu tiên'),
      L(2, { spdPct: 3, resMax: 5 },               'Dấu Vết Thời Gian', 'Hành động cùng loại nhận hiệu ứng bổ trợ từ lần ghi trước.', { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.10, cap: '1/vòng' }, 'Kế thừa Dấu Vết Thời Gian'),
      L(3, { spdPct: 3, atkPct: 2 },               'Thời Thư Chu Kỳ', 'Thiết lập chuỗi ba hành động theo thứ tự.', { trigger: 'onHit', type: 'stance_shift', value: 0.11, cap: '1/vòng' }, 'Hoàn tất chuỗi 3 hành động'),
      L(4, { spdPct: 4, defPct: 2 },               'Chu Kỳ Không Trùng', 'Hành động kết thúc mạnh hơn khi 2 hành động trước khác loại.', { trigger: 'onHit', type: 'followup_strike', value: 0.18, cap: '1/vòng' }, 'Vận hành Chu Kỳ Không Trùng'),
      L(5, { spdPct: 5, energyPct: 4 },            'Vạn Kiếp Dẫn Đạo', 'Hoàn tất chu kỳ hợp lệ nhận Thời Ấn hồi phục năng lượng đội.', { trigger: 'onRoundStart', type: 'team_buff', value: 0.10, cap: '1/vòng' }, 'Nhận Thời Ấn Dẫn Đạo'),
      L(6, { spdPct: 7, resMax: 20, atkPct: 3 },   'Vạn Kiếp Thời Thư', 'Tự thiết kế bản ghi 3 hành động: Mở đầu – Chuyển tiếp – Kết thúc.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.22, cap: '1/trận' }, 'Hoàn thiện Vạn Kiếp Thời Thư')
    ]),

    /* ========================================================================
     * ĐẠO 13 — SINH MỆNH ĐẠO (Tự Do · Vạn Linh Trường Sinh)
     * ====================================================================== */
    M('sm_thanh_moc', 'sinh_menh_dao', 'Thanh Mộc Sinh Kinh', 'Bản Nguyên', 'hoang', 'Cửa hàng bí mật · Thanh Khâu Dược Điếm', 'Hồi phục cuối vòng, khuếch đại Sinh Cơ khi dưới 50% HP và chuyển hồi dư thành Sinh Thuẫn.', [
      L(1, { hpPct: 3, healPct: 3 },             'Thanh Mộc', 'Mỗi vòng tự hồi 2% HP tối đa.', { trigger: 'onRoundStart', type: 'regen_round', value: 0.02, cap: '1/vòng' }, 'Duy trì hồi phục Thanh Mộc'),
      L(2, { hpPct: 4, healPct: 4 },             'Sinh Cơ', 'Khi HP dưới 50%, hiệu quả hồi phục tăng thêm mạnh mẽ.', { trigger: 'onRoundStart', type: 'regen_round', value: 0.03, cap: '1/vòng' }, 'Phục hồi khi máu dưới 50%'),
      L(3, { hpPct: 5, defPct: 2 },              'Mộc Linh Tuần Hoàn', 'Mỗi lần hồi phục tạo Sinh Văn tăng sức bền.', { trigger: 'onHeal', type: 'gain_res', value: 6, cap: '1/vòng' }, 'Tích tụ 3 tầng Sinh Văn'),
      L(4, { hpPct: 6, healPct: 5 },             'Sinh Sinh Bất Tức', 'Sinh Văn giữ lại giữa các vòng giúp hồi phục bền bỉ.', { trigger: 'onRoundStart', type: 'regen_round', value: 0.05, cap: '1/vòng' }, 'Giữ nhịp Sinh Sinh Bất Tức'),
      L(5, { hpPct: 7, healPct: 6, ctrlPct: 3 }, 'Thanh Mộc Vạn Sinh', 'Hồi phục dư thừa chuyển thành Sinh Thuẫn bảo hộ.', { trigger: 'onHeal', type: 'overheal_shield', value: 0.45, cap: '1/vòng' }, 'Chuyển hồi máu dư thành Sinh Thuẫn'),
      L(6, { hpPct: 9, healPct: 7, defPct: 4 },  'Vạn Mộc Trường Sinh', 'Chu kỳ Hấp thụ – Tăng trưởng – Tái tạo chuyển sinh lực dư thành khiên.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.18, cap: '1/trận' }, 'Đạt cảnh giới Vạn Mộc Trường Sinh')
    ]),
    M('sm_sinh_co', 'sinh_menh_dao', 'Sinh Cơ Linh Điển', 'Hộ Đạo', 'huyen', 'Bí cảnh cổ đại · Cổ Thụ Thần Lâm', 'Truyền Sinh Cơ duy trì nhiều vòng cho đồng đội và tự điều chỉnh theo mức HP.', [
      L(1, { healPct: 4, hpPct: 2 },                 'Sinh Cơ', 'Hồi phục tạo tầng Sinh Cơ kéo dài 2 vòng.', { trigger: 'onHeal', type: 'regen_round', value: 0.03, cap: '1/vòng' }, 'Duy trì Sinh Cơ trên đồng đội'),
      L(2, { healPct: 4, energyPct: 3 },             'Sinh Mạch', 'Truyền Sinh Cơ hỗ trợ thêm Linh lực cho đội.', { trigger: 'onHeal', type: 'energy_refund', value: 6, cap: '1/vòng' }, 'Truyền Sinh Mạch cho đồng đội'),
      L(3, { healPct: 5, defPct: 2 },                'Tam Mạch Sinh Cơ', 'Mở ba hướng: tức thời, duy trì và cứu nguy.', { trigger: 'onHeal', type: 'shield_ally_low', value: 0.06, cap: '1/vòng' }, 'Vận dụng Tam Mạch Sinh Cơ'),
      L(4, { healPct: 6, hpPct: 4 },                 'Sinh Cơ Tự Điều', 'Tự động tối ưu loại hồi phục và thanh tẩy theo HP.', { trigger: 'onHeal', type: 'cleanse_debuff', value: 1, cap: '1/vòng' }, 'Tự điều chỉnh chữa trị'),
      L(5, { healPct: 7, spdPct: 2 },                'Vạn Sinh Quy Mạch', 'Duy trì Sinh Cơ đồng thời trên tối đa 3 đồng đội.', { trigger: 'onRoundStart', type: 'regen_round', value: 0.05, cap: '1/vòng' }, 'Phủ Sinh Cơ toàn đội hình'),
      L(6, { healPct: 9, hpPct: 6, energyPct: 4 },   'Nhất Niệm Sinh Cơ', 'Đại chu kỳ hồi phục nền + thanh lọc + tái tạo Linh Thuẫn.', { trigger: 'onHeal', type: 'ultimate_rule', value: 0.20, cap: '1/trận' }, 'Chứng ngộ Nhất Niệm Sinh Cơ')
    ]),
    M('sm_moc_linh', 'sinh_menh_dao', 'Mộc Linh Sát Kinh', 'Sát Phạt', 'dia', 'Boss đặc biệt · Mộc Yêu Cổ Thụ', 'Gắn Mộc Ấn trói buộc giảm tốc, gây sát thương duy trì và phong tỏa mạng Mộc Linh.', [
      L(1, { atkPct: 2, ctrlPct: 2 },             'Mộc Linh', 'Đánh trúng gắn 1 tầng Mộc Ấn lên kẻ địch.', { trigger: 'onHit', type: 'mark_stack', mark: 'Mộc Ấn', value: 0.04, maxStacks: 3, cap: '1/lượt' }, 'Gắn Mộc Ấn lên mục tiêu'),
      L(2, { atkPct: 3, ctrlPct: 3 },             'Rễ Trói', 'Đủ 2 tầng Mộc Ấn làm giảm Tốc & suy yếu địch.', { trigger: 'onHit', type: 'weak_foe', value: 0.11, cap: '1/vòng' }, 'Trói buộc mục tiêu bằng Rễ Trói'),
      L(3, { atkPct: 3, penPct: 2 },              'Sinh Trưởng', 'Mộc Ấn gây sát thương duy trì mỗi lượt.', { trigger: 'onHit', type: 'dot_burn', value: 0.12, cap: '1/vòng' }, 'Gây sát thương kéo dài bằng Mộc Ấn'),
      L(4, { atkPct: 4, ctrlPct: 4 },             'Cổ Mộc Phong Tỏa', 'Đủ Mộc Ấn khóa cơ động và phá tụ lực địch.', { trigger: 'onHit', type: 'disrupt_charge', value: 0.15, cap: '1/vòng' }, 'Phong tỏa tụ lực bằng Cổ Mộc'),
      L(5, { atkPct: 5, penPct: 4 },              'Vạn Mộc Sát Trận', 'Mộc Ấn liên kết lan sát thương sang kẻ địch kề bên.', { trigger: 'onHit', type: 'splash_dmg', value: 0.18, cap: '1/vòng' }, 'Liên kết Mộc Ấn toàn sân'),
      L(6, { atkPct: 7, ctrlPct: 6, penPct: 4 },  'Mộc Linh Thiên Võng', 'Mạng lưới kết hợp sát thương duy trì, phong tỏa và hút Sinh Nguyên.', { trigger: 'onHit', type: 'detonate_mark', mark: 'Mộc Ấn', value: 0.30, maxStacks: 3, cap: '1/trận' }, 'Triển khai Mộc Linh Thiên Võng')
    ]),
    M('sm_cong_sinh', 'sinh_menh_dao', 'Sinh Mệnh Cộng Sinh Kinh', 'Diễn Sinh', 'dia', 'Sự kiện đặc biệt · Song Sinh Cổ Thụ', 'Liên kết sinh mệnh hai chiều, chia sẻ hồi phục – khiên cho toàn đội.', [
      L(1, { hpPct: 2, healPct: 3 },             'Cộng Sinh', 'Liên kết một đồng đội chia sẻ hiệu quả hồi phục.', { trigger: 'onHeal', type: 'shield_ally_low', value: 0.04, cap: '1/vòng' }, 'Thiết lập liên kết Cộng Sinh'),
      L(2, { hpPct: 3, defPct: 2 },              'Song Mạch', 'Liên kết hai chiều chia sẻ khiên và hồi phục.', { trigger: 'onGuard', type: 'shield_ally_low', value: 0.05, cap: '1/vòng' }, 'Duy trì Song Mạch hai chiều'),
      L(3, { hpPct: 4, healPct: 4 },             'Tam Sinh', 'Liên kết ba người quanh Sinh Mạch chủ.', { trigger: 'onRoundStart', type: 'team_buff', value: 0.08, cap: '1/vòng' }, 'Kết nối Tam Sinh trong trận'),
      L(4, { defPct: 4, healPct: 5 },            'Sinh Mệnh Luân Chuyển', 'Chuyển lượng hồi phục dư sang đồng đội thiếu máu/khiên.', { trigger: 'onHeal', type: 'overheal_shield', value: 0.45, cap: '1/vòng' }, 'Luân chuyển sinh lực dư thừa'),
      L(5, { hpPct: 6, healPct: 6 },             'Vạn Linh Đồng Sinh', 'Liên kết toàn đội tự phân phối hồi phục theo HP hiện tại.', { trigger: 'onRoundStart', type: 'regen_round', value: 0.05, cap: '1/vòng' }, 'Vận hành Vạn Linh Đồng Sinh'),
      L(6, { hpPct: 8, defPct: 5, healPct: 7 },  'Đồng Sinh Vạn Kiếp', 'Mạng lưới chia sẻ Sinh Nguyên & Linh Thuẫn toàn đội (không lây gục ngã).', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.18, cap: '1/trận' }, 'Liên kết ít nhất 2 đồng đội và chuyển hóa hồi dư')
    ]),
    M('sm_quy_nguyen', 'sinh_menh_dao', 'Vạn Linh Quy Nguyên Điển', 'Cực Đạo', 'thien', 'Chứng Đạo Thí Luyện · Sinh Mệnh Cổ Đỉnh', 'Lưu trữ Sinh Nguyên và chuyển hóa linh hoạt giữa Sinh (hồi phục) và Diệt (công kích).', [
      L(1, { hpPct: 3, energyPct: 2 },             'Quy Nguyên', 'Lưu giữ Sinh Nguyên tạo thêm năng lượng chiến đấu.', { trigger: 'onRoundStart', type: 'gain_res', value: 5, cap: '1/vòng' }, 'Tích trữ Sinh Nguyên'),
      L(2, { atkPct: 2, healPct: 3 },              'Sinh Nguyên Chuyển Hóa', 'Chuyển Sinh Nguyên thành Công kích hoặc hồi phục.', { trigger: 'onHit', type: 'stance_shift', value: 0.09, cap: '1/vòng' }, 'Chuyển hóa Sinh Nguyên'),
      L(3, { hpPct: 4, atkPct: 2 },                'Lưỡng Nghi Sinh Diệt', 'Chọn hướng Sinh (hồi máu) hoặc Diệt (gây thương).', { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.11, cap: '1/vòng' }, 'Vận dụng Lưỡng Nghi Sinh Diệt'),
      L(4, { atkPct: 3, hpPct: 4, healPct: 3 },    'Vạn Linh Hợp Nguyên', 'Liên kết tài nguyên sinh mệnh của mọi kỹ năng trong chu kỳ.', { trigger: 'onHit', type: 'energy_refund', value: 7, cap: '1/vòng' }, 'Hợp nhất Vạn Linh Hợp Nguyên'),
      L(5, { atkPct: 4, hpPct: 5, energyPct: 4 },  'Sinh Tử Đồng Nguyên', 'Sau hành động hồi phục hợp lệ kích hoạt đòn công kích phụ.', { trigger: 'onHeal', type: 'followup_strike', value: 0.20, cap: '1/vòng' }, 'Phản công ngay sau khi hồi phục'),
      L(6, { atkPct: 6, hpPct: 7, healPct: 6 },    'Vạn Linh Quy Nguyên', 'Hợp nhất Sinh Nguyên thành 3 dạng Trường Sinh / Sinh Sát / Vạn Linh.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.22, cap: '1/trận' }, 'Chứng đắc Vạn Linh Quy Nguyên')
    ]),

    /* ========================================================================
     * ĐẠO 14 — NHÂN QUẢ ĐẠO (Tự Do · Thiên Cơ Nhân Quả)
     * ====================================================================== */
    M('nq_ban_kinh', 'nhan_qua_dao', 'Nhân Quả Bản Kinh', 'Bản Nguyên', 'hoang', 'Bí cảnh cổ đại · Nhân Quả Đàn', 'Đặt Nhân Quả Ấn, liên kết mục tiêu và thiết lập chuỗi Tiền Nhân – Hậu Quả.', [
      L(1, { spdPct: 2, atkPct: 1 },             'Nhân Quả Ấn', 'Đánh trúng mục tiêu khắc một Nhân Quả Ấn.', { trigger: 'onHit', type: 'mark_stack', mark: 'Nhân Quả Ấn', value: 0.04, maxStacks: 3, cap: '1/lượt' }, 'Khắc Nhân Quả Ấn lên địch'),
      L(2, { atkPct: 2, spdPct: 2 },             'Quả Báo', 'Mục tiêu mang dấu chịu thêm sát thương ở đòn kế tiếp.', { trigger: 'onHit', type: 'bonus_vs_low_hp', value: 0.10, threshold: 0.75, cap: '1/vòng' }, 'Kích hoạt Quả Báo'),
      L(3, { atkPct: 3, ctrlPct: 2 },            'Nhân Quả Liên Kết', 'Hai mục tiêu mang dấu chia sẻ một phần sát thương & suy yếu.', { trigger: 'onHit', type: 'splash_dmg', value: 0.14, cap: '1/vòng' }, 'Liên kết hai mục tiêu bằng Nhân Quả'),
      L(4, { spdPct: 4, atkPct: 3 },             'Tiền Nhân Hậu Quả', 'Khi địch ra đòn đáp trả bằng phản kích có điều kiện (1/vòng).', { trigger: 'onDamaged', type: 'riposte_dmg', value: 0.24, cap: '1/vòng' }, 'Kích hoạt Tiền Nhân Hậu Quả'),
      L(5, { atkPct: 5, spdPct: 4 },             'Thiên Đạo Luân Hồi', 'Tích hợp đa dấu nhân quả có giới hạn kích hoạt rõ ràng.', { trigger: 'onHit', type: 'weak_foe', value: 0.15, cap: '1/vòng' }, 'Vận hành Thiên Đạo Luân Hồi'),
      L(6, { atkPct: 6, spdPct: 5, ctrlPct: 4 }, 'Nhân Quả Tự Thành', 'Tự thiết kế chuỗi điều kiện khởi đầu – hành động trung gian – kết quả cuối.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.20, cap: '1/trận' }, 'Kiến tạo Nhân Quả Tự Thành')
    ]),
    M('nq_duyen_an', 'nhan_qua_dao', 'Duyên Ấn Sát Kinh', 'Sát Phạt', 'huyen', 'Boss đặc biệt · Chấp Nghiệp Sứ', 'Khắc Duyên Ấn, tích Nghiệp Tích qua từng đòn đánh và kết liễu bằng Duyên Diệt.', [
      L(1, { atkPct: 3, critPct: 2 }, 'Duyên Ấn', 'Đòn đánh khắc dấu Duyên Ấn lên mục tiêu.', { trigger: 'onHit', type: 'mark_stack', mark: 'Duyên Ấn', value: 0.04, maxStacks: 3, cap: '1/lượt' }, 'Đánh dấu Duyên Ấn'),
      L(2, { atkPct: 3, penPct: 2 },  'Duyên Sát', 'Đánh mục tiêu đã có Duyên Ấn tăng sát thương xuyên giáp.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.11, cap: '1/vòng' }, 'Khai thác Duyên Sát'),
      L(3, { atkPct: 4, critPct: 3 }, 'Nghiệp Tích', 'Mỗi lần mục tiêu chịu sát thương tăng tích lũy Nghiệp Tích.', { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.12, cap: '1/vòng' }, 'Tích tụ Nghiệp Tích trên Boss'),
      L(4, { atkPct: 5, penPct: 3 },  'Nghiệp Báo', 'Kích hoạt Nghiệp Tích gây thêm sát thương bùng nổ.', { trigger: 'onHit', type: 'followup_strike', value: 0.18, cap: '1/vòng' }, 'Phát động Nghiệp Báo'),
      L(5, { atkPct: 6, critPct: 4 }, 'Duyên Tận', 'Mục tiêu dưới 40% HP chịu thêm 18% sát thương trừng phạt.', { trigger: 'onHit', type: 'bonus_vs_low_hp', value: 0.18, threshold: 0.40, cap: 'cố định' }, 'Trừng phạt mục tiêu dưới 40% HP'),
      L(6, { atkPct: 8, penPct: 5 },  'Duyên Diệt', 'Tung Nhân Quả Trảm tiêu hao Duyên Ấn & Nghiệp Tích kết liễu địch.', { trigger: 'onHit', type: 'detonate_mark', mark: 'Duyên Ấn', value: 0.34, maxStacks: 3, cap: '1/trận' }, 'Tung đòn Duyên Diệt')
    ]),
    M('nq_nghiep_kinh', 'nhan_qua_dao', 'Nghiệp Kính Hộ Thân Kinh', 'Hộ Đạo', 'dia', 'Sự kiện đặc biệt · Cổ Kính Đường', 'Ghi nhận đòn đánh kẻ địch, phản chiếu Nghiệp Phản và phán quyết kẻ lặp chiêu.', [
      L(1, { defPct: 2, hpPct: 2 },             'Nghiệp Kính', 'Ghi nhận đòn đánh nhận vào tạo khiên phản chiếu 4% HP.', { trigger: 'onGuard', type: 'shield_self', value: 0.05, cap: '1/vòng' }, 'Dựng Nghiệp Kính'),
      L(2, { defPct: 3, ctrlPct: 2 },           'Kính Chiếu', 'Kẻ tấn công bị đặt dấu Nghiệp suy yếu công kích.', { trigger: 'onDamaged', type: 'weak_foe', value: 0.10, cap: '1/vòng' }, 'Chiếu dấu Nghiệp lên địch'),
      L(3, { defPct: 4, atkPct: 2 },            'Nghiệp Phản', 'Chuyển một phần sát thương đã nhận thành phản kích (1/vòng).', { trigger: 'onDamaged', type: 'riposte_dmg', value: 0.25, cap: '1/vòng' }, 'Phản đòn bằng Nghiệp Phản'),
      L(4, { defPct: 5, hpPct: 3 },             'Kính Hộ Thế', 'Chuyển dấu Nghiệp sang kẻ đánh đồng đội đang được bảo vệ.', { trigger: 'onRoundStart', type: 'shield_ally_low', value: 0.06, cap: '1/vòng' }, 'Bảo hộ đồng đội bằng Kính Hộ Thế'),
      L(5, { defPct: 5, ctrlPct: 4 },           'Nghiệp Kính Phán Quyết', 'Khi địch lặp hành động đã ghi liền trừng phạt phản kích mạnh.', { trigger: 'onDamaged', type: 'riposte_dmg', value: 0.34, cap: '1/vòng' }, 'Kích hoạt Nghiệp Kính Phán Quyết'),
      L(6, { hpPct: 7, defPct: 6, atkPct: 3 },  'Thiên Nghiệp Kính', 'Hộ trận phản chiếu chọn giữa phản sát thương, giảm ST hoặc thanh tẩy bất lợi.', { trigger: 'onLethal', type: 'survive_lethal', value: 0.16, cap: '1/trận' }, 'Hoàn thiện Thiên Nghiệp Kính')
    ]),
    M('nq_nhan_duyen', 'nhan_qua_dao', 'Nhân Duyên Liên Kết Kinh', 'Diễn Sinh', 'dia', 'Nhiệm vụ đồng hành · Tịch Lam Sử Quan', 'Liên kết đồng đội thành mạng nhân duyên truyền buff, năng lượng và phản ứng.', [
      L(1, { spdPct: 2, energyPct: 2 },              'Duyên Kết', 'Liên kết một đồng đội nhận thêm Linh lực hỗ trợ.', { trigger: 'onRoundStart', type: 'energy_refund', value: 5, cap: '1/vòng' }, 'Kết nối Duyên Kết'),
      L(2, { spdPct: 3, defPct: 2 },                 'Song Duyên', 'Liên kết hai đồng đội truyền hiệu quả phòng hộ.', { trigger: 'onRoundStart', type: 'team_buff', value: 0.07, cap: '1/vòng' }, 'Duy trì Song Duyên'),
      L(3, { spdPct: 3, atkPct: 2 },                 'Tam Duyên', 'Ba mục tiêu liên kết hỗ trợ kích hoạt đòn phụ.', { trigger: 'onHit', type: 'followup_strike', value: 0.15, cap: '1/vòng' }, 'Vận hành Tam Duyên'),
      L(4, { spdPct: 4, energyPct: 4 },              'Duyên Tuyến', 'Đặt điều kiện phản ứng bảo vệ trên mạng liên kết.', { trigger: 'onRoundStart', type: 'shield_ally_low', value: 0.06, cap: '1/vòng' }, 'Đặt điều kiện trên Duyên Tuyến'),
      L(5, { atkPct: 3, spdPct: 5, defPct: 2 },      'Vạn Duyên Đồng Tâm', 'Các liên kết tự chuyển ưu tiên khi tình thế thay đổi.', { trigger: 'onRoundStart', type: 'team_buff', value: 0.12, cap: '1/vòng' }, 'Phát huy Vạn Duyên Đồng Tâm'),
      L(6, { atkPct: 4, spdPct: 6, energyPct: 5 },   'Nhân Duyên Đại Võng', 'Mạng nhân quả toàn đội với tối đa 3 điều kiện phản ứng độc lập.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.20, cap: '1/trận' }, 'Bủa lưới Nhân Duyên Đại Võng')
    ]),
    M('nq_luan_thu', 'nhan_qua_dao', 'Nhân Quả Luân Thư', 'Cực Đạo', 'sieu', 'Chứng Đạo Thí Luyện · Sổ Thiên Mệnh', 'Ghi lại hành động kẻ địch, cài Tiền Quả phản chế và cấu hình Luân Thư cho từng Boss.', [
      L(1, { spdPct: 2, resMax: 5 },               'Luân Thư', 'Ghi lại hành động đáng chú ý của địch tăng tài nguyên.', { trigger: 'onBattleStart', type: 'gain_res', value: 6, cap: '1/trận' }, 'Ghi trang đầu Luân Thư'),
      L(2, { spdPct: 3, atkPct: 2 },               'Quả Thư', 'Dự đoán hiệu ứng tương tự tăng sát thương khắc chế.', { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.11, cap: '1/vòng' }, 'Đọc vị kẻ địch bằng Quả Thư'),
      L(3, { atkPct: 3, ctrlPct: 2 },              'Tiền Quả', 'Đặt phản ứng ngắt nhịp lên hành động tụ lực sắp tới.', { trigger: 'onHit', type: 'disrupt_charge', value: 0.14, cap: '1/vòng' }, 'Cài đặt Tiền Quả trúng đích'),
      L(4, { spdPct: 4, defPct: 2 },               'Luân Hồi Phán Định', 'Địch hành động đúng điều kiện tự kích hoạt phản kích.', { trigger: 'onDamaged', type: 'riposte_dmg', value: 0.28, cap: '1/vòng' }, 'Kích hoạt Luân Hồi Phán Định'),
      L(5, { atkPct: 4, spdPct: 4, ctrlPct: 3 },   'Thiên Cơ Luân Thư', 'Lưu nhiều quan hệ nhân quả vận hành theo thứ tự ưu tiên.', { trigger: 'onHit', type: 'weak_foe', value: 0.16, cap: '1/vòng' }, 'Hoàn thiện Thiên Cơ Luân Thư'),
      L(6, { atkPct: 6, spdPct: 5, resMax: 15 },   'Nhân Quả Vô Cực', 'Bản Luân Thư tối thượng tùy biến điều kiện – liên kết – phản ứng cho từng Boss.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.24, cap: '1/trận' }, 'Chứng đắc Nhân Quả Vô Cực')
    ]),

    /* ========================================================================
     * ĐẠO 15 — LÔI ĐẠO (Tự Do · Cửu Tiêu Lôi Tôn)
     * ====================================================================== */
    M('ld_cuu_tieu', 'loi_dao', 'Cửu Tiêu Lôi Kinh', 'Bản Nguyên', 'hoang', 'Cửa hàng bí mật · Lôi Trì Bí Khố', 'Tích Lôi Nguyên, khắc Lôi Ấn kích nổ Lôi Bạo lan truyền giữa các mục tiêu.', [
      L(1, { atkPct: 3, resMax: 10 },              'Lôi Nguyên Sơ Khai', 'Đòn đánh tích lũy Lôi Nguyên & Linh lực.', { trigger: 'onHit', type: 'gain_res', value: 5, cap: '1/lượt' }, 'Tích tụ Lôi Nguyên'),
      L(2, { atkPct: 3, spdPct: 2 },               'Lôi Ấn', 'Kẻ địch trúng đòn nhận 1 tầng Lôi Ấn (tối đa 3).', { trigger: 'onHit', type: 'mark_stack', mark: 'Lôi Ấn', value: 0.04, maxStacks: 3, cap: '1/lượt' }, 'Gắn đủ 3 tầng Lôi Ấn'),
      L(3, { atkPct: 4, critPct: 2 },              'Lôi Bạo', 'Đủ 3 Lôi Ấn kích hoạt sát thương Lôi Bạo bổ sung.', { trigger: 'onHit', type: 'detonate_mark', mark: 'Lôi Ấn', value: 0.24, maxStacks: 3, cap: '1/vòng' }, 'Kích nổ Lôi Bạo'),
      L(4, { atkPct: 5, spdPct: 3 },               'Cửu Tiêu Dẫn Lôi', 'Lôi Bạo lan điện sang mục tiêu lân cận.', { trigger: 'onHit', type: 'splash_dmg', value: 0.17, cap: '1/vòng' }, 'Dẫn lôi lan nhiều kẻ địch'),
      L(5, { atkPct: 6, resMax: 15 },              'Thiên Lôi Tương Sinh', 'Liên kết Lôi Ấn nhiều mục tiêu hồi lại Lôi Nguyên.', { trigger: 'onHit', type: 'energy_refund', value: 8, cap: '1/vòng' }, 'Liên kết Thiên Lôi Tương Sinh'),
      L(6, { atkPct: 8, spdPct: 4, critPct: 4 },   'Cửu Tiêu Lôi Tôn', 'Chu kỳ Tích Lôi – Dẫn Lôi – Bộc Phát với quy luật Lôi Nguyên riêng.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.22, cap: '1/trận' }, 'Chứng ngộ Cửu Tiêu Lôi Tôn')
    ]),
    M('ld_loi_dong', 'loi_dao', 'Lôi Động Thân Pháp', 'Diễn Sinh', 'huyen', 'Sự kiện đặc biệt · Lôi Đình Cổ Trụ', 'Tốc chiến siêu nhanh, tích Lôi Bộ, để lại Lôi Ảnh đánh tiếp ứng lượt sau.', [
      L(1, { spdPct: 4, dodgePct: 1 },            'Lôi Động', 'Hành động đầu trận nhận tầng Lôi Bộ tăng tốc.', { trigger: 'onBattleStart', type: 'gain_res', value: 6, cap: '1/trận' }, 'Khởi động Lôi Động'),
      L(2, { spdPct: 4, atkPct: 1 },              'Lôi Bộ', 'Lôi Bộ cường hóa sát thương đòn đánh tốc độ kế tiếp.', { trigger: 'onHit', type: 'bonus_vs_unmarked', value: 0.10, cap: '1/vòng' }, 'Dùng Lôi Bộ đột kích'),
      L(3, { spdPct: 5, dodgePct: 2 },            'Lôi Ảnh', 'Sau khi ra chiêu để lại Lôi Ảnh đánh phụ (1/vòng).', { trigger: 'onHit', type: 'followup_strike', value: 0.15, cap: '1/vòng' }, 'Tạo Lôi Ảnh hỗ trợ'),
      L(4, { spdPct: 6, atkPct: 2 },              'Lôi Đình Liên Bộ', 'Duy trì nhiều tầng Lôi Bộ khuếch đại nối tiếp.', { trigger: 'onDamaged', type: 'dodge_phase', value: 0.13, cap: '1/vòng' }, 'Duy trì Lôi Đình Liên Bộ'),
      L(5, { spdPct: 7, dodgePct: 3 },            'Nhất Tức Lôi Động', 'Đủ Lôi Bộ ưu tiên tung đòn tốc chiến xuyên giáp.', { trigger: 'onHit', type: 'followup_strike', value: 0.22, cap: '1/vòng' }, 'Đột kích Nhất Tức Lôi Động'),
      L(6, { spdPct: 9, dodgePct: 4, atkPct: 3 }, 'Lôi Đình Vô Cực', 'Ba trạng thái Tích Lôi – Tốc Lôi – Ảnh Lôi biến hóa nhịp đánh.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.20, cap: '1/trận' }, 'Đạt Lôi Đình Vô Cực')
    ]),
    M('ld_pha_ta', 'loi_dao', 'Thiên Lôi Phá Tà Kinh', 'Sát Phạt', 'dia', 'Boss đặc biệt · Cửu Thiên Lôi Trì', 'Khắc chế địch có khiên/buff, ngắt tụ lực bằng Lôi Phạt và Thiên Lôi Chính Phạt.', [
      L(1, { atkPct: 3, penPct: 2 },              'Thiên Lôi', 'Kỹ năng đánh trúng đặt dấu Lôi Ấn.', { trigger: 'onHit', type: 'mark_stack', mark: 'Lôi Ấn', value: 0.04, maxStacks: 3, cap: '1/lượt' }, 'Gắn Thiên Lôi lên mục tiêu'),
      L(2, { atkPct: 3, critPct: 2 },             'Phá Tà', 'Đòn lôi gây thêm sát thương lên mục tiêu có khiên hoặc buff.', { trigger: 'onHit', type: 'bonus_vs_shield', value: 0.14, cap: 'cố định' }, 'Phá khiên địch bằng Phá Tà'),
      L(3, { atkPct: 4, ctrlPct: 2 },             'Lôi Phạt', 'Đủ Lôi Ấn làm gián đoạn hành động đang tụ lực.', { trigger: 'onHit', type: 'disrupt_charge', value: 0.16, cap: '1/vòng' }, 'Ngắt tụ lực bằng Lôi Phạt'),
      L(4, { atkPct: 5, penPct: 4 },              'Thiên Phạt', 'Lôi Bạo phá khiên và làm suy yếu hiệu ứng tăng cường địch.', { trigger: 'onHit', type: 'weak_foe', value: 0.15, cap: '1/vòng' }, 'Giáng Thiên Phạt phá buff Boss'),
      L(5, { atkPct: 6, critPct: 4 },             'Cửu Tiêu Phá Pháp', 'Địch trúng nhiều lần lôi pháp chịu thêm sát thương bùng phát.', { trigger: 'onHit', type: 'bonus_vs_low_hp', value: 0.18, threshold: 0.45, cap: '1/vòng' }, 'Áp chế bằng Cửu Tiêu Phá Pháp'),
      L(6, { atkPct: 8, penPct: 6, ctrlPct: 3 },  'Thiên Lôi Chính Phạt', 'Tập hợp Lôi Ấn tung chuỗi công kích phá giáp – phá khiên – ngắt tụ lực.', { trigger: 'onHit', type: 'detonate_mark', mark: 'Lôi Ấn', value: 0.34, maxStacks: 3, cap: '1/trận' }, 'Tung Thiên Lôi Chính Phạt')
    ]),
    M('ld_loi_vong', 'loi_dao', 'Lôi Võng Hộ Thể Kinh', 'Hộ Đạo', 'dia', 'Bí cảnh cổ đại · Lôi Quang Tế Đàn', 'Khiên Điện Mạc giảm sát thương, Lôi Phản khi vỡ khiên và mạng điện hộ toàn đội.', [
      L(1, { defPct: 2, spdPct: 2 },             'Lôi Võng', 'Khi Phòng Thủ dựng lớp lôi hộ 5% HP.', { trigger: 'onGuard', type: 'shield_self', value: 0.05, cap: '1/vòng' }, 'Dựng lớp Lôi Võng'),
      L(2, { defPct: 3, hpPct: 2 },              'Điện Mạc', 'Khiên lôi giảm sát thương đòn đánh nhận vào.', { trigger: 'onDamaged', type: 'shield_self', value: 0.04, cap: '1/vòng' }, 'Hấp thụ đòn bằng Điện Mạc'),
      L(3, { defPct: 4, atkPct: 2 },             'Lôi Phản', 'Khiên chịu đòn liền phát động lôi phản kích.', { trigger: 'onDamaged', type: 'riposte_dmg', value: 0.26, cap: '1/vòng' }, 'Phản chấn kẻ đánh bằng Lôi Phản'),
      L(4, { defPct: 5, ctrlPct: 3 },            'Lôi Võng Liên Kết', 'Chia sẻ lớp khiên lôi cho đồng đội yếu máu.', { trigger: 'onGuard', type: 'shield_ally_low', value: 0.06, cap: '1/vòng' }, 'Liên kết Lôi Võng bảo vệ đội'),
      L(5, { hpPct: 5, defPct: 5 },              'Vạn Lôi Hộ Trận', 'Chuyển đổi linh hoạt giữa hộ thân và hộ đội.', { trigger: 'onRoundStart', type: 'shield_ally_low', value: 0.06, cap: '1/vòng' }, 'Vận hành Vạn Lôi Hộ Trận'),
      L(6, { hpPct: 7, defPct: 7, ctrlPct: 4 },  'Lôi Võng Thiên Địa', 'Mạng điện lôi bao quanh toàn đội vừa giảm ST, phản kích vừa tích Lôi Nguyên.', { trigger: 'onDamaged', type: 'riposte_dmg', value: 0.34, cap: '1/vòng' }, 'Khai mở Lôi Võng Thiên Địa')
    ]),
    M('ld_van_loi', 'loi_dao', 'Vạn Lôi Quy Tông Điển', 'Cực Đạo', 'sieu', 'Chứng Đạo Thí Luyện · Cửu Tiêu Lôi Bi', 'Hợp nhất Lôi Sát – Lôi Hộ – Lôi Tốc thành Đại Lôi Phổ tuần hoàn.', [
      L(1, { atkPct: 2, spdPct: 2 },               'Vạn Lôi', 'Lưu loại lôi pháp vừa dùng tăng tài nguyên.', { trigger: 'onHit', type: 'gain_res', value: 6, cap: '1/vòng' }, 'Ghi nhận nhịp Vạn Lôi'),
      L(2, { atkPct: 3, resMax: 5 },               'Lôi Phổ', 'Lưu hai loại phản ứng lôi phối hợp.', { trigger: 'onHit', type: 'stance_shift', value: 0.10, cap: '1/vòng' }, 'Xây dựng cuốn Lôi Phổ'),
      L(3, { atkPct: 4, critPct: 3 },              'Lôi Phổ Hợp Nhất', 'Ghép hai phản ứng lôi thành chuỗi sát thương lan.', { trigger: 'onHit', type: 'splash_dmg', value: 0.18, cap: '1/vòng' }, 'Hợp nhất Lôi Phổ'),
      L(4, { atkPct: 4, spdPct: 3 },               'Vạn Lôi Luân Chuyển', 'Đổi giữa Lôi Sát, Lôi Hộ và Lôi Tốc.', { trigger: 'onRoundStart', type: 'team_buff', value: 0.09, cap: '1/vòng' }, 'Luân chuyển đủ ba hình thái Lôi'),
      L(5, { atkPct: 5, spdPct: 4, resMax: 10 },   'Cửu Tiêu Hợp Đạo', 'Kết nối ba hình thái thành chu kỳ hồi năng lượng liên tục.', { trigger: 'onHit', type: 'energy_refund', value: 9, cap: '1/vòng' }, 'Đạt Cửu Tiêu Hợp Đạo'),
      L(6, { atkPct: 8, spdPct: 5, critPct: 4 },   'Vạn Lôi Quy Tông', 'Đại Lôi Phổ tự xây gồm Tích Lôi – Dẫn Lôi – Phản Ứng – Kết Thúc.', { trigger: 'onBattleStart', type: 'ultimate_rule', value: 0.24, cap: '1/trận' }, 'Kiến tạo Đại Lôi Phổ Vạn Lôi Quy Tông')
    ])
  ];

  /* --------------------------------------------------------------------------
   * V25: Thiên Thời Sinh Tử (7 Hồi), 3 Phương Thức Tu Luyện & Điều Kiện Đột Phá Riêng Cho 75 Công Pháp
   * ------------------------------------------------------------------------*/
  const TIME_CRISES = Object.freeze([
    Object.freeze({
      chapter: 0,
      roman: 'Hồi I',
      place: 'Thanh Khâu Cổ Lâm',
      maxDays: 10,
      keyCharacter: 'Lục Nương · Thôn Thanh Khâu',
      companionId: null,
      crisisTitle: 'Tiếng Chuông Khai Mạch ăn mòn ký ức thôn Thanh Khâu',
      warningText: 'Sương mù Thanh Khâu đang khép lại — chỉ còn rất ít ngày trước khi Lục Nương mất sạch ký ức gốc!',
      delayedPenalty: 'Lục Nương bị ảnh hưởng bởi tiếng chuông, một phần manh mối cổ mờ nhạt và yêu thú Hồi I trở nên hung hãn hơn (+10% Công).',
      expiredText: 'Bạn bế quan quá lâu! Sương cổ đã nuốt chửng quán trà Thanh Khâu — Lục Nương quên sạch tên mình, manh mối khởi nguồn đứt gãy vĩnh viễn.',
      relicManualId: 'sm_thanh_moc',
      fatalOnExpire: false
    }),
    Object.freeze({
      chapter: 1,
      roman: 'Hồi II',
      place: 'Hàn Uyên Băng Cốc',
      maxDays: 11,
      keyCharacter: 'Liễu Nguyệt (Y Tu)',
      companionId: 'Liễu Nguyệt',
      crisisTitle: 'Băng Ấn Hàn Uyên đang đóng băng Liễu Nguyệt',
      warningText: 'Liễu Nguyệt sắp kiệt linh lực giữa Hàn Uyên Băng Cốc — nếu bế quan trễ thêm, cô sẽ bị đóng băng vĩnh viễn!',
      delayedPenalty: 'Liễu Nguyệt trọng thương do hàn độc ăn sâu, vào trận yếu hơn và Boss Băng Cốc tăng 12% sát thương.',
      expiredText: 'BẠN ĐÃ ĐẾN QUÁ MUỘN! Liễu Nguyệt đã kiệt sức và bị Hàn Uyên đóng băng vĩnh viễn. Bạn chỉ còn nhặt được chiếc Bình Hồi Âm nứt cùng tàn quyển của cô — vĩnh viễn mất đồng hành Y Tu trong hành trình này.',
      relicManualId: 'tn_nguyet_anh',
      fatalOnExpire: false
    }),
    Object.freeze({
      chapter: 2,
      roman: 'Hồi III',
      place: 'Xích Viêm Hỏa Vực',
      maxDays: 11,
      keyCharacter: 'Diệm Linh (Pháp Tu)',
      companionId: 'Diệm Linh',
      crisisTitle: 'Tâm Lô Xích Viêm sắp quá tải bộc phát',
      warningText: 'Áp suất Tâm Lô tại Xích Viêm Hỏa Vực đã chạm ngưỡng đỏ — Diệm Linh không thể cầm cự thêm lâu!',
      delayedPenalty: 'Hỏa Vực bùng phát dư chấn, toàn đội chịu áp lực Hỏa Kiếp và Boss tăng 12% Công.',
      expiredText: 'BẠN ĐÃ ĐẾN QUÁ MUỘN! Tâm Lô Xích Viêm đã nổ tung trước khi bạn kịp tới — Diệm Linh tan đạo giữa biển lửa, chỉ còn lại tàn quyển Phần Thiên rơi trong tro tàn.',
      relicManualId: 'xv_phan_thien',
      fatalOnExpire: false
    }),
    Object.freeze({
      chapter: 3,
      roman: 'Hồi IV',
      place: 'Vạn Cốt Hoang Nguyên',
      maxDays: 12,
      keyCharacter: 'Thạch Cương (Thể Tu)',
      companionId: 'Thạch Cương',
      crisisTitle: 'Thạch Cương đơn độc tử thủ cổng Hoang Nguyên',
      warningText: 'Đàn yêu thú Vạn Cốt đang vây chặt cổng thành — Thạch Cương sắp gục ngã nếu bạn tiếp tục trì hoãn!',
      delayedPenalty: 'Phòng tuyến Hoang Nguyên rạn vỡ, Thạch Cương trọng thương và yêu thú tinh anh dày đặc hơn.',
      expiredText: 'BẠN ĐÃ ĐẾN QUÁ MUỘN! Thạch Cương đã tử thủ đến hơi thở cuối cùng tại cổng Vạn Cốt Hoang Nguyên. Chỉ còn bia đá khắc công pháp Hộ Thể đứng sừng sững giữa đống đổ nát.',
      relicManualId: 'tr_bat_dong',
      fatalOnExpire: false
    }),
    Object.freeze({
      chapter: 4,
      roman: 'Hồi V',
      place: 'U Minh Huyết Hải',
      maxDays: 12,
      keyCharacter: 'Tịch Lam · Sử Quan Trong Chuông',
      companionId: null,
      crisisTitle: 'Huyết Hải đang xóa sạch trang sử Mảnh Hồi Âm',
      warningText: 'Huyết Triều U Minh dâng cao — hồ sơ chân tướng của Tịch Lam sắp bị nuốt chửng hoàn toàn!',
      delayedPenalty: 'Một nửa chứng cứ bị Huyết Hải ăn mòn, khiến cuộc phán xét cuối cùng khắc nghiệt hơn.',
      expiredText: 'BẠN ĐÃ ĐẾN QUÁ MUỘN! Huyết Hải đã nuốt trọn Sử Ký Hồi Âm của Tịch Lam — cánh cửa tới kết cục Phản Danh Cải Mệnh đã vĩnh viễn khép lại.',
      relicManualId: 'nq_ban_kinh',
      fatalOnExpire: false
    }),
    Object.freeze({
      chapter: 5,
      roman: 'Hồi VI',
      place: 'Cửu Thiên Lôi Trì',
      maxDays: 12,
      keyCharacter: 'Tạ Vân Chi (Trận Tu)',
      companionId: 'Tạ Vân Chi',
      crisisTitle: 'Thiên Khắc đang cướp Cửu Cung Thiên Đồ của Tạ Vân Chi',
      warningText: 'Lôi Trì cuộn trào — Tạ Vân Chi không thể giữ Cửu Cung Thiên Đồ thêm nhiều ngày nữa!',
      delayedPenalty: 'Thiên Đồ rạn nứt khiến Boss Lôi Trì nắm lợi thế tiên cơ.',
      expiredText: 'BẠN ĐÃ ĐẾN QUÁ MUỘN! Cửu Cung Thiên Đồ đã vỡ nát dưới lôi kiếp — Tạ Vân Chi bị cuốn vào khe nứt hư không, chỉ để lại mảnh Trận Đồ cổ. Nhánh Kết Cục Tốt đã bị khóa vĩnh viễn.',
      relicManualId: 'cc_ho_tran',
      fatalOnExpire: false
    }),
    Object.freeze({
      chapter: 6,
      roman: 'Hồi VII',
      place: 'Táng Tiên Cấm Địa',
      maxDays: 10,
      keyCharacter: 'Thiên Danh Đại Trận · Mốc Sinh Tử Cuối Cùng',
      companionId: null,
      crisisTitle: 'Đại Trận Vạn Giới Tịch Danh sắp khép kín vĩnh viễn',
      warningText: 'NGUY CẤP TỐI ĐA! Thiên Danh Đại Trận sắp hoàn tất nghi thức xóa tên toàn cõi — lố hạn sẽ thất bại ngay lập tức!',
      delayedPenalty: 'Áp lực Đại Trận đè nặng khiến Thiên Khắc bước vào trạng thái cực thịnh.',
      expiredText: 'THỜI KHẮC ĐÃ QUA! Bạn bế quan quá hạn ngay trước cửa Táng Tiên Cấm Địa. Thiên Danh Đại Trận đã khép kín, xóa sạch mọi danh tính nhân gian — hành trình kết thúc trong Kết Cục Xấu: Kẻ Đến Sau Tro Tàn.',
      relicManualId: null,
      fatalOnExpire: true
    })
  ]);

  const CULTIVATION_METHODS = Object.freeze([
    Object.freeze({
      id: 'meditate',
      icon: '🧘',
      name: 'Tĩnh Tâm Bế Quan',
      tag: 'An toàn · Tốn thời gian',
      goldCost: 20,
      matCost: 0,
      daysCost: 2,
      enlGain: 75,
      mastGain: 75,
      healPct: 0.20,
      heartDemonAdd: 0,
      desc: 'Ít tốn Linh thạch, hồi 20% Sinh lực và tăng mạnh Lĩnh ngộ/Vận hành, nhưng tiêu tốn 2 Ngày trên đồng hồ Thiên Thời.'
    }),
    Object.freeze({
      id: 'spirit_burn',
      icon: '💎',
      name: 'Đốt Linh Thạch · Tụ Linh Trận',
      tag: 'Tốn tài nguyên · Tiết kiệm ngày',
      goldCost: 55,
      matCost: 2,
      daysCost: 1,
      enlGain: 90,
      mastGain: 90,
      healPct: 0.10,
      heartDemonAdd: 0,
      desc: 'Đốt lượng lớn Linh thạch & Vật liệu để rút ngắn bế quan chỉ còn 1 Ngày (0 Ngày nếu Phụ tu Thời Gian Đạo cấp 3+).'
    }),
    Object.freeze({
      id: 'blood_insight',
      icon: '🔥',
      name: 'Cưỡng Ép Lĩnh Ngộ',
      tag: '0 Ngày · Rủi ro Tâm Ma',
      goldCost: 15,
      matCost: 0,
      daysCost: 0,
      enlGain: 65,
      mastGain: 65,
      healPct: 0,
      heartDemonAdd: 2,
      desc: 'Không tốn bất kỳ Ngày nào để kịp chạy đua cứu người, nhưng chịu Tâm Ma Phản Phệ (-15% HP & -15% Thủ trong 2 trận tới).'
    })
  ]);

  const BREAKTHROUGH_METRICS = Object.freeze({
    hits_weakness:      { id: 'hits_weakness',      icon: '🎯', label: 'Đánh trúng sơ hở / khắc chế',       how: 'Tung đòn khắc hệ hoặc đánh mục tiêu đang suy yếu/lộ sơ hở trong chiến đấu.' },
    shield_breaks:      { id: 'shield_breaks',      icon: '💥', label: 'Phá khiên / ngắt tụ lực địch',      how: 'Tấn công kẻ địch đang có Linh Thuẫn, đang tụ lực hoặc đánh phá thế.' },
    guard_absorbs:      { id: 'guard_absorbs',      icon: '🛡', label: 'Hộ Thể đỡ đòn / giữ Linh Thuẫn',   how: 'Chủ động dùng Phòng Thủ hoặc chịu sát thương khi đang có Linh Thuẫn.' },
    heals_done:         { id: 'heals_done',         icon: '💚', label: 'Chữa trị / chuyển hồi dư thành khiên', how: 'Dùng kỹ năng hồi phục, hồi máu bản thân hoặc kích hoạt hồi phục vòng.' },
    marks_applied:      { id: 'marks_applied',      icon: '✦',  label: 'Khắc dấu ấn Đạo pháp lên địch',     how: 'Đính dấu ấn đặc trưng (Kiếm Thương, Hỏa Ấn, Lôi Ấn, Không Ngân, Mộc Ấn...) trong trận.' },
    crits_or_bursts:    { id: 'crits_or_bursts',    icon: '⚡', label: 'Đòn chí mạng / kích nổ sát thương', how: 'Gây đòn chí mạng hoặc tung Tuyệt kỹ / Hợp Kích bùng nổ sát thương.' },
    low_hp_actions:     { id: 'low_hp_actions',     icon: '🩸', label: 'Chiến đấu ở ngưỡng sinh tử',        how: 'Ra đòn hoặc sống sót khi HP nhân vật dưới 60% (lấy tử địa cầu sinh).' },
    skills_chained:     { id: 'skills_chained',     icon: '⚔',  label: 'Thi triển kỹ năng / liên kích',     how: 'Dùng Kỹ năng, Tuyệt kỹ hoặc kích hoạt đòn truy kích nối tiếp trong trận.' },
    ripostes_triggered: { id: 'ripostes_triggered', icon: '↩',  label: 'Phản kích / phản chấn kẻ tấn công', how: 'Đỡ đòn phản kích hoặc kích hoạt nội tại phản chấn khi bị địch đánh.' },
    tactics_used:       { id: 'tactics_used',       icon: '🧭', label: 'Vận dụng Đạo Lệnh / Trận pháp',     how: 'Dùng Đạo Lệnh Chiến Thuật hoặc kích hoạt buff Trận pháp trong giao chiến.' },
    elemental_burns:    { id: 'elemental_burns',    icon: '🔥', label: 'Phản ứng Ngũ Hành / Thiêu Đốt',     how: 'Gây phản ứng Ngũ Hành, Thiêu Đốt hoặc sát thương lan đa mục tiêu.' },
    elites_slain:       { id: 'elites_slain',       icon: '👑', label: 'Hạ gục Yêu Tướng / Thủ Lĩnh',       how: 'Chiến thắng trận đấu có Yêu Tướng tinh anh hoặc Thủ Lĩnh tầng.' },
    max_energy_turns:   { id: 'max_energy_turns',   icon: '🌀', label: 'Tụ linh viên mãn (Linh lực ≥ 80)',  how: 'Đạt ngưỡng Linh lực ≥ 80 hoặc tung Tuyệt kỹ trong chiến đấu.' },
    resonance_triggers: { id: 'resonance_triggers', icon: '◈',  label: 'Kích hoạt Đạo Cộng Minh / Hợp Đạo', how: 'Kích hoạt hiệu ứng Đạo Phụ Cộng Minh hoặc Hợp Kích đội hình trong thực chiến.' }
  });

  function metricFromFx(fx, role, daoId, rankIndex) {
    const t = fx?.type || '';
    const trig = fx?.trigger || '';
    if (t === 'bonus_vs_shield' || t === 'disrupt_charge') return 'shield_breaks';
    if (t === 'mark_stack') return 'marks_applied';
    if (t === 'detonate_mark' || t === 'bonus_vs_low_hp') return 'crits_or_bursts';
    if (t === 'shield_self' || t === 'shield_ally_low' || t === 'dodge_phase') return 'guard_absorbs';
    if (t === 'riposte_dmg') return 'ripostes_triggered';
    if (t === 'survive_lethal' || t === 'stance_shift') return 'low_hp_actions';
    if (t === 'regen_round' || t === 'overheal_shield' || t === 'cleanse_debuff') return 'heals_done';
    if (t === 'dot_burn' || t === 'splash_dmg') return 'elemental_burns';
    if (t === 'team_buff' || t === 'weak_foe') return 'tactics_used';
    if (t === 'followup_strike') return 'skills_chained';
    if (t === 'energy_refund' || t === 'gain_res') {
      if (trig === 'onHeal' || daoId === 'thuy_nguyet_y' || daoId === 'sinh_menh_dao') return 'heals_done';
      if (trig === 'onGuard' || trig === 'onDamaged' || daoId === 'tran_nhac_the' || daoId === 'the_dao' || role === 'Hộ Đạo') return 'guard_absorbs';
      if (daoId === 'xich_viem_phap' || daoId === 'loi_dao') return 'elemental_burns';
      if (daoId === 'cuu_cung_tran' || daoId === 'tran_dao') return 'tactics_used';
      if (daoId === 'phap_dao' || daoId === 'thoi_gian_dao') return 'max_energy_turns';
      if (daoId === 'can_chien_dao') return 'skills_chained';
      if (daoId === 'hu_khong_dao' || daoId === 'nhan_qua_dao') return 'marks_applied';
      return rankIndex >= 3 ? 'max_energy_turns' : 'hits_weakness';
    }
    if (t === 'ultimate_rule') {
      if (role === 'Cực Đạo') return 'resonance_triggers';
      if (role === 'Sát Phạt') return 'elites_slain';
      if (role === 'Hộ Đạo') return 'guard_absorbs';
      return 'elites_slain';
    }
    if (role === 'Sát Phạt') return 'crits_or_bursts';
    if (role === 'Hộ Đạo') return 'guard_absorbs';
    if (role === 'Diễn Sinh') return 'skills_chained';
    if (role === 'Cực Đạo') return 'resonance_triggers';
    return 'hits_weakness';
  }

  // Ensure every single manual has 5 varied, non-monotonous breakthrough rules for ranks 2..6
  const FALLBACK_BY_ROLE = {
    'Bản Nguyên': ['hits_weakness', 'skills_chained', 'max_energy_turns', 'elites_slain', 'resonance_triggers'],
    'Sát Phạt':   ['shield_breaks', 'crits_or_bursts', 'marks_applied', 'elites_slain', 'crits_or_bursts'],
    'Hộ Đạo':     ['guard_absorbs', 'ripostes_triggered', 'heals_done', 'low_hp_actions', 'guard_absorbs'],
    'Diễn Sinh':  ['skills_chained', 'elemental_burns', 'tactics_used', 'marks_applied', 'resonance_triggers'],
    'Cực Đạo':    ['marks_applied', 'max_energy_turns', 'resonance_triggers', 'elites_slain', 'resonance_triggers']
  };

  const TARGET_BY_RANK = { 2: 2, 3: 4, 4: 6, 5: 8, 6: 10 };
  const DAYS_BY_RANK   = { 2: 1, 3: 2, 4: 2, 5: 3, 6: 3 };
  const GOLD_BY_RANK   = { 2: 30, 3: 55, 4: 90, 5: 135, 6: 190 };
  const MAT_BY_RANK    = { 2: 0, 3: 1, 4: 2, 5: 4, 6: 6 };

  const BREAKTHROUGH_RULES_BY_MANUAL = Object.create(null);
  for (const m of MANUALS) {
    const seq = Object.create(null);
    let prevMetric = null;
    const roleFallbacks = FALLBACK_BY_ROLE[m.role] || FALLBACK_BY_ROLE['Bản Nguyên'];
    for (let nextRank = 2; nextRank <= 6; nextRank++) {
      const lv = m.levels[nextRank - 1];
      let metric = metricFromFx(lv.fx, m.role, m.daoId, nextRank - 1);
      // Avoid identical consecutive metrics on the same manual so each breakthrough feels fresh!
      if (metric === prevMetric) {
        metric = roleFallbacks[(nextRank - 2) % roleFallbacks.length];
        if (metric === prevMetric) metric = roleFallbacks[(nextRank - 1) % roleFallbacks.length];
      }
      prevMetric = metric;
      const meta = BREAKTHROUGH_METRICS[metric] || BREAKTHROUGH_METRICS.hits_weakness;
      const scaleTarget = metric === 'elites_slain' ? Math.max(1, Math.ceil((nextRank - 1) / 2))
        : metric === 'low_hp_actions' || metric === 'tactics_used' ? Math.max(1, nextRank - 1)
        : TARGET_BY_RANK[nextRank];
      const qBonus = m.quality === 'sieu' ? 1.25 : m.quality === 'thien' ? 1.15 : 1.0;
      seq[nextRank] = Object.freeze({
        nextRank,
        metric,
        metricIcon: meta.icon,
        metricLabel: meta.label,
        metricHow: meta.how,
        target: scaleTarget,
        daysCost: DAYS_BY_RANK[nextRank],
        goldCost: Math.round(GOLD_BY_RANK[nextRank] * qBonus),
        matCost: MAT_BY_RANK[nextRank],
        conditionTitle: lv.trialCondition,
        passiveUnlock: lv.passiveName
      });
    }
    BREAKTHROUGH_RULES_BY_MANUAL[m.id] = Object.freeze(seq);
  }

  // Build fast immutable lookup maps
  const DAO_BY_ID = Object.create(null);
  const ROOT_DAO_BY_HERO = Object.create(null);
  for (const d of DAOS) {
    DAO_BY_ID[d.id] = Object.freeze(d);
    if (d.kind === 'root' && d.owner) ROOT_DAO_BY_HERO[d.owner] = d.id;
  }

  const MANUAL_BY_ID = Object.create(null);
  const MANUALS_BY_DAO = Object.create(null);
  for (const m of MANUALS) {
    MANUAL_BY_ID[m.id] = m;
    if (!MANUALS_BY_DAO[m.daoId]) MANUALS_BY_DAO[m.daoId] = [];
    MANUALS_BY_DAO[m.daoId].push(m);
  }
  for (const k of Object.keys(MANUALS_BY_DAO)) Object.freeze(MANUALS_BY_DAO[k]);

  const RESONANCE_BY_PAIR = Object.create(null);
  for (const r of RESONANCES) {
    RESONANCE_BY_PAIR[r.rootDaoId + '__' + r.subDaoId] = r;
  }

  global.HHL_DAOTANG_DATA = Object.freeze({
    VERSION: 25,
    RANKS,
    MAX_SUB_DAO_RANK,
    QUALITIES,
    STAT_CAPS,
    EQUIP_RULES,
    RESONANCE_TIERS,
    TIME_CRISES,
    CULTIVATION_METHODS,
    BREAKTHROUGH_METRICS,
    BREAKTHROUGH_RULES_BY_MANUAL: Object.freeze(BREAKTHROUGH_RULES_BY_MANUAL),
    DAOS,
    DAO_BY_ID,
    ROOT_DAO_BY_HERO,
    MANUALS: Object.freeze(MANUALS),
    MANUAL_BY_ID,
    MANUALS_BY_DAO: Object.freeze(MANUALS_BY_DAO),
    RESONANCES,
    RESONANCE_BY_PAIR,
    PARTY_SYNERGIES,
    getRankInfo(rank) {
      return RANKS[Math.max(0, Math.min(RANKS.length - 1, (Number(rank) || 1) - 1))];
    },
    getResonance(rootDaoId, subDaoId) {
      return RESONANCE_BY_PAIR[rootDaoId + '__' + subDaoId] || null;
    },
    getCrisisForChapter(chapterIdx) {
      return TIME_CRISES[Math.max(0, Math.min(TIME_CRISES.length - 1, Number(chapterIdx) || 0))];
    },
    getBreakthroughRule(manualId, nextRank) {
      return BREAKTHROUGH_RULES_BY_MANUAL[manualId]?.[nextRank] || null;
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

