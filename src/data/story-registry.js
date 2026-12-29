/* Hồng Hoang Lộ — Unified Story & Asset Registry (Single Source of Truth)
   Consolidates chapter metadata, world endings, boss battle sprites, and
   custom SVG asset paths shared by thien-danh-v16, thien-danh-expanded,
   presentation-v21, and hhl-memories-v23. */
(function (global) {
  'use strict';

  const CHAPTERS = Object.freeze([
    Object.freeze({ index: 0, roman: 'Hồi I',   place: 'Thanh Khâu Cổ Lâm',     terrain: 'forest', bg: 'assets/bg/biome-forest.webp', bossSprite: 'assets/sprites/boss-moc-yeu.webp',   companion: 'Hàn Phong',   fragment: 'Mảnh Khai Danh' }),
    Object.freeze({ index: 1, roman: 'Hồi II',  place: 'Hàn Uyên Băng Cốc',     terrain: 'ice',    bg: 'assets/bg/biome-ice.webp',    bossSprite: 'assets/sprites/boss-co_de.webp'.replace('co_de', 'co-de'), companion: 'Liễu Nguyệt', fragment: 'Mảnh Lưu Ảnh' }),
    Object.freeze({ index: 2, roman: 'Hồi III', place: 'Xích Viêm Hỏa Vực',     terrain: 'lava',   bg: 'assets/bg/biome-lava.webp',   bossSprite: 'assets/sprites/boss-huyet-long.webp', companion: 'Diệm Linh',  fragment: 'Mảnh Chuyển Hóa' }),
    Object.freeze({ index: 3, roman: 'Hồi IV',  place: 'Vạn Cốt Hoang Nguyên',  terrain: 'ruins',  bg: 'assets/bg/biome-ruins.webp',  bossSprite: 'assets/sprites/boss-moc-yeu.webp',   companion: 'Thạch Cương', fragment: 'Mảnh Tàng Danh' }),
    Object.freeze({ index: 4, roman: 'Hồi V',   place: 'U Minh Huyết Hải',      terrain: 'blood',  bg: 'assets/bg/biome-blood.webp',  bossSprite: 'assets/sprites/boss-huyet-long.webp', companion: null,         fragment: 'Mảnh Hồi Âm' }),
    Object.freeze({ index: 5, roman: 'Hồi VI',  place: 'Cửu Thiên Lôi Trì',     terrain: 'storm',  bg: 'assets/bg/biome-storm.webp',  bossSprite: 'assets/sprites/boss-thien-khac.webp', companion: 'Tạ Vân Chi', fragment: 'Mảnh Giới Hạn' }),
    Object.freeze({ index: 6, roman: 'Hồi VII', place: 'Táng Tiên Cấm Địa',     terrain: 'void',   bg: 'assets/bg/biome-void.webp',   bossSprite: 'assets/sprites/boss-thien-khac.webp', companion: null,         fragment: 'Mảnh Tịch Danh' })
  ]);

  const WORLD_ENDINGS = Object.freeze([
    Object.freeze({ id: 'restore',   title: 'Khôi Phục Thiên Danh',  hint: 'Khôi phục phần lớn Mảnh Thiên Danh để vá lại quy luật cổ xưa.' }),
    Object.freeze({ id: 'shatter',   title: 'Phá Trận Giải Danh',    hint: 'Hấp thụ hoặc phá bỏ xiềng xích của Đại Trận để nhân thế tự định tên.' }),
    Object.freeze({ id: 'seal',      title: 'Phong Ấn Vĩnh Cửu',     hint: 'Phong ấn các Mảnh Thiên Danh để chặn biến cố tái diễn.' }),
    Object.freeze({ id: 'reverse',   title: 'Phản Danh Cải Mệnh',    hint: 'Mở khóa nghi thức Phản Danh ở Tầng Lõi cùng đồng đội tin cậy.' }),
    Object.freeze({ id: 'balanced',  title: 'Thiên Địa Dung Hòa',    hint: 'Giữ cân bằng giữa lòng trắc ẩn, chân tướng và khế ước suốt 7 khu vực.' })
  ]);

  const REALM_ICONS = Object.freeze([
    'assets/icons/realms/realm-1-luyen-khi.svg',
    'assets/icons/realms/realm-2-truc-co.svg',
    'assets/icons/realms/realm-3-kim-dan.svg',
    'assets/icons/realms/realm-4-nguyen-anh.svg',
    'assets/icons/realms/realm-5-hoa-than.svg',
    'assets/icons/realms/realm-6-dang-thien.svg'
  ]);

  const SKILL_ICONS = Object.freeze({
    attack:  'assets/icons/skills/act-attack.svg',
    skill:   'assets/icons/skills/act-skill.svg',
    ult:     'assets/icons/skills/act-ult.svg',
    guard:   'assets/icons/skills/act-guard.svg',
    combo:   'assets/icons/skills/act-combo.svg',
    tactic:  'assets/icons/skills/act-tactic.svg'
  });

  const GEAR_ICONS = Object.freeze({
    w: 'assets/icons/gear/gear-weapon.svg',
    a: 'assets/icons/gear/gear-armor.svg',
    f: 'assets/icons/gear/gear-artifact.svg'
  });

  const BOSS_SPRITES = Object.freeze({
    forest: 'assets/sprites/boss-moc-yeu.webp',
    ice:    'assets/sprites/boss-co-de.webp',
    lava:   'assets/sprites/boss-huyet-long.webp',
    ruins:  'assets/sprites/boss-moc-yeu.webp',
    blood:  'assets/sprites/boss-huyet-long.webp',
    storm:  'assets/sprites/boss-thien-khac.webp',
    void:   'assets/sprites/boss-thien-khac.webp'
  });

  const AUDIO_STINGERS = Object.freeze({
    breakthrough: 'assets/audio/stinger-breakthrough.ogg',
    ult:          'assets/audio/stinger-ult.ogg',
    chapter:      'assets/audio/stinger-chapter.ogg',
    victory:      'assets/audio/stinger-victory.ogg'
  });

  function resolveBossSprite(name, terrain) {
    const n = String(name || '').toLowerCase();
    if (/thiên khắc|lôi|chấp danh/.test(n)) return 'assets/sprites/boss-thien-khac.webp';
    if (/huyết|long|hỏa|viêm/.test(n)) return 'assets/sprites/boss-huyet-long.webp';
    if (/cổ đế|táng tiên|băng|hàn|hư không|tàn/.test(n)) return 'assets/sprites/boss-co-de.webp';
    if (/mộc|lâm|thủ lĩnh|thanh khâu|cốt/.test(n)) return 'assets/sprites/boss-moc-yeu.webp';
    return BOSS_SPRITES[terrain] || 'assets/sprites/boss-moc-yeu.webp';
  }

  global.HHL_STORY_REGISTRY = Object.freeze({
    CHAPTERS,
    WORLD_ENDINGS,
    REALM_ICONS,
    SKILL_ICONS,
    GEAR_ICONS,
    BOSS_SPRITES,
    AUDIO_STINGERS,
    resolveBossSprite,
    chapterAt(idx) {
      return CHAPTERS[Math.max(0, Math.min(CHAPTERS.length - 1, Number(idx) || 0))];
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
