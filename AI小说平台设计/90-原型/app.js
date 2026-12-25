'use strict';

/* ============================================================
   工具与图标
============================================================ */
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmt = n => Number(n || 0).toLocaleString('zh-CN');
const countWords = s => String(s || '').replace(/\s/g, '').length;
const uid = p => p + '_' + Math.random().toString(36).slice(2, 8);
const nowClock = () => new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });

const ICONS = {
  library: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5Z"/><path d="M8 7h8M8 11h8"/>',
  bookOpen: '<path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>',
  sparkles: '<path d="M12 3l1.8 4.8L18.6 9.6 13.8 11.4 12 16.2 10.2 11.4 5.4 9.6l4.8-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  archive: '<rect x="3" y="3" width="18" height="5" rx="1"/><path d="M5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  layers: '<path d="M12 2 2 7l10 5 10-5z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/>',
  bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  cube: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.3 7 12 12l8.7-5"/><path d="M12 22V12"/>',
  notes: '<path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5z"/><path d="M15 3v6h6"/><path d="M7 13h8M7 17h5"/>',
  pulse: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  checkCircle: '<path d="M22 11.1V12a10 10 0 1 1-5.9-9.1"/><path d="m9 11 3 3L22 4"/>',
  helpCircle: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  command: '<path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  wand: '<path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8 19 13M17.8 6.2 19 5M3 21l9-9M12.2 6.2 11 5"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'
};
function icon(name, cls) {
  return '<svg class="ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
}

/* ============================================================
   常量与种子数据
============================================================ */
const STORAGE_KEY = 'mz_proto_v2';
const SKIN_KEY = 'mz_skin';
const ONBOARD_KEY = 'mz_v2_seen';
const SKINS = ['quiet', 'ink', 'night'];
const SKIN_META = {
  quiet: { name: '极简白', en: 'Quiet Light', desc: '冷静留白，干净的日常工具' },
  ink: { name: '纸墨', en: 'Ink & Paper', desc: '纸墨秩序，有书卷气的编辑感' },
  night: { name: '夜写', en: 'Night Studio', desc: '深色沉浸，只留一张稿纸' }
};
const PAGE_EYEBROWS = {
  '小说库': ['LIBRARY', '书架'], '全书': ['BOOK', '全书'], '新建立项': ['NEW BOOK', '立项'],
  '大纲': ['OUTLINE', '大纲'], '故事卡片': ['CARDS', '卡片'],
  '人物卡': ['CHARACTERS', '人物卡'], '设定卡': ['SETTINGS', '设定卡'], '伏笔卡': ['FORESHADOW', '伏笔卡'], '剧情卡': ['PLOT', '剧情卡'],
  '笔记': ['NOTES', '笔记'], '知识库': ['LEDGER', '底账'], '技能库': ['SKILLS', '技能'], '回写记录': ['WRITEBACKS', '回写'],
  '模型与规则': ['AI CONFIG', '规则'], 'AI 任务': ['AI TASKS', '任务'], '知识体检': ['HEALTH', '体检'],
  '完结与导出': ['EXPORT', '收尾'], '使用指南': ['GUIDE', '指南']
};
let currentSkin = 'quiet';

const PAGE_TITLES = {
  library: '小说库', book: '全书', idea: '新建立项', outline: '大纲', write: '写作台',
  cards: '故事卡片', notes: '笔记', archive: '知识库', skills: '技能库', writebacks: '回写记录', aiRules: '模型与规则', tasks: 'AI 任务',
  health: '知识体检', finish: '完结与导出', guide: '使用指南'
};
/* 旧页面名兼容：chars/plot/fs/settings 路由到「故事卡片」对应分类；knowledge 指向「知识库」底账 */
const CARD_ALIASES = { chars: 'chars', plot: 'plot', fs: 'fs', settings: 'settings' };
const PAGE_ALIASES = { knowledge: 'overview' };
const AI_PAGES = ['archive', 'skills', 'writebacks', 'aiRules', 'tasks'];
const ADV_KEY = 'mz_adv', SKILLS_KEY = 'mz_skills_v1', AI_CFG_KEY = 'mz_ai_config';
/* 五组侧栏：写作 / 故事档案 / 助手 / AI 后台（高级模式可见） / 收尾 */
const NAV = [
  { id: 'write', label: '写作', items: [
    { page: 'library', label: '小说库', ic: 'library' }, { page: 'book', label: '全书', ic: 'bookOpen' },
    { page: 'write', label: '写作台', ic: 'pen' }, { page: 'outline', label: '大纲', ic: 'list' }
  ] },
  { id: 'story', label: '故事档案', items: [
    { page: 'cards', tab: 'chars', label: '人物卡', ic: 'users' }, { page: 'cards', tab: 'settings', label: '设定卡', ic: 'cube' },
    { page: 'cards', tab: 'fs', label: '伏笔卡', ic: 'bookmark' }, { page: 'cards', tab: 'plot', label: '剧情卡', ic: 'list' },
    { page: 'notes', label: '笔记', ic: 'notes' }
  ] },
  { id: 'assist', label: '助手', items: [ { page: 'health', label: '知识体检', ic: 'pulse' } ] },
  { id: 'ai', label: 'AI 后台', ai: true, items: [
    { page: 'archive', label: '知识库', ic: 'archive' }, { page: 'skills', label: '技能库', ic: 'sparkles' },
    { page: 'writebacks', label: '回写记录', ic: 'layers' }, { page: 'aiRules', label: '模型与规则', ic: 'command' },
    { page: 'tasks', label: 'AI 任务', ic: 'wand' }
  ] },
  { id: 'finish', label: '收尾', items: [ { page: 'finish', label: '完结与导出', ic: 'checkCircle' } ] }
];
const KB_TABS = [['overview', '总览'], ['chars', '人物'], ['plot', '剧情'], ['fs', '伏笔'], ['settings', '设定'], ['notes', '笔记']];

const TITLE_POOL = ['暗流', '试探', '风起', '旧识', '交易', '意外', '对峙', '退路', '夜谈', '选择', '裂痕', '追兵', '破局', '真相一角', '风暴前夜', '回声', '底牌', '收网', '余波', '新的悬念'];
const HOOK_POOL = ['门外传来三声不急不缓的敲门声', '一个本该死去的人出现在街角', '信纸上只有一句话：别回头', '他忽然发现，所有人的目光都落在同一个地方', '事情结束得太顺利了，顺利得不像真的', '远处亮起了一盏不该亮的灯'];
const PAYOFF_POOL = ['主角第一次在众人面前展露底牌', '化解了一场近在眼前的危机', '拿到了一条关键线索', '与对手正面交锋，扳回一城', '一个一直帮他的人露出了另一面'];
const TYPE_SEQ = ['铺垫', '冲突', '升级', '冲突', '升级'];
const CHAPTER_TYPES = ['铺垫', '冲突', '升级', '高潮', '收束'];
const TYPE_GUIDE = {
  '铺垫': '交代人物、处境或线索，节奏慢一点，让读者先认识情况。',
  '冲突': '主角遇到阻碍或矛盾，事情开始不好办。',
  '升级': '主角得到新能力 / 盟友 / 资源，或局势明显升级。',
  '高潮': '这一卷的爆发点和兑现点，情绪最强。',
  '收束': '收拾余波，过渡到下一段。'
};
const POLISH_PATTERNS = [
  { from: '心里很紧张', to: '攥紧了手里的东西，手心沁出了汗', reason: '把“紧张”写成动作，读者自己感受到。' },
  { from: '很紧张', to: '攥紧了手里的东西，手心出了汗', reason: '把情绪写成动作。' },
  { from: '很生气', to: '没有说话，指节捏得发白', reason: '把愤怒写成动作。' },
  { from: '非常愤怒', to: '没有说话，指节捏得发白', reason: '把愤怒写成动作。' },
  { from: '很害怕', to: '后背贴上了墙，指尖发凉', reason: '把害怕写成动作。' },
  { from: '非常害怕', to: '后背贴上了墙，指尖发凉', reason: '把害怕写成动作。' },
  { from: '非常高兴', to: '没忍住笑出了声', reason: '把高兴写成动作。' },
  { from: '很开心', to: '没忍住笑出了声', reason: '把开心写成动作。' }
];

function makeChapter(id, o) {
  return Object.assign({ id, title: '', goal: '', type: '铺垫', hook: '', payoff: '', characters: [], plant: [], resolve: [], content: '', status: 'todo', ignoredReviews: [], reviewed: false }, o || {});
}
function genChapter(id, no) {
  const t = no === 1 ? '铺垫' : TYPE_SEQ[(no - 1) % TYPE_SEQ.length];
  return makeChapter(id, {
    title: TITLE_POOL[(no - 1) % TITLE_POOL.length],
    goal: '推进第 ' + no + ' 章的剧情：完成一次关键事件',
    type: t,
    hook: HOOK_POOL[(no - 1) % HOOK_POOL.length],
    payoff: PAYOFF_POOL[(no - 1) % PAYOFF_POOL.length]
  });
}
function buildOutline(bookId, volDefs, custom) {
  let no = 0;
  return volDefs.map((vd, vi) => {
    const chapters = [];
    for (let i = 0; i < vd.count; i++) {
      no++;
      chapters.push(custom[no] || genChapter(bookId + '-c' + no, no));
    }
    return { id: bookId + '-v' + (vi + 1), title: vd.title, chapters };
  });
}
function makeSetting(id, type, title, summary, detail, tags, source, confidence) {
  return { id, type, title, summary, detail: detail || summary, tags: tags || [], source: source || '立项生成', confidence: confidence || '0.80' };
}
function makeChar(id, name, role, tags, summary, state, history) {
  return { id, name, role, tags: tags || [], summary: summary || '', state: state || {}, history: history || [] };
}
function makeFs(id, content, plantedChapterId, planned, status, related, note) {
  return { id, content, plantedChapterId: plantedChapterId || null, planned: planned || '待定', status: status || 'open', related: related || '', note: note || '', autoCreated: false };
}

function seedGuixu() {
  const custom = {};
  custom[1] = makeChapter('gx-c1', {
    title: '觉醒', goal: '归墟认证，苏木觉醒血脉', type: '铺垫',
    hook: '认证石亮起九纹，碑录上却查无此人', payoff: '觉醒主宰血脉', characters: ['苏木'], plant: ['九纹混沌色'],
    content: '临江的早晨总是雾蒙蒙的。\n\n苏木站在归墟认证的队伍里，手里攥着那块冰凉的认证石。\n\n前方的人一个接一个走上前，石面上浮起或明或暗的纹路。\n\n轮到他时，九道纹路从石心蔓延开来，颜色深得几乎发黑。\n\n碑录官抬起眼，第一次正眼看他。',
    status: 'final'
  });
  custom[2] = makeChapter('gx-c2', {
    title: '碑录无载', goal: '结果异常，各方注意到苏木', type: '冲突',
    hook: '顾衡收到匿名消息：初渡台，别去', payoff: '碑录查无此人，消息传开', characters: ['苏木', '顾衡'], plant: ['顾衡手腕的旧伤'],
    content: '碑录官翻了三遍名册。\n\n“苏木，九纹。”他念出声，顿了顿，“碑录无载。”\n\n人群一下子安静下来。\n\n顾衡站在人群外，袖中的手指轻轻收紧。\n\n当天夜里，一封没有署名的信落进了他的窗台。',
    status: 'final'
  });
  custom[3] = makeChapter('gx-c3', {
    title: '初渡台', goal: '苏木第一次登上初渡台，完成初次试炼，展现异常天赋', type: '冲突',
    hook: '台下有人低声说：九纹混沌色，碑录上从没出现过。',
    payoff: '苏木在众人面前点亮认证石，纹路游走，引来惊呼。',
    characters: ['苏木', '顾衡'], plant: ['台下的灰袍人'], resolve: ['小姨留下的铁盒'],
    content: '晨雾还没散尽，初渡台的青石阶上已经站满了人。\n\n苏木把认证石握在掌心，石面冰凉，纹路却像活过来一样，在他指缝间缓缓游走。他心里很紧张，脸上却什么都没露出来。\n\n“下一个。”台后有人喊。\n\n他抬起头，往前迈了一步。',
    status: 'draft'
  });
  custom[4] = makeChapter('gx-c4', { title: '灰袍人', goal: '灰袍人走近苏木，留下试探', type: '铺垫', hook: '灰袍人摘下兜帽', payoff: '苏木识破试探', characters: ['苏木'] });
  custom[5] = makeChapter('gx-c5', { title: '旧伤', goal: '顾衡的旧伤引起苏木怀疑', type: '冲突', hook: '顾衡遮住手腕', payoff: '师徒第一次暗中交锋', characters: ['苏木', '顾衡'], plant: ['顾衡的旧伤'] });
  const outline = buildOutline('gx', [{ title: '第一卷 · 初渡', count: 20 }, { title: '第二卷 · 雾汀', count: 20 }, { title: '第三卷 · 归途', count: 20 }], custom);
  const settings = [
    makeSetting('gx-s1', '规则', '三重九阶', '三元修炼体系：神（吸收速度与质量）、体（容量上限）、气（积累与战力）。', '三重指神、体、气三条修炼线；九阶：一阶感知、二阶内转、三阶筑体、四阶外放、五阶凝形、六阶御物、七阶场域、八阶法域、九阶天域。', ['修炼体系', '核心规则'], '设定/宇宙体系/04-生命意识血脉与力量尺度.md', '0.96'),
    makeSetting('gx-s2', '规则', '觉醒石', '纹数一至九纹，光色决定血脉等级；九纹混沌色极罕见。', '光色等级：灰白 < 青 < 金 < 红 < 亮黑 = 亮白 < 七彩 < 九彩 < 混沌色。九纹混沌色碑录无载。', ['血脉判定', '纹数', '光色'], '设定/宇宙体系/04-生命意识血脉与力量尺度.md', '0.94'),
    makeSetting('gx-s3', '地点', '初渡台', '初渡六区的试炼场，进入需要认证。台后由灰袍人主持流程。', '位于初渡六区南侧，青石阶逐级抬升。苏木在这里完成第一次公开试炼。', ['初渡六区', '试炼场'], '设定/澄岚大陆/03-初渡台.md', '0.92'),
    makeSetting('gx-s4', '势力', '上古遗族', '想重新掌回地球的旧族，对新血脉既有拉拢也有打压。', '内部并非铁板一块：有人想利用苏木，有人想害他，也有人想依附他。', ['势力', '主线'], '设定/人物/04-伙伴盟友与地方势力.md', '0.87'),
    makeSetting('gx-s5', '规则', '双界契合度', '蓝星与澄岚两界相互影响的程度，决定通道开启与维持的代价。', '契合度越高，两界重合带来的灾害越明显；通道关闭后会缓慢回落。', ['两界关系', '通道'], '设定/宇宙体系/03-跨层通道时间与灾害.md', '0.90')
  ];
  const characters = [
    makeChar('gx-ch1', '苏木', '主角 · 主宰血脉', ['外冷内热', '护短', '话少，一针见血', '九纹混沌色'], '十八岁在归墟认证中觉醒主宰血脉，觉醒石九纹混沌色，碑录无载。外冷内热、护短。', { '境界': '二阶 · 内转', '位置': '初渡台', '关系': '顾衡（师徒）· 苏小姨（亲人）', '已知': '顾衡在隐瞒一些事', '持有物': '认证石 · 小姨的铁盒' }, [{ chapterId: 'gx-c1', label: '第 1 章', text: '一阶 · 临江 · 觉醒九纹混沌色' }]),
    makeChar('gx-ch2', '顾衡', '恩师', ['温和', '耐心', '有原则', '被高等能量侵蚀'], '苏木的恩师。真心帮助苏木，但长期研究高等能量，意识被一点点侵蚀。', { '境界': '二阶（隐藏实力）', '位置': '观众席', '关系': '苏木（弟子）', '已知': '匿名消息的来源', '持有物': '一封没有署名的信' }, [{ chapterId: 'gx-c1', label: '第 1 章', text: '二阶 · 临江 · 收苏木为徒' }]),
    makeChar('gx-ch3', '顾曜', '关键人物', ['血脉更纯正', '隐藏极深'], '与顾衡有血缘关联，血脉比顾衡更纯正。后期强夺成果，成为终局之战的对手。', { '境界': '未知', '位置': '未登场', '关系': '与顾衡有血缘关联', '已知': '尚无' }, []),
    makeChar('gx-ch4', '苏小姨', '亲人', ['照顾苏木', '留下铁盒'], '在苏木父母去世后照顾他，留下了一个语焉不详的铁盒。', { '位置': '临江', '关系': '苏木（亲人）', '已知': '父母之死另有隐情' }, [])
  ];
  const foreshadow = [
    makeFs('gx-fs1', '九纹混沌色，碑录无载', 'gx-c1', '第 20 章', 'open', '苏木 · 觉醒石', '苏木觉醒时出现，碑录没有对应记载。'),
    makeFs('gx-fs2', '台下的灰袍人', 'gx-c3', '第 12 章', 'open', '顾衡', '初渡台流程由灰袍人主持，身份暂未点明。'),
    makeFs('gx-fs3', '顾衡手腕的旧伤', 'gx-c2', '第 8 章', 'open', '顾衡', '顾衡手腕有一道旧伤，被他刻意遮住。'),
    makeFs('gx-fs4', '小姨留下的铁盒', 'gx-c2', '第 3 章', 'done', '苏木 · 苏小姨', '铁盒里有父母留下的物件，是追查父母之死的第一条线索。'),
    makeFs('gx-fs5', '郑崇的账本', 'gx-c1', '第 30 章', 'later', '郑崇', '账本里记着地方利益集团的交易，回收计划延后。')
  ];
  return {
    id: 'gx', title: '归墟 · 第一部', genre: '玄幻', status: '连载中',
    idea: '归墟开放第 18 年，少年苏木在认证中觉醒主宰血脉。',
    oneLiner: '2047 年，十八岁的苏木在归墟认证中觉醒主宰血脉，觉醒石九纹混沌色，碑录无载。各方势力都盯上了他，而恩师顾衡也有自己的棋局。',
    coreConflict: '父母的死因 + 所有人都看中他体内的血脉',
    desire: '查清父母之死，并活成自己能掌控的人',
    worldRule: '归墟认证觉醒血脉；觉醒石以纹数 + 光色判定天赋',
    contract: { totalWords: 150000, volumes: 3, chapters: 60, wordsPerChapter: 2500, dailyTarget: 3000 },
    outline, settings, characters, foreshadow,
    timeline: [
      { chapterId: 'gx-c1', label: '第 1 章', title: '觉醒', text: '苏木在归墟认证中觉醒九纹混沌色，碑录无载。' },
      { chapterId: 'gx-c2', label: '第 2 章', title: '碑录无载', text: '结果异常；顾衡收到匿名消息「初渡台，别去」。' }
    ],
    writebacks: [
      { chapterId: 'gx-c2', label: '第 2 章', title: '碑录无载', at: '刚刚', changes: ['人物：苏木、顾衡 的记录已更新', '新伏笔：顾衡手腕的旧伤', '时间线新增 1 条'] }
    ],
    notes: [
      { id: 'gx-n1', text: '灰袍人好像认识苏木的父亲。初渡台上的仪式，他似乎格外在意。', image: '', group: '第一卷', type: '伏笔', organized: '', linked: null, createdAt: Date.now() - 3600000 },
      { id: 'gx-n2', text: '觉醒石光色等级：灰白 < 青 < 金 < 红 < 亮黑 = 亮白 < 七彩 < 九彩 < 混沌色。', image: '', group: '设定', type: '', organized: '', linked: null, createdAt: Date.now() - 7200000 },
      { id: 'gx-n3', text: '顾衡左手腕有旧伤，每次抬手都会下意识挡一下。', image: '', group: '人物', type: '人物', organized: '', linked: null, createdAt: Date.now() - 10800000 }
    ],
    hardRules: ['不出现现代科技名词', '顾衡始终克制温和，不 OOC', '九纹混沌色不得提前被公开解释'],
    aiTasks: [
      { id: 'gx-task-draft', type: 'draft', typeLabel: '一键写', title: '第 2 章 碑录无载 · 一键写 · 整章草稿', status: 'done', chapterId: 'gx-c2', chapterTitle: '碑录无载', createdAt: Date.now() - 5400000, finishedAt: Date.now() - 5200000, summary: '生成 228 字草稿（整章草稿），已写入正文', steps: [{ label: '排队并装配上下文', state: 'done', detail: '知识库 5 条 · 技能 3 个' }, { label: '生成草稿', state: 'done', detail: '228 字' }, { label: '写入会话结果', state: 'done' }], skills: ['章末钩子', '展示而非告知', '设定一致性审校'], context: ['知识库：三重九阶、觉醒石', '人物：苏木、顾衡'], resultText: '碑录官翻了三遍名册。\n\n“苏木，九纹。”他念出声，顿了顿，“碑录无载。”' },
      { id: 'gx-task-wb', type: 'writeback', typeLabel: '回写', title: '第 2 章 碑录无载 · 定稿回写', status: 'done', chapterId: 'gx-c2', chapterTitle: '碑录无载', createdAt: Date.now() - 5100000, finishedAt: Date.now() - 5100000, summary: '人物：苏木、顾衡 的记录已更新；新伏笔：顾衡手腕的旧伤；时间线新增 1 条', steps: [{ label: '读取定稿与章纲', state: 'done' }, { label: '回写知识库', state: 'done', detail: '时间线 +1 · 人物 2 · 新伏笔 1' }, { label: '生成回写记录', state: 'done' }], skills: ['设定一致性审校'], context: ['本书知识库', '人物：苏木、顾衡'], resultText: '' }
    ],
    createdAt: Date.now(), updatedAt: Date.now()
  };
}
function seedYanxia() {
  const custom = {};
  custom[1] = makeChapter('yx-c1', { title: '守夜人', goal: '守夜人捡到一盏不会灭的灯', type: '铺垫', hook: '灯里传来一个陌生的声音', payoff: '捡到不会灭的灯', characters: ['陈守夜'] });
  custom[2] = makeChapter('yx-c2', { title: '灯里的剑仙', goal: '守夜人第一次和灯里的声音对话', type: '冲突', hook: '灯里的剑仙说：我欠你一条命', payoff: '得知灯里住着一位失忆剑仙', characters: ['陈守夜', '灯里人'] });
  custom[3] = makeChapter('yx-c3', { title: '欠一条命', goal: '剑仙提出交易', type: '升级', hook: '剑仙问：你想不想学剑？', payoff: '得到一次学剑的机会', characters: ['陈守夜', '灯里人'] });
  custom[4] = makeChapter('yx-c4', { title: '旧剑', goal: '守夜人找到剑仙当年的旧剑', type: '冲突', hook: '旧剑上刻着另一个人的名字', payoff: '旧剑认主', characters: ['陈守夜', '灯里人'] });
  const outline = buildOutline('yx', [{ title: '第一卷 · 望灯巷', count: 20 }], custom);
  return {
    id: 'yx', title: '长夜将明', genre: '仙侠', status: '草稿',
    idea: '一个守夜人捡到一盏不会灭的灯，灯里住着一位失忆的剑仙。',
    oneLiner: '一个守夜人捡到一盏不会灭的灯，灯里住着一位失忆的剑仙。',
    coreConflict: '守夜人想弄清灯的秘密，剑仙想找回失去的记忆',
    desire: '守住这条巷子的灯，弄清灯里的声音是谁',
    worldRule: '每逢月晦，城中灯火尽灭，唯守夜人持灯巡城。',
    contract: { totalWords: 60000, volumes: 1, chapters: 20, wordsPerChapter: 3000, dailyTarget: 2000 },
    outline,
    settings: [
      makeSetting('yx-s1', '规则', '长夜与守夜人', '每逢月晦，城中灯火尽灭，唯守夜人持灯巡城。', '灯不能灭，灯灭则巷子里的东西会出来。', ['核心规则'], '立项生成'),
      makeSetting('yx-s2', '地点', '望灯巷', '守夜人巡城的最后一条巷子，尽头有一间空屋。', '巷子尽头是一间很久没人住的空屋。', ['地点'], '立项生成')
    ],
    characters: [
      makeChar('yx-ch1', '陈守夜', '主角', ['守夜人', '嘴硬心软'], '守夜人，每天夜里提着灯巡城。', { '位置': '望灯巷' }, []),
      makeChar('yx-ch2', '灯里人', '关键人物', ['失忆剑仙', '毒舌'], '住在灯里的一道声音，自称是一位剑仙，但失去了记忆。', { '位置': '灯里' }, [])
    ],
    foreshadow: [makeFs('yx-fs1', '灯里人的名字', 'yx-c1', '第 10 章', 'open', '灯里人', '剑仙一直不肯说出自己的名字。')],
    timeline: [], writebacks: [],
    notes: [{ id: 'yx-n1', text: '灯里的剑仙说过一句“月晦那晚别灭灯”，说完就再也没出声。', image: '', group: '', type: '', organized: '', linked: null, createdAt: Date.now() - 5400000 }],
    hardRules: ['不出现现代科技名词', '剑仙口吻克制，不卖萌', '灯不能灭，灭则巷子里的东西会出来'],
    aiTasks: [
      { id: 'yx-task-idea', type: 'idea', typeLabel: '立项生成', title: '《长夜将明》· 立项生成', status: 'done', chapterId: null, chapterTitle: '', createdAt: Date.now() - 86400000, finishedAt: Date.now() - 86000000, summary: '生成 1 卷 20 章大纲、2 张设定卡、2 张人物卡', steps: [{ label: '读取全书合同与想法', state: 'done' }, { label: '生成设定、人物与大纲草案', state: 'done', detail: '1 卷 20 章 · 2 设定 · 2 人物' }, { label: '写入作品', state: 'done' }], skills: ['章末钩子', '伏笔埋与收'], context: ['想法：守夜人与灯里的剑仙'], resultText: '' }
    ],
    createdAt: Date.now(), updatedAt: Date.now()
  };
}
function seedTry() {
  const custom = {};
  custom[1] = makeChapter('try-c1', { title: '旧书店', goal: '少年在旧书店发现一本会自己写字的笔记本', type: '铺垫', hook: '笔记本上出现了他的名字', payoff: '发现笔记本的秘密', characters: ['林越', '店主'] });
  custom[2] = makeChapter('try-c2', { title: '字迹', goal: '他试着和笔记本对话', type: '冲突', hook: '笔记本写下一句警告：别再往下翻', payoff: '得到一条线索', characters: ['林越'] });
  custom[3] = makeChapter('try-c3', { title: '最后一页', goal: '他翻到最后一页，做出选择', type: '高潮', hook: '笔记本写完最后一页，合上了', payoff: '他决定留下这本笔记本', characters: ['林越', '店主'] });
  const outline = buildOutline('try', [{ title: '第一卷 · 旧书店', count: 3 }], custom);
  return {
    id: 'try', title: '试写短篇 · 三天写一本', genre: '都市', status: '连载中',
    idea: '一个少年在旧书店里找到一本会自己写字的笔记本。',
    oneLiner: '一个少年在旧书店里找到一本会自己写字的笔记本，而笔记本写的正是接下来会发生的事。',
    coreConflict: '笔记本会预测未来，但每写一次都要付出代价',
    desire: '弄清笔记本是谁留下的，以及它想让自己做什么',
    worldRule: '笔记本上写下的字一定会发生，但写的人无法控制内容。',
    contract: { totalWords: 900, volumes: 1, chapters: 3, wordsPerChapter: 300, dailyTarget: 300 },
    outline,
    settings: [
      makeSetting('try-s1', '物品', '会写字的笔记本', '一本封面磨损的旧笔记本，没人写字时也会自己浮出字迹。', '字迹会在没有人的夜里出现，内容总与第二天有关。', ['核心物品'], '立项生成'),
      makeSetting('try-s2', '地点', '旧书店', '街角尽头的一间旧书店，店主是个不怎么说话的老人。', '书架最里面一排从不对外出售。', ['地点'], '立项生成')
    ],
    characters: [
      makeChar('try-ch1', '林越', '主角', ['十六岁', '好奇心重'], '一个普通的高中生，放学后总爱往旧书店跑。', { '位置': '旧书店' }, []),
      makeChar('try-ch2', '店主', '引路人', ['沉默', '知道得很多'], '旧书店的店主，似乎早就知道那本笔记本的事。', { '位置': '旧书店' }, [])
    ],
    foreshadow: [], timeline: [], writebacks: [],
    notes: [{ id: 'try-n1', text: '旧书店的店主总是背对着门口擦杯子，好像知道谁会来。', image: '', group: '', type: '灵感', organized: '', linked: null, createdAt: Date.now() - 1800000 }],
    hardRules: ['笔记本写下的字一定会发生', '店主不主动说出真相'],
    aiTasks: [],
    createdAt: Date.now(), updatedAt: Date.now()
  };
}
function seedState() { return { currentBookId: 'try', books: [seedGuixu(), seedYanxia(), seedTry()] }; }

/* ============================================================
   状态与持久化
============================================================ */
let state = null;
let ideaStep = 1, ideaDraft = null, ideaForm = defaultIdeaForm();
let olSelectedId = null;
let writeChapterId = null, writeTab = 'task';
let inlineChipField = null, inlineVolume = null;
let archiveTab = 'overview';
let cardsTab = 'all', cardsSearch = '', cardsCharFilter = 'all', cardsTypeFilter = 'all', cardsFsFilter = 'all', cardsPlotFilter = 'all';
let ledgerLayer = 'settings', ledgerSearch = '';
let drawerCtx = null;
let advMode = false, skillsState = {}, aiConfig = { tier: 'balanced', prefs: { autoContext: true, evidence: true, lengthCap: true } };
let skillsFilter = '全部', skillsSearch = '';
let tasksStatusFilter = 'all', tasksTypeFilter = 'all';
let wbRollbackNo = null;
let archiveSel = { chars: null, plot: null, fs: null, settings: null, note: null };
let archiveSearch = '';
let archiveFsFilter = 'all', archiveSetFilter = 'all', archivePlotVol = 'all';
let kbMobileDetail = false;
let noteStatusFilter = 'all', noteGroupFilter = 'all', noteTypeFilter = 'all';
let noteFiltersOpen = false, noteQuickOpen = false;
let notePanel = null, noteExtractKind = 'setting', noteExtractDraft = null;
let pendingNoteImage = null;
let pendingPrompt = null, pendingConfirm = null;
let saveTimer = null;
let currentPage = 'library';
let healthTab = 'issues';
let aiSheetState = { mode: 'whole', variant: 0, text: '', timer: null, selection: null, taskId: null };
let paletteIdx = 0;
let toastTimer = null, toastActionCb = null;
let onboardingOpen = false;
const overlayTriggers = { modal: null, sheet: null, drawer: null, palette: null, side: null };
const FOCUSABLE_SEL = 'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

function defaultIdeaForm() {
  return { title: '', genre: '玄幻', protagonist: '', idea: '', totalWords: 150000, volumes: 3, wordsPerChapter: 2500, dailyTarget: 3000 };
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && Array.isArray(s.books) && s.books.length) { state = s; return; }
    }
  } catch (e) {}
  state = seedState();
  saveState();
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  updateSaveIndicators();
}
function updateSaveIndicators() {
  const el = $('wrSaved'); if (el) el.textContent = '已保存 · ' + nowClock();
}
function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveState, 250);
  const el = $('wrSaved'); if (el) el.textContent = '保存中…';
}
function currentBook() {
  if (!state || !state.books.length) return null;
  return state.books.find(b => b.id === state.currentBookId) || state.books[0];
}
function flatten(book) {
  const all = [];
  (book.outline || []).forEach(v => v.chapters.forEach(c => all.push({ vol: v, ch: c })));
  all.forEach((x, i) => { x.no = i + 1; });
  return all;
}
function findChapter(book, id) {
  for (const v of book.outline) {
    const idx = v.chapters.findIndex(c => c.id === id);
    if (idx >= 0) {
      const no = flatten(book).find(x => x.ch.id === id).no;
      return { vol: v, ch: v.chapters[idx], idx, no };
    }
  }
  return null;
}
function chapterWords(ch) { return countWords(ch.content || ''); }
function bookStats(book) {
  const all = flatten(book);
  let words = 0, finalWords = 0, finalCount = 0, draftCount = 0;
  all.forEach(x => {
    const w = chapterWords(x.ch); words += w;
    if (x.ch.status === 'final') { finalCount++; finalWords += w; }
    else if (x.ch.status === 'draft') draftCount++;
  });
  const total = all.length;
  const target = (book.contract && book.contract.totalWords) || 0;
  return { all, total, finalCount, draftCount, todoCount: total - finalCount - draftCount, words, finalWords, target, pct: target ? Math.min(100, Math.ceil(words / target * 100)) : 0 };
}
function nextChapterId(book, id) {
  const all = flatten(book); const i = all.findIndex(x => x.ch.id === id);
  return (i >= 0 && i < all.length - 1) ? all[i + 1].ch.id : null;
}
function coverBg(book) {
  const g = (book && book.genre) || '';
  if (currentSkin === 'quiet') return 'linear-gradient(145deg,#eaf0fd,#dbe4fb)';
  if (currentSkin === 'night') {
    if (g.includes('玄幻')) return 'linear-gradient(140deg,#243154,#101527)';
    if (g.includes('仙侠')) return 'linear-gradient(140deg,#3d2d43,#17131f)';
    if (g.includes('科幻')) return 'linear-gradient(140deg,#214255,#0f1c26)';
    if (g.includes('都市')) return 'linear-gradient(140deg,#3a2f22,#19140e)';
    if (g.includes('悬疑')) return 'linear-gradient(140deg,#2c2e39,#111318)';
    return 'linear-gradient(140deg,#1f3445,#0f1a22)';
  }
  if (g.includes('玄幻')) return 'linear-gradient(140deg,#2b2822,#131210)';
  if (g.includes('仙侠')) return 'linear-gradient(140deg,#385860,#1c3037)';
  if (g.includes('科幻')) return 'linear-gradient(140deg,#2f4657,#16242e)';
  if (g.includes('都市')) return 'linear-gradient(140deg,#9a4632,#4e2018)';
  if (g.includes('悬疑')) return 'linear-gradient(140deg,#34312c,#171513)';
  return 'linear-gradient(140deg,#3a4d55,#1f2e34)';
}
function statusTag(status) {
  if (status === '已完结') return 'tag--blue';
  if (status === '草稿') return 'tag--line';
  return 'tag--green';
}
function snapshotState() { return JSON.parse(JSON.stringify(state)); }
function restoreSnapshot(snap, msg) {
  state = snap; saveState(); renderProjectMenu(); go(currentPage); updateTopbar(); toast(msg || '已恢复');
}

/* ============================================================
   皮肤（极简白 / 纸墨 / 夜写）/ 导航 / 顶栏
============================================================ */
function loadSkin() {
  let s = 'quiet';
  try { const raw = localStorage.getItem(SKIN_KEY); if (SKINS.includes(raw)) s = raw; } catch (e) {}
  currentSkin = s;
  document.documentElement.dataset.skin = s;
  document.documentElement.removeAttribute('data-theme');
}
function skinMenuHtml() {
  return `<div class="skin-popover-head">选择皮肤</div>` + SKINS.map(k => {
    const m = SKIN_META[k]; const on = currentSkin === k;
    return `<button type="button" class="skin-option${on ? ' is-active' : ''}" role="menuitemradio" aria-checked="${on}" data-skin-option="${k}" onclick="setSkin('${k}')">` +
      `<span class="skin-swatch skin-swatch--${k}" aria-hidden="true"><i></i><i></i><i></i></span>` +
      `<span class="skin-option-body"><b>${m.name}<small>${m.en}</small></b><small>${m.desc}</small></span>` +
      `<span class="skin-check" aria-hidden="true">${icon('check', 'ico--sm')}</span></button>`;
  }).join('');
}
function updateSkinUI() {
  const meta = SKIN_META[currentSkin] || SKIN_META.quiet;
  const label = $('skinBtnLabel'); if (label) label.textContent = meta.name;
  const btn = $('skinBtn');
  if (btn) { btn.dataset.skin = currentSkin; btn.title = '切换皮肤：' + meta.name + '（' + meta.en + '）'; }
  document.querySelectorAll('.skin-option').forEach(b => {
    const on = b.dataset.skinOption === currentSkin;
    b.classList.toggle('is-active', on); b.setAttribute('aria-checked', String(on));
  });
}
function openSkinMenu() {
  const m = $('skinMenu'), b = $('skinBtn'); if (!m || !b) return;
  m.hidden = false; b.setAttribute('aria-expanded', 'true');
  const cur = m.querySelector('.skin-option.is-active') || m.querySelector('.skin-option');
  setTimeout(() => { if (cur && !m.hidden) { try { cur.focus({ preventScroll: true }); } catch (e) {} } }, 20);
}
function closeSkinMenu(focusBtn) {
  const m = $('skinMenu'), b = $('skinBtn'); if (!m || !b) return;
  const wasOpen = !m.hidden;
  m.hidden = true; b.setAttribute('aria-expanded', 'false');
  if (focusBtn && wasOpen) { try { b.focus({ preventScroll: true }); } catch (e) {} }
}
function toggleSkinMenu(e) {
  if (e) e.stopPropagation();
  const m = $('skinMenu'); if (!m) return;
  if (m.hidden) openSkinMenu(); else closeSkinMenu(true);
}
function skinMenuKey(e) {
  const m = $('skinMenu'); if (!m) return;
  const opts = Array.from(m.querySelectorAll('.skin-option')); if (!opts.length) return;
  const i = opts.indexOf(document.activeElement);
  if (e.key === 'ArrowDown') { e.preventDefault(); opts[(i + 1 + opts.length) % opts.length].focus(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); opts[(i - 1 + opts.length) % opts.length].focus(); }
  else if (e.key === 'Home') { e.preventDefault(); opts[0].focus(); }
  else if (e.key === 'End') { e.preventDefault(); opts[opts.length - 1].focus(); }
  else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeSkinMenu(true); }
  else if (e.key === 'Tab') { closeSkinMenu(); }
}
function setSkin(skin) {
  if (!SKINS.includes(skin)) return;
  const menuWasOpen = $('skinMenu') && !$('skinMenu').hidden;
  closeSkinMenu(menuWasOpen);
  if (skin === currentSkin && document.documentElement.dataset.skin === skin) return;
  const root = document.documentElement;
  root.classList.add('skin-switching');
  currentSkin = skin;
  root.dataset.skin = skin;
  try { localStorage.setItem(SKIN_KEY, skin); } catch (e) {}
  updateSkinUI();
  updateTopbar();
  renderProjectMenu();
  if (currentPage === 'library') renderLibrary();
  else if (currentPage === 'book') renderBook();
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('skin-switching')));
}
function isOverlayViewport() { return window.matchMedia('(max-width: 1020px)').matches; }
function syncSideState() {
  const s = $('side'); if (!s) return;
  const overlay = isOverlayViewport();
  if (!overlay && s.classList.contains('is-open')) { s.classList.remove('is-open'); overlayTriggers.side = null; }
  const open = s.classList.contains('is-open');
  const main = document.querySelector('.main');
  const bd = $('sideBackdrop');
  if (overlay && !open) { s.setAttribute('inert', ''); s.setAttribute('aria-hidden', 'true'); }
  else if (overlay && open) { s.removeAttribute('inert'); s.setAttribute('aria-hidden', 'false'); }
  else { s.removeAttribute('inert'); s.removeAttribute('aria-hidden'); }
  if (main) main.inert = overlay && open;
  if (bd) bd.classList.toggle('is-open', overlay && open);
  const mb = $('menuBtn'); if (mb) mb.setAttribute('aria-expanded', String(overlay && open));
}
function closeSidebar(opts) {
  const s = $('side'); if (!s) return;
  const wasOpen = s.classList.contains('is-open');
  s.classList.remove('is-open');
  overlayTriggers.side = null;
  syncSideState();
  if (wasOpen && !(opts && opts.noFocus) && isOverlayViewport()) {
    const trig = $('menuBtn');
    if (trig) setTimeout(() => { try { trig.focus({ preventScroll: true }); } catch (e) {} }, 0);
  }
}
function toggleSidebar() {
  const s = $('side'); if (!s) return;
  if (s.classList.contains('is-open')) { closeSidebar(); return; }
  overlayTriggers.side = (document.activeElement && document.activeElement !== document.body) ? document.activeElement : null;
  s.classList.add('is-open');
  syncSideState();
  if (isOverlayViewport()) {
    const t = s.querySelector('.nav-link.is-active') || s.querySelector('.nav-link');
    if (t) { try { t.focus({ preventScroll: true }); } catch (e) {} }
    setTimeout(() => {
      if (!s.classList.contains('is-open')) return;
      const ae = document.activeElement;
      if (ae && s.contains(ae)) return;
      const f = s.querySelector('.nav-link.is-active') || s.querySelector('.nav-link');
      if (f) { try { f.focus({ preventScroll: true }); } catch (e) {} }
    }, 30);
  }
}
function closeProjMenu() {
  const m = $('projMenu'); if (m) m.classList.remove('is-open');
  const p = $('projPill'); if (p) p.setAttribute('aria-expanded', 'false');
}
function toggleProjMenu(e) {
  if (e) e.stopPropagation();
  const m = $('projMenu'); if (!m) return;
  const open = !m.classList.contains('is-open');
  if (open) renderProjectMenu();
  m.classList.toggle('is-open', open);
  const p = $('projPill'); if (p) p.setAttribute('aria-expanded', String(open));
}
function renderProjectMenu() {
  const m = $('projMenu'); if (!m || !state) return;
  let html = '<div class="pm-label">切换当前作品</div>';
  state.books.forEach(b => {
    const st = bookStats(b);
    const cur = b.id === state.currentBookId;
    html += '<button class="pm-item' + (cur ? ' is-current' : '') + '" role="menuitem" onclick="openBook(\'' + b.id + '\');closeProjMenu()">' +
      '<span class="pm-cover" style="background:' + coverBg(b) + '">' + esc((b.title || '书').slice(0, 1)) + '</span>' +
      '<span class="pm-info"><b>' + esc(b.title) + '</b><small>' + esc(b.status) + ' · 定稿 ' + st.finalCount + '/' + st.total + ' 章</small></span>' +
      (cur ? '<span class="pm-check">' + icon('check', 'ico--sm') + '</span>' : '') + '</button>';
  });
  html += '<div class="pm-foot"><button class="btn btn--sm btn--ghost" style="flex:1" onclick="closeProjMenu();go(\'library\')">小说库</button><button class="btn btn--sm btn--soft" style="flex:1" onclick="closeProjMenu();newBook()">' + icon('plus', 'ico--sm') + '新建</button></div>';
  m.innerHTML = html;
}
document.addEventListener('click', e => {
  const m = $('projMenu');
  if (m && m.classList.contains('is-open') && !m.contains(e.target) && !e.target.closest('.project-pill')) closeProjMenu();
  const sm = $('skinMenu');
  if (sm && !sm.hidden && !sm.contains(e.target) && !e.target.closest('#skinBtn')) closeSkinMenu();
  const ncm = $('newCardMenu');
  if (ncm && !ncm.hidden && !ncm.contains(e.target) && !e.target.closest('#newCardBtn')) closeNewCardMenu();
});
function updateTopbar() {
  const book = currentBook();
  if (book) {
    const tp = $('topProject'); if (tp) tp.textContent = book.title;
    const tc = $('topCover'); if (tc) { tc.textContent = (book.title || '墨').slice(0, 1); tc.style.background = coverBg(book); }
    const kb = computeKnowledge(book);
    const badge = $('healthNavBadge');
    if (badge) { if (kb.issues.length) { badge.hidden = false; badge.textContent = kb.issues.length; } else badge.hidden = true; }
    refreshTasksBadge();
  } else {
    const tp = $('topProject'); if (tp) tp.textContent = '还没有作品';
    const tc = $('topCover'); if (tc) tc.textContent = '墨';
    const badge = $('healthNavBadge'); if (badge) badge.hidden = true;
  }
}
function knowledgeSub(book) {
  switch (archiveTab) {
    case 'chars': return book.characters.length + ' 张人物卡 · 档案、当前状态与出场记录';
    case 'plot': return flatten(book).length + ' 章章纲 · 目标 / 钩子 / 爽点 / 伏笔 / 人物';
    case 'fs': return book.foreshadow.length + ' 条伏笔 · 埋了什么、计划哪章收、收了没有';
    case 'settings': return book.settings.length + ' 张设定卡 · 世界规则、势力、地点、物品';
    case 'notes': return ensureNotes(book).length + ' 条笔记 · 随手记、AI 梳理与提取成卡片';
    default: return '故事当前状态 · 定稿后自动更新';
  }
}
function cardsSub(book) {
  if (!book) return '';
  return (book.characters.length + book.settings.length + book.foreshadow.length + flatten(book).length) +
    ' 张卡片 · 人物 ' + book.characters.length + ' · 设定 ' + book.settings.length + ' · 伏笔 ' + book.foreshadow.length + ' · 剧情 ' + flatten(book).length;
}
function notesSub(book) { return book ? ensureNotes(book).length + ' 条笔记 · 随手记、AI 梳理与提取成卡片' : ''; }
function ledgerSub(book) {
  if (!book) return '';
  const n = book.settings.length + book.characters.length + flatten(book).length + book.timeline.length;
  const wb = book.writebacks[0];
  return n + ' 条底账记录 · ' + (wb ? '最近同步：' + wb.label + (wb.at ? ' · ' + wb.at : '') : '还没有同步记录');
}
function pageSub(page) {
  const book = currentBook();
  switch (page) {
    case 'library': return state.books.length + ' 部作品 · 从书架上选一本继续';
    case 'book': return book ? book.status + ' · 定稿 ' + bookStats(book).finalCount + '/' + bookStats(book).total + ' 章' : '';
    case 'idea': return '把一个想法变成能写的大纲';
    case 'outline': return book ? '共 ' + flatten(book).length + ' 章 · 改完自动保存' : '';
    case 'write': { const info = book ? findChapter(book, writeChapterId) : null; return info ? '第 ' + info.no + ' 章 · ' + (info.ch.title || '') : ''; }
    case 'cards': return cardsSub(book);
    case 'notes': return notesSub(book);
    case 'archive': return ledgerSub(book);
    case 'skills': return skillsSub();
    case 'writebacks': return book ? book.writebacks.length + ' 次回写 · 可追溯、可回滚（含快照的记录可回滚）' : '';
    case 'aiRules': return '模型档位、硬规则与生成偏好';
    case 'tasks': { if (!book) return ''; const ts = ensureAiTasks(book); const run = ts.filter(t => t.status === 'running').length; return (run ? run + ' 个执行中 · ' : '') + '共 ' + ts.length + ' 个任务 · 每次 AI 协助都是一个独立会话'; }
    case 'health': return '帮你记住该记住的、看见做得好的、指出该改该删的';
    case 'finish': return '完结检查与导出';
    case 'guide': return '3 分钟看懂怎么用';
    default: return '';
  }
}
function go(page) {
  if (Object.prototype.hasOwnProperty.call(CARD_ALIASES, page)) {
    cardsTab = CARD_ALIASES[page]; cardsSearch = ''; page = 'cards';
  } else if (Object.prototype.hasOwnProperty.call(PAGE_ALIASES, page)) {
    archiveTab = PAGE_ALIASES[page]; page = 'archive';
    archiveSearch = ''; kbMobileDetail = false; notePanel = null; noteExtractDraft = null;
    noteFiltersOpen = false; noteQuickOpen = false;
  }
  hideToast();
  if (page !== 'write') { const we = $('wrEditing'); if (we) we.hidden = true; }
  if (page === 'write') ensureWriteChapter();
  else if (document.body.classList.contains('focus-mode')) {
    document.body.classList.remove('focus-mode');
    const fb = $('focusBtn'); if (fb) { fb.textContent = '专注'; fb.setAttribute('aria-pressed', 'false'); }
  }
  currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('is-active', p.id === 'page-' + page));
  const crumb = $('crumbPage'); if (crumb) crumb.textContent = page === 'cards' ? cardsPageTitle() : (PAGE_TITLES[page] || page);
  const sub = $('pageSub'); if (sub) sub.textContent = pageSub(page);
  closeSidebar();
  updateNavActive();
  if (page === 'library') renderLibrary();
  if (page === 'book') renderBook();
  if (page === 'idea') renderIdea();
  if (page === 'outline') renderOutline();
  if (page === 'write') renderWrite();
  if (page === 'cards') renderCards();
  if (page === 'notes') renderNotes();
  if (page === 'archive') renderKnowledge();
  if (page === 'skills') renderSkills();
  if (page === 'writebacks') renderWritebacks();
  if (page === 'aiRules') renderAiRules();
  if (page === 'tasks') renderTasks();
  if (page === 'health') renderHealth();
  if (page === 'finish') renderFinish();
  if (page === 'guide') renderGuide();
  const content = $('content'); if (content) content.scrollTop = 0;
  updateTopbar();
}
function openKnowledgeItem(tab, id) {
  if (tab === 'note' || tab === 'notes') { archiveSel.note = id || archiveSel.note; notePanel = null; noteExtractDraft = null; go('notes'); return; }
  const kind = tab === 'chars' || tab === 'char' ? 'char' : tab === 'settings' || tab === 'setting' ? 'setting' : tab === 'fs' ? 'fs' : tab === 'plot' ? 'plot' : null;
  if (!kind) { go('cards'); return; }
  cardsTab = kind === 'char' ? 'chars' : kind === 'setting' ? 'settings' : kind === 'fs' ? 'fs' : 'plot';
  cardsSearch = ''; kbMobileDetail = false; notePanel = null; noteExtractDraft = null;
  noteFiltersOpen = false; noteQuickOpen = false;
  go('cards');
  if (id) openCardDrawer(kind, id);
}
function openBook(id, page) {
  if (!state.books.some(b => b.id === id)) return;
  state.currentBookId = id;
  writeChapterId = null; olSelectedId = null; archiveTab = 'overview';
  cardsTab = 'all'; cardsSearch = ''; cardsCharFilter = 'all'; cardsTypeFilter = 'all'; cardsFsFilter = 'all'; cardsPlotFilter = 'all';
  ledgerLayer = 'settings'; ledgerSearch = ''; tasksStatusFilter = 'all'; tasksTypeFilter = 'all'; skillsSearch = '';
  archiveSel = { chars: null, plot: null, fs: null, settings: null, note: null };
  archiveSearch = ''; archiveFsFilter = 'all'; archiveSetFilter = 'all'; archivePlotVol = 'all';
  kbMobileDetail = false; noteStatusFilter = 'all'; noteGroupFilter = 'all'; noteTypeFilter = 'all';
  noteFiltersOpen = false; noteQuickOpen = false;
  notePanel = null; noteExtractDraft = null; pendingNoteImage = null;
  writeTab = 'task';
  saveState(); renderProjectMenu(); closeProjMenu(); go(page || 'book');
}

/* ============================================================
   页面骨架
============================================================ */
function pageHead(title, sub, actions) {
  const eb = PAGE_EYEBROWS[String(title).trim()] || ['MZ', '墨舟'];
  return `<div class="page-head"><div><div class="page-eyebrow" aria-hidden="true"><span class="pe-en">${eb[0]}</span><span class="pe-cn">${eb[1]}</span></div><h1>${title}</h1>` +
    (sub ? `<div class="page-head-sub">${sub}</div>` : '') + `</div>` +
    (actions ? `<div class="page-head-actions">${actions}</div>` : '') + `</div>`;
}
function navHtml() {
  return NAV.filter(sec => !sec.ai || advMode).map(sec =>
    `<div class="nav-group${sec.ai ? ' nav-group--ai' : ''}"><div class="nav-label">${sec.label}</div>` +
    sec.items.map(it =>
      `<button class="nav-link" data-page="${it.page}"${it.tab ? ` data-tab="${it.tab}"` : ''} onclick="${it.page === 'cards' ? `openCardsTab('${it.tab}')` : `go('${it.page}')`}">${icon(it.ic)}<span>${it.label}</span>${it.page === 'health' ? '<span class="nav-badge" id="healthNavBadge" hidden></span>' : ''}${it.page === 'tasks' ? '<span class="nav-badge nav-badge--run" id="tasksNavBadge" hidden></span>' : ''}</button>`
    ).join('') + `</div>`
  ).join('');
}
function updateNavActive() {
  document.querySelectorAll('.nav-link').forEach(n => {
    const on = n.dataset.page === 'cards' ? (currentPage === 'cards' && cardsTab === n.dataset.tab) : currentPage === n.dataset.page;
    n.classList.toggle('is-active', on);
    if (on) n.setAttribute('aria-current', 'page'); else n.removeAttribute('aria-current');
  });
}
function renderSideNav() {
  const nav = $('sideNav'); if (!nav) return;
  nav.innerHTML = navHtml();
  const ab = $('advBtn'); if (ab) ab.setAttribute('aria-pressed', String(!!advMode));
  updateNavActive(); updateTopbar();
}
function toggleAdvMode(force) {
  const next = typeof force === 'boolean' ? force : !advMode;
  if (next === advMode) return;
  advMode = next; try { localStorage.setItem(ADV_KEY, advMode ? '1' : '0'); } catch (e) {}
  renderSideNav();
  if (!advMode && AI_PAGES.includes(currentPage)) { go('book'); toast('已收起 AI 后台'); return; }
  if (AI_PAGES.includes(currentPage)) { go(currentPage); }
  else updateTopbar();
  toast(advMode ? '已开启高级模式 · AI 后台已展开' : '已关闭高级模式 · AI 后台已收起');
}
function buildShell() {
  $('app').innerHTML =
    `<div class="shell">` +
      `<div class="side-backdrop" id="sideBackdrop" onclick="closeSidebar()"></div>` +
      `<aside class="side" id="side" aria-label="主导航" tabindex="-1">` +
        `<div class="brand"><div class="brand-seal" aria-hidden="true">墨</div><div><div class="brand-name">墨舟</div><div class="brand-sub">小说写作台</div></div></div>` +
        `<nav class="side-nav" id="sideNav" aria-label="侧栏导航">${navHtml()}</nav>` +
        `<div class="side-foot"><div class="side-tools">` +
          `<button class="tool-btn" onclick="go('guide')">${icon('helpCircle')}<span>使用指南</span></button>` +
          `<button class="tool-btn skin-btn" id="skinBtn" data-skin="${currentSkin}" onclick="toggleSkinMenu(event)" aria-haspopup="menu" aria-expanded="false" aria-controls="skinMenu" title="切换皮肤">${icon('layers')}<span>皮肤 · <span id="skinBtnLabel">${(SKIN_META[currentSkin] || SKIN_META.quiet).name}</span></span></button>` +
          `<button class="tool-btn adv-btn" id="advBtn" onclick="toggleAdvMode()" aria-pressed="${advMode}" title="高级模式：显示 AI 后台（知识库 / 技能库 / 回写记录 / 模型与规则 / AI 任务）">${icon('command')}<span>高级模式</span><span class="switch" aria-hidden="true"><i></i></span></button>` +
        `</div>` +
        `<div class="skin-popover" id="skinMenu" role="menu" aria-label="切换皮肤" hidden onkeydown="skinMenuKey(event)">${skinMenuHtml()}</div></div>` +
      `</aside>` +
      `<div class="main">` +
        `<header class="topbar">` +
          `<button class="btn btn--icon btn--ghost mobile-toggle" id="menuBtn" onclick="toggleSidebar()" aria-label="打开导航菜单" aria-controls="side" aria-expanded="false">${icon('menu')}</button>` +
          `<button class="project-pill" id="projPill" onclick="toggleProjMenu(event)" title="切换当前作品" aria-haspopup="menu" aria-expanded="false">` +
            `<span class="pp-cover" id="topCover">墨</span><span class="pp-name" id="topProject">—</span>${icon('chevronDown', 'ico--sm')}` +
          `</button>` +
          `<span class="crumb-sep" aria-hidden="true">/</span><span class="crumb-page" id="crumbPage">小说库</span>` +
          `<div class="top-actions">` +
            `<button class="cmd-btn" onclick="openPalette()" title="快速跳转与操作（⌘K）" aria-label="快速跳转与操作">${icon('command')}<span class="kbd">⌘K</span></button>` +
          `</div>` +
          `<div class="project-menu" id="projMenu" role="menu" aria-label="切换当前作品"></div>` +
        `</header>` +
        `<main class="content" id="content"><div id="pageHost"></div></main>` +
      `</div>` +
    `</div>`;

  $('overlayRoot').innerHTML =
    `<div class="modal-backdrop" id="modalBackdrop" onclick="backdropClose(event)"><div class="modal" id="modalBox" role="dialog" aria-modal="true" tabindex="-1"></div></div>` +
    `<div class="sheet-backdrop" id="sheetBackdrop" onclick="if(event.target.id==='sheetBackdrop')closeSheet()"><div class="sheet" id="sheetBox" role="dialog" aria-modal="true" tabindex="-1"></div></div>` +
    `<div class="drawer-backdrop" id="drawerBackdrop" onclick="closeDrawer()"></div>` +
    `<aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="drawerTitle" tabindex="-1" inert>` +
      `<div class="drawer-head"><div><div class="drawer-kind" id="drawerKind"></div><h2 id="drawerTitle"></h2></div><button class="x-btn" onclick="closeDrawer()" aria-label="关闭">×</button></div>` +
      `<div class="drawer-body" id="drawerBody"></div><div class="drawer-foot"><button class="btn btn--ghost" onclick="closeDrawer()">关闭</button></div>` +
    `</aside>` +
    `<div class="palette-backdrop" id="paletteBackdrop" onclick="if(event.target.id==='paletteBackdrop')closePalette()"><div class="palette" role="dialog" aria-modal="true" aria-label="命令面板" tabindex="-1">` +
      `<input class="palette-input" id="paletteInput" aria-label="搜索页面与操作" placeholder="跳到页面、执行操作……（↑↓ 选择，回车确认，Esc 关闭）" oninput="paletteIdx=0;renderPalette()" onkeydown="paletteKey(event)">` +
      `<div class="palette-list" id="paletteList" role="listbox"></div>` +
    `</div></div>` +
    `<div class="coach" id="coachCard" hidden>` +
      `<div class="coach-head"><b>欢迎使用 墨舟</b><button class="x-btn" onclick="closeOnboarding()" aria-label="关闭引导">×</button></div>` +
      `<p>侧栏分五组：写作 / 故事档案 / 助手 / AI 后台 / 收尾。「故事档案」里的卡片是日常主入口；知识库是 AI 的事实底账，技能库是跨作品的方法论——AI 后台默认折叠，可在侧栏底部开启「高级模式」后再看。每一步都会真的改变数据，刷新不丢。</p>` +
      `<p class="hint">建议打开《试写短篇 · 三天写一本》，3 章走完整个流程。</p>` +
      `<div class="coach-act"><button class="btn btn--sm btn--ghost" onclick="closeOnboarding()">直接开始</button><button class="btn btn--sm btn--primary" onclick="closeOnboarding();go('guide')">看使用指南</button></div>` +
    `</div>` +
    `<div class="toast" id="toast" role="status" aria-live="polite"><span id="toastMsg"></span><button class="toast-act" id="toastAct" hidden onclick="runToastAction()"></button></div>`;
}

function buildPages() {
  const dynamic = ['library', 'book', 'idea', 'cards', 'notes', 'archive', 'skills', 'writebacks', 'aiRules', 'tasks', 'health', 'finish', 'guide'];
  let html = dynamic.map(p => `<section class="page" id="page-${p}"></section>`).join('');

  html +=
    `<section class="page" id="page-outline">` +
      `<div class="page-head"><div><div class="page-eyebrow" aria-hidden="true"><span class="pe-en">OUTLINE</span><span class="pe-cn">大纲</span></div><h1>大纲</h1><div class="page-head-sub" id="olSub"></div></div>` +
        `<div class="page-head-actions"><button class="btn btn--ghost" onclick="openOutlineHelp()">不会写？</button><button class="btn btn--primary" onclick="writeSelectedChapter()">去写这一章 →</button></div></div>` +
      `<div class="outline-layout">` +
        `<aside class="card outline-tree">` +
          `<div class="tree-head"><span>卷 / 章</span><button class="btn btn--sm btn--soft" onclick="addVolume()">${icon('plus', 'ico--sm')}卷</button></div>` +
          `<div class="tree-list" id="olList"></div>` +
          `<div class="tree-tip">点章节编辑；悬停或聚焦后可用 ↑ ↓ 移动、✕ 删除。修改自动保存，写作台的任务卡会跟着变。</div>` +
        `</aside>` +
        `<div class="card outline-form">` +
          `<div class="of-head"><div class="of-title" id="olTitle">章节</div><button class="btn btn--sm btn--quiet" onclick="deleteSelectedChapter()">删除本章</button></div>` +
          `<div class="of-body">` +
            `<div class="of-section"><div class="eyebrow">这一章写什么</div>` +
              `<div class="form-grid">` +
                `<label class="field"><span class="field-label">章节标题</span><input class="input" id="olTitleInput" oninput="olField('title', this.value)"></label>` +
                `<label class="field"><span class="field-label">所属卷（移动章节）</span><select class="select" id="olVolumeSelect" onchange="moveChapterToVolume(this.value)"></select></label>` +
              `</div>` +
              `<label class="field"><span class="field-label">本章目标（一句话，会出现在任务卡里）</span><input class="input" id="olGoal" oninput="olField('goal', this.value)"><span class="field-help">白话：这一章主角要做什么？一句话就够，不用写得好听。</span></label>` +
            `</div>` +
            `<div class="of-section"><div class="eyebrow">节奏与钩子</div>` +
              `<div class="form-grid">` +
                `<div class="field"><span class="field-label">章节类型</span>` +
                  `<div class="field-row"><select class="select" id="olType" aria-label="章节类型" onchange="olField('type', this.value)">${CHAPTER_TYPES.map(t => `<option>${t}</option>`).join('')}</select><button class="btn btn--sm btn--soft" onclick="adviseType()">AI 建议</button></div>` +
                  `<span class="field-help">不确定选哪个？选「铺垫」就行。但一整卷别全是铺垫。</span><div class="field-help" id="olTypeMeta"></div><div class="type-advice" id="olTypeAdvice" hidden></div>` +
                `</div>` +
                `<label class="field"><span class="field-label">章末钩子（结尾留什么悬念）</span><input class="input" id="olHook" oninput="olField('hook', this.value)"><span class="field-help">读完最后一段，读者会想看下一章吗？把那个悬念写成一句话。</span></label>` +
              `</div>` +
              `<label class="field"><span class="field-label">爽点 / 兑现（这一章最过瘾的点）</span><input class="input" id="olPayoff" oninput="olField('payoff', this.value)"><span class="field-help">这一章最让读者觉得过瘾、解气的点是什么？</span></label>` +
            `</div>` +
            `<div class="of-section"><div class="eyebrow">线索与人物</div>` +
              `<div class="form-grid">` +
                `<div class="field"><span class="field-label">待埋伏笔（先埋下，以后再解释）</span><div class="chips" id="olPlant"></div><span class="field-help">可以先空着。埋 = 这一章悄悄留下、以后再解释的线索。</span></div>` +
                `<div class="field"><span class="field-label">待收伏笔（以前埋下，这一章回收）</span><div class="chips" id="olResolve"></div><span class="field-help">可以先空着。收 = 以前埋下的线索，这一章给出答案。</span></div>` +
              `</div>` +
              `<label class="field"><span class="field-label">出场人物（这一章会出现谁）</span><div class="chips" id="olChars"></div><span class="field-help">这一章会出现谁？空着也没关系。</span></label>` +
            `</div>` +
            `<div class="callout callout--brand">这里是大纲，也是写作台任务卡的唯一来源。定稿后，本章的伏笔 / 人物 / 时间线会自动写进故事卡片，并同步到 AI 底账。</div>` +
          `</div>` +
        `</div>` +
      `</div>` +
    `</section>`;

  html +=
    `<section class="page page--write" id="page-write">` +
      `<div class="write-layout" id="writeLayout">` +
        `<aside class="card chapter-pane" id="chapterPane">` +
          `<div class="pane-head"><span>章节</span><span id="wrTreeCount"></span></div>` +
          `<div class="chapter-list" id="writeTree"></div>` +
        `</aside>` +
        `<section class="editor-card">` +
          `<div class="editor-top">` +
            `<button class="btn btn--sm btn--ghost btn--icon" id="wrPaneLeftBtn" onclick="toggleWritePane('left')" title="收起章节列表（⌘B）" aria-label="收起章节列表" aria-expanded="true">${icon('list', 'ico--sm')}</button>` +
            `<span class="chapter-badge" id="wrNo">第 1 章</span>` +
            `<input class="chapter-title-input" id="wrTitle" aria-label="章节标题" oninput="wrTitleInput(this.value)">` +
            `<div class="editor-tools">` +
              `<button class="btn btn--sm btn--soft" onclick="openAiSheet('whole')">${icon('wand', 'ico--sm')}一键写</button>` +
              `<button class="btn btn--sm btn--ghost" onclick="openPolishModal()">AI 润色</button>` +
              `<button class="btn btn--sm btn--ghost" onclick="submitReview()">提交审校</button>` +
              `<button class="btn btn--sm btn--ghost btn--icon" id="wrPaneRightBtn" onclick="toggleWritePane('right')" title="收起助手面板" aria-label="收起助手面板" aria-expanded="true">${icon('notes', 'ico--sm')}</button>` +
              `<button class="btn btn--sm btn--ghost" id="focusBtn" onclick="toggleFocus()" title="隐藏侧栏和助手面板，专心写" aria-pressed="false">专注</button>` +
              `<button class="btn btn--sm btn--primary" id="wrFinalBtn" onclick="finalizeCurrentChapter()">定稿</button>` +
            `</div>` +
          `</div>` +
          `<div class="polish-bar" id="polishBar" hidden></div>` +
          `<textarea class="editor-paper" id="editorTA" spellcheck="false" aria-label="章节正文" placeholder="从这里开始写这一章……"></textarea>` +
          `<div class="sel-toolbar" id="selToolbar" role="toolbar" aria-label="选中文字操作" hidden>` +
            `<button onmousedown="event.preventDefault()" onclick="selectionAction('rewrite')">改写选中</button>` +
            `<button onmousedown="event.preventDefault()" onclick="selectionAction('expand')">扩写选中</button>` +
            `<button onmousedown="event.preventDefault()" onclick="selectionAction('lookup')">查设定</button>` +
          `</div>` +
          `<div class="ai-sheet" id="aiSheet" hidden>` +
            `<div class="as-head"><b>一键写</b><div class="as-modes" id="aiSheetModes"></div><button class="x-btn" onclick="closeAiSheet()" aria-label="关闭一键写">×</button></div>` +
            `<div class="as-status" id="aiSheetStatus"></div>` +
            `<div class="as-text" id="aiSheetText"></div>` +
            `<div class="as-foot"><button class="btn btn--sm btn--ghost" onclick="regenAiSheet()">换一版</button><span class="spacer"></span><span class="hint">草稿不会自动保存，定稿前可随时改</span>` +
              `<button class="btn btn--sm btn--ghost" onclick="applyAiSheet('append')">追加到正文</button>` +
              `<button class="btn btn--sm btn--primary" id="aiSheetReplace" onclick="applyAiSheet('replace')">替换正文</button></div>` +
          `</div>` +
          `<div class="editor-foot">` +
            `<span class="status-chip" id="wrStatus">未开始</span>` +
            `<span class="wr-editing" id="wrEditing" hidden><i aria-hidden="true"></i>编辑中</span>` +
            `<span class="saved" id="wrSaved">已保存</span>` +
            `<span class="spacer"></span>` +
            `<div class="word-meter" id="wrMeter"></div>` +
            `<button class="btn btn--sm btn--soft" id="wrNextBtn" onclick="goNextChapter()" hidden>下一章 →</button>` +
          `</div>` +
        `</section>` +
        `<aside class="card side-pane">` +
          `<div class="pane-stamp" aria-hidden="true">笺</div>` +
          `<div class="tabs">` +
            `<button class="tab is-active" data-rtab="task" onclick="setWriteTab('task')">任务卡</button>` +
            `<button class="tab" data-rtab="review" onclick="setWriteTab('review')">审校 <span class="tab-badge" id="reviewBadge" hidden>0</span></button>` +
            `<button class="tab" data-rtab="refs" onclick="setWriteTab('refs')">参考</button>` +
          `</div>` +
          `<div class="tab-body"><div class="rsec is-active" id="rsec-task"></div><div class="rsec" id="rsec-review"></div><div class="rsec" id="rsec-refs"></div></div>` +
        `</aside>` +
      `</div>` +
    `</section>`;

  $('pageHost').innerHTML = html;
}

/* ============================================================
   小说库
============================================================ */
function splitBookTitle(title) {
  const t = String(title || '未命名').trim();
  const parts = t.split('·').map(s => s.trim()).filter(Boolean);
  if (parts.length >= 2) return [parts[0], parts.slice(1).join(' · ')];
  if (t.length <= 2) return [t, ''];
  const cut = t.length <= 4 ? Math.ceil(t.length / 2) : 4;
  return [t.slice(0, cut), t.slice(cut)];
}
function inkCoverClass(book) {
  const g = book.genre || '';
  if (/仙侠|科幻/.test(g)) return 'i-cover--dai';
  if (/都市|其他/.test(g)) return 'i-cover--paper';
  return 'i-cover--ink';
}
function nightArtClass(book) {
  const g = book.genre || '';
  if (/仙侠|悬疑/.test(g)) return 'n-art--dai';
  if (/都市|其他/.test(g)) return 'n-art--green';
  return 'n-art--guixu';
}
function nightArtChar(book) {
  const t = String(book.title || '书').split('·')[0].trim() || '书';
  return t.length >= 2 ? t.slice(1, 2) : t.slice(0, 1);
}
function libChapterPct(cur) {
  const info = flatten(cur).find(x => x.ch.status !== 'final') || flatten(cur)[0];
  if (!info) return { info: null, w: 0, target: 0, pct: 0 };
  const w = chapterWords(info.ch); const target = (cur.contract && cur.contract.wordsPerChapter) || 0;
  return { info, w, target, pct: target ? Math.min(100, Math.round(w / target * 100)) : 0 };
}

function renderContinueQuiet(cur, ci) {
  const title = ci.ch.title || '未命名章节';
  return `<section class="q-continue" aria-label="继续写作">` +
    `<div class="q-continue-text"><p class="q-continue-kicker"><span class="q-pulse" aria-hidden="true"></span>继续写作 · ${esc(cur.title)}</p>` +
    `<p class="q-continue-title">第 ${ci.no} 章 · ${esc(title)}</p>` +
    `<p class="q-continue-excerpt">${esc(ci.ch.goal || cur.oneLiner || '')}</p></div>` +
    `<div class="q-continue-meta"><span class="q-continue-words"><b>${fmt(ci.w)}</b> / ${fmt(ci.target)} 字</span>` +
    `<span class="q-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${ci.pct}" aria-label="本章字数进度"><span style="width:${ci.pct}%"></span></span></div>` +
    `<button class="btn btn--primary q-continue-btn" onclick="selectWriteChapter('${ci.ch.id}')">继续写第 ${ci.no} 章 · ${esc(title)} ${icon('chevronRight', 'ico--sm')}</button>` +
  `</section>`;
}
function renderContinueInk(cur, ci) {
  const title = ci.ch.title || '未命名章节';
  return `<section class="i-continue" aria-label="继续写作">` +
    `<div><p class="i-kicker"><span class="i-seal i-seal--sm" aria-hidden="true">续</span>继续写作 · ${esc(cur.title)}</p>` +
    `<h2 class="i-continue-title"><span class="i-continue-chap">第 ${ci.no} 章</span>${esc(title)}</h2>` +
    `<p class="i-continue-excerpt">${esc(ci.ch.goal || cur.oneLiner || '')}</p></div>` +
    `<div class="i-continue-right"><p class="i-continue-words"><b>${fmt(ci.w)}</b> / ${fmt(ci.target)} 字</p>` +
    `<span class="i-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${ci.pct}" aria-label="本章字数进度"><span style="width:${ci.pct}%"></span></span>` +
    `<button class="btn btn--primary" onclick="selectWriteChapter('${ci.ch.id}')">继续写第 ${ci.no} 章 · ${esc(title)} ${icon('chevronRight', 'ico--sm')}</button></div>` +
  `</section>`;
}
function renderContinueNight(cur, ci) {
  const title = ci.ch.title || '未命名章节';
  const vols = cur.outline || []; const vi = vols.indexOf(ci.vol);
  const volNo = vi >= 0 ? vi + 1 : 1;
  return `<section class="n-continue" aria-label="继续写作">` +
    `<span class="n-continue-cover" aria-hidden="true"><span>${esc((cur.title || '书').slice(0, 1))}</span><small>VOL.${volNo}</small></span>` +
    `<div class="n-continue-main"><p class="n-kicker"><span class="n-live-dot" aria-hidden="true"></span>继续写作 · ${esc(cur.title)}</p>` +
    `<h2 class="n-continue-title">第 ${ci.no} 章 · ${esc(title)}</h2>` +
    `<p class="n-continue-excerpt">${esc(ci.ch.goal || cur.oneLiner || '')}</p>` +
    `<div class="n-continue-prog"><span class="n-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${ci.pct}" aria-label="本章字数进度"><span style="width:${ci.pct}%"></span></span><span><b>${fmt(ci.w)}</b> / ${fmt(ci.target)} 字</span></div></div>` +
    `<div class="n-continue-act"><button class="btn btn--primary" onclick="selectWriteChapter('${ci.ch.id}')">继续写 ${icon('chevronRight', 'ico--sm')}</button></div>` +
  `</section>`;
}

function renderLibraryQuiet(books, ci) {
  let html = '';
  if (ci.info) html += renderContinueQuiet(ci.cur, ci.info);
  html += `<section class="q-books" aria-label="全部作品"><div class="q-books-head"><h2 class="q-h2">全部作品 <span class="q-h2-count">${books.length}</span></h2></div><div class="q-books-list">`;
  html += books.map(b => {
    const st = bookStats(b); const curB = b.id === state.currentBookId;
    return `<button class="q-book${curB ? ' q-book--live' : ''}${b.status === '草稿' ? ' q-book--draft' : ''}" onclick="openBook('${b.id}')" aria-label="打开《${esc(b.title)}》，${esc(b.status)}，已写 ${fmt(st.words)} 字">` +
      `<span class="q-cover" aria-hidden="true">${esc((b.title || '书').slice(0, 1))}</span>` +
      `<span class="q-book-main"><span class="q-book-title"><span>${esc(b.title)}</span><span class="tag ${statusTag(b.status)}">${esc(b.status)}</span>${curB ? '<span class="q-current">当前</span>' : ''}</span>` +
      `<span class="q-book-meta">${esc(b.genre || '未分类')} · ${st.total} 章 · 已定稿 ${st.finalCount} 章 · 目标 ${fmt(st.target)} 字</span></span>` +
      `<span class="q-book-prog"><span class="q-prog-row"><span>${fmt(st.words)} / ${fmt(st.target)} 字</span><span>${st.pct}%</span></span><span class="q-bar" aria-hidden="true"><span style="width:${st.pct}%"></span></span></span>` +
      `<span class="q-book-arrow" aria-hidden="true">${icon('chevronRight', 'ico--sm')}</span>` +
    `</button>`;
  }).join('');
  html += `<button class="q-new" onclick="newBook()"><span class="q-new-icon" aria-hidden="true">${icon('plus')}</span><span class="q-new-text"><b>新建小说</b><small>从一句想法开始，先搭好大纲和人物</small></span><span class="q-new-arrow" aria-hidden="true">${icon('chevronRight')}</span></button>`;
  html += `</div></section>`;
  return html;
}

function renderLibraryInk(books, ci) {
  let html = '';
  if (ci.info) html += renderContinueInk(ci.cur, ci.info);
  html += `<section class="i-shelf" aria-label="全部作品"><div class="i-shelf-head"><h2 class="i-h2">全部作品<span class="i-h2-count">${books.length} 部</span></h2></div><div class="i-shelf-grid">`;
  html += books.map(b => {
    const st = bookStats(b); const curB = b.id === state.currentBookId;
    const names = splitBookTitle(b.title); const genre = b.genre || '其他';
    return `<button class="i-book${curB ? ' is-current' : ''}${b.status === '草稿' ? ' i-book--draft' : ''}" onclick="openBook('${b.id}')" aria-label="打开《${esc(b.title)}》，${esc(b.status)}，已写 ${fmt(st.words)} 字">` +
      `<span class="i-cover ${inkCoverClass(b)}" aria-hidden="true"><span class="i-cover-frame"></span><span class="i-cover-status">${curB ? '当前作品' : esc(b.status)}</span>` +
      `<span class="i-cover-title">${esc(names[0])}</span>${names[1] ? `<span class="i-cover-sub">${esc(names[1])}</span>` : ''}` +
      `<span class="i-cover-seal">${esc(genre.slice(0, 1))}</span><span class="i-cover-foot">${esc(genre)} · ${st.total} 章</span></span>` +
      `<span class="i-book-info"><span class="i-book-name">${esc(b.title)}</span><span class="i-book-meta">已定稿 ${st.finalCount} 章 · 目标 ${fmt(st.target)} 字</span>` +
      `<span class="i-book-prog"><span class="i-bar" aria-hidden="true"><span style="width:${st.pct}%"></span></span><span class="i-book-pct">${st.pct}%</span></span></span>` +
    `</button>`;
  }).join('');
  html += `<button class="i-book i-book--new" onclick="newBook()"><span class="i-book-new-icon" aria-hidden="true">${icon('plus')}</span><span class="i-book-new-name">新建小说</span><span class="i-book-new-sub">从一句想法开始<br>先立卷，再落笔</span></button>`;
  html += `</div></section>`;
  return html;
}

function renderLibraryNight(books, ci) {
  let html = '';
  if (ci.info) html += renderContinueNight(ci.cur, ci.info);
  html += `<section class="n-library" aria-label="全部作品"><div class="n-section-head"><h2 class="n-h2">全部作品 <span class="n-h2-count">${books.length}</span></h2></div><div class="n-grid">`;
  html += books.map(b => {
    const st = bookStats(b); const curB = b.id === state.currentBookId;
    const draft = b.status === '草稿';
    const genre = b.genre || '其他';
    return `<article class="n-card${curB ? ' is-current' : ''}${draft ? ' n-card--draft' : ''}"><button class="n-card-btn" onclick="openBook('${b.id}')" aria-label="打开《${esc(b.title)}》，${esc(b.status)}，已写 ${fmt(st.words)} 字">` +
      `<span class="n-card-art ${nightArtClass(b)}" aria-hidden="true"><span class="n-art-char">${esc(nightArtChar(b))}</span>` +
      `<span class="n-badge ${draft ? 'n-badge--draft' : 'n-badge--live'}">${draft ? '' : '<i></i>'}${esc(b.status)}</span>` +
      `<span class="n-badge n-badge--genre">${esc(genre)}</span></span>` +
      `<span class="n-card-body"><span class="n-card-name">${esc(b.title)}</span>` +
      `<span class="n-card-meta">${st.total} 章 · 已定稿 ${st.finalCount} 章 · ${fmt(st.target)} 字目标</span>` +
      `<span class="n-card-prog"><span class="n-bar" aria-hidden="true"><span style="width:${st.pct}%"></span></span><span class="n-card-words">${fmt(st.words)} / ${fmt(st.target)} 字</span></span>` +
      `<span class="n-card-foot"><span>${curB ? '当前作品' : '目标 ' + fmt(st.target) + ' 字'}</span><span class="n-card-go">${icon('chevronRight', 'ico--sm')}</span></span></span>` +
    `</button></article>`;
  }).join('');
  html += `</div><button class="n-new" onclick="newBook()"><span class="n-new-icon" aria-hidden="true">${icon('plus')}</span><span class="n-new-text"><span class="n-new-name">新建小说</span><span class="n-new-sub">从一句话想法开始，先搭好大纲和人物，再动笔</span></span><span class="n-new-arrow" aria-hidden="true">${icon('chevronRight', 'ico--sm')}</span></button></section>`;
  return html;
}

function renderLibrary() {
  const books = state.books;
  const cur = currentBook();
  const info = libChapterPct(cur);
  const sub = cur && info.info
    ? `${books.length} 部作品 · 正在写《${cur.title}》 · 第 ${info.info.no} 章`
    : `${books.length} 部作品 · 从书架上选一本继续`;
  let html = pageHead('小说库', esc(sub), `<button class="btn btn--ghost lib-new-btn" onclick="newBook()">${icon('plus')}新建小说</button>`);
  const ci = info.info ? { cur, info: info.info, no: info.info.no, ch: info.info.ch, vol: info.info.vol, w: info.w, target: info.target, pct: info.pct } : { cur, info: null };
  if (currentSkin === 'ink') html += renderLibraryInk(books, ci);
  else if (currentSkin === 'night') html += renderLibraryNight(books, ci);
  else html += renderLibraryQuiet(books, ci);
  $('page-library').innerHTML = html;
}

/* ============================================================
   全书页（项目首页）
============================================================ */
function renderBook() {
  const book = currentBook();
  if (!book) {
    $('page-book').innerHTML = `<div class="empty">${icon('library', 'ico--lg')}<div>还没有作品</div><div class="empty-actions"><button class="btn btn--primary" onclick="go('library')">去小说库</button></div></div>`;
    return;
  }
  const st = bookStats(book);
  const all = flatten(book);
  const next = all.find(x => x.ch.status !== 'final') || null;
  const remain = Math.max(0, (book.contract.totalWords || 0) - st.words);
  const days = book.contract.dailyTarget ? Math.ceil(remain / book.contract.dailyTarget) : 0;
  const c = book.contract || {};
  let html = pageHead('全书', `${esc(book.status)} · 共 ${st.total} 章 · 定稿 ${st.finalCount} 章`);

  const side = next
    ? `<div class="bh-side-kicker">下一步</div><div class="bh-side-title">第 ${next.no} 章 · ${esc(next.ch.title || '未命名章节')}</div><div class="bh-side-goal">${esc(next.ch.goal || '大纲里还没有写这一章的目标')}</div><button class="btn btn--primary" onclick="selectWriteChapter('${next.ch.id}')">${next.ch.status === 'draft' ? '继续写这一章' : '开始写这一章'} →</button>`
    : `<div class="bh-side-kicker">全部完成</div><div class="bh-side-title">所有章节已定稿</div><div class="bh-side-goal">去完结与导出做最后检查。</div><button class="btn btn--primary" onclick="go('finish')">去完结检查 →</button>`;

  html += `<section class="book-home">` +
    `<div class="bh-main">` +
      `<div class="hero-cover" style="background:${coverBg(book)}">${esc((book.title || '书').slice(0, 1))}</div>` +
      `<div class="bh-info">` +
        `<div class="hero-tags"><span class="tag ${statusTag(book.status)}">${esc(book.status)}</span><span class="tag tag--line">${esc(book.genre || '未分类')}</span>${book.status === '已完结' ? '<span class="tag tag--blue">可导出</span>' : ''}</div>` +
        `<h2>${esc(book.title)}</h2>` +
        `<p class="bh-oneliner">${esc(book.oneLiner || book.idea || '')}</p>` +
        `<div class="bh-meta">` +
          `<span>目标 <b>${fmt(c.totalWords)}</b> 字</span><span class="bh-dot" aria-hidden="true">·</span>` +
          `<span>已写 <b>${fmt(st.words)}</b> 字</span><span class="bh-dot" aria-hidden="true">·</span>` +
          `<span>定稿 <b>${st.finalCount} / ${st.total}</b> 章</span><span class="bh-dot" aria-hidden="true">·</span>` +
          `<span>日更 ${fmt(c.dailyTarget)} 字${days ? ' · 预计还需 ' + days + ' 天' : ''}</span>` +
        `</div>` +
        `<div class="bh-progress"><div class="progress"><i style="width:${st.pct}%"></i></div><span class="bh-pct">${st.pct}%</span></div>` +
      `</div>` +
    `</div>` +
    `<div class="bh-side">${side}` +
      `<div class="bh-links">` +
        `<button class="btn btn--sm btn--ghost" onclick="go('outline')">编辑大纲</button>` +
        `<button class="btn btn--sm btn--ghost" onclick="go('cards')">故事卡片</button>` +
        `<button class="btn btn--sm btn--ghost" onclick="go('health')">知识体检</button>` +
        `<button class="btn btn--sm btn--ghost" onclick="go('finish')">完结与导出</button>` +
      `</div>` +
    `</div>` +
  `</section>`;

  const kb = computeKnowledge(book);
  if (kb.issues.length) {
    html += `<div class="health-banner">${icon('pulse')}` +
      `<div class="hb-body"><div class="hb-title">知识体检 · ${kb.issues.length} 条提醒</div><div class="hb-desc">${esc(kb.issues[0].title)}：${esc(kb.issues[0].desc)}</div></div>` +
      `<button class="btn btn--sm btn--primary" onclick="go('health')">去处理 →</button></div>`;
  }

  html += `<section class="book-directory"><div class="dir-head"><h2>章节目录</h2><span class="dir-meta">共 ${st.total} 章 · 定稿 ${st.finalCount} 章 · 草稿 ${st.draftCount} 章</span></div>`;
  if (!book.outline.length || !all.length) {
    html += `<div class="dir-empty">还没有章节。<button class="btn btn--sm btn--soft" onclick="go('outline')">去大纲添加</button></div>`;
  } else {
    book.outline.forEach(v => {
      const infos = all.filter(x => x.vol === v);
      const vw = infos.reduce((s, x) => s + chapterWords(x.ch), 0);
      const done = infos.filter(x => x.ch.status === 'final').length;
      html += `<div class="dir-vol"><div class="dir-vol-head"><h3>${esc(v.title)}</h3><span class="dir-vol-meta">${done} / ${v.chapters.length} 章定稿 · ${fmt(vw)} 字</span></div><div class="dir-list">` +
        (infos.length ? infos.map(x => {
          const ch = x.ch;
          const isNext = next && next.ch.id === ch.id;
          const sTag = ch.status === 'final' ? 'tag--green' : ch.status === 'draft' ? 'tag--gold' : 'tag--line';
          const sLabel = ch.status === 'final' ? '已定稿' : ch.status === 'draft' ? '草稿' : '未开始';
          const cta = ch.status === 'final' ? '查看 →' : ch.status === 'draft' ? '继续写 →' : '去写 →';
          return `<div class="chapter-row${isNext ? ' is-next' : ''}">` +
            `<button class="chapter-main" onclick="selectWriteChapter('${ch.id}')">` +
              `<span class="chapter-no">${String(x.no).padStart(2, '0')}</span>` +
              `<span class="chapter-title">${esc(ch.title || '未命名章节')}</span>` +
              `<span class="tag ${sTag}">${sLabel}</span>` +
              `<span class="chapter-goal">${esc(ch.goal || '还没有填本章目标')}</span>` +
              `<span class="chapter-words">${fmt(chapterWords(ch))} 字</span>` +
              `<span class="chapter-go">${cta}</span>` +
            `</button>` +
            `<button class="chapter-edit" onclick="editChapterInOutline('${ch.id}')" title="在大纲里编辑" aria-label="在大纲里编辑第 ${x.no} 章">${icon('edit', 'ico--sm')}</button>` +
          `</div>`;
        }).join('') : `<div class="dir-empty">这一卷还没有章节。</div>`) +
      `</div></div>`;
    });
  }
  html += `</section>`;
  $('page-book').innerHTML = html;
}

/* ============================================================
   立项向导
============================================================ */
function newBook() { resetIdea(); go('idea'); }
function resetIdea() { ideaStep = 1; ideaDraft = null; ideaForm = defaultIdeaForm(); }
function ideaInput(field, val) {
  ideaForm[field] = ['totalWords', 'volumes', 'wordsPerChapter', 'dailyTarget'].includes(field) ? Number(val) : val;
  const calc = $('ideaCalc'); if (calc) calc.textContent = ideaCalcText();
}
function ideaCalcText() {
  const f = ideaForm;
  const wpc = Math.max(100, Number(f.wordsPerChapter) || 2500);
  const total = Math.max(wpc, Number(f.totalWords) || 150000);
  const chapters = Math.max(1, Math.ceil(total / wpc));
  const volumes = Math.max(1, Math.min(Number(f.volumes) || 1, chapters));
  return '将生成：' + volumes + ' 卷 · ' + chapters + ' 章 · 每章约 ' + fmt(wpc) + ' 字 · 全书约 ' + fmt(total) + ' 字 · 日更 ' + fmt(f.dailyTarget || 0) + ' 字';
}
function fillIdeaSample() {
  ideaForm = { title: '旧书店的笔记本', genre: '悬疑', protagonist: '林晚', idea: '一个高中生在旧书店里找到一本会自己写字的笔记本，他发现笔记本写的正是接下来会发生的事。', totalWords: 30000, volumes: 1, wordsPerChapter: 1000, dailyTarget: 1000 };
  renderIdea();
}
function renderIdea() {
  const el = $('page-idea'); if (!el) return;
  const steps = `<div class="stepper" aria-label="立项步骤"><span class="st${ideaStep === 1 ? ' is-active' : ''}"><span>1</span>全书合同</span><span class="st-line"></span><span class="st${ideaStep === 2 ? ' is-active' : ''}"><span>2</span>设定与大纲</span></div>`;
  if (ideaStep === 1) {
    const f = ideaForm;
    el.innerHTML = pageHead('新建立项', '给这本书立一份合同；下一步会生成设定、人物和大纲草案，全部可以再改') +
      `<div class="wizard">${steps}<div class="card idea-card">` +
        `<div class="of-section"><div class="eyebrow">基本信息</div>` +
          `<div class="form-grid">` +
            `<label class="field"><span class="field-label">书名</span><input class="input" id="ideaTitle" value="${esc(f.title)}" oninput="ideaInput('title', this.value)" placeholder="例如：旧书店的笔记本"></label>` +
            `<label class="field"><span class="field-label">题材</span><select class="select" id="ideaGenre" onchange="ideaInput('genre', this.value)">${['玄幻', '仙侠', '科幻', '都市', '悬疑', '其他'].map(g => `<option${f.genre === g ? ' selected' : ''}>${g}</option>`).join('')}</select></label>` +
          `</div>` +
          `<div class="form-grid">` +
            `<label class="field"><span class="field-label">主角名字（可留空，默认「主角」）</span><input class="input" id="ideaHero" value="${esc(f.protagonist)}" oninput="ideaInput('protagonist', this.value)" placeholder="例如：林晚"></label>` +
            `<label class="field"><span class="field-label">日更目标（字）</span><input class="input" type="number" id="ideaDaily" value="${esc(f.dailyTarget)}" oninput="ideaInput('dailyTarget', this.value)"></label>` +
          `</div>` +
        `</div>` +
        `<div class="of-section"><div class="eyebrow">故事想法</div>` +
          `<label class="field"><span class="field-label">一句话想法：你想写一个什么样的故事？</span><textarea class="textarea" id="ideaText" rows="3" oninput="ideaInput('idea', this.value)" placeholder="例如：一个少年在旧书店里找到一本会自己写字的笔记本。">${esc(f.idea)}</textarea></label>` +
        `</div>` +
        `<div class="of-section"><div class="eyebrow">写作计划</div>` +
          `<div class="form-grid--3">` +
            `<label class="field"><span class="field-label">全书目标字数</span><input class="input" type="number" id="ideaTotal" value="${esc(f.totalWords)}" oninput="ideaInput('totalWords', this.value)"></label>` +
            `<label class="field"><span class="field-label">卷数</span><input class="input" type="number" min="1" id="ideaVolumes" value="${esc(f.volumes)}" oninput="ideaInput('volumes', this.value)"></label>` +
            `<label class="field"><span class="field-label">每章字数</span><input class="input" type="number" id="ideaWpc" value="${esc(f.wordsPerChapter)}" oninput="ideaInput('wordsPerChapter', this.value)"></label>` +
          `</div>` +
          `<div class="calc-bar" id="ideaCalc">${esc(ideaCalcText())}</div>` +
        `</div>` +
        `<div class="action-row"><button class="btn btn--primary" onclick="ideaNext()">下一步：生成草案 →</button><button class="btn btn--ghost" onclick="fillIdeaSample()">填入示例</button><span class="hint">这只是生成草案，创建前你还能改。</span></div>` +
      `</div></div>`;
    return;
  }
  const d = ideaDraft; if (!d) { ideaStep = 1; return renderIdea(); }
  el.innerHTML = pageHead('新建立项', '这是根据你的想法生成的全书草案，创建后会真的进入故事卡片与大纲') +
    `<div class="wizard">${steps}<div class="card idea-card">` +
      `<div class="of-section"><div class="eyebrow">故事骨架</div>` +
        `<label class="field"><span class="field-label">一句话故事</span><textarea class="textarea" rows="2" oninput="ideaDraftField('oneLiner', this.value)">${esc(d.oneLiner)}</textarea></label>` +
        `<div class="form-grid">` +
          `<label class="field"><span class="field-label">核心矛盾</span><textarea class="textarea" rows="2" oninput="ideaDraftField('coreConflict', this.value)">${esc(d.coreConflict)}</textarea></label>` +
          `<label class="field"><span class="field-label">主角核心欲望</span><textarea class="textarea" rows="2" oninput="ideaDraftField('desire', this.value)">${esc(d.desire)}</textarea></label>` +
        `</div>` +
        `<label class="field"><span class="field-label">世界特殊规则</span><textarea class="textarea" rows="2" oninput="ideaDraftField('worldRule', this.value)">${esc(d.worldRule)}</textarea></label>` +
      `</div>` +
      `<div class="of-section"><div class="eyebrow">设定骨架（勾选要生成的）</div><div class="check-list">` +
        d.settings.map((s, i) => `<label class="check-row"><input type="checkbox"${s.checked ? ' checked' : ''} onchange="ideaToggleSetting(${i}, this.checked)"><div><b>${esc(s.type)} · ${esc(s.title)}</b><small>${esc(s.summary)}</small></div></label>`).join('') + `</div></div>` +
      `<div class="of-section"><div class="eyebrow">主要人物（勾选要生成的）</div><div class="check-list">` +
        d.characters.map((c, i) => `<label class="check-row"><input type="checkbox"${c.checked ? ' checked' : ''} onchange="ideaToggleChar(${i}, this.checked)"><div><b>${esc(c.name)} · ${esc(c.role)}</b><small>${esc(c.summary)}</small></div></label>`).join('') + `</div></div>` +
      `<div class="of-section"><div class="eyebrow">大纲（${d.volumeCount} 卷 · 共 ${d.totalChapters} 章）</div><div class="outline-preview">` +
        d.volumesMeta.map(v => `<div class="ov-vol"><b>${esc(v.title)} · ${v.count} 章</b><div class="ov-ch">${v.sample.map(c => `<b>第 ${c.no} 章「${esc(c.title)}」</b>${esc(c.goal)}`).join('；')}${v.count > v.sample.length ? '；…其余 ' + (v.count - v.sample.length) + ' 章按节拍模板生成' : ''}</div></div>`).join('') + `</div></div>` +
      `<div class="action-row"><button class="btn btn--ghost" onclick="ideaStep=1;renderIdea()">← 返回修改</button><button class="btn btn--primary" onclick="ideaCreate()">创建这本书 →</button><span class="hint">创建后可在「大纲」里逐章改。</span></div>` +
    `</div></div>`;
}
function ideaNext() {
  if (!ideaForm.title.trim()) { toast('先给这本书起个名字'); return; }
  if (!ideaForm.idea.trim()) { toast('写下你的想法吧（一句话就行）'); return; }
  ideaDraft = buildIdeaDraft(); ideaStep = 2; renderIdea();
}
function ideaDraftField(field, val) { if (ideaDraft) ideaDraft[field] = val; }
function ideaToggleSetting(i, checked) { if (ideaDraft) ideaDraft.settings[i].checked = checked; }
function ideaToggleChar(i, checked) { if (ideaDraft) ideaDraft.characters[i].checked = checked; }
function buildIdeaDraft() {
  const f = ideaForm;
  const wpc = Math.max(100, Math.round(Number(f.wordsPerChapter) || 2500));
  const totalWords = Math.max(wpc, Math.round(Number(f.totalWords) || 150000));
  const totalChapters = Math.max(1, Math.ceil(totalWords / wpc));
  const volumeCount = Math.max(1, Math.min(Math.round(Number(f.volumes) || 1), totalChapters));
  const base = Math.floor(totalChapters / volumeCount); let rem = totalChapters % volumeCount;
  const counts = []; for (let i = 0; i < volumeCount; i++) counts.push(base + (i < rem ? 1 : 0));
  const idea = (f.idea || '').trim();
  const shortIdea = idea.length > 26 ? idea.slice(0, 26) + '…' : idea;
  const hero = (f.protagonist || '').trim() || '主角';
  const goalMap = { '铺垫': '围绕「' + shortIdea + '」埋下线索', '冲突': '让' + hero + '第一次正面面对阻碍', '升级': hero + '获得新的能力或盟友', '高潮': '本卷的核心冲突迎来爆发', '收束': '收拾本卷残局，引出下一卷' };
  const chapters = [], volumesMeta = [];
  let no = 0;
  for (let vi = 0; vi < volumeCount; vi++) {
    const list = [];
    for (let i = 0; i < counts[vi]; i++) {
      no++;
      let type; if (i === 0) type = '铺垫'; else if (i === counts[vi] - 1) type = '高潮'; else type = TYPE_SEQ[(no - 1) % TYPE_SEQ.length];
      list.push({ volIndex: vi, no, title: TITLE_POOL[(no - 1) % TITLE_POOL.length], goal: goalMap[type], type, hook: HOOK_POOL[(no - 1) % HOOK_POOL.length], payoff: PAYOFF_POOL[(no - 1) % PAYOFF_POOL.length] });
    }
    chapters.push(...list);
    volumesMeta.push({ title: '第 ' + (vi + 1) + ' 卷', count: counts[vi], sample: list.slice(0, 2) });
  }
  const oneLiner = idea || ('一个关于「' + f.title.trim() + '」的故事。');
  const coreConflict = '主角想改变现状，却被「' + shortIdea + '」背后的力量挡住';
  const desire = '得到自己想要的东西，并守住重要的人';
  const worldRule = '这个世界有一套自己的规则，打破规则就要付出代价';
  return {
    form: JSON.parse(JSON.stringify(f)), totalWords, wordsPerChapter: wpc, totalChapters, volumeCount, volumesMeta, chapters,
    oneLiner, coreConflict, desire, worldRule,
    settings: [
      { checked: true, type: '规则', title: '力量 / 规则体系', summary: '存在明确的强弱与代价，主角的每次成长都要付出代价。', detail: '任何力量都有代价，越级使用会反噬。', tags: ['核心规则'] },
      { checked: true, type: '规则', title: '世界的特殊规则', summary: worldRule, detail: worldRule + '。', tags: ['核心规则'] },
      { checked: true, type: '势力', title: '对立势力', summary: '与主角目标相反、会不断出手阻挡的力量。', detail: '由对手与既得利益者组成。', tags: ['势力'] },
      { checked: true, type: '地点', title: '起点', summary: '故事开始的地方，主角在这里第一次遇到改变命运的契机。', detail: '可在故事卡片里继续补充。', tags: ['地点'] }
    ],
    characters: [
      { checked: true, name: hero, role: '主角', tags: ['想改变现状', '有底线'], summary: '故事的推动者。想要的东西很明确，但每次靠近都要付出代价。' },
      { checked: true, name: '引路人', role: '导师 / 盟友', tags: ['知道得比说得多'], summary: '在主角起步阶段提供帮助，但有自己的打算。' },
      { checked: true, name: '对手', role: '反派 / 竞争者', tags: ['与主角目标相反'], summary: '挡在主角面前的人，实力或地位高于主角。' }
    ]
  };
}
function ideaCreate() {
  const d = ideaDraft; if (!d) return;
  const f = ideaForm; const bid = uid('bk'); const hero = (f.protagonist || '').trim() || '主角';
  const outline = []; let no = 0;
  for (let vi = 0; vi < d.volumeCount; vi++) {
    const chapters = [];
    for (let i = 0; i < d.volumesMeta[vi].count; i++) {
      const src = d.chapters[no]; no++;
      const chNew = makeChapter(bid + '-c' + no, { title: src.title, goal: src.goal, type: src.type, hook: src.hook, payoff: src.payoff, characters: [hero] });
      chNew._src = 'ai'; chNew._upd = Date.now(); chapters.push(chNew);
    }
    outline.push({ id: bid + '-v' + (vi + 1), title: d.volumesMeta[vi].title, chapters });
  }
  const settings = d.settings.filter(s => s.checked).map((s, i) => makeSetting(bid + '-s' + (i + 1), s.type, s.title, s.summary, s.detail, s.tags, '立项生成', '0.80'));
  const characters = d.characters.filter(c => c.checked).map((c, i) => { const nc = makeChar(bid + '-ch' + (i + 1), c.name, c.role, c.tags, c.summary, { '位置': '起点' }, []); nc._src = 'ai'; nc._upd = Date.now(); return nc; });
  const book = {
    id: bid, title: f.title.trim(), genre: f.genre, status: '连载中',
    idea: f.idea.trim(), oneLiner: d.oneLiner, coreConflict: d.coreConflict, desire: d.desire, worldRule: d.worldRule,
    contract: { totalWords: d.totalWords, volumes: d.volumeCount, chapters: d.totalChapters, wordsPerChapter: d.wordsPerChapter, dailyTarget: Number(f.dailyTarget) || 3000 },
    outline, settings, characters, foreshadow: [], timeline: [], writebacks: [], notes: [],
    hardRules: [], aiTasks: [],
    createdAt: Date.now(), updatedAt: Date.now()
  };
  book.aiTasks = [{ id: uid('task'), type: 'idea', typeLabel: '立项生成', title: '《' + book.title + '》· 立项生成', status: 'done', chapterId: null, chapterTitle: '', createdAt: Date.now(), finishedAt: Date.now(), summary: '生成 ' + d.volumeCount + ' 卷 ' + d.totalChapters + ' 章大纲、' + settings.length + ' 张设定卡、' + characters.length + ' 张人物卡', steps: [{ label: '读取全书合同与想法', state: 'done' }, { label: '生成设定、人物与大纲草案', state: 'done', detail: d.volumeCount + ' 卷 ' + d.totalChapters + ' 章 · ' + settings.length + ' 设定 · ' + characters.length + ' 人物' }, { label: '写入作品', state: 'done' }], skills: ['章末钩子', '伏笔埋与收'], context: ['想法：' + (f.idea || '').slice(0, 40)], resultText: '' }];
  state.books.push(book); state.currentBookId = bid;
  resetIdea(); saveState(); renderProjectMenu(); go('book');
  toast('已创建《' + book.title + '》：设定卡、人物卡与剧情卡已生成');
}

/* ============================================================
   大纲
============================================================ */
function renderOutline() {
  const book = currentBook(); if (!book) return;
  const all = flatten(book);
  if (!all.some(x => x.ch.id === olSelectedId)) olSelectedId = all.length ? all[0].ch.id : null;
  const done = all.filter(x => x.ch.status === 'final').length;
  $('olSub').textContent = '共 ' + all.length + ' 章 · 已定稿 ' + done + ' 章 · 修改自动保存';
  renderOutlineList(); renderOutlineForm();
}
function renderOutlineList() {
  const book = currentBook(); if (!book) return;
  const all = flatten(book);
  let html = '';
  if (inlineVolume && inlineVolume.mode === 'add') {
    html += `<div class="tree-vol"><input class="inline-input" id="volInput" aria-label="新卷名" placeholder="新卷名，回车确定" onkeydown="if(event.key==='Enter')commitVolumeInput();if(event.key==='Escape')cancelVolumeInput()"><span class="tree-actions"><button class="mini-btn" onclick="commitVolumeInput()">确定</button><button class="mini-btn" onclick="cancelVolumeInput()">取消</button></span></div>`;
  }
  book.outline.forEach(v => {
    const renaming = inlineVolume && inlineVolume.mode === 'rename' && inlineVolume.id === v.id;
    const title = renaming
      ? `<input class="inline-input" id="volInput" aria-label="卷名" value="${esc(v.title)}" onkeydown="if(event.key==='Enter')commitVolumeInput();if(event.key==='Escape')cancelVolumeInput()">`
      : `<span class="tree-vol-name">${esc(v.title)}</span>`;
    html += `<div class="tree-vol">${title}<span class="tree-actions">` +
      `<button class="mini-btn" onclick="addChapter('${v.id}')">+ 章</button>` +
      `<button class="mini-btn" title="改卷名" aria-label="改卷名" onclick="renameVolume('${v.id}')">✎</button>` +
      `<button class="mini-btn" title="删除空卷" aria-label="删除空卷" onclick="deleteVolume('${v.id}')">✕</button></span></div>`;
    v.chapters.forEach(c => {
      const info = all.find(x => x.ch.id === c.id);
      html += `<div class="tree-chapter-row${c.id === olSelectedId ? ' is-active' : ''}">` +
        `<button class="tree-chapter" onclick="olSelect('${c.id}')"><span class="no">${String(info.no).padStart(2, '0')}</span><span class="t">${esc(c.title || '未命名章节')}</span></button>` +
        `<span class="ch-actions">` +
          `<button title="上移" aria-label="上移" onclick="moveChapter('${c.id}', -1)">↑</button>` +
          `<button title="下移" aria-label="下移" onclick="moveChapter('${c.id}', 1)">↓</button>` +
          `<button title="删除" aria-label="删除" onclick="deleteChapter('${c.id}')">✕</button>` +
        `</span></div>`;
    });
    if (!v.chapters.length) html += `<div class="tree-empty">空卷：点「+ 章」添加章节</div>`;
  });
  $('olList').innerHTML = html || `<div class="tree-empty">还没有卷。</div>`;
  if (inlineVolume) setTimeout(() => { const i = $('volInput'); if (i) { i.focus(); if (i.select) i.select(); } }, 20);
}
function editChapterInOutline(id) {
  olSelectedId = id; inlineVolume = null; go('outline');
}
function renderOutlineForm() {
  const book = currentBook(); const info = book ? findChapter(book, olSelectedId) : null;
  if (!info) {
    $('olTitle').textContent = '未选择章节';
    ['olTitleInput', 'olGoal', 'olHook', 'olPayoff'].forEach(id => { const e = $(id); if (e) e.value = ''; });
    ['olPlant', 'olResolve', 'olChars'].forEach(id => { const e = $(id); if (e) e.innerHTML = ''; });
    $('olVolumeSelect').innerHTML = '';
    if ($('olTypeMeta')) $('olTypeMeta').textContent = '';
    hideTypeAdvice();
    return;
  }
  const ch = info.ch;
  hideTypeAdvice();
  $('olTitle').textContent = '第 ' + info.no + ' 章 · ' + (ch.title || '未命名章节');
  $('olTitleInput').value = ch.title || '';
  $('olGoal').value = ch.goal || '';
  $('olHook').value = ch.hook || '';
  $('olPayoff').value = ch.payoff || '';
  $('olType').value = ch.type || '铺垫';
  $('olVolumeSelect').innerHTML = book.outline.map(v => '<option value="' + v.id + '">' + esc(v.title) + '</option>').join('');
  $('olVolumeSelect').value = info.vol.id;
  renderChipList('olPlant', ch.plant || [], 'plant');
  renderChipList('olResolve', ch.resolve || [], 'resolve');
  renderChipList('olChars', ch.characters || [], 'characters');
  renderTypeMeta(book, info);
}
function renderTypeMeta(book, info) {
  const el = $('olTypeMeta'); if (!el) return;
  const counts = {}; CHAPTER_TYPES.forEach(t => counts[t] = 0);
  info.vol.chapters.forEach(c => { if (counts[c.type] !== undefined) counts[c.type]++; });
  const total = info.vol.chapters.length;
  let text = '本卷 ' + total + ' 章：' + CHAPTER_TYPES.map(t => t + ' ' + counts[t]).join(' · ');
  const warn = total >= 5 && counts['铺垫'] / total > 0.6;
  if (warn) text += ' ｜ 铺垫太多，点「AI 建议」调一下节奏';
  el.textContent = text;
  el.style.color = warn ? 'var(--gold)' : '';
}
function suggestChapterType(book, info) {
  const arr = info.vol.chapters, i = info.idx, n = arr.length;
  const counts = {}; CHAPTER_TYPES.forEach(t => counts[t] = 0);
  arr.forEach(c => { if (counts[c.type] !== undefined) counts[c.type]++; });
  const cur = info.ch.type || '铺垫';
  let type, reason;
  if (n === 1) { type = '铺垫'; reason = '这一卷只有一章，先用「铺垫」把人物和处境交代清楚。'; }
  else if (i === 0) { type = '铺垫'; reason = '这是本卷第 1 章，适合先把人物、处境或线索交代出来。'; }
  else if (i === n - 1) { type = '高潮'; reason = '这是本卷最后一章，适合做本卷的爆发 / 兑现。'; }
  else {
    const prev = arr[i - 1].type || '铺垫';
    const prev2 = i >= 2 ? arr[i - 2].type : null;
    if (prev === '铺垫') { type = '冲突'; reason = '前一章是铺垫，这一章适合让主角遇到麻烦，把事闹起来。'; }
    else if (prev === '冲突') { type = '升级'; reason = '前一章刚起了冲突，这一章可以给主角新能力 / 盟友 / 资源，或把局势升级。'; }
    else if (prev === '升级') { type = '冲突'; reason = '前一章刚升过级，这一章回到冲突，避免一路顺风。'; }
    else if (prev === '高潮') { type = '收束'; reason = '前一章是高潮，这一章先收束余波，再接下一段。'; }
    else { type = '冲突'; reason = '前一章是收束，这一章可以重新起一个新的冲突。'; }
    if (prev2 && prev2 === prev && prev === '冲突') { type = '升级'; reason = '已经连续两章冲突了，这一章换成「升级」调节节奏，避免读者疲劳。'; }
    if (prev2 && prev2 === prev && prev === '升级') { type = '冲突'; reason = '已经连续两章升级了，这一章换「冲突」把难度提上来。'; }
  }
  let extra = '';
  if (n >= 5 && counts['铺垫'] / n > 0.6) extra = '本卷目前铺垫占了 ' + Math.round(counts['铺垫'] / n * 100) + '%，建议至少穿插一些冲突 / 升级。';
  return { type, reason, extra, cur };
}
function adviseType() {
  const book = currentBook(); const info = findChapter(book, olSelectedId); if (!info) return;
  const s = suggestChapterType(book, info);
  const t = startAiTask(book, 'type', '第 ' + info.no + ' 章 ' + (info.ch.title || '') + ' · 章节类型建议', { chapterId: info.ch.id, chapterTitle: info.ch.title || '', steps: [{ label: '读取章纲与前后章节', state: 'done' }, { label: '判断章节类型', state: 'done', detail: '建议：' + s.type }], skills: ['章末钩子'], context: ['当前章纲', '前后章节类型分布'] });
  finishAiTask(book, t, { summary: '建议为「' + s.type + '」：' + String(s.reason || '').slice(0, 60), resultText: String(s.reason || '') + (s.extra ? '\n' + s.extra : '') });
  const box = $('olTypeAdvice');
  box.innerHTML =
    '<div class="ta-head"><b>AI 建议：</b><span class="tag tag--brand">' + s.type + '</span>' +
      (s.cur === s.type ? '<span class="hint">（你现在选的就是这个）</span>' : '<span class="hint">（现在是「' + esc(s.cur) + '」）</span>') +
      '<span style="flex:1"></span><button class="btn btn--sm btn--primary" onclick="applyType(\'' + s.type + '\')">采用：' + s.type + '</button><button class="btn btn--sm btn--quiet" onclick="hideTypeAdvice()">收起</button></div>' +
    '<div style="line-height:1.65">理由：' + esc(s.reason) + '</div>' +
    (s.extra ? '<div class="callout callout--amber" style="margin-top:6px">' + esc(s.extra) + '</div>' : '') +
    '<div class="ta-list">' + CHAPTER_TYPES.map(t => '<span><b>' + t + '</b> · ' + TYPE_GUIDE[t] + '</span>').join('') + '</div>' +
    '<div class="hint">节奏参考：每卷开头 1–2 章铺垫，中间冲突 / 升级交替，卷末 1 章高潮；尽量别连续 3 章同类型。</div>';
  box.hidden = false;
}
function hideTypeAdvice() { const b = $('olTypeAdvice'); if (b) b.hidden = true; }
function applyType(type) {
  const book = currentBook(); const info = findChapter(book, olSelectedId); if (!info) return;
  info.ch.type = type; saveState(); hideTypeAdvice(); renderOutline(); toast('已把本章类型设为「' + type + '」');
}
const CHIP_CONTAINERS = { plant: 'olPlant', resolve: 'olResolve', characters: 'olChars' };
const CHIP_FIELD_LABELS = { plant: '待埋伏笔', resolve: '待收伏笔', characters: '出场人物' };
function renderChipList(containerId, arr, field) {
  const el = $(containerId); if (!el) return;
  const adding = inlineChipField === field;
  const label = CHIP_FIELD_LABELS[field] || '条目';
  el.innerHTML = arr.map((t, i) => `<span class="chip chip--brand">${esc(t)}<button class="chip-x" title="移除" aria-label="移除 ${esc(t)}" onclick="removeChip('${field}',${i})">×</button></span>`).join('') +
    (adding
      ? `<input class="chip-input" id="chipInput" aria-label="添加${label}" placeholder="输入后回车" onkeydown="if(event.key==='Enter')commitChip('${field}');if(event.key==='Escape')cancelChip()" onblur="commitChip('${field}')">`
      : `<button class="chip chip-add" onclick="addChipInline('${field}')">＋ 添加</button>`);
  if (adding) setTimeout(() => { const i = $('chipInput'); if (i) i.focus(); }, 20);
}
function addChipInline(field) {
  inlineChipField = field;
  const book = currentBook(); const info = findChapter(book, olSelectedId); if (!info) return;
  renderChipList(CHIP_CONTAINERS[field], info.ch[field] || [], field);
}
function commitChip(field) {
  if (inlineChipField !== field) return;
  const el = $('chipInput'); const val = el ? el.value.trim() : '';
  inlineChipField = null;
  const book = currentBook(); const info = findChapter(book, olSelectedId); if (!info) return;
  if (val) { info.ch[field] = info.ch[field] || []; info.ch[field].push(val); saveState(); toast('已添加：' + val); }
  renderOutlineForm();
}
function cancelChip() { if (inlineChipField === null) return; inlineChipField = null; renderOutlineForm(); }
function olSelect(id) { olSelectedId = id; inlineChipField = null; inlineVolume = null; renderOutline(); }
function olField(field, val) {
  const book = currentBook(); const info = findChapter(book, olSelectedId); if (!info) return;
  info.ch[field] = val; book.updatedAt = Date.now();
  if (field === 'title') { $('olTitle').textContent = '第 ' + info.no + ' 章 · ' + (val || '未命名章节'); renderOutlineList(); }
  if (field === 'type') renderTypeMeta(book, info);
  scheduleSave();
}
function removeChip(field, i) {
  const book = currentBook(); const info = findChapter(book, olSelectedId); if (!info) return;
  info.ch[field].splice(i, 1); saveState(); renderOutlineForm();
}
function moveChapter(id, dir) {
  const book = currentBook(); const info = findChapter(book, id); if (!info) return;
  const arr = info.vol.chapters, i = info.idx, j = i + dir;
  if (j < 0 || j >= arr.length) { toast(dir < 0 ? '已经在卷首' : '已经在卷尾'); return; }
  [arr[i], arr[j]] = [arr[j], arr[i]]; saveState(); renderOutline();
}
function moveChapterToVolume(vid) {
  const book = currentBook(); const info = findChapter(book, olSelectedId); if (!info) return;
  const target = book.outline.find(v => v.id === vid); if (!target || target === info.vol) return;
  info.vol.chapters.splice(info.idx, 1); target.chapters.push(info.ch); saveState(); renderOutline(); toast('已移动到「' + target.title + '」');
}
function addChapter(vid) {
  const book = currentBook(); const v = book.outline.find(x => x.id === vid); if (!v) return;
  const id = uid('ch'); const chNew = makeChapter(id, { title: '未命名章节', type: '铺垫' }); markUser(chNew); v.chapters.push(chNew); olSelectedId = id;
  saveState(); renderOutline();
  const t = $('olTitleInput'); if (t) { t.focus(); t.select(); }
  toast('已新增章节，请填写标题和目标');
}
function deleteChapter(id) {
  const book = currentBook(); const info = findChapter(book, id); if (!info) return;
  const label = '第 ' + info.no + ' 章「' + (info.ch.title || '未命名') + '」';
  const snap = snapshotState();
  info.vol.chapters.splice(info.idx, 1);
  book.timeline = book.timeline.filter(t => t.chapterId !== id);
  book.writebacks = book.writebacks.filter(w => w.chapterId !== id);
  book.foreshadow = book.foreshadow.filter(f => !(f.plantedChapterId === id && f.autoCreated));
  book.foreshadow.forEach(f => { if (f.resolvedByChapterId === id) { f.status = 'open'; delete f.resolvedByChapterId; } });
  book.characters.forEach(c => { c.history = c.history.filter(h => h.chapterId !== id); });
  if (olSelectedId === id) olSelectedId = null;
  if (writeChapterId === id) writeChapterId = null;
  if (archiveSel.plot === id) archiveSel.plot = null;
  kbMobileDetail = false;
  saveState(); closeDrawer(); go(currentPage);
  toastAction('已删除' + label, '撤销', () => restoreSnapshot(snap, '已恢复章节'));
}
function deleteSelectedChapter() { if (!olSelectedId) { toast('没有选中的章节'); return; } deleteChapter(olSelectedId); }
function addVolume() { inlineVolume = { mode: 'add' }; renderOutlineList(); }
function renameVolume(vid) { inlineVolume = { mode: 'rename', id: vid }; renderOutlineList(); }
function commitVolumeInput() {
  const el = $('volInput'); const val = el ? el.value.trim() : '';
  const iv = inlineVolume; inlineVolume = null; if (!iv) return;
  const book = currentBook();
  if (iv.mode === 'add' && val) { book.outline.push({ id: uid('vol'), title: val, chapters: [] }); saveState(); toast('已新增卷：' + val); }
  if (iv.mode === 'rename') { const v = book.outline.find(x => x.id === iv.id); if (v && val) { v.title = val; saveState(); } }
  renderOutline();
}
function cancelVolumeInput() { inlineVolume = null; renderOutlineList(); }
function deleteVolume(vid) {
  const book = currentBook(); const idx = book.outline.findIndex(x => x.id === vid); if (idx < 0) return;
  if (book.outline[idx].chapters.length) { toast('卷里还有章节，请先把章节移走或删除'); return; }
  const snap = snapshotState(); const title = book.outline[idx].title;
  book.outline.splice(idx, 1); saveState(); renderOutline();
  toastAction('已删除空卷「' + title + '」', '撤销', () => restoreSnapshot(snap, '已恢复卷'));
}
function writeSelectedChapter() { if (!olSelectedId) return; selectWriteChapter(olSelectedId); }
function openOutlineHelp() {
  const rows = [
    ['章节标题', '给这一章起个名字，2–6 个字就行。想不出来就先用「第 N 章」。', '例：旧书店、字迹、最后一页'],
    ['本章目标', '这一章主角要做什么 / 遇到什么？一句话，不用写得好听。', '例：主角在旧书店发现一本会自己写字的笔记本'],
    ['章节类型', '这一章起什么作用：铺垫 / 冲突 / 升级 / 高潮 / 收束。不确定就选「铺垫」。', '例：第一次遇到麻烦 → 选「冲突」'],
    ['章末钩子', '最后一段留个悬念，让读者想看下一章。', '例：笔记本上出现了他的名字'],
    ['爽点 / 兑现', '这一章最让读者过瘾、解气的点是什么？', '例：发现笔记本的秘密'],
    ['待埋伏笔', '这一章悄悄留下、以后再解释的线索。不会写可以先空着。', '例：店主为什么一点都不惊讶'],
    ['待收伏笔', '以前埋下的线索，这一章给出答案。没有埋过就空着。', '例：上一章的旧照片在这一章有了下文'],
    ['出场人物', '这一章会出现谁？点「＋ 添加」写名字。空着也行。', '例：主角、店主']
  ];
  openDrawer('大纲帮助', '这 8 栏不会写？看这里',
    '<p class="modal-desc" style="margin-bottom:10px">大纲不是作文，只是给这一章留一张便条。每一栏都是<strong>先随便填、之后随时改</strong>；除了标题，其他都可以先空着。</p>' +
    '<div class="preview-block">' + rows.map(r => '<div class="pv-row"><span class="pv-k">' + r[0] + '</span><span class="pv-v"><b>' + r[1] + '</b><br><span class="hint">' + r[2] + '</span></span></div>').join('') + '</div>' +
    '<div class="callout">实在不想填：点下面的「帮我填这一章」，我会把空的栏用当前故事补上；也可以直接空着点「去写这一章」，写作台会一步步带着你写。</div>' +
    '<div style="margin-top:14px;display:flex;gap:8px"><button class="btn btn--primary" onclick="helpFillOutline()">帮我填这一章</button><button class="btn btn--ghost" onclick="closeDrawer()">我自己试试</button></div>');
}
function helpFillOutline() {
  const book = currentBook(); const info = findChapter(book, olSelectedId);
  if (!info) { toast('先选一章'); return; }
  const ch = info.ch, no = info.no;
  const idea = (book.idea || book.oneLiner || '').trim();
  const shortIdea = idea ? (idea.length > 20 ? idea.slice(0, 20) + '…' : idea) : '';
  let filled = 0;
  if (!ch.goal) { ch.goal = (shortIdea ? '围绕「' + shortIdea + '」：' : '') + (ch.title || '主角') + '这一章要完成的一件事'; filled++; }
  if (!ch.hook) { ch.hook = HOOK_POOL[(no - 1) % HOOK_POOL.length]; filled++; }
  if (!ch.payoff) { ch.payoff = PAYOFF_POOL[(no - 1) % PAYOFF_POOL.length]; filled++; }
  if (!ch.characters || !ch.characters.length) { const hero = book.characters.find(c => (c.role || '').includes('主角')) || book.characters[0]; if (hero) { ch.characters = [hero.name]; filled++; } }
  if (!ch.plant) ch.plant = [];
  if (!ch.resolve) ch.resolve = [];
  saveState(); closeDrawer(); renderOutline();
  toast(filled ? '已帮你把空的项填上，可以再改' : '这一章已经填好了，直接去写吧');
}
function openStuckModal() {
  const book = currentBook(); const info = findChapter(book, writeChapterId); if (!info) return;
  openModal(
    '<div class="modal-head"><h3>不知道怎么往下写？</h3><button class="x-btn" onclick="closeModal()">×</button></div>' +
    '<div class="modal-body"><p class="modal-desc" style="margin-bottom:10px">不用从头想。选一个开头，我帮你先写出来，你接着改就行：</p>' +
    '<div class="mode-list">' +
      '<button class="mode-item" onclick="stuckStart(\'action\')"><b>先写主角做了什么</b><small>一句话动作开头，接着就能往下写</small></button>' +
      '<button class="mode-item" onclick="stuckStart(\'talk\')"><b>先写一句对话</b><small>让两个角色先开口说话</small></button>' +
      '<button class="mode-item" onclick="stuckStart(\'draft\')"><b>直接帮我写一段</b><small>按这一章的任务卡生成草稿，你再改</small></button>' +
    '</div>' +
    '<div class="callout">也可以点上方「一键写」生成整章草稿再改；改不动就点「AI 润色」「提交审校」，系统会告诉你可以怎么改。</div></div>' +
    '<div class="modal-foot"><button class="btn btn--ghost" onclick="closeModal()">先自己试试</button></div>', 'wide');
}
function stuckStart(kind) {
  const book = currentBook(); const info = findChapter(book, writeChapterId); if (!info) return;
  const ch = info.ch; const chars = (ch.characters || []).filter(Boolean);
  const hero = chars[0] || '他', other = chars[1] || '对面的人', goal = ch.goal || ch.title || '要做的事';
  let add = '';
  if (kind === 'action') add = hero + '停在了门口，先没有动。\n\n' + goal + '。这件事，他已经在心里想了一路。\n\n深呼吸了一口气，他才慢慢往前走。';
  if (kind === 'talk') add = '“你来了。”' + other + '先开了口。\n\n' + hero + '没有马上回答，只是抬起头看了对方一眼。\n\n“嗯。”\n\n“那就开始吧。”';
  if (kind === 'draft') add = generateChapterDraft(book, ch, 'whole', 0);
  if (ch.status === 'final') revertFinal(book, ch);
  ch.content = (ch.content.trim() ? ch.content.trimEnd() + '\n\n' : '') + add;
  if (ch.status === 'todo') ch.status = 'draft';
  ch.reviewed = false; ch.ignoredReviews = [];
  const kindLabel = { action: '先写主角做了什么', talk: '先写一句对话', draft: '直接帮我写一段' }[kind] || kind;
  const t = startAiTask(book, 'stuck', '第 ' + info.no + ' 章 ' + (ch.title || '') + ' · 卡文引导（' + kindLabel + '）', { chapterId: ch.id, chapterTitle: ch.title || '', steps: [{ label: '定位当前节点', state: 'done' }, { label: '生成可选开头', state: 'done', detail: kindLabel }], skills: enabledSkills().slice(0, 2).map(x => x.name), context: ['本章任务卡', '当前正文结尾'] });
  finishAiTask(book, t, { summary: '生成一段「' + kindLabel + '」开头，已追加到正文', resultText: add.slice(0, 800) });
  book.updatedAt = Date.now(); saveState(); closeModal(); renderWrite();
  toast(kind === 'draft' ? '已生成一段草稿，接着改就行' : '已帮你起了个头，接着往下写吧');
}

/* ============================================================
   写作台
============================================================ */
function ensureWriteChapter() {
  const book = currentBook(); if (!book) { writeChapterId = null; return; }
  const all = flatten(book); if (!all.length) { writeChapterId = null; return; }
  if (!writeChapterId || !all.some(x => x.ch.id === writeChapterId)) {
    const next = all.find(x => x.ch.status !== 'final') || all[0];
    writeChapterId = next.ch.id;
  }
}
function selectWriteChapter(id) {
  writeChapterId = id; writeTab = 'task';
  const g = document.querySelector('.write-layout');
  if (g) g.classList.remove('show-tree');
  if (currentPage === 'write') renderWrite(); else go('write');
  updateWritePaneButtons();
}
function renderWrite() {
  const book = currentBook(); if (!book) return;
  ensureWriteChapter();
  const info = findChapter(book, writeChapterId); if (!info) return;
  const ch = info.ch;
  closeAiSheet({ noFocus: true });
  if ($('polishBar')) $('polishBar').hidden = true;
  if ($('selToolbar')) $('selToolbar').hidden = true;
  renderWriteTree(book);
  $('wrNo').textContent = '第 ' + info.no + ' 章';
  $('wrTitle').value = ch.title || '';
  $('editorTA').value = ch.content || '';
  renderWordMeter(book, ch);
  renderWriteHeader(book, info);
  renderWriteTaskTab(book, ch);
  renderWriteReviewTab(book, ch);
  renderWriteRefsTab(book, ch);
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('is-active', t.dataset.rtab === writeTab));
  document.querySelectorAll('.rsec').forEach(s => s.classList.toggle('is-active', s.id === 'rsec-' + writeTab));
  const st = ch.status === 'final' ? '已定稿' : ch.status === 'draft' ? '草稿（待定稿）' : '未开始';
  $('wrStatus').textContent = st;
  $('wrSaved').textContent = '已保存 · ' + nowClock();
  const we = $('wrEditing'); if (we) we.hidden = !(document.activeElement && document.activeElement.id === 'editorTA');
  updateWritePaneButtons();
}
function renderWriteTree(book) {
  const all = flatten(book);
  let html = '';
  book.outline.forEach(v => {
    const vAll = all.filter(x => x.vol === v);
    const done = vAll.filter(x => x.ch.status === 'final').length;
    html += `<div class="ch-tree-vol"><span>${esc(v.title)}</span><span>${done} / ${v.chapters.length}</span></div>`;
    v.chapters.forEach(c => {
      const info = all.find(x => x.ch.id === c.id);
      const st = c.status === 'final' ? '<span class="st is-done" title="已定稿">✓</span>' : c.status === 'draft' ? '<span class="st is-draft" title="草稿">●</span>' : '<span class="st" title="未开始">○</span>';
      html += `<button class="ch-item${c.id === writeChapterId ? ' is-active' : ''}" onclick="selectWriteChapter('${c.id}')">` +
        `<span class="no">${String(info.no).padStart(2, '0')}</span><span class="t">${esc(c.title || '未命名章节')}</span>${st}</button>`;
    });
  });
  $('writeTree').innerHTML = html || `<div class="tree-empty">还没有章节。</div>`;
  $('wrTreeCount').textContent = all.length + ' 章';
}
function writePaneState(side) {
  const g = document.querySelector('.write-layout'); if (!g) return true;
  const mobile = window.matchMedia('(max-width: 1020px)').matches;
  if (side === 'left') return mobile ? g.classList.contains('show-tree') : !g.classList.contains('hide-left');
  return !g.classList.contains('hide-right');
}
function updateWritePaneButtons() {
  const mobile = window.matchMedia('(max-width: 1020px)').matches;
  const lb = $('wrPaneLeftBtn'), rb = $('wrPaneRightBtn');
  if (lb) {
    const open = writePaneState('left');
    lb.setAttribute('aria-expanded', String(open));
    lb.title = (open ? '收起章节列表' : '展开章节列表') + (mobile ? '' : '（⌘B）');
    lb.setAttribute('aria-label', lb.title);
  }
  if (rb) {
    const open = writePaneState('right');
    rb.setAttribute('aria-expanded', String(open));
    rb.title = open ? '收起助手面板' : '展开助手面板';
    rb.setAttribute('aria-label', rb.title);
  }
}
function toggleWritePane(side) {
  const g = document.querySelector('.write-layout'); if (!g) return;
  const mobile = window.matchMedia('(max-width: 1020px)').matches;
  if (side === 'left') {
    if (mobile) g.classList.toggle('show-tree'); else g.classList.toggle('hide-left');
  } else {
    g.classList.toggle('hide-right');
  }
  updateWritePaneButtons();
}
function renderWriteHeader(book, info) {
  const ch = info.ch; const btn = $('wrFinalBtn');
  btn.disabled = false;
  btn.setAttribute('aria-disabled', ch.status === 'final' ? 'true' : 'false');
  btn.textContent = ch.status === 'final' ? '已定稿 ✓' : '定稿';
  btn.className = 'btn btn--sm ' + (ch.status === 'final' ? 'btn--ghost' : 'btn--primary');
  const nextId = nextChapterId(book, ch.id);
  $('wrNextBtn').hidden = !(ch.status === 'final' && nextId);
  $('wrSaved').textContent = '已保存 · ' + nowClock();
}
function renderWordMeter(book, ch) {
  const w = countWords(ch.content); const target = (book.contract && book.contract.wordsPerChapter) || 0;
  const pct = target ? Math.min(100, Math.round(w / target * 100)) : 0;
  $('wrMeter').innerHTML = `<span class="meter-text">本章 <b>${fmt(w)}</b> / ${fmt(target)} 字</span>` +
    `<span class="progress wb-track"><i style="width:${pct}%"></i></span>` +
    `<span class="wb-pct${w >= target ? ' is-ok' : ''}">${pct}%${w >= target ? ' · 已达标' : ''}</span>`;
}
function renderWriteTaskTab(book, ch) {
  const chips = arr => (arr && arr.length) ? '<div class="chips">' + arr.map(t => '<span class="chip chip--brand">' + esc(t) + '</span>').join('') + '</div>' : '<div class="r-text hint">（还没填）</div>';
  $('rsec-task').innerHTML =
    '<div class="r-block"><div class="eyebrow">本章目标</div><div class="r-text">' + (esc(ch.goal) || '<span class="hint">（大纲里还没填）</span>') + '</div></div>' +
    '<div class="r-block"><div class="eyebrow">章节类型</div><span class="tag tag--brand">' + esc(ch.type || '—') + '</span></div>' +
    '<div class="r-block"><div class="eyebrow">章末钩子</div><div class="r-text">' + (esc(ch.hook) || '<span class="hint">（还没写）</span>') + '</div></div>' +
    '<div class="r-block"><div class="eyebrow">爽点 / 兑现</div><div class="r-text">' + (esc(ch.payoff) || '<span class="hint">（还没写）</span>') + '</div></div>' +
    '<div class="r-block"><div class="eyebrow">待埋伏笔</div>' + chips(ch.plant) + '</div>' +
    '<div class="r-block"><div class="eyebrow">待收伏笔</div>' + chips(ch.resolve) + '</div>' +
    '<div class="r-block"><div class="eyebrow">出场人物</div>' + chips(ch.characters) + '</div>' +
    '<div class="callout">任务卡来自「大纲」里的章纲。改目标 / 钩子 / 伏笔，这里会立刻跟着变。<div style="margin-top:9px;display:flex;gap:6px;flex-wrap:wrap"><button class="btn btn--sm btn--ghost" onclick="go(\'outline\')">去大纲修改</button><button class="btn btn--sm btn--ghost" onclick="openStuckModal()">不会写？</button></div></div>';
}
function findPolish(content) { for (const p of POLISH_PATTERNS) { if (content.includes(p.from)) return p; } return null; }
function paraOf(content, needle) {
  const paras = content.split(/\n+/).filter(x => x.trim());
  const i = paras.findIndex(p => p.includes(needle));
  return i >= 0 ? '第 ' + (i + 1) + ' 段' : '';
}
function computeReview(book, ch) {
  const issues = []; const content = ch.content || ''; const words = countWords(content);
  const target = (book.contract && book.contract.wordsPerChapter) || 0;
  if (!content.trim()) {
    issues.push({ code: 'empty', severity: '硬伤', title: '正文为空', desc: '这一章还没有内容，先写一点再提交审校。', spot: '' });
  } else {
    if (target && words < target) issues.push({ code: 'words', severity: '建议', title: '字数不足', desc: '本章 ' + words + ' / ' + target + ' 字，还差 ' + (target - words) + ' 字。', spot: '' });
    const p = findPolish(content);
    if (p) issues.push({ code: 'tell', severity: '建议', title: '告知句', desc: '「' + p.from + '」是直接告诉读者情绪，建议改成动作或神态。', spot: paraOf(content, p.from), fix: { type: 'replace', from: p.from, to: p.to } });
    const hasNine = book.settings.some(s => ((s.title || '') + (s.summary || '') + (s.detail || '')).includes('九纹'));
    if (hasNine && content.includes('三纹')) issues.push({ code: 'conflict', severity: '硬伤', title: '设定冲突 · 纹数', desc: '正文写「三纹」，但你书里的设定是「九纹混沌色」。', spot: paraOf(content, '三纹'), fix: { type: 'replace', from: '三纹', to: '九纹' } });
    if (ch.hook && !content.includes(ch.hook)) issues.push({ code: 'hook', severity: '建议', title: '章末钩子未落地', desc: '大纲里的钩子是「' + ch.hook + '」，正文里还没出现。', spot: '结尾', fix: { type: 'append', text: ch.hook } });
    (ch.plant || []).forEach((item, i) => { if (!content.includes(item)) issues.push({ code: 'plant' + i, severity: '建议', title: '伏笔未出现', desc: '本章计划埋伏笔「' + item + '」，正文里还没提到。', spot: '' }); });
    (ch.resolve || []).forEach((item, i) => { if (!content.includes(item)) issues.push({ code: 'resolve' + i, severity: '建议', title: '伏笔未回收', desc: '本章计划回收「' + item + '」，正文里还没出现。', spot: '' }); });
  }
  return issues.filter(it => !(ch.ignoredReviews || []).includes(it.code));
}
function renderWriteReviewTab(book, ch) {
  const badge = $('reviewBadge');
  const issues = ch.reviewed ? computeReview(book, ch) : [];
  if (ch.reviewed && issues.length) { badge.hidden = false; badge.textContent = issues.length; } else badge.hidden = true;
  if (!ch.reviewed) {
    $('rsec-review').innerHTML = '<div class="callout">还没有审校。写完一段后点上方「提交审校」，会检查设定冲突、章末钩子、伏笔和告知句。</div><button class="btn btn--sm btn--soft" style="margin-top:10px" onclick="submitReview()">提交审校</button>';
    return;
  }
  if (!issues.length) { $('rsec-review').innerHTML = '<div class="callout callout--green">没有发现明显问题。可以定稿了。</div>'; return; }
  const item = it => '<div class="review-card"><div class="rv-head"><span class="tag ' + (it.severity === '硬伤' ? 'tag--red' : 'tag--gold') + '">' + it.severity + '</span><span class="rv-title">' + esc(it.title) + '</span><span class="hint">' + esc(it.spot || '') + '</span></div>' +
    '<div class="rv-desc">' + esc(it.desc) + '</div><div class="rv-act">' + (it.fix ? '<button class="btn btn--sm btn--primary" onclick="acceptReview(\'' + it.code + '\')">采纳</button>' : '') +
    '<button class="btn btn--sm btn--ghost" onclick="ignoreReview(\'' + it.code + '\')">忽略</button></div></div>';
  const hard = issues.filter(i => i.severity === '硬伤'), soft = issues.filter(i => i.severity === '建议');
  let html = '';
  if (hard.length) html += '<div class="eyebrow">硬伤 · ' + hard.length + '</div>' + hard.map(item).join('');
  if (soft.length) html += '<div class="eyebrow">建议 · ' + soft.length + '</div>' + soft.map(item).join('');
  html += '<button class="btn btn--primary" style="margin-top:10px" onclick="finalizeCurrentChapter()">' + (ch.status === 'final' ? '已定稿' : '定稿并回写故事卡片') + '</button>';
  $('rsec-review').innerHTML = html;
}
function renderWriteRefsTab(book, ch) {
  const names = ch.characters || [];
  const chars = book.characters.filter(c => names.includes(c.name));
  let html = '<div class="eyebrow">本章出场人物</div>';
  html += chars.length ? chars.map(c => `<button class="r-item is-link" onclick="openKnowledgeItem('chars', '${c.id}')"><span class="r-ava">${esc((c.name || '?').slice(0, 1))}</span><span class="r-item-body"><b>${esc(c.name)}</b><small>${esc(c.role || '')}${c.history && c.history.length ? ' · ' + esc(c.history[c.history.length - 1].text) : ''}</small></span></button>`).join('') : '<div class="hint">大纲里还没有指定出场人物。</div>';
  html += '<div style="height:10px"></div><div class="eyebrow">本书设定</div>';
  html += book.settings.length ? book.settings.slice(0, 4).map(s => `<button class="r-item is-link" onclick="openKnowledgeItem('settings', '${s.id}')"><span class="r-ava">${esc((s.type || '设').slice(0, 1))}</span><span class="r-item-body"><b>${esc(s.title)}</b><small>${esc(s.summary)}</small></span></button>`).join('') : '<div class="hint">还没有设定。</div>';
  html += '<div class="callout" style="margin-top:10px">点人物或设定会打开对应的故事卡片；全部卡片在「故事卡片」，随手记在「笔记」。</div>';
  $('rsec-refs').innerHTML = html;
}
function setWriteTab(tab) {
  writeTab = tab;
  if ($('aiSheet') && !$('aiSheet').hidden) closeAiSheet({ noFocus: true });
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('is-active', t.dataset.rtab === tab));
  document.querySelectorAll('.rsec').forEach(s => s.classList.toggle('is-active', s.id === 'rsec-' + tab));
}
function submitReview() {
  const book = currentBook(); const info = findChapter(book, writeChapterId); if (!info) return;
  const ch = info.ch; ch.reviewed = true; saveState();
  const issues = computeReview(book, ch);
  const t = startAiTask(book, 'review', '第 ' + info.no + ' 章 ' + (ch.title || '') + ' · 提交审校', { chapterId: ch.id, chapterTitle: ch.title || '', steps: [{ label: '读取正文与硬规则', state: 'done' }, { label: '比对设定 / 伏笔 / 钩子 / 告知句', state: 'done', detail: '发现 ' + issues.length + ' 条' }, { label: '生成审校建议', state: 'done' }], skills: ['设定一致性审校', '章末钩子', '展示而非告知'], context: ['本章正文', '本书知识库', '硬规则'] });
  finishAiTask(book, t, { summary: issues.length ? '发现 ' + issues.length + ' 条可改进项' : '没有发现明显问题', resultText: issues.slice(0, 3).map(x => x.title + '：' + x.desc).join('\n').slice(0, 1200) });
  closeAiSheet({ noFocus: true });
  renderWriteReviewTab(book, ch); setWriteTab('review');
  const tb = document.querySelector('.tab[data-rtab="review"]'); if (tb) { try { tb.focus({ preventScroll: true }); } catch (e) {} }
  toast(issues.length ? '审校完成：发现 ' + issues.length + ' 条可改进项' : '审校完成：没有发现明显问题');
}
function applyFixToChapter(ch, fix) {
  if (!fix) return;
  if (fix.type === 'replace') ch.content = ch.content.split(fix.from).join(fix.to);
  if (fix.type === 'append') { if (!ch.content.includes(fix.text)) ch.content = (ch.content.trimEnd() + '\n\n' + fix.text).trimStart(); }
}
function acceptReview(code) {
  const book = currentBook(); const info = findChapter(book, writeChapterId); if (!info) return;
  const ch = info.ch; const it = computeReview(book, ch).find(x => x.code === code);
  if (!it || !it.fix) return;
  if (ch.status === 'final') revertFinal(book, ch);
  applyFixToChapter(ch, it.fix); ch.reviewed = true; saveState(); renderWrite(); toast('已采纳并更新正文');
}
function ignoreReview(code) {
  const book = currentBook(); const info = findChapter(book, writeChapterId); if (!info) return;
  const ch = info.ch; ch.ignoredReviews = ch.ignoredReviews || []; ch.ignoredReviews.push(code);
  saveState(); renderWriteReviewTab(book, ch); toast('已忽略这条提示');
}
function wrTitleInput(val) {
  const book = currentBook(); const info = findChapter(book, writeChapterId); if (!info) return;
  info.ch.title = val; renderWriteTree(book); scheduleSave();
}
function onEditorInput() {
  const book = currentBook(); const info = findChapter(book, writeChapterId); if (!info) return;
  const ch = info.ch; const ta = $('editorTA'); ch.content = ta.value;
  if (ch.status === 'final') {
    revertFinal(book, ch); renderWriteHeader(book, info); renderWriteTree(book);
    $('wrStatus').textContent = '草稿（待定稿）';
  } else if (ch.status === 'todo' && ta.value.trim()) {
    ch.status = 'draft'; renderWriteHeader(book, info); renderWriteTree(book);
    $('wrStatus').textContent = '草稿（待定稿）';
  }
  book.updatedAt = Date.now(); renderWordMeter(book, ch); scheduleSave();
  clearTimeout(onEditorInput._t);
  onEditorInput._t = setTimeout(() => {
    if ($('rsec-review').classList.contains('is-active')) renderWriteReviewTab(book, ch);
    updateTopbar();
  }, 500);
}
function revertFinal(book, ch) {
  ch.status = 'draft';
  book.timeline = book.timeline.filter(t => t.chapterId !== ch.id);
  book.writebacks = book.writebacks.filter(w => w.chapterId !== ch.id);
  book.foreshadow = book.foreshadow.filter(f => !(f.plantedChapterId === ch.id && f.autoCreated));
  book.foreshadow.forEach(f => { if (f.resolvedByChapterId === ch.id) { f.status = 'open'; delete f.resolvedByChapterId; } });
  book.characters.forEach(c => { c.history = c.history.filter(h => h.chapterId !== ch.id); });
}
function finalizeCurrentChapter() {
  const book = currentBook(); const info = findChapter(book, writeChapterId); if (!info) return;
  const trigger = (document.activeElement && document.activeElement !== document.body) ? document.activeElement : $('wrFinalBtn');
  const ch = info.ch;
  if (!ch.content.trim()) { toast('正文还是空的，先写一点再定稿'); return; }
  if (ch.status === 'final') { toast('本章已经定稿了'); return; }
  const no = info.no; const newPlants = [], resolved = [];
  const wbSnap = JSON.parse(JSON.stringify({ characters: book.characters, foreshadow: book.foreshadow, timeline: book.timeline, writebacks: book.writebacks, chapterStatus: ch.status }));
  const taskList = ensureAiTasks(book);
  (ch.resolve || []).forEach(item => { const f = book.foreshadow.find(x => x.content === item); if (f && f.status !== 'done') { f.status = 'done'; f.resolvedByChapterId = ch.id; f._src = 'ai'; f._upd = Date.now(); resolved.push(item); } });
  (ch.plant || []).forEach(item => {
    let f = book.foreshadow.find(x => x.content === item);
    if (!f) { f = makeFs(uid('fs'), item, ch.id, '待定', 'open', '', ''); f.autoCreated = true; f._src = 'ai'; f._upd = Date.now(); book.foreshadow.push(f); newPlants.push(item); }
    else if (!f.plantedChapterId) { f.plantedChapterId = ch.id; f._src = 'ai'; f._upd = Date.now(); }
  });
  ch.status = 'final'; ch.finalizedAt = Date.now();
  book.timeline = book.timeline.filter(t => t.chapterId !== ch.id);
  book.timeline.push({ chapterId: ch.id, label: '第 ' + no + ' 章', title: ch.title, text: ch.goal || ch.title, _src: 'ai', _upd: Date.now() });
  const involved = (ch.characters || []).filter(n => book.characters.some(c => c.name === n));
  involved.forEach(name => {
    const c = book.characters.find(x => x.name === name);
    c.history = c.history.filter(h => h.chapterId !== ch.id);
    c.history.push({ chapterId: ch.id, label: '第 ' + no + ' 章', text: ch.goal || ch.title });
    c._src = 'ai'; c._upd = Date.now();
  });
  const changes = [];
  if (involved.length) changes.push('人物：' + involved.join('、') + ' 的记录已更新');
  if (newPlants.length) changes.push('新伏笔：' + newPlants.join('、'));
  if (resolved.length) changes.push('已回收：' + resolved.join('、'));
  changes.push('时间线新增 1 条');
  book.writebacks = book.writebacks.filter(w => w.chapterId !== ch.id);
  book.writebacks.unshift({ chapterId: ch.id, label: '第 ' + no + ' 章', title: ch.title, at: nowClock(), changes, _src: 'ai', _upd: Date.now(), snapshot: wbSnap });
  taskList.unshift({ id: uid('task'), type: 'writeback', typeLabel: '回写', title: '第 ' + no + ' 章 ' + (ch.title || '') + ' · 定稿回写', status: 'done', chapterId: ch.id, chapterTitle: ch.title || '', createdAt: Date.now(), finishedAt: Date.now(), summary: changes.join('；'), steps: [{ label: '读取定稿与章纲', state: 'done' }, { label: '回写知识库', state: 'done', detail: '时间线 +1' + (involved.length ? ' · 人物 ' + involved.join('、') : '') + (newPlants.length ? ' · 新伏笔 ' + newPlants.length : '') + (resolved.length ? ' · 已回收 ' + resolved.length : '') }, { label: '生成回写快照与记录', state: 'done' }], skills: ['设定一致性审校'], context: ['本书知识库', '人物：' + (involved.join('、') || '—')], resultText: '' });
  if (taskList.length > 60) book.aiTasks = taskList.slice(0, 60);
  book.updatedAt = Date.now(); saveState(); renderWrite(); updateTopbar();
  showFinalizedModal(book, ch, no, changes, trigger);
}
function showFinalizedModal(book, ch, no, changes, trigger) {
  const nextId = nextChapterId(book, ch.id);
  openSheet(
    '<div class="sheet-head"><h3>第 ' + no + ' 章「' + esc(ch.title) + '」已定稿</h3><button class="x-btn" onclick="closeSheet()" aria-label="关闭">×</button></div>' +
    '<p class="modal-desc">已自动更新故事卡片（时间线 / 回写 / 人物状态 / 伏笔）：</p><div class="chips" style="margin:10px 0 12px">' + changes.map(c => '<span class="chip chip--brand">' + esc(c) + '</span>').join('') + '</div>' +
    '<div class="callout callout--brand">下一章的任务卡已经准备好，全书进度也已更新。</div>' +
    '<div class="sheet-actions"><button class="btn btn--ghost" onclick="closeSheet()">留在本章</button><button class="btn btn--ghost" onclick="closeSheet();go(\'cards\')">看故事卡片</button>' +
    (nextId ? '<button class="btn btn--primary" onclick="closeSheet();selectWriteChapter(\'' + nextId + '\')">写下一章 →</button>' : '<button class="btn btn--primary" onclick="closeSheet();go(\'finish\')">去完结检查 →</button>') + '</div>', trigger);
}
function goNextChapter() {
  const book = currentBook(); if (!book) return;
  const id = nextChapterId(book, writeChapterId); if (id) selectWriteChapter(id); else go('finish');
}

/* ---------- 一键写（编辑器内流式草稿） ---------- */
const AI_MODES = [['whole', '整章草稿'], ['continuation', '续写'], ['rewrite', '重写'], ['expand', '扩写']];
function openAiSheet(mode) {
  const book = currentBook(); const info = findChapter(book, writeChapterId); if (!info) return;
  clearInterval(aiSheetState.timer);
  if (aiSheetState.taskId) {
    const old = ensureAiTasks(book).find(t => t.id === aiSheetState.taskId);
    if (old && old.status === 'running') cancelAiTaskObj(book, old, { summary: '重新开启一键写，原任务取消' });
  }
  const ta = $('editorTA');
  const sel = ta.selectionEnd > ta.selectionStart ? { start: ta.selectionStart, end: ta.selectionEnd } : null;
  aiSheetState = { mode: mode || 'whole', variant: 0, text: '', timer: null, selection: (mode === 'rewrite' || mode === 'expand') ? sel : null, taskId: null, trigger: document.activeElement && document.activeElement !== document.body ? document.activeElement : null };
  $('aiSheet').hidden = false; $('selToolbar').hidden = true;
  renderAiSheetModes(); runAiSheetGeneration();
  setTimeout(() => { const m = document.querySelector('#aiSheetModes .as-mode.is-active'); if (m) { try { m.focus({ preventScroll: true }); } catch (e) {} } }, 30);
}
function renderAiSheetModes() {
  $('aiSheetModes').innerHTML = AI_MODES.map(m => '<button class="as-mode' + (m[0] === aiSheetState.mode ? ' is-active' : '') + '" onclick="setAiSheetMode(\'' + m[0] + '\')">' + m[1] + '</button>').join('');
  const btn = $('aiSheetReplace'); if (btn) btn.textContent = aiSheetState.selection ? '替换选中段' : '替换正文';
}
function setAiSheetMode(m) {
  const modes = $('aiSheetModes');
  const hadFocus = modes && modes.contains(document.activeElement);
  aiSheetState.mode = m; aiSheetState.variant = 0;
  if (m !== 'rewrite' && m !== 'expand') aiSheetState.selection = null;
  renderAiSheetModes(); runAiSheetGeneration();
  if (hadFocus) { const act = modes.querySelector('.as-mode.is-active'); if (act) { try { act.focus({ preventScroll: true }); } catch (e) {} } }
}
function runAiSheetGeneration() {
  const book = currentBook(); const info = findChapter(book, writeChapterId); if (!info) return;
  clearInterval(aiSheetState.timer);
  if (aiSheetState.taskId) {
    const old = ensureAiTasks(book).find(t => t.id === aiSheetState.taskId);
    if (old && old.status === 'running') cancelAiTaskObj(book, old, { summary: '已切换模式 / 换一版，原任务取消' });
    aiSheetState.taskId = null;
  }
  const text = generateChapterDraft(book, info.ch, aiSheetState.mode, aiSheetState.variant);
  const modeLabel = (AI_MODES.find(m => m[0] === aiSheetState.mode) || ['', '整章草稿'])[1];
  const dc = draftContext(book, info.ch);
  const task = startAiTask(book, 'draft', '第 ' + info.no + ' 章 ' + (info.ch.title || '') + ' · 一键写 · ' + modeLabel, {
    chapterId: info.ch.id, chapterTitle: info.ch.title || '',
    steps: [{ label: '排队并装配上下文', state: 'done', detail: '知识库 ' + (book.settings.length + book.characters.length) + ' 条 · 技能 ' + dc.skills.length + ' 个' }, { label: '生成草稿', state: 'running', detail: modeLabel }, { label: '写入会话结果', state: 'todo' }],
    skills: dc.skills, context: dc.context
  });
  aiSheetState.taskId = task ? task.id : null;
  aiSheetState.text = text; $('aiSheetStatus').textContent = 'AI 正在写…';
  const el = $('aiSheetText'); el.innerHTML = '';
  const doneExtra = () => ({ summary: '生成 ' + countWords(text) + ' 字草稿（' + modeLabel + '）', resultText: text.slice(0, 2000), steps: [{ label: '排队并装配上下文', state: 'done', detail: '知识库 ' + (book.settings.length + book.characters.length) + ' 条 · 技能 ' + dc.skills.length + ' 个' }, { label: '生成草稿', state: 'done', detail: countWords(text) + ' 字' }, { label: '写入会话结果', state: 'done', detail: '已写入本地会话记录' }] });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = text; el.scrollTop = 0; $('aiSheetStatus').textContent = 'AI 草稿 · 请调整后定稿';
    finishAiTask(book, task, doneExtra());
    aiSheetState.taskId = null;
    return;
  }
  let i = 0;
  aiSheetState.timer = setInterval(() => {
    i = Math.min(text.length, i + 3);
    el.innerHTML = esc(text.slice(0, i)) + '<span class="cur"></span>'; el.scrollTop = el.scrollHeight;
    if (i >= text.length) {
      clearInterval(aiSheetState.timer); el.innerHTML = esc(text); el.scrollTop = 0; $('aiSheetStatus').textContent = 'AI 草稿 · 请调整后定稿';
      const cur = aiSheetState.taskId ? ensureAiTasks(book).find(t => t.id === aiSheetState.taskId) : null;
      finishAiTask(book, cur || task, doneExtra());
      aiSheetState.taskId = null;
    }
  }, 14);
}
function closeAiSheet(opts) {
  clearInterval(aiSheetState.timer);
  const book = currentBook();
  if (book && aiSheetState.taskId) {
    const runTask = ensureAiTasks(book).find(t => t.id === aiSheetState.taskId);
    if (runTask && runTask.status === 'running') cancelAiTaskObj(book, runTask, { summary: '用户关闭一键写，任务已取消' });
  }
  aiSheetState.taskId = null; aiSheetState.selection = null;
  const el = $('aiSheet'); const wasOpen = !!(el && !el.hidden);
  if (el) el.hidden = true;
  const trig = aiSheetState.trigger;
  aiSheetState.trigger = null;
  if (!(opts && opts.noFocus) && wasOpen) {
    let target = (trig && document.contains(trig) && trig.offsetParent !== null && !trig.closest('[inert]')) ? trig : null;
    if (!target) { const ta = $('editorTA'); if (ta && ta.offsetParent !== null) target = ta; }
    if (target) { try { target.focus({ preventScroll: true }); } catch (e) {} }
  }
}
function regenAiSheet() { aiSheetState.variant++; runAiSheetGeneration(); }
function applyAiSheet(action) {
  const book = currentBook(); const info = findChapter(book, writeChapterId); if (!info) return;
  const ch = info.ch; const text = aiSheetState.text; if (!text) return;
  if (ch.status === 'final') revertFinal(book, ch);
  if (action === 'replace' && aiSheetState.selection) { const s = aiSheetState.selection; ch.content = ch.content.slice(0, s.start) + text + ch.content.slice(s.end); }
  else if (action === 'replace') ch.content = text;
  else ch.content = (ch.content.trim() ? ch.content.trimEnd() + '\n\n' : '') + text;
  if (ch.status === 'todo') ch.status = 'draft';
  ch.reviewed = false; ch.ignoredReviews = [];
  book.updatedAt = Date.now(); saveState(); closeAiSheet(); renderWrite(); updateTopbar();
  toast(action === 'replace' ? '已替换正文，请调整后定稿' : '已追加到正文');
}
function selectionAction(kind) {
  const ta = $('editorTA'); if (ta.selectionEnd <= ta.selectionStart) { toast('先在正文里选中一段文字'); return; }
  if (kind === 'lookup') {
    $('selToolbar').hidden = true; setWriteTab('refs');
    const tb = document.querySelector('.tab[data-rtab="refs"]'); if (tb) { try { tb.focus({ preventScroll: true }); } catch (e) {} }
    toast('右侧「参考」里有本书设定和人物'); return;
  }
  openAiSheet(kind === 'rewrite' ? 'rewrite' : 'expand');
}
function updateSelToolbar() {
  const ta = $('editorTA'); if (!ta) return;
  const has = document.activeElement === ta && ta.selectionEnd > ta.selectionStart;
  const t = $('selToolbar'); if (t) t.hidden = !has;
}
function toggleMobileTree() { const g = document.querySelector('.write-layout'); if (g) g.classList.toggle('show-tree'); updateWritePaneButtons(); }
function toggleFocus() {
  document.body.classList.toggle('focus-mode');
  const on = document.body.classList.contains('focus-mode');
  const btn = $('focusBtn'); if (btn) { btn.textContent = on ? '退出专注' : '专注'; btn.setAttribute('aria-pressed', String(on)); }
  updateWritePaneButtons();
  if (on) toast('已进入专注模式，按 Esc 退出');
}
function generateChapterDraft(book, ch, mode, variant) {
  const info = findChapter(book, ch.id); const idx = info ? info.no : 1;
  const chars = (ch.characters || []).filter(Boolean);
  const hero = chars[0] || (book.characters.find(c => (c.role || '').includes('主角')) || {}).name || '他';
  const other = chars[1] || (book.characters.find(c => c.name !== hero) || {}).name || '对面的人';
  const hook = ch.hook || '他停下脚步，听见身后有人叫他的名字';
  const goal = ch.goal || ch.title || '完成这一章要做的事';
  const setting = book.settings[0] ? book.settings[0].title : '';
  const variants = [
    hero + '站在门口，没有立刻进去。\n\n' + goal + '。这件事他想了很久，真到了眼前，反而比想象中安静。\n\n“你确定要这么做？”' + other + '问。\n\n' + hero + '没有回答，只是把手按在了门把上。\n\n' + hook,
    '风从巷口吹过来，带着一点潮气。\n\n' + hero + '低头看了看手里的东西，又抬头望向远处。' + goal + '，这是他今天必须迈过去的一道坎。\n\n' + other + '的声音从身后传来：“现在回头还来得及。”\n\n' + hero + '笑了一下，脚步没有停。\n\n' + hook,
    '天还没完全亮。\n\n' + hero + '沿着石阶往上走，每一步都踩得很稳。' + goal + '——他在心里把这句话又念了一遍。\n\n' + (setting ? '关于' + setting + '的传闻，他听过太多。' : '') + other + '已经在上面等着了。\n\n“来了？”\n\n“来了。”\n\n' + hook
  ];
  const conts = [
    other + '沉默了片刻，终于开口：“你知道这意味着什么吗？”\n\n' + hero + '点了点头。\n\n' + hook,
    '就在这时，远处传来一阵急促的脚步声。\n\n' + hero + '回过头。\n\n' + hook,
    '风停了一瞬。\n\n' + hero + '把手里的东西慢慢收好，转身往回走。\n\n' + hook
  ];
  if (mode === 'continuation') return conts[(idx + variant) % conts.length];
  if (mode === 'rewrite') return hero + '没有动。' + goal + '。周围的一切都安静下来，只剩下他自己的呼吸声。\n\n' + hook;
  if (mode === 'expand') return hero + '停在原地，把这件事从头到尾又想了一遍。' + goal + '。许多细节在这一刻慢慢清晰起来——那些被忽略的眼神、没说出口的话，以及某个一直藏在暗处的人。\n\n' + hook;
  return variants[(idx + variant) % variants.length];
}

/* ---------- 润色（行内建议条） ---------- */
function openPolishModal() {
  const book = currentBook(); const info = findChapter(book, writeChapterId); if (!info) return;
  const ch = info.ch;
  if (!ch.content.trim()) { toast('正文还是空的，先写一点再润色'); return; }
  const p = findPolish(ch.content); const bar = $('polishBar');
  if (!p) { bar.hidden = true; toast('没有发现可自动优化的「告知句」'); return; }
  const t = startAiTask(book, 'polish', '第 ' + info.no + ' 章 ' + (ch.title || '') + ' · AI 润色', { chapterId: ch.id, chapterTitle: ch.title || '', steps: [{ label: '扫描告知句', state: 'done', detail: '命中 1 处' }, { label: '生成动作化改写建议', state: 'done' }], skills: ['展示而非告知'], context: ['当前章节正文'] });
  finishAiTask(book, t, { summary: '发现 1 处告知句，建议改为动作描写', resultText: p.from + ' → ' + p.to + '（' + p.reason + '）' });
  bar.innerHTML =
    '<div class="pb-head">AI 润色 <span class="hint" style="font-weight:400">· ' + esc(paraOf(ch.content, p.from)) + '</span></div>' +
    '<div class="pb-old">' + esc(p.from) + '</div><div class="pb-new">' + esc(p.to) + '</div>' +
    '<div class="pb-act"><button class="btn btn--sm btn--primary" onclick="applyPolish()">采纳</button><button class="btn btn--sm btn--ghost" onclick="closePolishBar()">跳过</button><span class="hint">' + esc(p.reason) + '</span></div>';
  bar.hidden = false;
}
function closePolishBar() { const b = $('polishBar'); if (b) b.hidden = true; }
function applyPolish() {
  const book = currentBook(); const info = findChapter(book, writeChapterId); if (!info) return;
  const ch = info.ch; const p = findPolish(ch.content); if (!p) return;
  if (ch.status === 'final') revertFinal(book, ch);
  ch.content = ch.content.split(p.from).join(p.to);
  if (ch.status === 'todo') ch.status = 'draft';
  saveState(); closePolishBar(); renderWrite(); toast('已采纳润色，正文已更新');
}

/* ============================================================
   知识库工作区：总览 / 人物 / 剧情 / 伏笔 / 设定 / 笔记
   ============================================================ */
function fsStatusLabel(s) { return s === 'done' ? '已收' : s === 'later' ? '延后' : '未收'; }
function fsStatusTag(s) { return s === 'done' ? 'tag--green' : s === 'later' ? 'tag--line' : 'tag--gold'; }
function chapterLabelById(book, id) { if (!id) return '—'; const info = findChapter(book, id); return info ? '第 ' + info.no + ' 章' : '—'; }
function ensureNotes(book) { if (!Array.isArray(book.notes)) book.notes = []; return book.notes; }
function ensureKnowledge(book) {
  if (!book.knowledge) book.knowledge = { ignored: [], snoozed: {} };
  if (!book.knowledge.ignored) book.knowledge.ignored = [];
  if (!book.knowledge.snoozed) book.knowledge.snoozed = {};
  return book.knowledge;
}
function kbMatch(text, q) { return !q || String(text || '').toLowerCase().includes(q.toLowerCase()); }
function splitTags(val) { return String(val || '').split(/[，,、]+/).map(x => x.trim()).filter(Boolean); }
function encJs(s) { return encodeURIComponent(String(s == null ? '' : s)).replace(/'/g, '%27'); }

/* ---------- 工作区骨架与状态 ---------- */
function refreshArchivePage() { renderKnowledge(); }
function renderArchive(tab) { if (tab) archiveTab = tab; renderKnowledge(); }
function openCardsTab(tab) {
  cardsTab = (tab === 'chars' || tab === 'plot' || tab === 'fs' || tab === 'settings') ? tab : 'all';
  cardsSearch = '';
  if (cardsTab === 'all') { cardsCharFilter = 'all'; cardsTypeFilter = 'all'; cardsFsFilter = 'all'; cardsPlotFilter = 'all'; }
  go('cards');
}
/* 旧入口兼容：notes → 独立笔记页；chars/plot/fs/settings → 故事卡片对应分类；其余 → 知识库底账 */
function setKnowledgeTab(tab) {
  archiveSearch = ''; kbMobileDetail = false;
  notePanel = null; noteExtractDraft = null; noteExtractKind = 'setting';
  noteFiltersOpen = false; noteQuickOpen = false;
  if (tab === 'notes') { go('notes'); return; }
  if (tab === 'chars' || tab === 'plot' || tab === 'fs' || tab === 'settings') { openCardsTab(tab); return; }
  pendingNoteImage = null;
  archiveTab = 'overview';
  go('archive');
}
function kbTabKey(e) {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  e.preventDefault();
  const idx = KB_TABS.findIndex(t => t[0] === archiveTab);
  const dir = e.key === 'ArrowRight' ? 1 : -1;
  const next = KB_TABS[(idx + dir + KB_TABS.length) % KB_TABS.length][0];
  setKnowledgeTab(next);
  setTimeout(() => { const b = document.querySelector(`.seg-tab[data-ktab="${next}"]`); if (b) b.focus(); }, 30);
}
function kbEnsureSelection() {
  const book = currentBook(); if (!book) return;
  if (archiveTab === 'chars') {
    if (!book.characters.some(c => c.id === archiveSel.chars)) archiveSel.chars = book.characters.length ? book.characters[0].id : null;
  } else if (archiveTab === 'plot') {
    const all = flatten(book);
    if (!all.some(x => x.ch.id === archiveSel.plot)) archiveSel.plot = all.length ? all[0].ch.id : null;
  } else if (archiveTab === 'fs') {
    if (!book.foreshadow.some(f => f.id === archiveSel.fs)) archiveSel.fs = book.foreshadow.length ? book.foreshadow[0].id : null;
  } else if (archiveTab === 'settings') {
    if (!book.settings.some(s => s.id === archiveSel.settings)) archiveSel.settings = book.settings.length ? book.settings[0].id : null;
  } else if (archiveTab === 'notes') {
    const notes = ensureNotes(book).slice().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    if (!notes.some(n => n.id === archiveSel.note)) archiveSel.note = notes.length ? notes[0].id : null;
  }
}
/* 当前页渲染分发：故事卡片 / 笔记 / 知识库底账共用一套数据刷新入口 */
function renderKnowledge() {
  if (currentPage === 'notes') { renderNotes(); return; }
  if (currentPage === 'cards') { renderCards(); return; }
  renderLedger();
}
/* 旧版档案标签页渲染（保留给历史函数与状态，默认不再直接展示） */
function renderArchiveLegacy() {
  const book = currentBook(); const el = $('page-archive'); if (!el) return;
  if (!book) { el.innerHTML = pageHead('知识库', '') + `<div class="empty">${icon('archive', 'ico--lg')}<div>还没有作品</div></div>`; return; }
  kbEnsureSelection();
  const counts = { overview: null, chars: book.characters.length, plot: flatten(book).length, fs: book.foreshadow.length, settings: book.settings.length, notes: ensureNotes(book).length };
  const tabs = KB_TABS.map(([k, label]) =>
    `<button class="seg-tab${archiveTab === k ? ' is-active' : ''}" role="tab" aria-selected="${archiveTab === k}" data-ktab="${k}" onclick="setKnowledgeTab('${k}')">${label}${counts[k] != null ? `<span class="seg-count">${counts[k]}</span>` : ''}</button>`
  ).join('');
  el.innerHTML = pageHead('知识库', knowledgeSub(book)) +
    `<div class="seg-tabs" role="tablist" aria-label="知识库分类" onkeydown="kbTabKey(event)">${tabs}</div>` +
    `<div id="kbBody">${kbBodyHtml(book)}</div>`;
  if (!kbMobileDetail && window.matchMedia('(max-width: 820px)').matches) {
    const c = $('content'); if (c) c.scrollTop = 0;
  }
  revealActiveSegTab();
}
function revealActiveSegTab() {
  requestAnimationFrame(() => {
    const page = document.querySelector('.page.is-active'); if (!page) return;
    const tabs = page.querySelector('.seg-tabs'); if (!tabs) return;
    const act = tabs.querySelector('.seg-tab.is-active'); if (!act) return;
    const tr = tabs.getBoundingClientRect(), ar = act.getBoundingClientRect();
    if (ar.left < tr.left - 1 || ar.right > tr.right + 1) {
      try { act.scrollIntoView({ inline: 'nearest', block: 'nearest' }); } catch (e) {}
    }
  });
}
function kbBodyHtml(book) {
  if (archiveTab === 'overview') return kbOverviewHtml(book);
  if (archiveTab === 'chars') return kbCharsHtml(book);
  if (archiveTab === 'plot') return kbPlotHtml(book);
  if (archiveTab === 'fs') return kbFsHtml(book);
  if (archiveTab === 'settings') return kbSettingsHtml(book);
  if (archiveTab === 'notes') return kbNotesHtml(book);
  return '';
}
function kbListHtml() {
  const book = currentBook(); if (!book) return '';
  if (archiveTab === 'chars') return kbCharsListHtml(book);
  if (archiveTab === 'plot') return kbPlotListHtml(book);
  if (archiveTab === 'fs') return kbFsListHtml(book);
  if (archiveTab === 'settings') return kbSettingsListHtml(book);
  if (archiveTab === 'notes') return kbNotesListHtml(book);
  return '';
}
function kbDetailHtml() {
  const book = currentBook(); if (!book) return '';
  if (archiveTab === 'chars') return kbCharsDetailHtml(book);
  if (archiveTab === 'plot') return kbPlotDetailHtml(book);
  if (archiveTab === 'fs') return kbFsDetailHtml(book);
  if (archiveTab === 'settings') return kbSettingsDetailHtml(book);
  if (archiveTab === 'notes') return kbNoteDetailHtml(book);
  return '';
}
function kbRefreshList() { const el = $('kbList'); if (el) el.innerHTML = kbListHtml(); }
function kbRefreshDetail() { const el = $('kbDetail'); if (el) { el.innerHTML = kbDetailHtml(); el.scrollTop = 0; } }
function kbSearch(val) { archiveSearch = val; kbRefreshList(); }
function kbSelect(kind, id) {
  archiveSel[kind] = id; kbMobileDetail = true;
  notePanel = null; noteExtractDraft = null; noteExtractKind = 'setting';
  if (kind === 'note') { noteFiltersOpen = false; noteQuickOpen = false; }
  const split = document.querySelector('.kb-split');
  if (!split) { renderKnowledge(); return; }
  split.classList.add('show-detail');
  if (kind === 'note') {
    split.classList.remove('show-filters');
    const q = split.querySelector('.note-quick');
    if (q) { q.classList.remove('is-open'); const qb = q.querySelector('.note-quick-toggle'); if (qb) qb.setAttribute('aria-expanded', 'false'); }
  }
  split.querySelectorAll('.kb-item').forEach(el => el.classList.toggle('is-active', el.dataset.id === id));
  const d = $('kbDetail');
  if (d) { d.innerHTML = kbDetailHtml(); d.scrollTop = 0; }
  if (window.matchMedia('(max-width: 820px)').matches) requestAnimationFrame(() => { split.scrollIntoView({ block: 'start' }); });
}
function kbBack() {
  kbMobileDetail = false;
  const split = document.querySelector('.kb-split');
  if (split) {
    split.classList.remove('show-detail');
    if (window.matchMedia('(max-width: 820px)').matches) requestAnimationFrame(() => { split.scrollIntoView({ block: 'start' }); });
  }
}
function kbDetailHead(kicker, title, actionsHtml) {
  return `<div class="kb-detail-head">` +
    `<button class="kb-back" onclick="kbBack()">← 返回列表</button>` +
    `<div class="kb-detail-title-wrap"><div class="kb-detail-kicker" id="kbDetailKicker">${kicker}</div><h2 id="kbDetailTitle">${esc(title)}</h2></div>` +
    `<div class="kb-detail-actions">${actionsHtml || ''}</div>` +
  `</div>`;
}
function kbUpdateListItem(kind, id, title, sub, ava) {
  const li = document.querySelector(`.kb-item[data-id="${id}"]`); if (!li) return;
  const t = li.querySelector('.kb-item-title'); if (t) t.textContent = title;
  const s = li.querySelector('.kb-item-sub'); if (s && sub != null) s.textContent = sub;
  if (ava != null) { const a = li.querySelector('.kb-ava'); if (a) a.textContent = ava; }
}
function kbSplitHtml(head, list, filters, detail) {
  return `<div class="kb-split${kbMobileDetail ? ' show-detail' : ''}">` +
    `<section class="kb-listpane" aria-label="列表">${head}${filters || ''}<div class="kb-list" id="kbList">${list}</div></section>` +
    `<section class="kb-detailpane" id="kbDetail" aria-label="详情">${detail}</section>` +
  `</div>`;
}

/* ---------- 总览 ---------- */
function kbOverviewHtml(book) {
  const openFs = book.foreshadow.filter(f => f.status !== 'done');
  const charsHtml = book.characters.map(c => {
    const last = c.history && c.history.length ? c.history[c.history.length - 1] : null;
    const stateLine = Object.entries(c.state || {}).slice(0, 2).map(([k, v]) => k + '：' + v).join(' · ');
    return `<button class="kb-mini-row" onclick="openKnowledgeItem('chars', '${c.id}')"><span class="avatar">${esc((c.name || '?').slice(0, 1))}</span><span class="kb-mini-body"><b>${esc(c.name)}</b><small>${esc(last ? last.label + ' · ' + last.text : (stateLine || c.summary || '暂无记录'))}</small></span></button>`;
  }).join('') || `<div class="hint">还没有人物。切到「人物」新建一张。</div>`;
  const fsHtml = openFs.slice(0, 5).map(f => `<button class="kb-mini-row" onclick="openKnowledgeItem('fs', '${f.id}')"><span class="fs-row-ic">◆</span><span class="kb-mini-body"><b>${esc(f.content)}</b><small>${esc(f.planned || '待定')} 回收 · ${fsStatusLabel(f.status)}</small></span></button>`).join('') || `<div class="hint">没有未收伏笔。</div>`;
  const tlHtml = book.timeline.length
    ? `<ul class="timeline">${book.timeline.slice(-6).reverse().map(t => `<li><b>${esc(t.label)} · ${esc(t.title)}</b><small>${esc(t.text)}</small></li>`).join('')}</ul>`
    : `<div class="hint">还没有记录。写完一章并定稿后，这里会出现事件。</div>`;
  const wbHtml = book.writebacks.length
    ? book.writebacks.slice(0, 3).map(w => `<div class="wb-row"><div class="wb-head"><b>${esc(w.label)} · ${esc(w.title)}</b><span class="hint">${esc(w.at || '')}</span></div><div class="chips">${(w.changes || []).map(c => `<span class="chip">${esc(c)}</span>`).join('')}</div></div>`).join('')
    : `<div class="hint">还没有回写。写完一章并定稿后，系统会把变化记在这里。</div>`;
  return `<div class="kb-overview">` +
    `<div class="kb-overview-meta"><span>人物 <b>${book.characters.length}</b></span><span>未收伏笔 <b>${openFs.length}</b></span><span>时间线 <b>${book.timeline.length}</b> 条</span><span>最近回写 <b>${book.writebacks.length}</b> 次</span></div>` +
    `<div class="kb-overview-grid">` +
      `<section class="card"><div class="card-title">人物现在什么样<button class="btn btn--sm btn--quiet spacer" onclick="setKnowledgeTab('chars')">查看全部 →</button></div>${charsHtml}</section>` +
      `<section class="card"><div class="card-title">还有哪些伏笔没收<button class="btn btn--sm btn--quiet spacer" onclick="setKnowledgeTab('fs')">查看全部 →</button></div>${fsHtml}</section>` +
      `<section class="card"><div class="card-title">事情发生到哪了（时间线）</div>${tlHtml}</section>` +
      `<section class="card"><div class="card-title">最近一次回写</div>${wbHtml}</section>` +
    `</div>` +
  `</div>`;
}

/* ---------- 人物 ---------- */
function kbCharsFiltered(book) {
  const q = archiveSearch.trim();
  return book.characters.filter(c => kbMatch((c.name || '') + ' ' + (c.role || '') + ' ' + (c.tags || []).join(' ') + ' ' + (c.summary || ''), q));
}
function kbCharsListHtml(book) {
  const rows = kbCharsFiltered(book);
  if (!book.characters.length) return `<div class="kb-empty">还没有人物卡，点上方「新建」添加。</div>`;
  if (!rows.length) return `<div class="kb-empty">没有找到匹配的人物</div>`;
  return rows.map(c => {
    const active = c.id === archiveSel.chars;
    return `<button class="kb-item${active ? ' is-active' : ''}" data-id="${c.id}" onclick="kbSelect('chars', '${c.id}')">` +
      `<span class="kb-ava">${esc((c.name || '?').slice(0, 1))}</span>` +
      `<span class="kb-item-body"><span class="kb-item-title">${esc(c.name || '未命名')}</span><span class="kb-item-sub">${esc(c.role || '未设身份')}${(c.tags || []).length ? ' · ' + esc(c.tags.slice(0, 2).join(' / ')) : ''}</span></span>` +
    `</button>`;
  }).join('');
}
function kbCharsHtml(book) {
  const head = `<div class="kb-pane-head"><input class="input kb-search" type="search" placeholder="搜索人物、身份、标签…" value="${esc(archiveSearch)}" aria-label="搜索人物" oninput="kbSearch(this.value)"><button class="btn btn--sm btn--primary" onclick="kbNewChar()">${icon('plus', 'ico--sm')}新建</button></div>`;
  return kbSplitHtml(head, kbCharsListHtml(book), '', kbCharsDetailHtml(book));
}
function kbCharsDetailHtml(book) {
  const c = book.characters.find(x => x.id === archiveSel.chars);
  if (!c) {
    return `<div class="kb-empty kb-empty--detail">${book.characters.length ? '从列表选一个人物卡' : '还没有人物卡<br><span class="hint">点「新建」添加第一张</span>'}</div>`;
  }
  const stateText = Object.entries(c.state || {}).map(([k, v]) => k + '：' + v).join('\n');
  const hist = (c.history || []).length
    ? `<ul class="timeline">${c.history.map(h => `<li><b>${esc(h.label)}</b><small>${esc(h.text)}</small></li>`).join('')}</ul>`
    : `<div class="hint">还没有状态变化。写完一章并定稿后会自动追加。</div>`;
  return kbDetailHead(`人物卡 · 改动自动保存`, c.name || '未命名', `<button class="btn btn--sm btn--danger" onclick="deleteCharacter('${c.id}')">删除</button>`) +
    `<div class="kb-detail-body">` +
      `<div class="form-grid">` +
        `<label class="field"><span class="field-label">姓名</span><input class="input" id="kbCharName" value="${esc(c.name || '')}" oninput="kbCharField('name', this.value)"></label>` +
        `<label class="field"><span class="field-label">身份 / 角色</span><input class="input" value="${esc(c.role || '')}" placeholder="例如：主角 / 恩师" oninput="kbCharField('role', this.value)"></label>` +
      `</div>` +
      `<label class="field"><span class="field-label">性格标签（用逗号分隔）</span><input class="input" value="${esc((c.tags || []).join('，'))}" placeholder="例如：外冷内热，护短" oninput="kbCharField('tags', this.value)"></label>` +
      `<label class="field"><span class="field-label">简介</span><textarea class="textarea" rows="4" placeholder="这个人是谁？想要什么？有什么软肋？" oninput="kbCharField('summary', this.value)">${esc(c.summary || '')}</textarea></label>` +
      `<div class="kb-section-title"><span>当前状态</span><span class="hint">每行一条「键：值」，例如「位置：初渡台」</span></div>` +
      `<textarea class="textarea" rows="4" placeholder="例如：&#10;境界：二阶&#10;位置：初渡台" aria-label="当前状态" oninput="kbCharField('stateText', this.value)">${esc(stateText)}</textarea>` +
      `<div class="kb-section-title"><span>状态历史</span></div>` + hist +
    `</div>`;
}
function kbNewChar() {
  const book = currentBook(); if (!book) return;
  const c = makeChar(uid('char'), '新人物', '新人物', [], '', {}, []);
  book.characters.push(c);
  archiveSel.chars = c.id; archiveSearch = ''; kbMobileDetail = true;
  saveState(); renderKnowledge(); updateTopbar();
  setTimeout(() => { const el = $('kbCharName'); if (el) { el.focus(); el.select(); } }, 40);
  toast('已新增人物卡，在右侧直接编辑');
}
function kbCharField(field, val) {
  const book = currentBook(); const c = book && book.characters.find(x => x.id === archiveSel.chars); if (!c) return;
  if (field === 'tags') c.tags = splitTags(val);
  else if (field === 'stateText') {
    const state = {};
    String(val || '').split(/\n+/).forEach(line => { const m = line.match(/^([^：:]+)[：:](.*)$/); if (m && m[1].trim()) state[m[1].trim()] = m[2].trim(); });
    c.state = state;
  } else c[field] = val;
  if (field === 'name') { const t = $('kbDetailTitle'); if (t) t.textContent = String(val || '').trim() || '未命名'; }
  const sub = (c.role || '未设身份') + ((c.tags || []).length ? ' · ' + c.tags.slice(0, 2).join(' / ') : '');
  kbUpdateListItem('chars', c.id, c.name || '未命名', sub, field === 'name' ? (String(val || '').trim() || '?').slice(0, 1) : null);
  book.updatedAt = Date.now(); scheduleSave();
}
function deleteCharacter(id) {
  const book = currentBook(); const c = book && book.characters.find(x => x.id === id); if (!c) return;
  const snap = snapshotState();
  book.characters = book.characters.filter(x => x.id !== id);
  book.outline.forEach(v => v.chapters.forEach(ch => { if (ch.characters) ch.characters = ch.characters.filter(n => n !== c.name); }));
  if (archiveSel.chars === id) archiveSel.chars = null;
  kbMobileDetail = false;
  saveState(); renderKnowledge(); updateTopbar();
  toastAction('已删除人物卡「' + c.name + '」', '撤销', () => restoreSnapshot(snap, '已恢复人物卡'));
}

/* ---------- 设定 ---------- */
function kbSettingTypes(book) { return Array.from(new Set(book.settings.map(s => s.type || '未分类'))); }
function kbSettingsFiltered(book) {
  const q = archiveSearch.trim();
  return book.settings.filter(s => (archiveSetFilter === 'all' || (s.type || '未分类') === archiveSetFilter) &&
    kbMatch((s.title || '') + ' ' + (s.summary || '') + ' ' + (s.detail || '') + ' ' + (s.tags || []).join(' ') + ' ' + (s.type || ''), q));
}
function kbSettingsListHtml(book) {
  const rows = kbSettingsFiltered(book);
  if (!book.settings.length) return `<div class="kb-empty">还没有设定卡，点上方「新建」添加。</div>`;
  if (!rows.length) return `<div class="kb-empty">没有找到匹配的设定</div>`;
  return rows.map(s => {
    const active = s.id === archiveSel.settings;
    return `<button class="kb-item${active ? ' is-active' : ''}" data-id="${s.id}" onclick="kbSelect('settings', '${s.id}')">` +
      `<span class="kb-ava">${esc((s.type || '设').slice(0, 1))}</span>` +
      `<span class="kb-item-body"><span class="kb-item-title">${esc(s.title || '未命名设定')}</span><span class="kb-item-sub">${esc(s.type || '未分类')}${(s.tags || []).length ? ' · ' + esc(s.tags.slice(0, 2).join(' / ')) : ''}</span></span>` +
    `</button>`;
  }).join('');
}
function kbSettingsHtml(book) {
  const types = kbSettingTypes(book);
  if (archiveSetFilter !== 'all' && !types.includes(archiveSetFilter)) archiveSetFilter = 'all';
  const head = `<div class="kb-pane-head"><input class="input kb-search" type="search" placeholder="搜索设定标题、摘要…" value="${esc(archiveSearch)}" aria-label="搜索设定" oninput="kbSearch(this.value)"><button class="btn btn--sm btn--primary" onclick="kbNewSetting()">${icon('plus', 'ico--sm')}新建</button></div>`;
  const filters = types.length ? `<div class="kb-filter-row">` +
    `<button class="filter-chip${archiveSetFilter === 'all' ? ' is-active' : ''}" onclick="kbSetSettingFilter('all')">全部 ${book.settings.length}</button>` +
    types.map(t => `<button class="filter-chip${archiveSetFilter === t ? ' is-active' : ''}" onclick="kbSetSettingFilter('${esc(t)}')">${esc(t)} ${book.settings.filter(s => (s.type || '未分类') === t).length}</button>`).join('') +
  `</div>` : '';
  return kbSplitHtml(head, kbSettingsListHtml(book), filters, kbSettingsDetailHtml(book));
}
function kbSettingsDetailHtml(book) {
  const s = book.settings.find(x => x.id === archiveSel.settings);
  if (!s) {
    return `<div class="kb-empty kb-empty--detail">${book.settings.length ? '从列表选一张设定卡' : '还没有设定卡<br><span class="hint">点「新建」添加第一张</span>'}</div>`;
  }
  const typeOpts = Array.from(new Set(['规则', '势力', '地点', '物品', '未分类', s.type || '规则']));
  return kbDetailHead(`设定卡 · ${esc(s.type || '未分类')} · 改动自动保存`, s.title || '未命名设定', `<button class="btn btn--sm btn--danger" onclick="deleteSetting('${s.id}')">删除</button>`) +
    `<div class="kb-detail-body">` +
      `<div class="form-grid">` +
        `<label class="field"><span class="field-label">类别</span><select class="select" onchange="kbSettingField('type', this.value)">${typeOpts.map(t => `<option${t === (s.type || '规则') ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>` +
        `<label class="field"><span class="field-label">标题</span><input class="input" id="kbSetTitle" value="${esc(s.title || '')}" placeholder="例如：三重九阶" oninput="kbSettingField('title', this.value)"></label>` +
      `</div>` +
      `<label class="field"><span class="field-label">摘要（一句话）</span><input class="input" value="${esc(s.summary || '')}" oninput="kbSettingField('summary', this.value)" placeholder="这条设定最重要的结论"></label>` +
      `<label class="field"><span class="field-label">详细设定</span><textarea class="textarea" rows="7" oninput="kbSettingField('detail', this.value)" placeholder="规则细节、边界、例外……">${esc(s.detail || '')}</textarea></label>` +
      `<label class="field"><span class="field-label">标签（用逗号分隔）</span><input class="input" value="${esc((s.tags || []).join('，'))}" placeholder="核心规则，修炼体系" oninput="kbSettingField('tags', this.value)"></label>` +
      `<div class="kb-meta-grid"><span class="kb-meta">来源：${esc(s.source || '—')}</span><span class="kb-meta">置信度：${esc(s.confidence || '—')}</span></div>` +
    `</div>`;
}
function kbSetSettingFilter(t) { archiveSetFilter = t; archiveSearch = ''; renderKnowledge(); }
function kbNewSetting() {
  const book = currentBook(); if (!book) return;
  const s = makeSetting(uid('set'), '规则', '未命名设定', '', '', [], '手动创建', '1.00');
  book.settings.push(s);
  archiveSel.settings = s.id; archiveSetFilter = 'all'; archiveSearch = ''; kbMobileDetail = true;
  saveState(); renderKnowledge(); updateTopbar();
  setTimeout(() => { const el = $('kbSetTitle'); if (el) { el.focus(); el.select(); } }, 40);
  toast('已新建设定卡，在右侧直接编辑');
}
function kbSettingField(field, val) {
  const book = currentBook(); const s = book && book.settings.find(x => x.id === archiveSel.settings); if (!s) return;
  if (field === 'tags') s.tags = splitTags(val); else s[field] = val;
  if (field === 'title') { const t = $('kbDetailTitle'); if (t) t.textContent = String(val || '').trim() || '未命名设定'; }
  if (field === 'type') { const k = $('kbDetailKicker'); if (k) k.textContent = '设定卡 · ' + (val || '未分类') + ' · 改动自动保存'; }
  const sub = (s.type || '未分类') + ((s.tags || []).length ? ' · ' + s.tags.slice(0, 2).join(' / ') : '');
  kbUpdateListItem('settings', s.id, s.title || '未命名设定', sub, (s.type || '设').slice(0, 1));
  book.updatedAt = Date.now(); scheduleSave();
}
function deleteSetting(id) {
  const book = currentBook(); const s = book && book.settings.find(x => x.id === id); if (!s) return;
  const snap = snapshotState();
  book.settings = book.settings.filter(x => x.id !== id);
  if (archiveSel.settings === id) archiveSel.settings = null;
  kbMobileDetail = false;
  saveState(); renderKnowledge(); updateTopbar();
  toastAction('已删除设定卡「' + s.title + '」', '撤销', () => restoreSnapshot(snap, '已恢复设定卡'));
}

/* ---------- 伏笔 ---------- */
function kbFsFiltered(book) {
  const q = archiveSearch.trim();
  return book.foreshadow.filter(f => (archiveFsFilter === 'all' || f.status === archiveFsFilter) &&
    kbMatch((f.content || '') + ' ' + (f.planned || '') + ' ' + (f.related || '') + ' ' + (f.note || ''), q));
}
function kbFsListHtml(book) {
  const rows = kbFsFiltered(book);
  if (!book.foreshadow.length) return `<div class="kb-empty">还没有伏笔，点上方「新建」添加。</div>`;
  if (!rows.length) return `<div class="kb-empty">没有符合筛选条件的伏笔</div>`;
  return rows.map(f => {
    const active = f.id === archiveSel.fs;
    return `<button class="kb-item${active ? ' is-active' : ''}" data-id="${f.id}" onclick="kbSelect('fs', '${f.id}')">` +
      `<span class="kb-ava kb-ava--gold">${icon('bookmark', 'ico--sm')}</span>` +
      `<span class="kb-item-body"><span class="kb-item-title">${esc(f.content || '未命名伏笔')}</span><span class="kb-item-sub">${esc(f.planned && f.planned !== '待定' ? '计划 ' + f.planned + ' 回收' : '回收章待定')}${f.related ? ' · ' + esc(f.related) : ''}</span></span>` +
      `<span class="tag ${fsStatusTag(f.status)} kb-item-side">${fsStatusLabel(f.status)}</span>` +
    `</button>`;
  }).join('');
}
function kbFsHtml(book) {
  const head = `<div class="kb-pane-head"><input class="input kb-search" type="search" placeholder="搜索伏笔内容、关联…" value="${esc(archiveSearch)}" aria-label="搜索伏笔" oninput="kbSearch(this.value)"><button class="btn btn--sm btn--primary" onclick="kbNewFs()">${icon('plus', 'ico--sm')}新建</button></div>`;
  const counts = { all: book.foreshadow.length, open: book.foreshadow.filter(f => f.status === 'open').length, done: book.foreshadow.filter(f => f.status === 'done').length, later: book.foreshadow.filter(f => f.status === 'later').length };
  const filters = `<div class="kb-filter-row">` + [['all', '全部'], ['open', '未收'], ['done', '已收'], ['later', '延后']].map(([k, label]) =>
    `<button class="filter-chip${archiveFsFilter === k ? ' is-active' : ''}" onclick="kbSetFsFilter('${k}')">${label} ${counts[k]}</button>`
  ).join('') + `</div>`;
  return kbSplitHtml(head, kbFsListHtml(book), filters, kbFsDetailHtml(book));
}
function kbFsDetailHtml(book) {
  const f = book.foreshadow.find(x => x.id === archiveSel.fs);
  if (!f) {
    return `<div class="kb-empty kb-empty--detail">${book.foreshadow.length ? '从列表选一条伏笔' : '还没有伏笔<br><span class="hint">点「新建」添加第一条</span>'}</div>`;
  }
  const statusOpts = [['open', '未收'], ['done', '已收'], ['later', '延后']];
  return kbDetailHead(`伏笔 · ${fsStatusLabel(f.status)} · 改动自动保存`, f.content || '未命名伏笔', `<button class="btn btn--sm btn--danger" onclick="deleteFs('${f.id}')">删除</button>`) +
    `<div class="kb-detail-body">` +
      `<div class="kb-action-bar">` +
        `<button class="btn btn--sm btn--soft" onclick="kbToggleFs()">${icon('check', 'ico--sm')}${f.status === 'done' ? '重新打开' : '标记已收'}</button>` +
        `<span class="tag ${fsStatusTag(f.status)}">${fsStatusLabel(f.status)}</span>` +
        `<span class="hint">埋设章：${chapterLabelById(book, f.plantedChapterId)}</span>` +
      `</div>` +
      `<label class="field"><span class="field-label">伏笔内容</span><textarea class="textarea" id="kbFsContent" rows="2" placeholder="例如：顾衡手腕的旧伤" oninput="kbFsField('content', this.value)">${esc(f.content || '')}</textarea></label>` +
      `<div class="form-grid">` +
        `<label class="field"><span class="field-label">计划回收</span><input class="input" id="kbFsPlanned" value="${esc(f.planned || '待定')}" placeholder="例如：第 12 章" oninput="kbFsField('planned', this.value)"></label>` +
        `<label class="field"><span class="field-label">状态</span><select class="select" onchange="kbFsField('status', this.value)">${statusOpts.map(([k, label]) => `<option value="${k}"${f.status === k ? ' selected' : ''}>${label}</option>`).join('')}</select></label>` +
      `</div>` +
      `<div class="form-grid">` +
        `<label class="field"><span class="field-label">关联（人物 / 设定 / 剧情）</span><input class="input" value="${esc(f.related || '')}" placeholder="例如：顾衡" oninput="kbFsField('related', this.value)"></label>` +
        `<div class="field"><span class="field-label">埋设章节</span><div class="kb-static">${f.plantedChapterId ? esc(chapterLabelById(book, f.plantedChapterId)) : '尚未埋入正文 · 定稿对应章节后自动记录'}</div></div>` +
      `</div>` +
      `<label class="field"><span class="field-label">备注</span><textarea class="textarea" rows="3" placeholder="回收说明、注意事项……" oninput="kbFsField('note', this.value)">${esc(f.note || '')}</textarea></label>` +
    `</div>`;
}
function kbNewFs() {
  const book = currentBook(); if (!book) return;
  const f = makeFs(uid('fs'), '未命名伏笔', null, '待定', 'open', '', '');
  book.foreshadow.push(f);
  archiveSel.fs = f.id; archiveFsFilter = 'all'; archiveSearch = ''; kbMobileDetail = true;
  saveState(); renderKnowledge(); updateTopbar();
  setTimeout(() => { const el = $('kbFsContent'); if (el) { el.focus(); el.select(); } }, 40);
  toast('已新增伏笔，在右侧直接编辑');
}
function kbFsField(field, val) {
  const book = currentBook(); const f = book && book.foreshadow.find(x => x.id === archiveSel.fs); if (!f) return;
  f[field] = val;
  if (field === 'status') {
    saveState(); kbRefreshList(); kbRefreshDetail();
    const d = $('kbDetail'); if (d) d.scrollTop = 0;
    updateTopbar();
    return;
  }
  if (field === 'content') { const t = $('kbDetailTitle'); if (t) t.textContent = String(val || '').trim() || '未命名伏笔'; }
  const sub = (f.planned && f.planned !== '待定' ? '计划 ' + f.planned + ' 回收' : '回收章待定') + (f.related ? ' · ' + f.related : '');
  kbUpdateListItem('fs', f.id, f.content || '未命名伏笔', sub, null);
  book.updatedAt = Date.now(); scheduleSave();
}
function kbToggleFs() { const id = archiveSel.fs; if (!id) return; toggleFsStatus(id); }
function kbSetFsFilter(v) { archiveFsFilter = v; archiveSearch = ''; renderKnowledge(); }
function toggleFsStatus(id) {
  const book = currentBook(); const f = book.foreshadow.find(x => x.id === id); if (!f) return;
  f.status = f.status === 'done' ? 'open' : 'done';
  saveState(); refreshArchivePage(); updateTopbar();
  toast(f.status === 'done' ? '已标记为已收' : '已重新打开');
}
function deleteFs(id) {
  const book = currentBook(); const f = book.foreshadow.find(x => x.id === id); if (!f) return;
  const snap = snapshotState(); book.foreshadow = book.foreshadow.filter(x => x.id !== id);
  if (archiveSel.fs === id) archiveSel.fs = null;
  kbMobileDetail = false;
  saveState(); refreshArchivePage(); updateTopbar();
  toastAction('已删除伏笔「' + f.content + '」', '撤销', () => restoreSnapshot(snap, '已恢复伏笔'));
}

/* ---------- 剧情（章纲） ---------- */
function kbPlotListHtml(book) {
  const all = flatten(book);
  if (!all.length) return `<div class="kb-empty">还没有章节，点上方「新建章节」或去大纲添加。</div>`;
  const q = archiveSearch.trim();
  const vols = archivePlotVol === 'all' ? book.outline : book.outline.filter(v => v.id === archivePlotVol);
  let html = ''; let shown = 0;
  vols.forEach(v => {
    const infos = all.filter(x => x.vol === v && kbMatch((x.ch.title || '') + ' ' + (x.ch.goal || '') + ' ' + (x.ch.hook || '') + ' ' + (x.ch.payoff || '') + ' ' + (x.ch.characters || []).join(' '), q));
    if (!infos.length) return;
    shown += infos.length;
    html += `<div class="kb-group-label"><span>${esc(v.title)}</span><span class="kb-rail-count">${infos.length} 章</span></div>`;
    html += infos.map(x => {
      const c = x.ch;
      const st = c.status === 'final' ? 'is-done' : c.status === 'draft' ? 'is-draft' : '';
      const stLabel = c.status === 'final' ? '已定稿' : c.status === 'draft' ? '草稿' : '未开始';
      return `<button class="kb-item kb-plot-item${c.id === archiveSel.plot ? ' is-active' : ''}" data-id="${c.id}" onclick="kbSelect('plot', '${c.id}')">` +
        `<span class="kb-item-no">${String(x.no).padStart(2, '0')}</span>` +
        `<span class="kb-item-body"><span class="kb-item-title">${esc(c.title || '未命名章节')}</span><span class="kb-item-sub">第 ${x.no} 章 · ${esc(c.type || '铺垫')} · ${stLabel}</span></span>` +
        `<span class="kb-dot ${st}" title="${stLabel}" aria-hidden="true"></span>` +
      `</button>`;
    }).join('');
  });
  return shown ? html : `<div class="kb-empty">没有找到匹配的章节</div>`;
}
function kbPlotHtml(book) {
  if (archivePlotVol !== 'all' && !book.outline.some(v => v.id === archivePlotVol)) archivePlotVol = 'all';
  const head = `<div class="kb-pane-head"><input class="input kb-search" type="search" placeholder="搜索章节、目标、钩子…" value="${esc(archiveSearch)}" aria-label="搜索章节" oninput="kbSearch(this.value)"><button class="btn btn--sm btn--soft" onclick="kbNewPlot()">${icon('plus', 'ico--sm')}新章节</button></div>`;
  const filters = book.outline.length > 1 ? `<div class="kb-filter-row">` +
    `<button class="filter-chip${archivePlotVol === 'all' ? ' is-active' : ''}" onclick="kbSetPlotVol('all')">全部 ${flatten(book).length}</button>` +
    book.outline.map(v => `<button class="filter-chip${archivePlotVol === v.id ? ' is-active' : ''}" onclick="kbSetPlotVol('${v.id}')">${esc(v.title)} ${v.chapters.length}</button>`).join('') +
  `</div>` : '';
  return kbSplitHtml(head, kbPlotListHtml(book), filters, kbPlotDetailHtml(book));
}
function kbPlotChips(field, label, arr) {
  const items = (arr || []).map((t, i) => `<span class="chip chip--brand">${esc(t)}<button class="chip-x" title="移除" aria-label="移除 ${esc(t)}" onclick="kbRemovePlotChip('${field}', ${i})">×</button></span>`).join('');
  return `<div class="field"><span class="field-label">${label}</span><div class="chips">${items}<button class="chip chip-add" onclick="kbAddPlotChip('${field}')">＋ 添加</button></div></div>`;
}
function kbPlotDetailHtml(book) {
  const info = archiveSel.plot ? findChapter(book, archiveSel.plot) : null;
  if (!info) {
    return `<div class="kb-empty kb-empty--detail">${flatten(book).length ? '从列表选一章' : '还没有章节<br><span class="hint">点「新章节」添加第一张剧情卡</span>'}</div>`;
  }
  const c = info.ch;
  const stLabel = c.status === 'final' ? '已定稿' : c.status === 'draft' ? '草稿' : '未开始';
  const stTag = c.status === 'final' ? 'tag--green' : c.status === 'draft' ? 'tag--gold' : 'tag--line';
  return kbDetailHead(`剧情卡 · 第 ${info.no} 章 · ${esc(info.vol.title)}`, c.title || '未命名章节', `<button class="btn btn--sm btn--danger" onclick="deleteChapter('${c.id}')">删除</button>`) +
    `<div class="kb-detail-body">` +
      `<div class="kb-action-bar">` +
        `<button class="btn btn--sm btn--primary" onclick="kbPlotWrite('${c.id}')">去写这一章 →</button>` +
        `<button class="btn btn--sm btn--ghost" onclick="kbEditInOutline('${c.id}')">在大纲里编辑</button>` +
        `<span class="tag ${stTag}">${stLabel}</span>` +
        `<span class="hint">正文 ${fmt(chapterWords(c))} 字</span>` +
      `</div>` +
      `<div class="form-grid">` +
        `<label class="field"><span class="field-label">章节标题</span><input class="input" id="kbPlotTitle" value="${esc(c.title || '')}" oninput="kbPlotField('title', this.value)"></label>` +
        `<label class="field"><span class="field-label">章节类型</span><select class="select" onchange="kbPlotField('type', this.value)">${CHAPTER_TYPES.map(t => `<option${(c.type || '铺垫') === t ? ' selected' : ''}>${t}</option>`).join('')}</select></label>` +
      `</div>` +
      `<label class="field"><span class="field-label">本章目标</span><textarea class="textarea" rows="2" placeholder="白话：这一章主角要做什么？" oninput="kbPlotField('goal', this.value)">${esc(c.goal || '')}</textarea></label>` +
      `<div class="form-grid">` +
        `<label class="field"><span class="field-label">章末钩子</span><input class="input" value="${esc(c.hook || '')}" placeholder="结尾留什么悬念" oninput="kbPlotField('hook', this.value)"></label>` +
        `<label class="field"><span class="field-label">爽点 / 兑现</span><input class="input" value="${esc(c.payoff || '')}" placeholder="这一章最过瘾的点" oninput="kbPlotField('payoff', this.value)"></label>` +
      `</div>` +
      kbPlotChips('plant', '待埋伏笔', c.plant) +
      kbPlotChips('resolve', '待收伏笔', c.resolve) +
      kbPlotChips('characters', '出场人物', c.characters) +
    `</div>`;
}
function kbNewPlot() {
  const book = currentBook(); if (!book) return;
  if (!book.outline.length) book.outline.push({ id: uid('vol'), title: '第一卷', chapters: [] });
  let v = archivePlotVol !== 'all' ? book.outline.find(x => x.id === archivePlotVol) : null;
  if (!v) v = book.outline[book.outline.length - 1];
  const ch = makeChapter(uid('ch'), { title: '未命名章节', type: '铺垫' });
  v.chapters.push(ch);
  archiveSel.plot = ch.id; archivePlotVol = 'all'; archiveSearch = ''; kbMobileDetail = true;
  saveState(); renderKnowledge(); updateTopbar();
  setTimeout(() => { const el = $('kbPlotTitle'); if (el) { el.focus(); el.select(); } }, 40);
  toast('已新增章节，在右侧直接编辑');
}
function kbPlotField(field, val) {
  const book = currentBook(); const info = archiveSel.plot ? findChapter(book, archiveSel.plot) : null; if (!info) return;
  info.ch[field] = val;
  if (field === 'title') {
    const t = $('kbDetailTitle'); if (t) t.textContent = String(val || '').trim() || '未命名章节';
    kbUpdateListItem('plot', info.ch.id, String(val || '').trim() || '未命名章节', null, null);
  }
  book.updatedAt = Date.now(); scheduleSave();
}
function kbAddPlotChip(field) {
  const labels = { plant: '待埋伏笔', resolve: '待收伏笔', characters: '出场人物' };
  const book = currentBook(); const info = archiveSel.plot ? findChapter(book, archiveSel.plot) : null; if (!info) return;
  openInputModal('添加' + (labels[field] || '条目'), labels[field] === '出场人物' ? '人物名字' : '一句话写清内容', '', val => {
    const b = currentBook(); const it = archiveSel.plot ? findChapter(b, archiveSel.plot) : null; if (!it) return;
    it.ch[field] = it.ch[field] || []; it.ch[field].push(val);
    b.updatedAt = Date.now(); saveState(); kbRefreshDetail(); toast('已添加：' + val);
  });
}
function kbRemovePlotChip(field, i) {
  const book = currentBook(); const info = archiveSel.plot ? findChapter(book, archiveSel.plot) : null; if (!info || !info.ch[field]) return;
  info.ch[field].splice(i, 1); book.updatedAt = Date.now(); saveState(); kbRefreshDetail();
}
function kbPlotWrite(id) { selectWriteChapter(id); }
function kbEditInOutline(id) { editChapterInOutline(id); }
function kbSetPlotVol(v) { archivePlotVol = v; archiveSearch = ''; renderKnowledge(); }

/* ---------- 笔记中心（三栏收件箱） ---------- */
function firstSentence(text) { return (text || '').split(/[。！？!?\n]+/).map(s => s.trim()).filter(Boolean)[0] || ''; }
function suggestNoteMeta(text) {
  const t = text || '';
  let type = '';
  if (/人物|角色|性格|身份|名字|主角|反派/.test(t)) type = '人物';
  else if (/伏笔|线索|回收|旧伤|秘密/.test(t)) type = '伏笔';
  else if (/设定|规则|体系|境界|力量|大陆|等级|光色|纹路/.test(t)) type = '设定';
  else if (/剧情|章节|大纲|情节|转折/.test(t)) type = '剧情';
  else type = '灵感';
  return { type };
}
function organizeNoteText(note) {
  const text = (note.text || '').trim(); const sug = suggestNoteMeta(text);
  const sentences = text.split(/[。！？!?\n]+/).map(s => s.trim()).filter(Boolean).slice(0, 8);
  let out = '【整理】\n建议类型：' + sug.type + (note.group ? ' · 分组：' + note.group : '') + '\n\n要点：\n';
  out += sentences.length ? sentences.map((s, i) => (i + 1) + '. ' + s).join('\n') : '（这条笔记没有文字，建议先补一句说明，或直接用图片信息。）';
  if (note.image) out += '\n\n附图 1 张';
  return out;
}
function buildNoteDraft(note, kind) {
  const text = (note.text || '').trim();
  const firstLine = (text.split(/\n+/)[0] || '').trim();
  const cleanTitle = (firstLine || '未命名').replace(/^[#\s\-*【\[]+/, '').replace(/[\]】]+$/, '').slice(0, 18) || '未命名';
  if (kind === 'char') {
    let name = '新人物';
    const body = text.replace(/^(?:人物|角色)[：:]\s*/, '').trim();
    const m = body.match(/^([\u4e00-\u9fa5A-Za-z0-9]{1,4})(?:这个人|是一个|是|很|性格|[：:，,\s])/);
    if (m) name = m[1];
    return { a: name, b: '新人物', c: note.type === '人物' ? '人物' : '', d: text || '（图片笔记，请手动补充）' };
  }
  if (kind === 'fs') return { a: cleanTitle.replace(/^伏笔[：:]\s*/, '').slice(0, 28), b: '待定', c: '', d: text };
  let cat = '规则';
  if (/势力|组织|家族|宗门|门派|遗族|族/.test(text)) cat = '势力';
  else if (/城|大陆|山|河|海|地点|岛|村|镇|巷|殿|书店/.test(text)) cat = '地点';
  else if (/石|剑|晶|物品|法宝|灯|笔记本|信|盒/.test(text)) cat = '物品';
  const t = suggestNoteMeta(text).type;
  return { a: cat, b: cleanTitle.slice(0, 16), c: (firstSentence(text) || firstLine || '').slice(0, 60), d: text || '（图片笔记，请手动补充）', e: (t === '人物' || t === '伏笔') ? t : '设定' };
}
function noteStatus(n) { return n.linked ? 'filed' : n.organized ? 'organized' : 'inbox'; }
function noteLinkLabel(l) {
  if (!l) return '';
  const k = { setting: '设定卡', char: '人物卡', fs: '伏笔卡', plot: '剧情卡' }[l.kind] || '卡片';
  return k + '《' + (l.title || '') + '》';
}
function detectExtractKind(note) { const t = suggestNoteMeta(note.text || '').type; if (t === '人物') return 'char'; if (t === '伏笔') return 'fs'; return 'setting'; }
function kbNoteGroups(book) { return Array.from(new Set(ensureNotes(book).map(n => n.group).filter(Boolean))); }
function kbNoteTypes(book) { return Array.from(new Set(ensureNotes(book).map(n => n.type).filter(Boolean))); }
function kbFilteredNotes(book) {
  let rows = ensureNotes(book).slice().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  if (noteStatusFilter !== 'all') rows = rows.filter(n => noteStatus(n) === noteStatusFilter);
  if (noteGroupFilter === 'none') rows = rows.filter(n => !n.group);
  else if (noteGroupFilter !== 'all') rows = rows.filter(n => n.group === noteGroupFilter);
  if (noteTypeFilter === 'none') rows = rows.filter(n => !n.type);
  else if (noteTypeFilter !== 'all') rows = rows.filter(n => n.type === noteTypeFilter);
  const q = archiveSearch.trim();
  if (q) rows = rows.filter(n => kbMatch((n.text || '') + ' ' + (n.organized || '') + ' ' + (n.group || '') + ' ' + (n.type || ''), q));
  return rows;
}
function kbRailBtn(kind, val, label, count) {
  const active = (kind === 'status' && noteStatusFilter === val) || (kind === 'group' && noteGroupFilter === val) || (kind === 'type' && noteTypeFilter === val);
  return `<button class="kb-rail-item${active ? ' is-active' : ''}" onclick="kbSetNoteFilter('${kind}', decodeURIComponent('${encJs(val)}'))"><span class="kb-rail-label">${esc(label)}</span><span class="kb-rail-count">${count}</span></button>`;
}
function kbNotesRailHtml(book) {
  const notes = ensureNotes(book);
  const groups = kbNoteGroups(book); const types = kbNoteTypes(book);
  const countStatus = st => notes.filter(n => noteStatus(n) === st).length;
  return `<aside class="kb-rail" aria-label="笔记筛选">` +
    `<div class="kb-rail-group"><div class="eyebrow">状态</div>` +
      kbRailBtn('status', 'all', '全部', notes.length) + kbRailBtn('status', 'inbox', '待整理', countStatus('inbox')) +
      kbRailBtn('status', 'organized', '已梳理', countStatus('organized')) + kbRailBtn('status', 'filed', '已转卡片', countStatus('filed')) +
    `</div>` +
    `<div class="kb-rail-group"><div class="eyebrow">分组</div>` +
      kbRailBtn('group', 'all', '全部分组', notes.length) + kbRailBtn('group', 'none', '未分组', notes.filter(n => !n.group).length) +
      groups.map(g => kbRailBtn('group', g, g, notes.filter(n => n.group === g).length)).join('') +
    `</div>` +
    `<div class="kb-rail-group"><div class="eyebrow">类型</div>` +
      kbRailBtn('type', 'all', '全部类型', notes.length) + kbRailBtn('type', 'none', '未设类型', notes.filter(n => !n.type).length) +
      types.map(t => kbRailBtn('type', t, t, notes.filter(n => n.type === t).length)).join('') +
    `</div>` +
  `</aside>`;
}
function kbNoteQuickHtml(book) {
  const groups = kbNoteGroups(book);
  return `<div class="note-quick${noteQuickOpen ? ' is-open' : ''}">` +
    `<button type="button" class="note-quick-toggle" onclick="kbToggleQuick()" aria-expanded="${noteQuickOpen}" aria-controls="noteQuickBody">` +
      `<span class="nqt-label">${icon('plus', 'ico--sm')}记一条</span><span class="hint">文字 / 图片，先存着再整理</span>` +
    `</button>` +
    `<div class="note-quick-body" id="noteQuickBody">` +
      `<textarea class="textarea" id="noteText" rows="2" placeholder="随手记：一个想法、一段摘录、角色灵感……（可以只贴图片）" aria-label="随手记"></textarea>` +
      `<div id="noteImagePreview">${pendingNoteImage ? `<img class="note-img-preview" src="${pendingNoteImage}" alt="待保存的图片"><div class="note-img-actions"><button class="btn btn--sm btn--ghost" onclick="clearPendingNoteImage()">移除图片</button></div>` : ''}</div>` +
      `<div class="note-quick-row">` +
        `<label class="btn btn--sm btn--ghost note-file-btn">${icon('image', 'ico--sm')}图片<input type="file" accept="image/*" class="note-file-input" aria-label="选择笔记图片" onchange="onNoteImagePicked(this)"></label>` +
        `<span class="hint" id="noteImgName">${pendingNoteImage ? '已选图片' : '可只贴图片'}</span>` +
      `</div>` +
      `<div class="note-quick-row">` +
        `<input class="input" id="noteGroupInput" list="noteGroupList" placeholder="分组（可不设）" aria-label="笔记分组">` +
        `<select class="select" id="noteTypeInput" aria-label="笔记类型"><option value="">类型：不设置</option>${['设定', '人物', '剧情', '伏笔', '灵感', '资料'].map(t => `<option>${t}</option>`).join('')}</select>` +
      `</div>` +
      `<datalist id="noteGroupList">${groups.map(g => `<option value="${esc(g)}">`).join('')}</datalist>` +
      `<button class="btn btn--primary note-save-btn" onclick="saveNewNote()">存为笔记</button>` +
    `</div>` +
  `</div>`;
}
function kbNotesListHtml(book) {
  const rows = kbFilteredNotes(book);
  if (!rows.length) return `<div class="kb-empty">${ensureNotes(book).length ? '没有符合筛选条件的笔记' : '还没有笔记。在上面写一条，或者贴一张图片。'}</div>`;
  const stLabel = { inbox: '待整理', organized: '已梳理', filed: '已转卡片' };
  const stTag = { inbox: 'tag--line', organized: 'tag--gold', filed: 'tag--green' };
  return rows.map(n => {
    const st = noteStatus(n);
    const kindText = (n.group || '未分组') + ' · ' + (n.type || '未设类型');
    const date = n.createdAt ? new Date(n.createdAt).toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' }) : '';
    return `<button class="kb-item note-item${n.id === archiveSel.note ? ' is-active' : ''}" data-id="${n.id}" onclick="kbSelect('note', '${n.id}')">` +
      `<span class="note-item-text">${n.text ? esc(n.text) : '<span class="hint">（只有图片）</span>'}</span>` +
      `<span class="note-item-meta"><span class="tag ${stTag[st]}">${stLabel[st]}</span><span class="note-item-kind">${esc(kindText)}</span>${n.image ? `<span class="note-item-img" title="含图片">${icon('image', 'ico--sm')}</span>` : ''}<span class="note-item-date">${date}</span></span>` +
    `</button>`;
  }).join('');
}
function kbNoteOrganizeHtml(n) {
  const org = n.organized || organizeNoteText(n);
  const sug = suggestNoteMeta(n.text || '');
  return `<section class="note-panel" aria-label="AI 梳理">` +
    `<div class="note-panel-head"><b>${icon('sparkles', 'ico--sm')}AI 梳理</b><span class="hint">整理成清晰要点；可以改完再保存，不会改坏原笔记</span></div>` +
    `<label class="field"><span class="field-label">梳理结果（可编辑）</span><textarea class="textarea" id="noteOrgText" rows="8">${esc(org)}</textarea></label>` +
    (n.type ? '' : `<label class="gen-item"><input type="checkbox" id="noteAdoptType" checked><div><b>同时采用建议类型</b><small>建议归类为：${esc(sug.type)}</small></div></label>`) +
    `<div class="note-panel-actions"><button class="btn btn--ghost" onclick="closeNotePanel()">取消</button><button class="btn btn--primary" onclick="saveNoteOrganized('${n.id}')">保存梳理结果</button></div>` +
  `</section>`;
}
function kbNoteExtractHtml(n) {
  const kind = noteExtractKind; const d = noteExtractDraft || buildNoteDraft(n, kind);
  let fields = '';
  if (kind === 'setting') {
    fields = `<div class="form-grid">` +
        `<label class="field"><span class="field-label">类别</span><select class="select" id="exA" onchange="kbExtractField('a', this.value)">${['规则', '势力', '地点', '物品'].map(t => `<option${d.a === t ? ' selected' : ''}>${t}</option>`).join('')}</select></label>` +
        `<label class="field"><span class="field-label">标题</span><input class="input" id="exB" value="${esc(d.b || '')}" oninput="kbExtractField('b', this.value)"></label>` +
      `</div>` +
      `<label class="field"><span class="field-label">摘要（一句话）</span><input class="input" id="exC" value="${esc(d.c || '')}" oninput="kbExtractField('c', this.value)"></label>` +
      `<label class="field"><span class="field-label">详细设定</span><textarea class="textarea" id="exD" rows="4" oninput="kbExtractField('d', this.value)">${esc(d.d || '')}</textarea></label>` +
      `<label class="field"><span class="field-label">标签（用逗号分隔）</span><input class="input" id="exE" value="${esc(d.e || '')}" oninput="kbExtractField('e', this.value)"></label>`;
  } else if (kind === 'char') {
    fields = `<div class="form-grid">` +
        `<label class="field"><span class="field-label">姓名</span><input class="input" id="exA" value="${esc(d.a || '')}" oninput="kbExtractField('a', this.value)"></label>` +
        `<label class="field"><span class="field-label">身份 / 角色</span><input class="input" id="exB" value="${esc(d.b || '')}" oninput="kbExtractField('b', this.value)"></label>` +
      `</div>` +
      `<label class="field"><span class="field-label">性格标签（用逗号分隔）</span><input class="input" id="exC" value="${esc(d.c || '')}" oninput="kbExtractField('c', this.value)"></label>` +
      `<label class="field"><span class="field-label">简介</span><textarea class="textarea" id="exD" rows="4" oninput="kbExtractField('d', this.value)">${esc(d.d || '')}</textarea></label>`;
  } else {
    fields = `<label class="field"><span class="field-label">伏笔内容</span><input class="input" id="exA" value="${esc(d.a || '')}" oninput="kbExtractField('a', this.value)"></label>` +
      `<div class="form-grid">` +
        `<label class="field"><span class="field-label">计划回收</span><input class="input" id="exB" value="${esc(d.b || '')}" oninput="kbExtractField('b', this.value)"></label>` +
        `<label class="field"><span class="field-label">关联（人物 / 设定 / 剧情）</span><input class="input" id="exC" value="${esc(d.c || '')}" oninput="kbExtractField('c', this.value)"></label>` +
      `</div>` +
      `<label class="field"><span class="field-label">备注</span><textarea class="textarea" id="exD" rows="3" oninput="kbExtractField('d', this.value)">${esc(d.d || '')}</textarea></label>`;
  }
  return `<section class="note-panel" aria-label="AI 提取">` +
    `<div class="note-panel-head"><b>${icon('wand', 'ico--sm')}AI 提取 · 形成新卡片</b><span class="hint">从这条笔记提取主要信息生成一张卡片，确认后才生成</span></div>` +
    `<label class="field"><span class="field-label">提取为</span><select class="select" id="exKind" onchange="kbExtractKindChange(this.value)">` +
      `<option value="setting"${kind === 'setting' ? ' selected' : ''}>设定卡</option>` +
      `<option value="char"${kind === 'char' ? ' selected' : ''}>人物卡</option>` +
      `<option value="fs"${kind === 'fs' ? ' selected' : ''}>伏笔</option>` +
    `</select></label>` +
    fields +
    `<div class="note-panel-actions"><button class="btn btn--ghost" onclick="closeNotePanel()">取消</button><button class="btn btn--primary" onclick="commitNoteExtract('${n.id}')">确认生成</button></div>` +
  `</section>`;
}
function kbNoteDetailHtml(book) {
  const notes = ensureNotes(book);
  const n = notes.find(x => x.id === archiveSel.note);
  if (!n) return `<div class="kb-empty kb-empty--detail">${notes.length ? '从中间选一条笔记' : '还没有笔记。<br>在中间上方写一条，或者贴一张图片。'}</div>`;
  const st = noteStatus(n);
  const stLabel = { inbox: '待整理', organized: '已梳理', filed: '已转卡片' }[st];
  const date = n.createdAt ? new Date(n.createdAt).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
  const titleText = (n.text || '').split(/\n/)[0].trim() || '图片笔记';
  const typeOpts = Array.from(new Set(['设定', '人物', '剧情', '伏笔', '灵感', '资料', n.type].filter(Boolean)));
  return `<div class="kb-detail-head">` +
      `<button class="kb-back" onclick="kbBack()">← 返回列表</button>` +
      `<div class="kb-detail-title-wrap"><div class="kb-detail-kicker">笔记 · ${stLabel}${date ? ' · ' + date : ''}</div><h2 class="kb-detail-title--clamp" id="kbDetailTitle" title="${esc(titleText)}">${esc(titleText)}</h2></div>` +
      `<div class="kb-detail-actions"><button class="btn btn--sm btn--danger" onclick="deleteNote('${n.id}')">删除</button></div>` +
    `</div>` +
    `<div class="kb-detail-body">` +
      `<div class="kb-action-bar">` +
        `<button class="btn btn--sm btn--soft${notePanel === 'organize' ? ' is-on' : ''}" aria-expanded="${notePanel === 'organize'}" onclick="openNoteOrganize('${n.id}')">${icon('sparkles', 'ico--sm')}AI 梳理</button>` +
        `<button class="btn btn--sm btn--ghost${notePanel === 'extract' ? ' is-on' : ''}" aria-expanded="${notePanel === 'extract'}" onclick="openNoteExtract('${n.id}')">${icon('wand', 'ico--sm')}AI 提取成卡片</button>` +
        `<span class="hint">改动自动保存</span>` +
      `</div>` +
      (n.image ? `<button class="note-detail-img-btn" onclick="viewNoteImage('${n.id}')" title="点击查看大图" aria-label="查看笔记图片大图"><img class="note-detail-img" src="${n.image}" alt="笔记图片"></button>` : '') +
      `<label class="field"><span class="field-label">笔记内容</span><textarea class="textarea" id="noteDetailText" rows="5" placeholder="补充文字说明……" oninput="kbNoteField('text', this.value)">${esc(n.text || '')}</textarea></label>` +
      `<div class="form-grid">` +
        `<label class="field"><span class="field-label">分组（可空）</span><input class="input" list="noteGroupList" value="${esc(n.group || '')}" placeholder="例如：角色灵感" oninput="kbNoteField('group', this.value)"></label>` +
        `<label class="field"><span class="field-label">类型（可空）</span><select class="select" onchange="kbNoteField('type', this.value)"><option value="">不设置</option>${typeOpts.map(t => `<option${n.type === t ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>` +
      `</div>` +
      (n.linked ? `<div class="note-linked"><span>已转卡片：${esc(noteLinkLabel(n.linked))}</span><button class="btn btn--sm btn--quiet" onclick="kbOpenLinked()">查看 →</button></div>` : '') +
      (notePanel === 'organize' ? kbNoteOrganizeHtml(n) : '') +
      (notePanel === 'extract' ? kbNoteExtractHtml(n) : '') +
    `</div>`;
}
function kbNotesHtml(book) {
  const filtered = noteStatusFilter !== 'all' || noteGroupFilter !== 'all' || noteTypeFilter !== 'all';
  const head = `<div class="kb-pane-head"><input class="input kb-search" type="search" placeholder="搜索笔记内容、分组…" value="${esc(archiveSearch)}" aria-label="搜索笔记" oninput="kbSearch(this.value)"><button type="button" class="btn btn--sm btn--ghost kb-filter-toggle" onclick="kbToggleNoteFilters()" aria-expanded="${noteFiltersOpen}">筛选${filtered ? ' · 已筛' : ''}</button></div>`;
  return `<div class="kb-split is-notes${kbMobileDetail ? ' show-detail' : ''}${noteFiltersOpen ? ' show-filters' : ''}">` +
    kbNotesRailHtml(book) +
    `<section class="kb-listpane" aria-label="笔记列表">${kbNoteQuickHtml(book)}${head}<div class="kb-list" id="kbList">${kbNotesListHtml(book)}</div></section>` +
    `<section class="kb-detailpane" id="kbDetail" aria-label="笔记详情">${kbNoteDetailHtml(book)}</section>` +
  `</div>`;
}
function kbToggleQuick() {
  noteQuickOpen = !noteQuickOpen;
  const quick = document.querySelector('.kb-split.is-notes .note-quick'); if (!quick) return;
  quick.classList.toggle('is-open', noteQuickOpen);
  const b = quick.querySelector('.note-quick-toggle'); if (b) b.setAttribute('aria-expanded', String(noteQuickOpen));
  if (noteQuickOpen) setTimeout(() => { const ta = $('noteText'); if (ta) { try { ta.focus({ preventScroll: true }); } catch (e) {} } }, 30);
}
function kbToggleNoteFilters() {
  noteFiltersOpen = !noteFiltersOpen;
  const split = document.querySelector('.kb-split.is-notes'); if (!split) return;
  split.classList.toggle('show-filters', noteFiltersOpen);
  const b = split.querySelector('.kb-filter-toggle'); if (b) b.setAttribute('aria-expanded', String(noteFiltersOpen));
}
function kbSetNoteFilter(kind, val) {
  if (kind === 'status') noteStatusFilter = val;
  else if (kind === 'group') noteGroupFilter = val;
  else noteTypeFilter = val;
  archiveSearch = ''; kbMobileDetail = false; notePanel = null; noteExtractDraft = null;
  noteFiltersOpen = false; noteQuickOpen = false;
  renderKnowledge();
}
function kbNoteField(field, val) {
  const book = currentBook(); const n = findNote(book, archiveSel.note); if (!n) return;
  n[field] = val;
  const li = document.querySelector(`.kb-item.note-item[data-id="${n.id}"]`);
  if (field === 'group' || field === 'type') {
    const k = li && li.querySelector('.note-item-kind');
    if (k) k.textContent = (n.group || '未分组') + ' · ' + (n.type || '未设类型');
  } else {
    const t = String(val || '').split(/\n/)[0].trim() || '图片笔记';
    const h = $('kbDetailTitle'); if (h) { h.textContent = t; h.setAttribute('title', t); }
    const tx = li && li.querySelector('.note-item-text');
    if (tx) { if (String(val || '').trim()) tx.textContent = val; else tx.innerHTML = '<span class="hint">（只有图片）</span>'; }
  }
  book.updatedAt = Date.now(); scheduleSave();
}
function kbOpenLinked() {
  const book = currentBook(); const n = findNote(book, archiveSel.note); if (!n || !n.linked) return;
  const kind = n.linked.kind;
  if (!['setting', 'char', 'fs', 'plot'].includes(kind)) return;
  let exists = true;
  if (kind === 'setting') exists = book.settings.some(x => x.id === n.linked.id);
  else if (kind === 'char') exists = book.characters.some(x => x.id === n.linked.id);
  else if (kind === 'fs') exists = book.foreshadow.some(x => x.id === n.linked.id);
  else if (kind === 'plot') exists = !!findChapter(book, n.linked.id);
  if (!exists) { toast('这张卡片已经不存在了'); return; }
  archiveTab = 'overview'; archiveSel[kind === 'char' ? 'chars' : kind === 'setting' ? 'settings' : kind] = n.linked.id;
  archiveSearch = ''; kbMobileDetail = false; notePanel = null; noteExtractDraft = null;
  openKnowledgeItem(kind === 'char' ? 'chars' : kind === 'setting' ? 'settings' : kind, n.linked.id);
}
function closeNotePanel() { notePanel = null; noteExtractDraft = null; kbRefreshDetail(); }
function openNoteOrganize(id) {
  const book = currentBook(); const n = findNote(book, id); if (!n) return;
  archiveSel.note = id; kbMobileDetail = true;
  notePanel = notePanel === 'organize' ? null : 'organize';
  noteExtractDraft = null;
  kbRefreshDetail();
  if (notePanel === 'organize') setTimeout(() => { const p = document.querySelector('.note-panel'); if (p) p.scrollIntoView({ block: 'nearest' }); }, 30);
}
function saveNoteOrganized(id) {
  const book = currentBook(); const n = findNote(book, id); if (!n) return;
  const el = $('noteOrgText'); const val = el ? el.value.trim() : '';
  if (!val) { toast('梳理结果不能为空'); return; }
  n.organized = val;
  const chk = $('noteAdoptType'); if (chk && chk.checked) n.type = suggestNoteMeta(n.text || '').type;
  notePanel = null; noteExtractDraft = null;
  const t = startAiTask(book, 'note', '笔记 · AI 梳理', { steps: [{ label: '读取笔记原文', state: 'done' }, { label: '整理要点并保存', state: 'done' }], skills: ['笔记整理'], context: ['笔记：' + (n.text || '').slice(0, 36)] });
  finishAiTask(book, t, { summary: '已保存梳理结果（' + val.length + ' 字）', resultText: val.slice(0, 800) });
  saveState(); renderKnowledge(); updateTopbar(); toast('已保存梳理结果');
}
function openNoteExtract(id, kind) {
  const book = currentBook(); const n = findNote(book, id); if (!n) return;
  archiveSel.note = id; kbMobileDetail = true;
  if (notePanel === 'extract' && !kind) { notePanel = null; noteExtractDraft = null; kbRefreshDetail(); return; }
  notePanel = 'extract'; noteExtractKind = kind || detectExtractKind(n);
  noteExtractDraft = buildNoteDraft(n, noteExtractKind);
  kbRefreshDetail();
  setTimeout(() => { const p = document.querySelector('.note-panel'); if (p) p.scrollIntoView({ block: 'nearest' }); }, 30);
}
function kbExtractKindChange(val) {
  noteExtractKind = val;
  const book = currentBook(); const n = book && findNote(book, archiveSel.note);
  if (n) noteExtractDraft = buildNoteDraft(n, val);
  kbRefreshDetail();
}
function kbExtractField(k, v) { if (noteExtractDraft) noteExtractDraft[k] = v; }
function commitNoteExtract(id) {
  const book = currentBook(); const n = findNote(book, id); if (!n) return;
  const d = noteExtractDraft || {}; const val = k => String(d[k] == null ? '' : d[k]).trim();
  let linked;
  if (noteExtractKind === 'setting') {
    const title = val('b'); if (!title) { toast('先写设定标题'); return; }
    const s = makeSetting(uid('set'), val('a') || '规则', title, val('c'), val('d') || val('c'), splitTags(val('e')), '笔记中心', '0.80');
    s._src = 'ai'; s._upd = Date.now(); book.settings.push(s); linked = { kind: 'setting', id: s.id, title }; if (!n.type) n.type = '设定';
  } else if (noteExtractKind === 'char') {
    const name = val('a'); if (!name) { toast('先写人物名字'); return; }
    const c = makeChar(uid('char'), name, val('b') || '新人物', splitTags(val('c')), val('d'), { '位置': '—' }, []);
    c._src = 'ai'; c._upd = Date.now(); book.characters.push(c); linked = { kind: 'char', id: c.id, title: name }; if (!n.type) n.type = '人物';
  } else {
    const content = val('a'); if (!content) { toast('先写伏笔内容'); return; }
    const f = makeFs(uid('fs'), content, null, val('b') || '待定', 'open', val('c'), val('d'));
    f._src = 'ai'; f._upd = Date.now(); book.foreshadow.push(f); linked = { kind: 'fs', id: f.id, title: content }; if (!n.type) n.type = '伏笔';
  }
  n.linked = linked; notePanel = null; noteExtractDraft = null;
  const t = startAiTask(book, 'note', '笔记 · AI 提取成卡片', { steps: [{ label: '读取笔记与类型', state: 'done' }, { label: '提取字段', state: 'done' }, { label: '确认生成卡片', state: 'done', detail: noteLinkLabel(linked) }], skills: ['设定一致性审校'], context: ['笔记：' + (n.text || '').slice(0, 36)] });
  finishAiTask(book, t, { summary: '提取为' + noteLinkLabel(linked), resultText: JSON.stringify({ 类型: noteExtractKind, 标题: linked.title }).slice(0, 500) });
  saveState(); renderKnowledge(); updateTopbar();
  toast('已提取为' + noteLinkLabel(linked));
}
function findNote(book, id) { return ensureNotes(book).find(x => x.id === id); }
function updateNoteImagePreview() {
  const prev = $('noteImagePreview'); const nm = $('noteImgName');
  if (nm) nm.textContent = pendingNoteImage ? '已选图片' : '可只贴图片';
  if (prev) prev.innerHTML = pendingNoteImage ? `<img class="note-img-preview" src="${pendingNoteImage}" alt="待保存的图片"><div class="note-img-actions"><button class="btn btn--sm btn--ghost" onclick="clearPendingNoteImage()">移除图片</button></div>` : '';
}
function clearPendingNoteImage() { pendingNoteImage = null; updateNoteImagePreview(); }
function onNoteImagePicked(input) {
  const f = input.files && input.files[0]; if (!f) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxW = 720; const scale = Math.min(1, maxW / (img.width || maxW));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round((img.width || maxW) * scale));
      canvas.height = Math.max(1, Math.round((img.height || maxW) * scale));
      try { canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height); pendingNoteImage = canvas.toDataURL('image/jpeg', 0.78); }
      catch (e) { pendingNoteImage = reader.result; }
      updateNoteImagePreview(); toast('图片已添加，点「存为笔记」保存');
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(f); input.value = '';
}
function renderNotesPage() { archiveTab = 'notes'; archiveSearch = ''; kbMobileDetail = false; notePanel = null; noteExtractDraft = null; noteFiltersOpen = false; noteQuickOpen = false; go('notes'); }
function saveNewNote() {
  const book = currentBook(); if (!book) return;
  const el = $('noteText'); const text = el ? el.value.trim() : '';
  if (!text && !pendingNoteImage) { toast('写点文字，或者加一张图片'); return; }
  const id = uid('note');
  ensureNotes(book).push({
    id, text, image: pendingNoteImage || '',
    group: ($('noteGroupInput') ? ($('noteGroupInput').value || '').trim() : ''),
    type: ($('noteTypeInput') ? ($('noteTypeInput').value || '') : ''),
    organized: '', linked: null, createdAt: Date.now()
  });
  pendingNoteImage = null;
  archiveSel.note = id; archiveTab = 'notes'; kbMobileDetail = true;
  notePanel = null; noteExtractDraft = null;
  noteStatusFilter = 'all'; noteGroupFilter = 'all'; noteTypeFilter = 'all'; archiveSearch = '';
  noteFiltersOpen = false; noteQuickOpen = false;
  saveState(); renderKnowledge(); updateTopbar(); toast('已存为笔记（待整理）');
}
function viewNoteImage(id) {
  const book = currentBook(); const n = findNote(book, id); if (!n || !n.image) return;
  openModal(`<div class="modal-head"><h3>笔记图片</h3><button class="x-btn" onclick="closeModal()" aria-label="关闭">×</button></div><div class="modal-body" style="text-align:center"><img src="${n.image}" alt="笔记图片" style="max-width:100%;border-radius:10px"></div>`, 'wide');
}
function deleteNote(id) {
  const book = currentBook(); const n = findNote(book, id); if (!n) return;
  const snap = snapshotState(); book.notes = book.notes.filter(x => x.id !== id);
  if (archiveSel.note === id) archiveSel.note = null;
  notePanel = null; noteExtractDraft = null; kbMobileDetail = false;
  saveState(); renderKnowledge();
  toastAction('已删除笔记', '撤销', () => restoreSnapshot(snap, '已恢复笔记'));
}

/* ============================================================
   故事卡片（用户日常主入口）· 笔记独立页 · 知识库（AI 底账）
============================================================ */
const CARD_KINDS = ['char', 'setting', 'fs', 'plot'];
const CARD_KIND_LABEL = { char: '人物卡', setting: '设定卡', fs: '伏笔卡', plot: '剧情卡' };
const CARD_GROUP_META = [
  ['char', 'chars', '人物卡', '角色档案与当前状态'],
  ['setting', 'settings', '设定卡', '世界规则、地点、势力、物品'],
  ['fs', 'fs', '伏笔卡', '埋下的线索与回收进度'],
  ['plot', 'plot', '剧情卡', '每章的目标、钩子与线索']
];
const FS_CARD_STATUS = { wait: ['待埋', 'tag--line'], open: ['待回收', 'tag--gold'], done: ['已回收', 'tag--green'], later: ['延后', 'tag--line'] };
const LEDGER_LAYERS = [
  ['settings', '设定层', '世界规则、地点、势力与物品', 'cube'],
  ['state', '状态层', '人物当前状态与随章变化', 'users'],
  ['outline', '大纲层', '每章目标、钩子、爽点与线索', 'list'],
  ['text', '文本层', '定稿后 AI 抽取的时间线事件', 'notes']
];
const CARD_ICON = { char: 'users', setting: 'cube', fs: 'bookmark', plot: 'list' };

function cardKindLabel(kind) { return CARD_KIND_LABEL[kind] || '卡片'; }
function cardsTabToKind(tab) { return tab === 'chars' ? 'char' : tab === 'settings' ? 'setting' : tab === 'fs' ? 'fs' : tab === 'plot' ? 'plot' : null; }
function markUser(item) { if (!item) return; item._src = 'user'; item._upd = Date.now(); }
function fmtWhen(ts) {
  if (!ts) return '';
  const d = Date.now() - ts;
  if (d < 60000) return '刚刚';
  if (d < 3600000) return Math.max(1, Math.floor(d / 60000)) + ' 分钟前';
  if (d < 86400000) return Math.floor(d / 3600000) + ' 小时前';
  const dt = new Date(ts); return (dt.getMonth() + 1) + '/' + dt.getDate();
}
function itemSource(kind, item) {
  if (item && item._src === 'user') return { key: 'user', label: '用户修改', cardLabel: '手动修改' };
  if (item && item._src === 'ai') return { key: 'ai', label: 'AI 提取', cardLabel: 'AI 更新' };
  if (item && item._src === 'seed') return { key: 'seed', label: '初始导入', cardLabel: '初始导入' };
  if (kind === 'fs') return item && item.autoCreated ? { key: 'ai', label: 'AI 提取', cardLabel: 'AI 更新' } : { key: 'seed', label: '初始导入', cardLabel: '初始导入' };
  if (kind === 'setting') {
    const src = item ? (item.source || '') : '';
    if (src === '笔记中心' || src === '立项生成') return { key: 'ai', label: 'AI 提取', cardLabel: 'AI 更新' };
    if (src === '手动创建') return { key: 'user', label: '用户修改', cardLabel: '手动修改' };
    return { key: 'seed', label: '初始导入', cardLabel: '初始导入' };
  }
  if (kind === 'timeline' || kind === 'writeback') return { key: 'ai', label: 'AI 提取', cardLabel: 'AI 更新' };
  return { key: 'seed', label: '初始导入', cardLabel: '初始导入' };
}
function ledgerWhen(book, item) {
  if (item && item._upd) return fmtWhen(item._upd);
  const wb = book && book.writebacks && book.writebacks[0];
  return wb && wb.at ? wb.at : '—';
}
function parseStateLines(val) {
  const state = {};
  String(val || '').split(/\n+/).forEach(line => { const m = line.match(/^([^：:]+)[：:](.*)$/); if (m && m[1].trim()) state[m[1].trim()] = m[2].trim(); });
  return state;
}
function stateToText(c) { return Object.entries(c.state || {}).map(([k, v]) => k + '：' + v).join('\n'); }
function charChapterIds(book, c) {
  const ids = []; const have = new Set();
  flatten(book).forEach(x => { if ((x.ch.characters || []).includes(c.name) && !have.has(x.ch.id)) { have.add(x.ch.id); ids.push(x.ch.id); } });
  (c.history || []).forEach(h => { if (h.chapterId && !have.has(h.chapterId)) { have.add(h.chapterId); ids.push(h.chapterId); } });
  return ids;
}
function settingSourceChapter(book, s) {
  if (s.chapterId) { const x = findChapter(book, s.chapterId); if (x) return x; }
  const t = (s.title || '').trim();
  if (t.length >= 2) { for (const x of flatten(book)) { if ((x.ch.content || '').includes(t)) return x; } }
  return null;
}
function fsCardStatusKey(f) { if (f.status === 'done') return 'done'; if (f.status === 'later') return 'later'; return f.plantedChapterId ? 'open' : 'wait'; }
function fsCardStatusMeta(f) { return FS_CARD_STATUS[fsCardStatusKey(f)] || FS_CARD_STATUS.wait; }

/* ---------- 独立「笔记」页（复用三栏收件箱） ---------- */
function renderNotes() {
  const book = currentBook(); const el = $('page-notes'); if (!el) return;
  if (!book) { el.innerHTML = pageHead('笔记', '') + `<div class="empty">${icon('notes', 'ico--lg')}<div>还没有作品</div></div>`; return; }
  archiveTab = 'notes'; kbEnsureSelection();
  el.innerHTML = pageHead('笔记', notesSub(book)) + `<div id="notesBody">${kbNotesHtml(book)}</div>`;
  if (!kbMobileDetail && window.matchMedia('(max-width: 820px)').matches) { const c = $('content'); if (c) c.scrollTop = 0; }
}

/* ---------- 故事卡片：数据筛选 ---------- */
function cardFindItem(book, kind, id) {
  if (!book) return null;
  if (kind === 'char') return book.characters.find(x => x.id === id) || null;
  if (kind === 'setting') return book.settings.find(x => x.id === id) || null;
  if (kind === 'fs') return book.foreshadow.find(x => x.id === id) || null;
  if (kind === 'plot') { const info = findChapter(book, id); return info ? info.ch : null; }
  return null;
}
function cardItemTitle(kind, item, book) {
  if (!item) return '';
  if (kind === 'char') return item.name || '未命名人物';
  if (kind === 'setting') return item.title || '未命名设定';
  if (kind === 'fs') return item.content || '未命名伏笔';
  if (kind === 'plot') { const info = findChapter(book, item.id); return info ? '第 ' + info.no + ' 章 · ' + (item.title || '未命名章节') : (item.title || '未命名章节'); }
  return '';
}
function cardKindTotal(book, kind) {
  if (!book) return 0;
  if (kind === 'char') return book.characters.length;
  if (kind === 'setting') return book.settings.length;
  if (kind === 'fs') return book.foreshadow.length;
  return flatten(book).length;
}
function cardsValidateFilters(book) {
  if (!book) return;
  const roles = Array.from(new Set(book.characters.map(c => c.role || '未设身份')));
  if (cardsCharFilter !== 'all' && !roles.includes(cardsCharFilter)) cardsCharFilter = 'all';
  const types = Array.from(new Set(book.settings.map(s => s.type || '未分类')));
  if (cardsTypeFilter !== 'all' && !types.includes(cardsTypeFilter)) cardsTypeFilter = 'all';
  if (cardsFsFilter !== 'all' && !['wait', 'open', 'done', 'later'].includes(cardsFsFilter)) cardsFsFilter = 'all';
  if (cardsPlotFilter !== 'all' && !book.outline.some(v => v.id === cardsPlotFilter)) cardsPlotFilter = 'all';
}
function cardMatchText(kind, item, book, q) {
  if (!q) return true;
  let hay = '';
  if (kind === 'char') hay = [item.name, item.role, (item.tags || []).join(' '), item.summary, Object.entries(item.state || {}).map(([k, v]) => k + '：' + v).join(' ')].join(' ');
  else if (kind === 'setting') hay = [item.title, item.type, item.summary, item.detail, (item.tags || []).join(' ')].join(' ');
  else if (kind === 'fs') hay = [item.content, item.planned, item.related, item.note, fsCardStatusMeta(item)[0]].join(' ');
  else if (kind === 'plot') { const info = findChapter(book, item.id); hay = [item.title, item.type, item.goal, item.hook, item.payoff, (item.characters || []).join(' '), info ? '第 ' + info.no + ' 章' : ''].join(' '); }
  return kbMatch(hay, q);
}
function cardsItems(kind, book, ignoreFilter) {
  const q = cardsSearch.trim();
  if (kind === 'char') return book.characters.filter(c => (ignoreFilter || cardsCharFilter === 'all' || (c.role || '未设身份') === cardsCharFilter) && cardMatchText('char', c, book, q));
  if (kind === 'setting') return book.settings.filter(s => (ignoreFilter || cardsTypeFilter === 'all' || (s.type || '未分类') === cardsTypeFilter) && cardMatchText('setting', s, book, q));
  if (kind === 'fs') return book.foreshadow.filter(f => (ignoreFilter || cardsFsFilter === 'all' || fsCardStatusKey(f) === cardsFsFilter) && cardMatchText('fs', f, book, q));
  if (kind === 'plot') return flatten(book).filter(x => (ignoreFilter || cardsPlotFilter === 'all' || x.vol.id === cardsPlotFilter) && cardMatchText('plot', x.ch, book, q)).map(x => x.ch);
  return [];
}
function cardsHasFilter(kind) {
  return (kind === 'char' && cardsCharFilter !== 'all') || (kind === 'setting' && cardsTypeFilter !== 'all') || (kind === 'fs' && cardsFsFilter !== 'all') || (kind === 'plot' && cardsPlotFilter !== 'all');
}

/* ---------- 故事卡片：卡片墙 ---------- */
function storyCardHtml(kind, item, book) {
  const src = itemSource(kind, item);
  let id, mark, badges = '', title, summary = '', sub = '', meta = '';
  if (kind === 'char') {
    id = item.id; title = item.name || '未命名人物'; mark = esc(title.slice(0, 1));
    badges = `<span class="sc-badge">${esc(item.role || '未设身份')}</span>`;
    summary = item.summary || '还没有简介';
    const stateLine = Object.entries(item.state || {}).slice(0, 2).map(([k, v]) => k + '：' + v).join(' · ');
    const lastH = (item.history || [])[item.history.length - 1];
    sub = stateLine || (lastH ? lastH.label + ' · ' + lastH.text : '');
    meta = '出场 ' + charChapterIds(book, item).length + ' 章';
  } else if (kind === 'setting') {
    id = item.id; title = item.title || '未命名设定'; mark = esc((item.type || '设').slice(0, 1));
    badges = `<span class="sc-badge sc-badge--blue">${esc(item.type || '未分类')}</span>`;
    summary = item.summary || item.detail || '还没有一句话说明';
    sub = (item.tags || []).length ? '#' + item.tags.slice(0, 3).join(' #') : '';
    const ch = settingSourceChapter(book, item);
    meta = '来源章节 ' + (ch ? '第 ' + ch.no + ' 章' : '—') + (item.confidence ? ' · 置信度 ' + item.confidence : '');
  } else if (kind === 'fs') {
    id = item.id; title = item.content || '未命名伏笔'; mark = icon('bookmark', 'ico--sm');
    const st = fsCardStatusMeta(item);
    badges = `<span class="tag ${st[1]}">${st[0]}</span>`;
    summary = item.note || (item.related ? '关联：' + item.related : '还没有备注');
    sub = '埋设：' + (item.plantedChapterId ? chapterLabelById(book, item.plantedChapterId) : '尚未埋入') + ' · 计划回收：' + (item.planned || '待定');
    meta = item.related ? '关联 ' + item.related : '关联 —';
  } else {
    const info = findChapter(book, item.id); const no = info ? info.no : '?';
    id = item.id; title = item.title || '未命名章节'; mark = String(no).padStart(2, '0');
    const stLabel = item.status === 'final' ? '已定稿' : item.status === 'draft' ? '草稿' : '未开始';
    const stTag = item.status === 'final' ? 'tag--green' : item.status === 'draft' ? 'tag--gold' : 'tag--line';
    badges = `<span class="sc-badge">${esc(item.type || '铺垫')}</span><span class="tag ${stTag}">${stLabel}</span>`;
    summary = item.goal || item.hook || '还没有写本章目标';
    sub = item.hook ? '钩子：' + item.hook : '';
    meta = '第 ' + no + ' 章 · 出场 ' + ((item.characters || []).join('、') || '—');
  }
  return `<button type="button" class="story-card story-card--${kind}" data-kind="${kind}" data-id="${esc(id)}" aria-label="打开${cardKindLabel(kind)}：${esc(title)}" onclick="openCardDrawer('${kind}','${esc(id)}')">` +
    `<span class="sc-head"><span class="sc-kind">${cardKindLabel(kind)}</span><span class="sc-badges">${badges}</span></span>` +
    `<span class="sc-title-row"><span class="sc-mark" aria-hidden="true">${mark}</span><span class="sc-title">${esc(title)}</span></span>` +
    `<span class="sc-summary">${esc(summary)}</span>` +
    (sub ? `<span class="sc-sub">${esc(sub)}</span>` : '') +
    `<span class="sc-foot"><span class="sc-meta">${esc(meta)}</span><span class="sc-src sc-src--${src.key}"><i></i>${src.cardLabel}</span></span>` +
  `</button>`;
}
function cardsEmptyHtml(kind, book, mode, inline) {
  const label = cardKindLabel(kind);
  const cls = 'cards-empty' + (inline ? ' cards-empty--inline' : '');
  if (mode === 'search' || mode === 'filtered') {
    const q = cardsSearch.trim();
    const msg = q ? `没有找到匹配「${esc(q)}」的${label}` : `没有符合筛选条件的${label}`;
    const btn = q ? `<button type="button" class="btn btn--sm btn--ghost" onclick="cardsClearSearch()">清除搜索</button>` : `<button type="button" class="btn btn--sm btn--ghost" onclick="cardsClearFilters()">清除筛选</button>`;
    return `<div class="${cls}">${icon('layers', 'ico--lg')}<span>${msg}</span><div class="empty-actions">${btn}</div></div>`;
  }
  const map = {
    char: ['还没有人物卡', '把主角、恩师、对手先立起来，写到哪都能随时回看。'],
    setting: ['还没有设定卡', '记下世界规则、地点、势力与关键物品，AI 会按它来提醒冲突。'],
    fs: ['还没有伏笔卡', '埋下的线索记一张，计划哪章回收、收没收一目了然。'],
    plot: ['还没有剧情卡', '每一章的目标、钩子、爽点与线索会在这里排成卡片。']
  };
  const txt = map[kind] || ['还没有卡片', '从一张卡片开始吧。'];
  return `<div class="${cls}">${icon(CARD_ICON[kind], 'ico--lg')}<b>${txt[0]}</b><span>${txt[1]}</span><div class="empty-actions"><button type="button" class="btn btn--sm btn--primary" onclick="newCard('${kind}')">${icon('plus', 'ico--sm')}新建${label}</button></div></div>`;
}
function cardsBodyHtml(book) {
  const q = cardsSearch.trim();
  if (cardsTab === 'all') {
    const groups = CARD_GROUP_META.map(([kind]) => cardsItems(kind, book, true));
    const totalShown = groups.reduce((n, g) => n + g.length, 0);
    if (q && totalShown === 0) {
      return `<div class="cards-empty cards-empty--page">${icon('layers', 'ico--lg')}<b>没有找到匹配「${esc(q)}」的卡片</b><span>换个关键词，或者清除搜索看看全部卡片。</span><div class="empty-actions"><button type="button" class="btn btn--sm btn--ghost" onclick="cardsClearSearch()">清除搜索</button></div></div>`;
    }
    return CARD_GROUP_META.map(([kind, , label, desc]) => {
      const items = cardsItems(kind, book, true);
      const total = cardKindTotal(book, kind);
      return `<section class="cards-group" aria-label="${label}">` +
        `<div class="cards-group-head"><h2>${label}<span class="seg-count">${total}</span></h2><span class="hint">${desc}</span></div>` +
        (items.length ? `<div class="cards-grid">${items.map(x => storyCardHtml(kind, x, book)).join('')}</div>` : cardsEmptyHtml(kind, book, q ? 'search' : 'empty', true)) +
      `</section>`;
    }).join('');
  }
  const kind = cardsTabToKind(cardsTab);
  const items = cardsItems(kind, book, false);
  if (items.length) return `<div class="cards-grid cards-grid--wall">${items.map(x => storyCardHtml(kind, x, book)).join('')}</div>`;
  return cardsEmptyHtml(kind, book, (q || cardsHasFilter(kind)) ? 'filtered' : 'empty', false);
}
function cardsFilterChip(field, cur, val, label, count) {
  const on = cur === val;
  return `<button type="button" class="filter-chip${on ? ' is-active' : ''}" data-cfilter="${esc(val)}" aria-pressed="${on}" onclick="cardsSetFilter('${field}','${encJs(val)}')">${esc(label)}<span class="fc-count">${count}</span></button>`;
}
function cardsFilterRowHtml(book) {
  if (cardsTab === 'chars') {
    const roles = Array.from(new Set(book.characters.map(c => c.role || '未设身份')));
    if (!roles.length) return '';
    return `<div class="kb-filter-row cards-filter-row" role="group" aria-label="按身份 / 角色筛选">` +
      cardsFilterChip('chars', cardsCharFilter, 'all', '全部', book.characters.length) +
      roles.map(r => cardsFilterChip('chars', cardsCharFilter, r, r, book.characters.filter(c => (c.role || '未设身份') === r).length)).join('') +
    `</div>`;
  }
  if (cardsTab === 'settings') {
    const types = Array.from(new Set(book.settings.map(s => s.type || '未分类')));
    if (!types.length) return '';
    return `<div class="kb-filter-row cards-filter-row" role="group" aria-label="按类别筛选">` +
      cardsFilterChip('settings', cardsTypeFilter, 'all', '全部', book.settings.length) +
      types.map(t => cardsFilterChip('settings', cardsTypeFilter, t, t, book.settings.filter(s => (s.type || '未分类') === t).length)).join('') +
    `</div>`;
  }
  if (cardsTab === 'fs') {
    if (!book.foreshadow.length) return '';
    const counts = { all: book.foreshadow.length, wait: 0, open: 0, done: 0, later: 0 };
    book.foreshadow.forEach(f => { counts[fsCardStatusKey(f)]++; });
    return `<div class="kb-filter-row cards-filter-row" role="group" aria-label="按伏笔状态筛选">` +
      cardsFilterChip('fs', cardsFsFilter, 'all', '全部', counts.all) +
      cardsFilterChip('fs', cardsFsFilter, 'wait', '待埋', counts.wait) +
      cardsFilterChip('fs', cardsFsFilter, 'open', '待回收', counts.open) +
      cardsFilterChip('fs', cardsFsFilter, 'done', '已回收', counts.done) +
      cardsFilterChip('fs', cardsFsFilter, 'later', '延后', counts.later) +
    `</div>`;
  }
  if (cardsTab === 'plot') {
    if (book.outline.length <= 1) return '';
    const all = flatten(book);
    return `<div class="kb-filter-row cards-filter-row" role="group" aria-label="按卷筛选">` +
      cardsFilterChip('plot', cardsPlotFilter, 'all', '全部', all.length) +
      book.outline.map(v => cardsFilterChip('plot', cardsPlotFilter, v.id, v.title, v.chapters.length)).join('') +
    `</div>`;
  }
  return '';
}
function cardsSearchPlaceholder() {
  return cardsTab === 'chars' ? '搜索人物姓名、身份、标签…' : cardsTab === 'settings' ? '搜索设定标题、摘要、类别…' : cardsTab === 'fs' ? '搜索伏笔内容、关联…' : cardsTab === 'plot' ? '搜索章节标题、目标、钩子…' : '搜索全部卡片…';
}
function cardsNewActionHtml() {
  if (cardsTab === 'all') {
    return `<div class="newcard-wrap"><button type="button" class="btn btn--primary" id="newCardBtn" onclick="toggleNewCardMenu(event)" aria-haspopup="menu" aria-expanded="false" aria-controls="newCardMenu">${icon('plus')}新建卡片${icon('chevronDown', 'ico--sm')}</button>` +
      `<div class="newcard-menu" id="newCardMenu" role="menu" aria-label="新建卡片" hidden onkeydown="newCardMenuKey(event)">` +
        CARD_KINDS.map(k => `<button type="button" class="newcard-item" role="menuitem" data-newcard="${k}" onclick="newCard('${k}')">${icon(CARD_ICON[k], 'ico--sm')}<span>新建${cardKindLabel(k)}</span></button>`).join('') +
      `</div></div>`;
  }
  const kind = cardsTabToKind(cardsTab);
  return `<button type="button" class="btn btn--primary" onclick="newCard('${kind}')">${icon('plus')}新建${cardKindLabel(kind)}</button>`;
}
function cardsPageTitle() { return cardsTab === 'chars' ? '人物卡' : cardsTab === 'settings' ? '设定卡' : cardsTab === 'fs' ? '伏笔卡' : cardsTab === 'plot' ? '剧情卡' : '故事卡片'; }
function renderCards() {
  const book = currentBook(); const el = $('page-cards'); if (!el) return;
  if (!book) { el.innerHTML = pageHead('故事卡片', '') + `<div class="empty">${icon('layers', 'ico--lg')}<div>还没有作品</div></div>`; return; }
  cardsValidateFilters(book);
  const counts = { all: cardKindTotal(book, 'char') + cardKindTotal(book, 'setting') + cardKindTotal(book, 'fs') + cardKindTotal(book, 'plot'), chars: book.characters.length, settings: book.settings.length, fs: book.foreshadow.length, plot: flatten(book).length };
  const tabs = [['all', '全部'], ['chars', '人物卡'], ['settings', '设定卡'], ['fs', '伏笔卡'], ['plot', '剧情卡']].map(([k, label]) =>
    `<button type="button" class="seg-tab${cardsTab === k ? ' is-active' : ''}" role="tab" aria-selected="${cardsTab === k}" data-ctab="${k}" onclick="setCardsTab('${k}')">${label}<span class="seg-count">${counts[k]}</span></button>`
  ).join('');
  el.innerHTML = pageHead(cardsPageTitle(), cardsSub(book), cardsNewActionHtml()) +
    `<div class="seg-tabs cards-tabs" role="tablist" aria-label="故事卡片分类" onkeydown="cardsTabKey(event)">${tabs}</div>` +
    `<div class="cards-toolbar">` +
      `<div class="cards-search"><input class="input kb-search" id="cardsSearchInput" type="search" placeholder="${cardsSearchPlaceholder()}" value="${esc(cardsSearch)}" aria-label="搜索故事卡片" oninput="cardsSearchInput(this.value)"></div>` +
      `<div id="cardsFilterSlot">${cardsFilterRowHtml(book)}</div>` +
    `</div>` +
    `<div id="cardsBody">${cardsBodyHtml(book)}</div>`;
  if (currentPage === 'cards') {
    const crumb = $('crumbPage'); if (crumb) crumb.textContent = cardsPageTitle();
    const sub = $('pageSub'); if (sub) sub.textContent = pageSub('cards');
    updateNavActive();
  }
  revealActiveSegTab();
}
function cardsTabKey(e) {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  e.preventDefault();
  const order = ['all', 'chars', 'settings', 'fs', 'plot'];
  const i = order.indexOf(cardsTab);
  const next = order[(i + (e.key === 'ArrowRight' ? 1 : -1) + order.length) % order.length];
  setCardsTab(next);
  setTimeout(() => { const b = document.querySelector(`.cards-tabs .seg-tab[data-ctab="${next}"]`); if (b) { try { b.focus({ preventScroll: true }); } catch (err) {} } }, 30);
}
function setCardsTab(tab) {
  cardsTab = ['all', 'chars', 'settings', 'fs', 'plot'].includes(tab) ? tab : 'all';
  cardsSearch = '';
  if (cardsTab === 'all') { cardsCharFilter = 'all'; cardsTypeFilter = 'all'; cardsFsFilter = 'all'; cardsPlotFilter = 'all'; }
  renderCards();
  const c = $('content'); if (c) c.scrollTop = 0;
}
function cardsSearchInput(val) {
  cardsSearch = val;
  if (currentPage !== 'cards') return;
  const book = currentBook(); if (!book) return;
  const body = $('cardsBody'); if (body) body.innerHTML = cardsBodyHtml(book);
}
function cardsClearSearch() {
  cardsSearch = '';
  if (currentPage === 'cards') renderCards();
  setTimeout(() => { const i = $('cardsSearchInput'); if (i) { try { i.focus({ preventScroll: true }); } catch (e) {} } }, 20);
}
function cardsClearFilters() {
  cardsCharFilter = 'all'; cardsTypeFilter = 'all'; cardsFsFilter = 'all'; cardsPlotFilter = 'all';
  renderCards();
}
function cardsSetFilter(field, val) {
  val = decodeURIComponent(val);
  if (field === 'chars') cardsCharFilter = val;
  else if (field === 'settings') cardsTypeFilter = val;
  else if (field === 'fs') cardsFsFilter = val;
  else if (field === 'plot') cardsPlotFilter = val;
  renderCards();
  requestAnimationFrame(() => { const b = document.querySelector('.cards-filter-row .filter-chip.is-active'); if (b) { try { b.focus({ preventScroll: true }); } catch (e) {} } });
}
function cardsWallRefresh() {
  if (currentPage !== 'cards') return;
  const book = currentBook(); if (!book) return;
  cardsValidateFilters(book);
  const slot = $('cardsFilterSlot'); if (slot) slot.innerHTML = cardsFilterRowHtml(book);
  const body = $('cardsBody'); if (body) body.innerHTML = cardsBodyHtml(book);
}

/* ---------- 新建卡片菜单 ---------- */
function openNewCardMenu() {
  const m = $('newCardMenu'), b = $('newCardBtn'); if (!m || !b) return;
  m.hidden = false; b.setAttribute('aria-expanded', 'true');
  const first = m.querySelector('.newcard-item');
  setTimeout(() => { if (first && !m.hidden) { try { first.focus({ preventScroll: true }); } catch (e) {} } }, 20);
}
function closeNewCardMenu(focusBtn) {
  const m = $('newCardMenu'), b = $('newCardBtn'); if (!m || !b) return;
  const wasOpen = !m.hidden; m.hidden = true; b.setAttribute('aria-expanded', 'false');
  if (focusBtn && wasOpen) { try { b.focus({ preventScroll: true }); } catch (e) {} }
}
function toggleNewCardMenu(e) {
  if (e) e.stopPropagation();
  const m = $('newCardMenu'); if (!m) return;
  if (m.hidden) openNewCardMenu(); else closeNewCardMenu(true);
}
function newCardMenuKey(e) {
  const m = $('newCardMenu'); if (!m) return;
  const items = Array.from(m.querySelectorAll('.newcard-item')); if (!items.length) return;
  const i = items.indexOf(document.activeElement);
  if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1 + items.length) % items.length].focus(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
  else if (e.key === 'Home') { e.preventDefault(); items[0].focus(); }
  else if (e.key === 'End') { e.preventDefault(); items[items.length - 1].focus(); }
  else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeNewCardMenu(true); }
  else if (e.key === 'Tab') { closeNewCardMenu(); }
}
function newCard(kind) {
  closeNewCardMenu();
  const book = currentBook(); if (!book) return;
  let id = null; let focusSel = '';
  if (kind === 'char') {
    const c = makeChar(uid('char'), '新人物', '新人物', [], '', {}, []);
    markUser(c); book.characters.push(c); id = c.id; focusSel = 'cardCharName';
  } else if (kind === 'setting') {
    const s = makeSetting(uid('set'), '规则', '未命名设定', '', '', [], '手动创建', '1.00');
    markUser(s); book.settings.push(s); id = s.id; focusSel = 'cardSetTitle';
  } else if (kind === 'fs') {
    const f = makeFs(uid('fs'), '未命名伏笔', null, '待定', 'open', '', '');
    markUser(f); book.foreshadow.push(f); id = f.id; focusSel = 'cardFsContent';
  } else if (kind === 'plot') {
    if (!book.outline.length) book.outline.push({ id: uid('vol'), title: '第一卷', chapters: [] });
    const v = book.outline[book.outline.length - 1];
    const ch = makeChapter(uid('ch'), { title: '未命名章节', type: '铺垫' });
    markUser(ch); v.chapters.push(ch); id = ch.id; focusSel = 'cardPlotTitle';
  } else return;
  if (kind === 'char') cardsCharFilter = 'all';
  else if (kind === 'setting') cardsTypeFilter = 'all';
  else if (kind === 'fs') cardsFsFilter = 'all';
  else if (kind === 'plot') cardsPlotFilter = 'all';
  cardsSearch = '';
  book.updatedAt = Date.now(); saveState(); renderCards(); updateTopbar();
  const newBtn = document.querySelector(`.story-card[data-id="${id}"]`);
  if (newBtn) { try { newBtn.focus({ preventScroll: true }); } catch (e) {} }
  openCardDrawer(kind, id, { focus: focusSel });
  toast('已新建' + cardKindLabel(kind) + '，在详情里直接编辑');
}

/* ---------- 卡片详情抽屉 ---------- */
function cardSourceBar(kind, item) {
  const src = itemSource(kind, item);
  const when = item && item._upd ? '更新于 ' + fmtWhen(item._upd) : (src.key === 'seed' ? '来自初始数据' : '由 AI 自动维护');
  return `<div class="dr-meta"><span class="dr-src dr-src--${src.key}"><i></i>${src.label}</span><span class="dr-when">${when}</span></div>`;
}
function openCardDrawer(kind, id, opts) {
  const book = currentBook(); if (!book) return;
  const item = cardFindItem(book, kind, id);
  if (!item) { toast('这张卡片已经不存在了'); renderCards(); return; }
  const title = kind === 'plot' ? cardItemTitle('plot', item, book) : cardItemTitle(kind, item, book);
  openDrawer('故事卡片 · ' + cardKindLabel(kind), title, cardDrawerHtml(book, kind, item));
  drawerCtx = { type: 'card', kind, id };
  if (opts && opts.focus) setTimeout(() => { const el = $(opts.focus); if (el) { try { el.focus({ preventScroll: true }); if (el.select) el.select(); } catch (e) {} } }, 40);
}
function cardDrawerHtml(book, kind, item) {
  const src = itemSource(kind, item);
  const when = item && item._upd ? '更新于 ' + fmtWhen(item._upd) : (src.key === 'seed' ? '来自初始数据' : '由 AI 自动维护');
  const metaBar = `<div class="dr-meta"><span class="dr-src dr-src--${src.key}"><i></i>${src.label}</span><span class="dr-when">${when}</span></div>`;
  let body = '';
  if (kind === 'char') {
    const ids = charChapterIds(book, item);
    const chaptersHtml = ids.length ? `<div class="chips">${ids.map(cid => { const info = findChapter(book, cid); return info ? `<button type="button" class="chip chip-link" onclick="cardGoChapter('${cid}')">第 ${info.no} 章 · ${esc(info.ch.title || '未命名')}</button>` : ''; }).join('')}</div>` : `<div class="hint">还没有关联章节；定稿出场章节后会自动记录。</div>`;
    const hist = (item.history || []).length ? `<ul class="timeline">${item.history.map(h => `<li><b>${esc(h.label || '')}</b><small>${esc(h.text || '')}</small></li>`).join('')}</ul>` : `<div class="hint">还没有状态变化。写完一章并定稿后会自动追加。</div>`;
    body = `<div class="form-grid">` +
        `<label class="field"><span class="field-label">姓名</span><input class="input" id="cardCharName" value="${esc(item.name || '')}" oninput="cardField('char','name',this.value)"></label>` +
        `<label class="field"><span class="field-label">身份 / 角色</span><input class="input" value="${esc(item.role || '')}" placeholder="例如：主角 / 恩师" oninput="cardField('char','role',this.value)"></label>` +
      `</div>` +
      `<label class="field"><span class="field-label">性格标签（用逗号分隔）</span><input class="input" value="${esc((item.tags || []).join('，'))}" placeholder="例如：外冷内热，护短" oninput="cardField('char','tags',this.value)"></label>` +
      `<label class="field"><span class="field-label">简介</span><textarea class="textarea" rows="4" placeholder="这个人是谁？想要什么？有什么软肋？" oninput="cardField('char','summary',this.value)">${esc(item.summary || '')}</textarea></label>` +
      `<div class="kb-section-title"><span>当前状态</span><span class="hint">每行一条「键：值」，例如「位置：初渡台」</span></div>` +
      `<textarea class="textarea" rows="4" placeholder="例如：&#10;境界：二阶&#10;位置：初渡台" aria-label="当前状态" oninput="cardField('char','stateText',this.value)">${esc(stateToText(item))}</textarea>` +
      `<div class="kb-section-title"><span>关联章节</span><span class="hint">共 ${ids.length} 章</span></div>${chaptersHtml}` +
      `<div class="kb-section-title"><span>状态历史</span></div>${hist}`;
  } else if (kind === 'setting') {
    const typeOpts = Array.from(new Set(['规则', '势力', '地点', '物品', '未分类', item.type || '规则']));
    const ch = settingSourceChapter(book, item);
    body = `<div class="form-grid">` +
        `<label class="field"><span class="field-label">类别</span><select class="select" onchange="cardField('setting','type',this.value)">${typeOpts.map(t => `<option${t === (item.type || '规则') ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>` +
        `<label class="field"><span class="field-label">标题</span><input class="input" id="cardSetTitle" value="${esc(item.title || '')}" placeholder="例如：三重九阶" oninput="cardField('setting','title',this.value)"></label>` +
      `</div>` +
      `<label class="field"><span class="field-label">摘要（一句话）</span><input class="input" value="${esc(item.summary || '')}" placeholder="这条设定最重要的结论" oninput="cardField('setting','summary',this.value)"></label>` +
      `<label class="field"><span class="field-label">详细设定</span><textarea class="textarea" rows="7" placeholder="规则细节、边界、例外……" oninput="cardField('setting','detail',this.value)">${esc(item.detail || '')}</textarea></label>` +
      `<label class="field"><span class="field-label">标签（用逗号分隔）</span><input class="input" value="${esc((item.tags || []).join('，'))}" placeholder="核心规则，修炼体系" oninput="cardField('setting','tags',this.value)"></label>` +
      `<div class="kb-meta-grid"><span class="kb-meta">原始来源：${esc(item.source || '—')}</span><span class="kb-meta">置信度：${esc(item.confidence || '—')}</span>` +
        `<span class="kb-meta">来源章节：${ch ? `第 ${ch.no} 章 · ${esc(ch.ch.title || '')}` : '—'}</span></div>`;
    if (ch) body += `<div class="chips"><button type="button" class="chip chip-link" onclick="cardGoChapter('${ch.ch.id}')">去第 ${ch.no} 章</button></div>`;
  } else if (kind === 'fs') {
    const statusOpts = [['open', '未收（待埋 / 待回收）'], ['done', '已收（已回收）'], ['later', '延后']];
    const st = fsCardStatusMeta(item);
    body = `<div class="kb-action-bar">` +
        `<button type="button" class="btn btn--sm btn--soft" id="cardFsToggle" onclick="cardToggleFs('${item.id}')">${icon('check', 'ico--sm')}${item.status === 'done' ? '重新打开' : '标记已回收'}</button>` +
        `<span class="tag ${st[1]}">${st[0]}</span>` +
        `<span class="hint">埋设章：${item.plantedChapterId ? chapterLabelById(book, item.plantedChapterId) : '尚未埋入正文'}</span>` +
      `</div>` +
      `<label class="field"><span class="field-label">伏笔内容</span><textarea class="textarea" id="cardFsContent" rows="2" placeholder="例如：顾衡手腕的旧伤" oninput="cardField('fs','content',this.value)">${esc(item.content || '')}</textarea></label>` +
      `<div class="form-grid">` +
        `<label class="field"><span class="field-label">计划回收</span><input class="input" value="${esc(item.planned || '待定')}" placeholder="例如：第 12 章" oninput="cardField('fs','planned',this.value)"></label>` +
        `<label class="field"><span class="field-label">状态</span><select class="select" id="cardFsStatus" onchange="cardField('fs','status',this.value)">${statusOpts.map(([k, label]) => `<option value="${k}"${item.status === k ? ' selected' : ''}>${label}</option>`).join('')}</select></label>` +
      `</div>` +
      `<div class="form-grid">` +
        `<label class="field"><span class="field-label">关联（人物 / 设定 / 剧情）</span><input class="input" value="${esc(item.related || '')}" placeholder="例如：顾衡" oninput="cardField('fs','related',this.value)"></label>` +
        `<div class="field"><span class="field-label">埋设章节</span><div class="kb-static">${item.plantedChapterId ? esc(chapterLabelById(book, item.plantedChapterId)) : '尚未埋入正文 · 定稿对应章节后自动记录'}</div></div>` +
      `</div>` +
      `<label class="field"><span class="field-label">备注</span><textarea class="textarea" rows="3" placeholder="回收说明、注意事项……" oninput="cardField('fs','note',this.value)">${esc(item.note || '')}</textarea></label>`;
  } else if (kind === 'plot') {
    const info = findChapter(book, item.id);
    const no = info ? info.no : '?';
    const stLabel = item.status === 'final' ? '已定稿' : item.status === 'draft' ? '草稿' : '未开始';
    const stTag = item.status === 'final' ? 'tag--green' : item.status === 'draft' ? 'tag--gold' : 'tag--line';
    body = `<div class="kb-action-bar">` +
        `<button type="button" class="btn btn--sm btn--primary" onclick="cardPlotWrite('${item.id}')">去写这一章 →</button>` +
        `<button type="button" class="btn btn--sm btn--ghost" onclick="cardPlotEditOutline('${item.id}')">在大纲里编辑</button>` +
        `<span class="tag ${stTag}">${stLabel}</span><span class="hint">第 ${no} 章${info ? ' · ' + esc(info.vol.title) : ''} · 正文 ${fmt(chapterWords(item))} 字</span>` +
      `</div>` +
      `<div class="form-grid">` +
        `<label class="field"><span class="field-label">章节标题</span><input class="input" id="cardPlotTitle" value="${esc(item.title || '')}" oninput="cardField('plot','title',this.value)"></label>` +
        `<label class="field"><span class="field-label">章节类型</span><select class="select" onchange="cardField('plot','type',this.value)">${CHAPTER_TYPES.map(t => `<option${(item.type || '铺垫') === t ? ' selected' : ''}>${t}</option>`).join('')}</select></label>` +
      `</div>` +
      `<label class="field"><span class="field-label">本章目标</span><textarea class="textarea" rows="2" placeholder="白话：这一章主角要做什么？" oninput="cardField('plot','goal',this.value)">${esc(item.goal || '')}</textarea></label>` +
      `<div class="form-grid">` +
        `<label class="field"><span class="field-label">章末钩子</span><input class="input" value="${esc(item.hook || '')}" placeholder="结尾留什么悬念" oninput="cardField('plot','hook',this.value)"></label>` +
        `<label class="field"><span class="field-label">爽点 / 兑现</span><input class="input" value="${esc(item.payoff || '')}" placeholder="这一章最过瘾的点" oninput="cardField('plot','payoff',this.value)"></label>` +
      `</div>` +
      cardPlotChips('plant', '待埋伏笔', item.plant) + cardPlotChips('resolve', '待收伏笔', item.resolve) + cardPlotChips('characters', '出场人物', item.characters);
  }
  return metaBar + `<div class="dr-body">${body}</div>` +
    `<div class="dr-danger"><button type="button" class="btn btn--sm btn--danger" onclick="confirmCardDelete('${kind}','${esc(item.id)}')">${icon('trash', 'ico--sm')}删除这张${cardKindLabel(kind)}</button><span class="hint">删除前会再确认一次，删除后可在底部提示里撤销</span></div>`;
}
function cardPlotChips(field, label, arr) {
  const items = (arr || []).map((t, i) => `<span class="chip chip--brand">${esc(t)}<button type="button" class="chip-x" title="移除" aria-label="移除 ${esc(t)}" onclick="cardPlotRemoveChip('${field}', ${i})">×</button></span>`).join('');
  return `<div class="field"><span class="field-label">${label}</span><div class="chips">${items}<button type="button" class="chip chip-add" id="cardChipAdd_${field}" onclick="cardPlotAddChip('${field}')">＋ 添加</button></div></div>`;
}
function cardPlotAddChip(field) {
  const labels = { plant: '待埋伏笔', resolve: '待收伏笔', characters: '出场人物' };
  openInputModal('添加' + (labels[field] || '条目'), labels[field] === '出场人物' ? '人物名字' : '一句话写清内容', '', val => {
    const book = currentBook(); if (!book) return;
    const c = cardFindItem(book, 'plot', drawerCtx && drawerCtx.id); if (!c) return;
    c[field] = c[field] || []; c[field].push(val);
    markUser(c); book.updatedAt = Date.now(); saveState(); refreshOpenDrawer('cardChipAdd_' + field); cardsWallRefresh();
    toast('已添加：' + val);
  });
}
function cardPlotRemoveChip(field, i) {
  const book = currentBook(); const c = book && cardFindItem(book, 'plot', drawerCtx && drawerCtx.id); if (!c || !c[field]) return;
  c[field].splice(i, 1); markUser(c); book.updatedAt = Date.now(); saveState(); refreshOpenDrawer('cardChipAdd_' + field); cardsWallRefresh();
}
function cardPlotWrite(id) { closeDrawer(); selectWriteChapter(id); }
function cardPlotEditOutline(id) { closeDrawer(); editChapterInOutline(id); }
function cardGoChapter(id) { closeDrawer(); selectWriteChapter(id); }
function cardToggleFs(id) {
  const book = currentBook(); const f = book && book.foreshadow.find(x => x.id === id); if (!f) return;
  f.status = f.status === 'done' ? 'open' : 'done';
  markUser(f); book.updatedAt = Date.now(); saveState();
  refreshOpenDrawer('cardFsToggle'); cardsWallRefresh(); updateTopbar();
  toast(f.status === 'done' ? '已标记为已回收' : '已重新打开');
}
function cardField(kind, field, val) {
  const book = currentBook(); if (!book || !drawerCtx || drawerCtx.type !== 'card') return;
  const item = cardFindItem(book, kind, drawerCtx.id); if (!item) return;
  if (kind === 'char') {
    if (field === 'tags') item.tags = splitTags(val);
    else if (field === 'stateText') item.state = parseStateLines(val);
    else item[field] = val;
    if (field === 'name') { const t = $('drawerTitle'); if (t) t.textContent = String(val || '').trim() || '未命名人物'; }
  } else if (kind === 'setting') {
    if (field === 'tags') item.tags = splitTags(val); else item[field] = val;
    if (field === 'title') { const t = $('drawerTitle'); if (t) t.textContent = String(val || '').trim() || '未命名设定'; }
  } else if (kind === 'fs') {
    item[field] = val;
    if (field === 'content') { const t = $('drawerTitle'); if (t) t.textContent = String(val || '').trim() || '未命名伏笔'; }
    markUser(item); book.updatedAt = Date.now(); scheduleSave(); cardsWallRefresh();
    if (field === 'status') refreshOpenDrawer('cardFsStatus');
    return;
  } else if (kind === 'plot') {
    item[field] = val;
    if (field === 'title') { const info = findChapter(book, item.id); const t = $('drawerTitle'); if (t) t.textContent = (info ? '第 ' + info.no + ' 章 · ' : '') + (String(val || '').trim() || '未命名章节'); }
  }
  markUser(item); book.updatedAt = Date.now(); scheduleSave(); cardsWallRefresh();
}
function confirmCardDelete(kind, id) {
  const book = currentBook(); if (!book) return;
  const item = cardFindItem(book, kind, id); if (!item) return;
  const label = cardKindLabel(kind); const title = cardItemTitle(kind, item, book);
  openConfirmModal('删除' + label + '「' + title + '」？', '删除后这张卡片会从故事卡片中移除，相关引用也会同步更新；删除后可在底部提示里撤销。', '删除', () => {
    closeDrawer();
    if (kind === 'char') deleteCharacter(id);
    else if (kind === 'setting') deleteSetting(id);
    else if (kind === 'fs') deleteFs(id);
    else if (kind === 'plot') deleteChapter(id);
  });
}
function refreshOpenDrawer(focusId) {
  if (!drawerCtx) return;
  const book = currentBook(); if (!book) return;
  const body = $('drawerBody'); if (!body) return;
  let title = '';
  const prevFocusId = document.activeElement && document.activeElement.id;
  if (drawerCtx.type === 'card') {
    const item = cardFindItem(book, drawerCtx.kind, drawerCtx.id); if (!item) return;
    title = cardItemTitle(drawerCtx.kind, item, book);
    body.innerHTML = cardDrawerHtml(book, drawerCtx.kind, item);
  } else if (drawerCtx.type === 'ledger') {
    const rec = ledgerFindRecord(book, drawerCtx.layer, drawerCtx.id); if (!rec) return;
    title = rec.title;
    body.innerHTML = ledgerDrawerHtml(book, drawerCtx.layer, rec);
  } else if (drawerCtx.type === 'skill') {
    const sk = SKILLS.find(x => x.id === drawerCtx.id); if (!sk) return;
    title = sk.name;
    body.innerHTML = skillDrawerHtml(sk);
  } else if (drawerCtx.type === 'task') {
    const t = ensureAiTasks(book).find(x => x.id === drawerCtx.id); if (!t) return;
    title = t.title;
    body.innerHTML = taskDrawerHtml(book, t);
  } else return;
  const t = $('drawerTitle'); if (t) t.textContent = title;
  const fid = focusId || prevFocusId;
  if (fid) setTimeout(() => { const el = $(fid); if (el) { try { el.focus({ preventScroll: true }); } catch (e) {} } }, 20);
}

/* ---------- 知识库：AI 底账（四层） ---------- */
const LEDGER_LAYER_NAME = { settings: '设定层', state: '状态层', outline: '大纲层', text: '文本层' };
function ledgerRecentAi(book) {
  const tl = book.timeline;
  if (tl.length) { const t = tl[tl.length - 1]; return '最近由 AI 更新：' + (t.label ? t.label + ' · ' : '') + (t.title || '时间线事件'); }
  const wb = book.writebacks[0]; if (wb) return '最近由 AI 更新：' + (wb.label || '') + ' · ' + (wb.title || '');
  for (let i = book.characters.length - 1; i >= 0; i--) { const c = book.characters[i]; const h = (c.history || [])[c.history.length - 1]; if (h) return '最近由 AI 更新：' + (h.label || '') + ' · ' + c.name; }
  return '最近由 AI 更新：暂无';
}
function ledgerRecords(book, layer) {
  if (layer === 'settings') return book.settings.map(s => {
    const ch = settingSourceChapter(book, s);
    return { id: s.id, type: s.type || '未分类', title: s.title || '未命名设定', desc: s.summary || s.detail || '（还没有摘要）', search: [s.title, s.type, s.summary, s.detail, (s.tags || []).join(' '), s.source].join(' '), src: itemSource('setting', s), confidence: s.confidence || '', chapterText: ch ? '第 ' + ch.no + ' 章' : '—', when: ledgerWhen(book, s), item: s };
  });
  if (layer === 'state') return book.characters.map(c => {
    const lastH = (c.history || [])[c.history.length - 1];
    const stateLine = Object.entries(c.state || {}).map(([k, v]) => k + '：' + v).join(' · ');
    return { id: c.id, type: c.role || '未设身份', title: c.name || '未命名人物', desc: stateLine || c.summary || '（还没有状态记录）', search: [c.name, c.role, (c.tags || []).join(' '), c.summary, stateLine, lastH ? lastH.text : ''].join(' '), src: itemSource('char', c), confidence: '', chapterText: lastH ? (lastH.label || '—') : '—', when: ledgerWhen(book, c), item: c };
  });
  if (layer === 'outline') return flatten(book).map(x => {
    const c = x.ch;
    return { id: c.id, type: (c.type || '铺垫') + ' · 第 ' + x.no + ' 章', title: c.title || '未命名章节', desc: c.goal || c.hook || '（还没有本章目标）', search: [c.title, c.type, c.goal, c.hook, c.payoff, (c.characters || []).join(' ')].join(' '), src: itemSource('plot', c), confidence: '', chapterText: '第 ' + x.no + ' 章', when: ledgerWhen(book, c), item: c };
  });
  if (layer === 'text') return book.timeline.map((t, i) => ({
    id: 'tl' + i, type: t.label || '时间线', title: t.title || '未命名事件', desc: t.text || '（没有描述）', search: [t.label, t.title, t.text].join(' '), src: itemSource('timeline', t), confidence: '', chapterText: t.label || (t.chapterId ? chapterLabelById(book, t.chapterId) : '—'), when: ledgerWhen(book, t), item: t, idx: i
  }));
  return [];
}
function ledgerFindRecord(book, layer, id) { return ledgerRecords(book, layer).find(r => r.id === id) || null; }
function ledgerRecordItem(book, layer, id) {
  if (layer === 'settings') return book.settings.find(x => x.id === id) || null;
  if (layer === 'state') return book.characters.find(x => x.id === id) || null;
  if (layer === 'outline') { const info = findChapter(book, id); return info ? info.ch : null; }
  if (layer === 'text') { const m = /^tl(\d+)$/.exec(id); const i = m ? Number(m[1]) : -1; return (i >= 0 && book.timeline[i]) ? book.timeline[i] : null; }
  return null;
}
function ledgerFiltered(book) {
  const records = ledgerRecords(book, ledgerLayer); const q = ledgerSearch.trim();
  return q ? records.filter(r => kbMatch(r.search, q)) : records;
}
function ledgerRowHtml(layer, r) {
  return `<button type="button" class="ledger-row" data-layer="${layer}" data-id="${esc(r.id)}" onclick="openLedgerDrawer('${layer}','${esc(r.id)}')">` +
    `<span class="lr-main"><span class="lr-top"><span class="lr-type">${esc(r.type)}</span><span class="lr-title">${esc(r.title)}</span></span>` +
    `<span class="lr-desc">${esc(r.desc)}</span>` +
    `<span class="lr-meta"><span class="lr-src lr-src--${r.src.key}"><i></i>${r.src.label}</span>` +
      (r.confidence ? `<span class="lr-meta-item">置信度 ${esc(r.confidence)}</span>` : '') +
      `<span class="lr-meta-item">来源章节 ${esc(r.chapterText || '—')}</span>` +
      `<span class="lr-meta-item">更新 ${esc(r.when || '—')}</span>` +
    `</span></span><span class="lr-go" aria-hidden="true">${icon('chevronRight', 'ico--sm')}</span>` +
  `</button>`;
}
function ledgerSearchPlaceholder() {
  return ledgerLayer === 'settings' ? '搜索设定标题、类别、摘要…' : ledgerLayer === 'state' ? '搜索人物姓名、状态、身份…' : ledgerLayer === 'outline' ? '搜索章节标题、目标、钩子…' : '搜索时间线事件、章节…';
}
function ledgerCountText(book) {
  const total = ledgerRecords(book, ledgerLayer).length; const q = ledgerSearch.trim();
  return q ? '匹配 ' + ledgerFiltered(book).length + ' / ' + total + ' 条' : '共 ' + total + ' 条';
}
function ledgerListHtml(book) {
  const q = ledgerSearch.trim(); const rows = ledgerFiltered(book);
  if (rows.length) return rows.map(r => ledgerRowHtml(ledgerLayer, r)).join('');
  const emptyMsg = ledgerLayer === 'text' ? '定稿一章后，AI 会在这里留下时间线事件。' : ledgerLayer === 'outline' ? '大纲里还没有章节，去「大纲」加一章吧。' : '定稿章节后 AI 会自动补全这一层底账。';
  return `<div class="ledger-empty">${icon('archive', 'ico--lg')}<b>${q ? '没有找到匹配的记录' : '这一层还没有记录'}</b><span>${q ? '换个关键词试试。' : emptyMsg}</span>${q ? `<button type="button" class="btn btn--sm btn--ghost" onclick="ledgerClearSearch()">清除搜索</button>` : ''}</div>`;
}
function renderLedger() {
  const book = currentBook(); const el = $('page-archive'); if (!el) return;
  if (!book) { el.innerHTML = pageHead('知识库', '') + `<div class="empty">${icon('archive', 'ico--lg')}<div>还没有作品</div></div>`; return; }
  if (!LEDGER_LAYERS.some(l => l[0] === ledgerLayer)) ledgerLayer = 'settings';
  const counts = { settings: book.settings.length, state: book.characters.length, outline: flatten(book).length, text: book.timeline.length };
  const wb = book.writebacks[0];
  const layerButtons = LEDGER_LAYERS.map(([k, name, desc, ic]) =>
    `<button type="button" class="ledger-layer${ledgerLayer === k ? ' is-active' : ''}" data-layer="${k}" aria-pressed="${ledgerLayer === k}" onclick="setLedgerLayer('${k}')"><span class="ll-top">${icon(ic, 'ico--sm')}<b>${name}</b><span class="ll-count">${counts[k]}</span></span><span class="ll-desc">${desc}</span></button>`
  ).join('');
  el.innerHTML = pageHead('知识库', ledgerSub(book), `<button type="button" class="btn btn--ghost" onclick="go('cards')">去看故事卡片 →</button>`) +
    aiFoldNotice() +
    `<div class="ledger-note">${icon('archive', 'ico--sm')}<p><b>AI 的底账</b> · 本部作品的事实底账（按作品隔离）：每章定稿后由 AI 自动维护，是故事卡片的数据来源；一般无需手动维护，需要时可在此修正。手动修改会标记为「用户修改」并同步到卡片。</p></div>` +
    `<div class="ledger-layers" role="group" aria-label="底账四层">${layerButtons}</div>` +
    `<div class="ledger-sync"><span class="ls-item"><i class="ls-dot" aria-hidden="true"></i>${wb ? `最近同步：${esc(wb.label)}${wb.title ? ' · ' + esc(wb.title) : ''}${wb.at ? '（' + esc(wb.at) + '）' : ''}` : '还没有同步记录 · 定稿一章后 AI 会自动维护底账'}</span><span class="ls-item ls-ai">${esc(ledgerRecentAi(book))}</span></div>` +
    `<div class="ledger-toolbar"><div class="ledger-search"><input class="input kb-search" id="ledgerSearchInput" type="search" placeholder="${ledgerSearchPlaceholder()}" value="${esc(ledgerSearch)}" aria-label="搜索知识库底账" oninput="ledgerSearchInput(this.value)"></div><span class="hint" id="ledgerCount">${ledgerCountText(book)}</span></div>` +
    `<div class="ledger-list" id="ledgerList" aria-label="${LEDGER_LAYER_NAME[ledgerLayer] || '底账'}记录">${ledgerListHtml(book)}</div>`;
}
function setLedgerLayer(layer) {
  if (!LEDGER_LAYERS.some(l => l[0] === layer)) return;
  ledgerLayer = layer; ledgerSearch = ''; renderLedger();
  requestAnimationFrame(() => { const b = document.querySelector(`.ledger-layer[data-layer="${layer}"]`); if (b) { try { b.focus({ preventScroll: true }); } catch (e) {} } });
}
function ledgerSearchInput(val) {
  ledgerSearch = val;
  const book = currentBook(); if (!book || currentPage !== 'archive') return;
  const list = $('ledgerList'); if (list) list.innerHTML = ledgerListHtml(book);
  const cnt = $('ledgerCount'); if (cnt) cnt.textContent = ledgerCountText(book);
}
function ledgerClearSearch() {
  ledgerSearch = ''; renderLedger();
  setTimeout(() => { const i = $('ledgerSearchInput'); if (i) { try { i.focus({ preventScroll: true }); } catch (e) {} } }, 20);
}
function ledgerRefreshBehind() {
  if (currentPage !== 'archive') return;
  const book = currentBook(); if (!book) return;
  const list = $('ledgerList'); if (list) list.innerHTML = ledgerListHtml(book);
  const cnt = $('ledgerCount'); if (cnt) cnt.textContent = ledgerCountText(book);
  const sub = document.querySelector('#page-archive .page-head-sub'); if (sub) sub.textContent = ledgerSub(book);
}
function openLedgerDrawer(layer, id) {
  const book = currentBook(); if (!book) return;
  const rec = ledgerFindRecord(book, layer, id);
  if (!rec) { toast('这条底账记录已经不存在了'); renderLedger(); return; }
  openDrawer('知识库 · ' + (LEDGER_LAYER_NAME[layer] || '底账'), rec.title, ledgerDrawerHtml(book, layer, rec));
  drawerCtx = { type: 'ledger', layer, id };
}
function ledgerMetaHtml(r, book) {
  const src = r.src;
  return `<div class="dr-meta"><span class="dr-src dr-src--${src.key}"><i></i>${src.label}</span>` +
    (r.confidence ? `<span class="dr-when">置信度 ${esc(r.confidence)}</span>` : '') +
    `<span class="dr-when">来源章节 ${esc(r.chapterText || '—')}</span>` +
    `<span class="dr-when">更新 ${esc(r.when || '—')}</span></div>`;
}
function ledgerDrawerHtml(book, layer, rec) {
  const item = rec.item;
  let body = '';
  if (layer === 'settings') {
    const typeOpts = Array.from(new Set(['规则', '势力', '地点', '物品', '未分类', item.type || '规则']));
    const ch = settingSourceChapter(book, item);
    body = `<div class="form-grid">` +
        `<label class="field"><span class="field-label">类别</span><select class="select" onchange="ledgerField('type', this.value)">${typeOpts.map(t => `<option${t === (item.type || '规则') ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>` +
        `<label class="field"><span class="field-label">标题</span><input class="input" id="ledgerSetTitle" value="${esc(item.title || '')}" oninput="ledgerField('title', this.value)"></label>` +
      `</div>` +
      `<label class="field"><span class="field-label">摘要（一句话）</span><input class="input" value="${esc(item.summary || '')}" oninput="ledgerField('summary', this.value)"></label>` +
      `<label class="field"><span class="field-label">详细设定</span><textarea class="textarea" rows="7" oninput="ledgerField('detail', this.value)">${esc(item.detail || '')}</textarea></label>` +
      `<label class="field"><span class="field-label">标签（用逗号分隔）</span><input class="input" value="${esc((item.tags || []).join('，'))}" oninput="ledgerField('tags', this.value)"></label>` +
      `<div class="kb-meta-grid"><span class="kb-meta">原始来源：${esc(item.source || '—')}</span><span class="kb-meta">置信度：${esc(item.confidence || '—')}</span><span class="kb-meta">来源章节：${ch ? `第 ${ch.no} 章 · ${esc(ch.ch.title || '')}` : '—'}</span></div>` +
      `<div class="chips"><button type="button" class="btn btn--sm btn--ghost" onclick="ledgerOpenCard('setting', '${esc(item.id)}')">在故事卡片中打开 →</button></div>`;
  } else if (layer === 'state') {
    const hist = (item.history || []).length ? `<ul class="timeline">${item.history.map(h => `<li><b>${esc(h.label || '')}</b><small>${esc(h.text || '')}</small></li>`).join('')}</ul>` : `<div class="hint">还没有状态变化。</div>`;
    body = `<div class="form-grid">` +
        `<label class="field"><span class="field-label">姓名</span><input class="input" id="ledgerCharName" value="${esc(item.name || '')}" oninput="ledgerField('name', this.value)"></label>` +
        `<label class="field"><span class="field-label">身份 / 角色</span><input class="input" value="${esc(item.role || '')}" oninput="ledgerField('role', this.value)"></label>` +
      `</div>` +
      `<label class="field"><span class="field-label">简介</span><textarea class="textarea" rows="3" oninput="ledgerField('summary', this.value)">${esc(item.summary || '')}</textarea></label>` +
      `<label class="field"><span class="field-label">当前状态（每行一条「键：值」）</span><textarea class="textarea" rows="4" oninput="ledgerField('stateText', this.value)">${esc(stateToText(item))}</textarea></label>` +
      `<div class="kb-section-title"><span>状态历史</span></div>${hist}` +
      `<div class="chips"><button type="button" class="btn btn--sm btn--ghost" onclick="ledgerOpenCard('char', '${esc(item.id)}')">在故事卡片中打开 →</button></div>`;
  } else if (layer === 'outline') {
    const info = findChapter(book, item.id); const no = info ? info.no : '?';
    const chips = (label, arr) => `<div class="field"><span class="field-label">${label}</span><div class="chips">${(arr || []).length ? (arr || []).map(t => `<span class="chip">${esc(t)}</span>`).join('') : '<span class="hint">（无）</span>'}</div></div>`;
    body = `<div class="kb-action-bar"><span class="hint">第 ${no} 章${info ? ' · ' + esc(info.vol.title) : ''} · 正文 ${fmt(chapterWords(item))} 字</span><span class="spacer"></span>` +
        `<button type="button" class="btn btn--sm btn--ghost" onclick="ledgerGoOutline('${esc(item.id)}')">去大纲</button>` +
        `<button type="button" class="btn btn--sm btn--ghost" onclick="ledgerOpenCard('plot', '${esc(item.id)}')">在故事卡片中打开 →</button>` +
        `<button type="button" class="btn btn--sm btn--primary" onclick="ledgerGoWrite('${esc(item.id)}')">去写这一章 →</button></div>` +
      `<div class="form-grid">` +
        `<label class="field"><span class="field-label">章节标题</span><input class="input" id="ledgerPlotTitle" value="${esc(item.title || '')}" oninput="ledgerField('title', this.value)"></label>` +
        `<label class="field"><span class="field-label">章节类型</span><select class="select" onchange="ledgerField('type', this.value)">${CHAPTER_TYPES.map(t => `<option${(item.type || '铺垫') === t ? ' selected' : ''}>${t}</option>`).join('')}</select></label>` +
      `</div>` +
      `<label class="field"><span class="field-label">本章目标</span><textarea class="textarea" rows="2" oninput="ledgerField('goal', this.value)">${esc(item.goal || '')}</textarea></label>` +
      `<div class="form-grid">` +
        `<label class="field"><span class="field-label">章末钩子</span><input class="input" value="${esc(item.hook || '')}" oninput="ledgerField('hook', this.value)"></label>` +
        `<label class="field"><span class="field-label">爽点 / 兑现</span><input class="input" value="${esc(item.payoff || '')}" oninput="ledgerField('payoff', this.value)"></label>` +
      `</div>` +
      `<div class="form-grid">${chips('待埋伏笔', item.plant)}${chips('待收伏笔', item.resolve)}</div>` +
      chips('出场人物', item.characters) +
      `<p class="hint">线索与人物列表可在故事卡片或大纲中编辑；这里直接改的是原始记录，保存后会自动标记为「用户修改」。</p>`;
  } else if (layer === 'text') {
    const ch = item.chapterId ? findChapter(book, item.chapterId) : null;
    body = `<label class="field"><span class="field-label">事件标题</span><input class="input" id="ledgerTextTitle" value="${esc(item.title || '')}" oninput="ledgerField('title', this.value)"></label>` +
      `<label class="field"><span class="field-label">事件描述</span><textarea class="textarea" rows="4" oninput="ledgerField('text', this.value)">${esc(item.text || '')}</textarea></label>` +
      `<div class="kb-meta-grid"><span class="kb-meta">来源章节：${esc(item.label || (ch ? '第 ' + ch.no + ' 章' : '—'))}</span><span class="kb-meta">章节标题：${esc(ch ? (ch.ch.title || '未命名') : '—')}</span></div>` +
      (ch ? `<div class="chips"><button type="button" class="btn btn--sm btn--ghost" onclick="cardGoChapter('${ch.ch.id}')">去第 ${ch.no} 章 →</button></div>` : '');
  }
  return ledgerMetaHtml(rec, book) + `<div class="dr-body">${body}</div>` +
    `<div class="dr-danger"><button type="button" class="btn btn--sm btn--danger" onclick="confirmLedgerDelete('${layer}','${esc(rec.id)}')">${icon('trash', 'ico--sm')}删除这条记录</button><span class="hint">删除前会再确认一次，删除后可在底部提示里撤销</span></div>`;
}
function ledgerField(field, val) {
  const book = currentBook(); if (!book || !drawerCtx || drawerCtx.type !== 'ledger') return;
  const item = ledgerRecordItem(book, drawerCtx.layer, drawerCtx.id); if (!item) return;
  if (drawerCtx.layer === 'settings') {
    if (field === 'tags') item.tags = splitTags(val); else item[field] = val;
    if (field === 'title') { const t = $('drawerTitle'); if (t) t.textContent = String(val || '').trim() || '未命名设定'; }
  } else if (drawerCtx.layer === 'state') {
    if (field === 'stateText') item.state = parseStateLines(val); else item[field] = val;
    if (field === 'name') { const t = $('drawerTitle'); if (t) t.textContent = String(val || '').trim() || '未命名人物'; }
  } else if (drawerCtx.layer === 'outline') {
    item[field] = val;
    if (field === 'title') { const info = findChapter(book, item.id); const t = $('drawerTitle'); if (t) t.textContent = (info ? '第 ' + info.no + ' 章 · ' : '') + (String(val || '').trim() || '未命名章节'); }
  } else if (drawerCtx.layer === 'text') {
    item[field] = val;
    if (field === 'title') { const t = $('drawerTitle'); if (t) t.textContent = String(val || '').trim() || '未命名事件'; }
  }
  markUser(item); book.updatedAt = Date.now(); scheduleSave(); ledgerRefreshBehind();
}
function ledgerOpenCard(kind, id) {
  closeDrawer();
  cardsTab = kind === 'char' ? 'chars' : kind === 'setting' ? 'settings' : kind === 'fs' ? 'fs' : 'plot';
  cardsSearch = ''; go('cards');
  const btn = document.querySelector(`.story-card[data-id="${id}"]`);
  if (btn) { try { btn.focus({ preventScroll: true }); } catch (e) {} }
  openCardDrawer(kind, id);
}
function ledgerGoOutline(id) { closeDrawer(); editChapterInOutline(id); }
function ledgerGoWrite(id) { closeDrawer(); selectWriteChapter(id); }
function confirmLedgerDelete(layer, id) {
  const book = currentBook(); if (!book) return;
  const rec = ledgerFindRecord(book, layer, id); if (!rec) return;
  const name = LEDGER_LAYER_NAME[layer] || '底账';
  openConfirmModal('删除这条' + name + '记录？', '「' + rec.title + '」将从 AI 底账中移除；对应的故事卡片会同步更新或删除。删除后可在底部提示里撤销。', '删除', () => {
    closeDrawer();
    if (layer === 'settings') deleteSetting(id);
    else if (layer === 'state') deleteCharacter(id);
    else if (layer === 'outline') deleteChapter(id);
    else if (layer === 'text') {
      const b2 = currentBook(); const m = /^tl(\d+)$/.exec(id); const i = m ? Number(m[1]) : -1;
      if (!b2 || i < 0 || !b2.timeline[i]) return;
      const snap = snapshotState(); b2.timeline.splice(i, 1); b2.updatedAt = Date.now();
      saveState(); renderKnowledge(); updateTopbar();
      toastAction('已删除时间线记录', '撤销', () => restoreSnapshot(snap, '已恢复时间线记录'));
    }
  });
}

/* ============================================================
   知识体检
============================================================ */
function parseChapterNo(planned) { const m = String(planned || '').match(/第\s*(\d+)\s*章/); return m ? Number(m[1]) : null; }
function computeKnowledge(book) {
  const issues = [], highlights = [];
  if (!book) return { issues, highlights };
  const all = flatten(book);
  const ids = new Set(all.map(x => x.ch.id));
  const curInfo = all.find(x => x.ch.status !== 'final') || null;
  const curNo = curInfo ? curInfo.no : all.length;
  const curId = curInfo ? curInfo.ch.id : null;

  book.foreshadow.forEach(f => {
    if (f.status === 'done') return;
    const pn = parseChapterNo(f.planned);
    if (pn && pn <= curNo) {
      const overdue = pn < curNo;
      issues.push({
        code: 'fs_' + f.id, type: 'forgot', severity: overdue ? '警告' : '提醒',
        title: overdue ? '伏笔逾期未收' : '伏笔到期该收了',
        desc: '「' + f.content + '」计划第 ' + pn + ' 章回收，' + (overdue ? '现在写到第 ' + curNo + ' 章还没收。' : '就是现在这一章。'),
        goPage: 'fs', goId: '', actionLabel: '去伏笔卡'
      });
    }
  });

  if (curInfo) {
    const c = curInfo.ch, no = curInfo.no, content = c.content || '';
    if (!c.goal) issues.push({ code: 'goal_' + c.id, type: 'fix', severity: '建议', title: '本章还没写目标', desc: '第 ' + no + ' 章「' + (c.title || '未命名') + '」在大纲里没有目标，任务卡会空着。', goPage: 'outline', goId: c.id, actionLabel: '去大纲补' });
    if (!c.hook) issues.push({ code: 'hookfield_' + c.id, type: 'fix', severity: '建议', title: '本章还没写钩子', desc: '第 ' + no + ' 章在大纲里没有章末钩子。', goPage: 'outline', goId: c.id, actionLabel: '去大纲补' });
    if (c.status !== 'final' && content.trim()) {
      (c.plant || []).forEach((p, i) => { if (!content.includes(p)) issues.push({ code: 'plant_' + c.id + '_' + i, type: 'forgot', severity: '提醒', title: '伏笔还没埋', desc: '第 ' + no + ' 章计划埋伏笔「' + p + '」，正文里还没出现。', goPage: 'write', goId: c.id, actionLabel: '去写' }); });
      (c.resolve || []).forEach((p, i) => { if (!content.includes(p)) issues.push({ code: 'resolve_' + c.id + '_' + i, type: 'forgot', severity: '提醒', title: '伏笔该收了', desc: '第 ' + no + ' 章计划回收「' + p + '」，正文里还没出现。', goPage: 'write', goId: c.id, actionLabel: '去写' }); });
      if (c.hook && !content.includes(c.hook)) issues.push({ code: 'hook_' + c.id, type: 'fix', severity: '建议', title: '章末钩子未落地', desc: '大纲里的钩子「' + c.hook + '」还没出现在正文里。', goPage: 'write', goId: c.id, actionLabel: '去改' });
      const pp = findPolish(content);
      if (pp) issues.push({ code: 'tell_' + c.id, type: 'fix', severity: '建议', title: '有告知句可以改', desc: '「' + pp.from + '」直接把情绪说出来了，可以点「AI 润色」改成动作。', goPage: 'write', goId: c.id, actionLabel: '去润色' });
      if (content.includes('待定') || content.includes('TODO')) issues.push({ code: 'ph_' + c.id, type: 'fix', severity: '硬伤', title: '正文里有占位词', desc: '第 ' + no + ' 章正文还留着「待定」或「TODO」。', goPage: 'write', goId: c.id, actionLabel: '去改' });
      const target = (book.contract && book.contract.wordsPerChapter) || 0;
      if (c.status === 'draft' && target && chapterWords(c) < Math.round(target * 0.5)) issues.push({ code: 'short_' + c.id, type: 'fix', severity: '建议', title: '本章字数偏少', desc: '第 ' + no + ' 章目前 ' + chapterWords(c) + ' / ' + target + ' 字，还不到一半。', goPage: 'write', goId: c.id, actionLabel: '继续写' });
    }
  }

  const hasNine = book.settings.some(s => ((s.title || '') + (s.summary || '') + (s.detail || '')).includes('九纹'));
  if (hasNine) all.forEach(x => { if ((x.ch.content || '').includes('三纹')) issues.push({ code: 'conf_' + x.ch.id, type: 'fix', severity: '硬伤', title: '设定冲突 · 纹数', desc: '第 ' + x.no + ' 章正文写「三纹」，设定是「九纹混沌色」。', goPage: 'write', goId: x.ch.id, actionLabel: '去改' }); });

  const phOthers = all.filter(x => (!curId || x.ch.id !== curId) && ((x.ch.content || '').includes('待定') || (x.ch.content || '').includes('TODO')));
  if (phOthers.length) issues.push({ code: 'ph_others', type: 'clean', severity: '硬伤', title: '其他章节有占位词', desc: '还有 ' + phOthers.length + ' 章正文留着「待定 / TODO」：第 ' + phOthers.map(x => x.no).join('、') + ' 章。', goPage: 'write', goId: phOthers[0].ch.id, actionLabel: '去改' });
  book.outline.forEach(v => { if (!v.chapters.length) issues.push({ code: 'vol_' + v.id, type: 'clean', severity: '提醒', title: '空卷', desc: '「' + v.title + '」里还没有章节，可以补章或删除。', goPage: 'outline', goId: '', actionLabel: '去大纲' }); });
  const seenNames = {};
  book.characters.forEach(c => { if (seenNames[c.name]) issues.push({ code: 'dupchar_' + c.id, type: 'clean', severity: '建议', title: '人物卡重复', desc: '人物「' + c.name + '」出现了不止一次，考虑合并或删除。', goPage: 'chars', goId: '', actionLabel: '去人物卡' }); seenNames[c.name] = true; });
  let orphans = 0;
  book.timeline.forEach(t => { if (t.chapterId && !ids.has(t.chapterId)) orphans++; });
  book.writebacks.forEach(w => { if (w.chapterId && !ids.has(w.chapterId)) orphans++; });
  book.characters.forEach(c => (c.history || []).forEach(h => { if (h.chapterId && !ids.has(h.chapterId)) orphans++; }));
  book.foreshadow.forEach(f => { if (f.plantedChapterId && !ids.has(f.plantedChapterId)) orphans++; });
  if (orphans) issues.push({ code: 'orphan', type: 'clean', severity: '硬伤', title: '发现悬空引用', desc: '有 ' + orphans + ' 条记录指向已经不存在的章节（时间线 / 回写 / 人物历史等）。', action: 'clean' });
  const noById = {}; all.forEach(x => noById[x.ch.id] = x.no);
  book.characters.forEach(c => {
    const nos = (c.history || []).map(h => noById[h.chapterId]).filter(Boolean);
    if (!nos.length) return;
    const last = Math.max(...nos);
    if (curNo - last > 10) issues.push({ code: 'char_' + c.id, type: 'forgot', severity: '提醒', title: '人物很久没出场了', desc: '「' + c.name + '」上一次出现还是在第 ' + last + ' 章，已经 ' + (curNo - last) + ' 章没出场。', goPage: 'chars', goId: '', actionLabel: '看人物卡' });
  });

  all.forEach(x => {
    if (x.ch.status === 'final') {
      highlights.push({ text: '第 ' + x.no + ' 章「' + (x.ch.title || '') + '」已定稿', detail: chapterWords(x.ch) + ' 字', code: 'final_' + x.ch.id });
      if (x.ch.hook && (x.ch.content || '').includes(x.ch.hook)) highlights.push({ text: '第 ' + x.no + ' 章章末钩子落到了正文', detail: '「' + x.ch.hook + '」', code: 'hookland_' + x.ch.id });
    }
  });
  book.outline.forEach(v => { if (v.chapters.length && v.chapters.every(c => c.status === 'final')) highlights.push({ text: '「' + v.title + '」全部定稿', detail: v.chapters.length + ' 章', code: 'vol_' + v.id }); });
  book.foreshadow.forEach(f => { if (f.status === 'done') highlights.push({ text: '回收了伏笔「' + f.content + '」', detail: '已闭环', code: 'fsdone_' + f.id }); });
  const st = bookStats(book);
  [[10000, '1 万'], [50000, '5 万'], [100000, '10 万']].forEach(m => { if (st.words >= m[0]) highlights.push({ text: '累计写到 ' + m[1] + ' 字', detail: '全书目标 ' + fmt(book.contract.totalWords) + ' 字', code: 'ms_' + m[0] }); });

  const kn = ensureKnowledge(book); const now = Date.now();
  const vis = issues.filter(it => !kn.ignored.includes(it.code) && !(kn.snoozed[it.code] && kn.snoozed[it.code] > now));
  const rank = { '硬伤': 0, '警告': 1, '提醒': 2, '建议': 3 };
  vis.sort((a, b) => (rank[a.severity] == null ? 9 : rank[a.severity]) - (rank[b.severity] == null ? 9 : rank[b.severity]));
  return { issues: vis, highlights };
}
function healthGo(page, id) {
  if (page === 'write') { if (id) selectWriteChapter(id); else go('write'); return; }
  if (page === 'outline') { if (id) olSelectedId = id; go('outline'); return; }
  if (page === 'fs' || page === 'chars' || page === 'settings' || page === 'plot') { openKnowledgeItem(page, id || null); return; }
  if (page === 'cards') { go('cards'); return; }
  if (page === 'archive') { go('archive'); return; }
  go(page === 'book' ? 'book' : page === 'finish' ? 'finish' : 'write');
}
function healthSetTab(tab) { healthTab = tab; renderHealth(); }
function healthIgnore(code) {
  const book = currentBook(); const kn = ensureKnowledge(book);
  if (!kn.ignored.includes(code)) kn.ignored.push(code);
  saveState(); renderHealth(); updateTopbar(); toast('已忽略这条提醒，不会再反复出现');
}
function healthSnooze(code) {
  const book = currentBook(); const kn = ensureKnowledge(book);
  kn.snoozed[code] = Date.now() + 24 * 3600 * 1000;
  saveState(); renderHealth(); updateTopbar(); toast('已设为稍后，24 小时后再提醒');
}
function cleanOrphans() {
  const book = currentBook(); if (!book) return;
  const all = flatten(book); const ids = new Set(all.map(x => x.ch.id)); let n = 0;
  book.timeline = book.timeline.filter(t => { const ok = !t.chapterId || ids.has(t.chapterId); if (!ok) n++; return ok; });
  book.writebacks = book.writebacks.filter(w => { const ok = !w.chapterId || ids.has(w.chapterId); if (!ok) n++; return ok; });
  book.characters.forEach(c => { c.history = (c.history || []).filter(h => { const ok = !h.chapterId || ids.has(h.chapterId); if (!ok) n++; return ok; }); });
  book.foreshadow.forEach(f => { if (f.plantedChapterId && !ids.has(f.plantedChapterId)) { f.plantedChapterId = null; n++; } });
  if (n) { saveState(); renderHealth(); updateTopbar(); toast('已清理 ' + n + ' 条悬空引用'); } else toast('没有发现悬空引用');
}
function healthIssuesBody(book, k) {
  if (!k.issues.length) {
    return `<div class="feed-empty">${icon('checkCircle', 'ico--lg')}<b>目前没有需要处理的问题</b><span>继续写，或者去故事卡片看看当前的人物、设定与伏笔。</span><button class="btn btn--sm btn--ghost" onclick="go('cards')">打开故事卡片</button></div>`;
  }
  const groups = [
    ['forgot', '遗忘', '写完但还没回收、或这一章计划里遗漏的线索'],
    ['fix', '修改', '这一章可以补强、改掉或润色的地方'],
    ['clean', '清理', '结构或引用上的小问题']
  ];
  let html = `<div class="feed-intro"><span>共 <b>${k.issues.length}</b> 条提醒</span><span class="hint">按严重程度排序，先处理硬伤；稍后 24 小时后再提醒</span></div>`;
  groups.forEach(([type, label, desc]) => {
    const items = k.issues.filter(it => it.type === type);
    if (!items.length) return;
    html += `<section class="feed-group"><div class="feed-group-head"><h2>${label}<span class="seg-count">${items.length}</span></h2><span class="hint">${desc}</span></div><div class="feed-list">` +
      items.map(it => {
        const sevTag = it.severity === '硬伤' ? 'tag--red' : it.severity === '建议' ? 'tag--blue' : 'tag--gold';
        const actBtn = it.action === 'clean'
          ? `<button class="btn btn--sm btn--primary" onclick="cleanOrphans()">一键清理</button>`
          : `<button class="btn btn--sm btn--primary" onclick="healthGo('${it.goPage}','${it.goId || ''}')">${esc(it.actionLabel || '去处理')}</button>`;
        const extra = it.action === 'clean' ? '' : `<button class="btn btn--sm btn--ghost" onclick="healthSnooze('${it.code}')">稍后</button><button class="btn btn--sm btn--quiet" onclick="healthIgnore('${it.code}')">忽略</button>`;
        const ic = type === 'forgot' ? 'alert' : type === 'fix' ? 'edit' : 'trash';
        return `<article class="feed-item"><span class="feed-ic feed-ic--${type}">${icon(ic, 'ico--sm')}</span>` +
          `<div class="feed-body"><div class="feed-title-row"><span class="tag ${sevTag}">${esc(it.severity)}</span><span class="feed-title">${esc(it.title)}</span></div>` +
          `<p class="feed-desc">${esc(it.desc)}</p><div class="feed-actions">${actBtn}${extra}</div></div></article>`;
      }).join('') + `</div></section>`;
  });
  return html;
}
function healthHighlightsBody(k) {
  if (!k.highlights.length) {
    return `<div class="feed-empty">${icon('sparkles', 'ico--lg')}<b>还没有亮点记录</b><span>定稿一章后，这里会记录你的进步，比如「第 1 章已定稿」「回收了伏笔 X」。</span><button class="btn btn--sm btn--ghost" onclick="go('write')">去写作台</button></div>`;
  }
  const groups = [
    ['chapter', '章节与卷', '定稿、钩子落地、整卷完成', h => /^(final_|hookland_|vol_)/.test(h.code)],
    ['payoff', '伏笔闭环', '埋下的线索被一一回收', h => /^fsdone_/.test(h.code)],
    ['milestone', '字数里程碑', '累计字数迈过新台阶', h => /^ms_/.test(h.code)]
  ];
  let html = `<div class="feed-intro"><span>共 <b>${k.highlights.length}</b> 条亮点</span><span class="hint">只记录有证据的事实，不灌水</span></div>`;
  groups.forEach(([key, label, desc, test]) => {
    const items = k.highlights.filter(test);
    if (!items.length) return;
    html += `<section class="feed-group"><div class="feed-group-head"><h2>${label}<span class="seg-count">${items.length}</span></h2><span class="hint">${desc}</span></div><div class="feed-list">` +
      items.map(h => `<article class="feed-item feed-item--good"><span class="feed-ic feed-ic--good">${icon('check', 'ico--sm')}</span><div class="feed-body"><div class="feed-title-row"><span class="feed-title">${esc(h.text)}</span></div><p class="feed-desc feed-detail">${esc(h.detail)}</p></div></article>`).join('') +
    `</div></section>`;
  });
  return html;
}
function renderHealth() {
  const book = currentBook();
  if (!book) { $('page-health').innerHTML = pageHead('知识体检', '') + `<div class="empty">${icon('pulse', 'ico--lg')}<div>还没有作品</div></div>`; return; }
  const k = computeKnowledge(book);
  const tabs = `<div class="seg-tabs" role="tablist" aria-label="知识体检视图">` +
    `<button class="seg-tab${healthTab === 'issues' ? ' is-active' : ''}" role="tab" aria-selected="${healthTab === 'issues'}" onclick="healthSetTab('issues')">${icon('alert', 'ico--sm')}提醒<span class="seg-count">${k.issues.length}</span></button>` +
    `<button class="seg-tab${healthTab === 'highlights' ? ' is-active' : ''}" role="tab" aria-selected="${healthTab === 'highlights'}" onclick="healthSetTab('highlights')">${icon('sparkles', 'ico--sm')}亮点<span class="seg-count">${k.highlights.length}</span></button>` +
  `</div>`;
  const body = healthTab === 'highlights' ? healthHighlightsBody(k) : healthIssuesBody(book, k);
  $('page-health').innerHTML = pageHead('知识体检', '帮你记住该记住的、看见做得好的、指出该改该删的') + tabs + `<div id="healthBody">${body}</div>`;
  revealActiveSegTab();
}

/* ============================================================
   完结与导出
============================================================ */
function renderFinish() {
  const book = currentBook(); if (!book) return;
  const st = bookStats(book);
  const openFs = book.foreshadow.filter(f => f.status !== 'done');
  const wordsOk = st.words >= Math.ceil((book.contract.totalWords || 0) * 0.8);
  const chaptersOk = st.total > 0 && st.finalCount === st.total;
  const checks = [
    { ok: chaptersOk, label: '全部章节已定稿', detail: st.finalCount + ' / ' + st.total + ' 章', btn: chaptersOk ? '' : '<button class="btn btn--sm btn--ghost" onclick="go(\'write\')">去写</button>' },
    { ok: wordsOk, label: '字数达到目标的 80%', detail: fmt(st.words) + ' / ' + fmt(book.contract.totalWords) + ' 字', btn: '' },
    { ok: openFs.length === 0, label: '没有未收伏笔', detail: openFs.length ? '还有 ' + openFs.length + ' 条未收' : '全部已收', btn: openFs.length ? '<button class="btn btn--sm btn--ghost" onclick="openCardsTab(\'fs\')">去看</button>' : '' },
    { ok: st.draftCount === 0, label: '没有待定稿的草稿', detail: st.draftCount ? st.draftCount + ' 章待定稿' : '无', btn: st.draftCount ? '<button class="btn btn--sm btn--ghost" onclick="go(\'write\')">去定稿</button>' : '' }
  ];
  const allOk = checks.every(c => c.ok);
  const checksHtml = checks.map(c => '<div class="check-item"><span class="check-ic ' + (c.ok ? 'is-ok' : 'is-warn') + '">' + icon(c.ok ? 'check' : 'alert', 'ico--sm') + '</span><div class="check-text"><b>' + c.label + '</b><small>' + c.detail + '</small></div>' + c.btn + '</div>').join('');
  const draftWords = st.all.filter(x => x.ch.status !== 'final' && chapterWords(x.ch) > 0).length;
  const placeholders = st.all.filter(x => (x.ch.content || '').includes('待定') || (x.ch.content || '').includes('TODO')).length;
  const platformChecks = [
    { ok: true, text: '已定稿章节 ' + st.finalCount + ' 章，累计 ' + fmt(st.finalWords) + ' 字' },
    { ok: draftWords === 0, text: draftWords ? '还有 ' + draftWords + ' 章写了正文但没定稿' : '没有未定稿的正文' },
    { ok: placeholders === 0, text: placeholders ? '有 ' + placeholders + ' 章正文里出现「待定 / TODO」占位' : '正文里没有占位词' }
  ];
  $('page-finish').innerHTML = pageHead('完结与导出', '《' + esc(book.title) + '》 · ' + esc(book.status)) +
    (book.status === '已完结' ? '<div class="callout callout--green" style="margin-bottom:16px">本书已标记为完结（' + new Date(book.finishedAt || Date.now()).toLocaleDateString('zh-CN') + '）。可以导出留档。</div>' : '') +
    '<div class="finish-grid">' +
      '<div class="card"><div class="card-title">完结检查 <span class="tag ' + (allOk ? 'tag--green' : 'tag--gold') + ' spacer">' + (allOk ? '全部通过' : '还有未完成项') + '</span></div>' + checksHtml +
        '<div class="action-row">' + (book.status === '已完结' ? '' : '<button class="btn ' + (allOk ? 'btn--soft' : 'btn--danger-line') + '" onclick="clickFinish()">' + (allOk ? '标记为已完结' : '仍要标记完结') + '</button>') + '<button class="btn btn--ghost" onclick="go(\'write\')">回去继续写</button></div></div>' +
      '<div class="card"><div class="card-title">导出与发布前检查</div>' +
        '<p class="hint" style="margin-bottom:12px;line-height:1.7">导出会把整本书带正文输出为文件，可在本地打开或备份迁移。</p>' +
        '<div class="action-row" style="margin-top:0;margin-bottom:14px"><button class="btn btn--primary" onclick="exportBook(\'md\')">导出全书 Markdown</button><button class="btn btn--ghost" onclick="exportBook(\'json\')">导出 JSON 备份</button></div>' +
        platformChecks.map(c => '<div class="check-item"><span class="check-ic ' + (c.ok ? 'is-ok' : 'is-warn') + '">' + icon(c.ok ? 'check' : 'alert', 'ico--sm') + '</span><div class="check-text"><small style="font-size:12.5px;color:var(--text)">' + c.text + '</small></div></div>').join('') +
      '</div>' +
    '</div>';
}
function clickFinish() {
  const book = currentBook(); if (!book) return;
  const st = bookStats(book); const openFs = book.foreshadow.filter(f => f.status !== 'done').length;
  const problems = [];
  if (st.finalCount !== st.total) problems.push('还有 ' + (st.total - st.finalCount) + ' 章没有定稿');
  if (st.words < Math.ceil((book.contract.totalWords || 0) * 0.8)) problems.push('字数还没到目标的 80%');
  if (openFs) problems.push('还有 ' + openFs + ' 条伏笔未收');
  if (st.draftCount) problems.push('还有 ' + st.draftCount + ' 章草稿未定稿');
  if (!problems.length) return markBookFinished();
  openConfirmModal('还有未完成项，仍要标记完结？', problems.join('；') + '。', '仍要完结', markBookFinished);
}
function markBookFinished() {
  const book = currentBook(); if (!book) return;
  book.status = '已完结'; book.finishedAt = Date.now(); book.updatedAt = Date.now();
  saveState(); renderFinish(); updateTopbar(); renderProjectMenu(); toast('《' + book.title + '》已标记为已完结');
}
function downloadFile(filename, text, type) {
  const blob = new Blob([text], { type: type || 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob); const a = document.createElement('a');
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function exportBook(kind) {
  const book = currentBook(); if (!book) return;
  const safeTitle = (book.title || '未命名').replace(/[\\/:*?"<>|]/g, '_');
  if (kind === 'json') { downloadFile(safeTitle + '-备份.json', JSON.stringify(book, null, 2), 'application/json;charset=utf-8'); toast('已导出 JSON 备份'); return; }
  let md = '# ' + book.title + '\n\n' + (book.oneLiner || '') + '\n\n';
  book.outline.forEach(v => { md += '## ' + v.title + '\n\n'; });
  flatten(book).forEach(x => { md += '### 第 ' + x.no + ' 章 ' + (x.ch.title || '') + '\n\n' + ((x.ch.content || '').trim() || '（未写）') + '\n\n'; });
  downloadFile(safeTitle + '.md', md, 'text/markdown;charset=utf-8'); toast('已导出全书 Markdown');
}
function renderGuide() {
  const card = (n, title, body, btns, hint) =>
    `<div class="g-card"><div class="g-num">${n}</div><h3>${title}</h3><p>${body}</p>` +
    (hint ? `<p class="hint">${hint}</p>` : '') +
    `<div class="chips">${btns.map(([label, act]) => `<button class="btn btn--sm btn--ghost" onclick="${act}">${label}</button>`).join('')}</div></div>`;
  $('page-guide').innerHTML = pageHead('使用指南', '这版原型里，每一步操作都会真的改变数据，刷新也不会丢') +
    `<div class="guide-grid">` +
      card(1, '选书或立项',
        '在「小说库」书架上打开已有作品，或点「新建小说」走 2 步立项：先填全书合同，再确认设定、人物与大纲草案。',
        [['去小说库', "go('library')"], ['新建立项', 'newBook()']],
        '建议先用《试写短篇 · 三天写一本》走一遍：只有 3 章。') +
      card(2, '全书页看进度，大纲定章纲',
        '「全书」是作品首页：看进度、继续写下一章、按卷浏览章节目录。「大纲」里逐章填目标、类型、钩子、爽点、伏笔与人物；写作台的任务卡就从这里来。',
        [['打开全书', "go('book')"], ['打开大纲', "go('outline')"]]) +
      card(3, '写作台：沉浸写作与定稿',
        '三栏工作区：左侧章节、中间稿纸、右侧助手。可用编辑器顶部的按钮或 ⌘B 收起章节栏，也可以收起助手面板、进入专注。写完后「提交审校」检查问题，再「定稿」自动回写故事卡片与 AI 底账。',
        [['打开写作台', "go('write')"]]) +
      card(4, '故事卡片日常维护，知识库兜底，体检提醒与导出',
        '「故事卡片」是日常主入口：人物、设定、伏笔、剧情按卡片墙展示，点开就能改。「笔记」是独立收件箱，可让 AI 梳理，或提取成新卡片。「知识库」是 AI 的底账：每章定稿后自动维护，一般不用手动管，需要时可修正。「知识体检」汇总提醒与亮点；「完结与导出」做最后检查并导出。',
        [['故事卡片', "go('cards')"], ['笔记', "go('notes')"], ['知识库', "go('archive')"], ['知识体检', "go('health')"]]) +
    `</div>` +
    `<section class="card guide-arch"><div class="card-title">五组侧栏：故事档案 vs AI 后台</div>` +
      `<p>侧栏分五组：<b>写作</b>（小说库 / 全书 / 写作台 / 大纲）· <b>故事档案</b>（人物卡 / 设定卡 / 伏笔卡 / 剧情卡 / 笔记）· <b>助手</b>（知识体检）· <b>AI 后台</b>（知识库 / 技能库 / 回写记录 / 模型与规则 / AI 任务，默认折叠，可在侧栏底部开启「高级模式」）· <b>收尾</b>（完结与导出）。</p>` +
      `<p>故事档案的卡片面向作者日常使用，点开就能改。AI 后台面向 AI：<b>知识库</b>是这部作品的事实底账（按作品隔离，一般由 AI 维护）；<b>技能库</b>是跨作品通用的写作方法论（技能不是 prompt，而是带步骤、诊断信号与反馈模板的方法包）；<b>回写记录</b>记录每次定稿后 AI 改了什么，可追溯、可回滚；<b>模型与规则</b>管理模型档位、硬规则与生成偏好；<b>AI 任务</b>记录每一次 AI 协助的会话，像 Claude 的 session 一样，任务在服务端执行、离线也可继续。</p>` +
    `</section>` +
    `<div class="callout" style="margin-top:16px">数据保存在当前浏览器的 localStorage 里，刷新不会丢。左下角「皮肤」可随时切换极简白 / 纸墨 / 夜写（也可按 ⌘K 搜「皮肤」）。想重新开始可以 <button class="btn btn--sm btn--ghost" onclick="resetDemo()">重置原型数据</button></div>`;
}

/* ============================================================
   通用弹层 / Toast / 命令面板 / 引导
============================================================ */
function isFocusableVisible(el) {
  if (!el || el.disabled || el.hidden || el.getAttribute('aria-hidden') === 'true') return false;
  if (el.closest('[inert]')) return false;
  const r = el.getBoundingClientRect();
  if (r.width <= 0 || r.height <= 0) return false;
  const cs = getComputedStyle(el);
  if (cs.visibility === 'hidden' || cs.display === 'none') return false;
  return true;
}
function getFocusableIn(panel) {
  if (!panel) return [];
  return Array.from(panel.querySelectorAll(FOCUSABLE_SEL)).filter(isFocusableVisible);
}
function activeOverlayPanel() {
  const pal = $('paletteBackdrop');
  if (pal && pal.classList.contains('is-open')) return pal.querySelector('.palette');
  const mb = $('modalBackdrop');
  if (mb && mb.classList.contains('is-open')) return $('modalBox');
  const sb = $('sheetBackdrop');
  if (sb && sb.classList.contains('is-open')) return $('sheetBox');
  const dr = $('drawer');
  if (dr && dr.classList.contains('is-open')) return dr;
  const side = $('side');
  if (side && side.classList.contains('is-open') && isOverlayViewport()) return side;
  return null;
}
function isAnyOverlayOpen() {
  return !!((($('paletteBackdrop') && $('paletteBackdrop').classList.contains('is-open')) ||
    ($('modalBackdrop') && $('modalBackdrop').classList.contains('is-open')) ||
    ($('sheetBackdrop') && $('sheetBackdrop').classList.contains('is-open')) ||
    ($('drawer') && $('drawer').classList.contains('is-open'))));
}
function syncAppInert() {
  const app = $('app'); if (!app) return;
  const on = isAnyOverlayOpen();
  if (on) { app.setAttribute('inert', ''); app.setAttribute('aria-hidden', 'true'); }
  else { app.removeAttribute('inert'); app.removeAttribute('aria-hidden'); }
}
function prepareDialog(box, titleId) {
  if (!box) return;
  const h = box.querySelector('h2, h3');
  if (h) {
    if (!h.id) h.id = titleId;
    box.setAttribute('aria-labelledby', h.id);
    box.removeAttribute('aria-label');
  } else if (!box.getAttribute('aria-label')) {
    box.setAttribute('aria-label', '对话框');
  }
  box.setAttribute('aria-modal', 'true');
  if (!box.hasAttribute('tabindex')) box.setAttribute('tabindex', '-1');
}
function focusIntoPanel(panel, preferred) {
  if (!panel) return;
  let target = null;
  if (preferred) target = typeof preferred === 'string' ? panel.querySelector(preferred) : preferred;
  if (!target || !isFocusableVisible(target)) {
    const list = getFocusableIn(panel);
    target = list[0] || panel;
  }
  if (target === panel && !panel.hasAttribute('tabindex')) panel.setAttribute('tabindex', '-1');
  try { target.focus({ preventScroll: true }); } catch (e) {}
}
function restoreOverlayFocus(key) {
  let t = overlayTriggers[key]; overlayTriggers[key] = null;
  if (!t || !document.contains(t) || typeof t.focus !== 'function') {
    if (key === 'sheet' || key === 'modal') {
      t = [$('wrNextBtn'), $('wrFinalBtn'), $('editorTA')].find(el => el && !el.hidden && !el.disabled && el.offsetParent !== null) || null;
    }
  }
  if (!t || !document.contains(t) || typeof t.focus !== 'function') return;
  setTimeout(() => {
    try {
      const ok = document.contains(t) && !t.disabled && !t.closest('[inert]') && t.offsetParent !== null;
      if (ok) t.focus({ preventScroll: true });
    } catch (e) {}
  }, 0);
}
function trapTab(e) {
  const panel = activeOverlayPanel(); if (!panel) return;
  const list = getFocusableIn(panel);
  if (!list.length) {
    e.preventDefault();
    if (!panel.hasAttribute('tabindex')) panel.setAttribute('tabindex', '-1');
    try { panel.focus({ preventScroll: true }); } catch (err) {}
    return;
  }
  const first = list[0], last = list[list.length - 1];
  const active = document.activeElement;
  if (!panel.contains(active)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); return; }
  if (e.shiftKey && active === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
}
function hideToast() {
  clearTimeout(toastTimer); toastTimer = null;
  const t = $('toast'); if (t) t.classList.remove('is-show');
  const a = $('toastAct'); if (a) { a.hidden = true; a.textContent = ''; }
  toastActionCb = null;
}
function openModal(html, cls) {
  hideToast();
  const bd = $('modalBackdrop'); const wasOpen = bd.classList.contains('is-open');
  if (!wasOpen) overlayTriggers.modal = (document.activeElement && document.activeElement !== document.body) ? document.activeElement : null;
  const box = $('modalBox'); box.className = 'modal' + (cls ? ' modal--' + cls : ''); box.innerHTML = html;
  prepareDialog(box, 'modalTitle');
  bd.classList.add('is-open'); bd.setAttribute('aria-hidden', 'false');
  syncAppInert();
  focusIntoPanel(box);
}
function closeModal() {
  const bd = $('modalBackdrop'); if (!bd) return;
  const wasOpen = bd.classList.contains('is-open');
  bd.classList.remove('is-open'); bd.setAttribute('aria-hidden', 'true');
  pendingPrompt = null; pendingConfirm = null;
  syncAppInert();
  if (wasOpen) restoreOverlayFocus('modal');
}
function openDrawer(kind, title, html) {
  hideToast();
  drawerCtx = null;
  const d = $('drawer'); if (!d) return;
  const wasOpen = d.classList.contains('is-open');
  if (!wasOpen) overlayTriggers.drawer = (document.activeElement && document.activeElement !== document.body) ? document.activeElement : null;
  $('drawerKind').textContent = kind; $('drawerTitle').textContent = title; $('drawerBody').innerHTML = html;
  prepareDialog(d, 'drawerTitle');
  d.removeAttribute('inert'); d.setAttribute('aria-hidden', 'false');
  $('drawerBackdrop').classList.add('is-open'); d.classList.add('is-open');
  syncAppInert(); $('drawerBody').scrollTop = 0;
  focusIntoPanel(d);
}
function closeDrawer() {
  const d = $('drawer'); if (!d) return;
  drawerCtx = null;
  const wasOpen = d.classList.contains('is-open');
  const bd = $('drawerBackdrop'); if (bd) bd.classList.remove('is-open');
  d.classList.remove('is-open'); d.setAttribute('aria-hidden', 'true'); d.setAttribute('inert', '');
  syncAppInert();
  if (wasOpen) restoreOverlayFocus('drawer');
}
function backdropClose(e) { if (e.target.id === 'modalBackdrop') closeModal(); }
function openInputModal(title, placeholder, value, onOk) {
  pendingConfirm = null;
  openModal('<div class="modal-head"><h3>' + esc(title) + '</h3><button class="x-btn" onclick="closeModal()" aria-label="关闭">×</button></div>' +
    '<div class="modal-body"><input class="input" id="promptInput" aria-label="' + esc(title) + '" placeholder="' + esc(placeholder || '') + '" value="' + esc(value || '') + '" onkeydown="if(event.key===\'Enter\')submitPrompt()"></div>' +
    '<div class="modal-foot"><button class="btn btn--ghost" onclick="closeModal()">取消</button><button class="btn btn--primary" onclick="submitPrompt()">确定</button></div>');
  pendingPrompt = onOk;
  const pi = $('promptInput'); if (pi) { try { pi.focus({ preventScroll: true }); pi.select(); } catch (e) {} }
}
function submitPrompt() {
  const el = $('promptInput'); const v = el ? el.value.trim() : ''; if (!v) return;
  const cb = pendingPrompt; pendingPrompt = null; closeModal(); if (cb) cb(v);
}
function openConfirmModal(title, desc, okText, onOk) {
  pendingPrompt = null;
  openModal('<div class="modal-head"><h3>' + esc(title) + '</h3><button class="x-btn" onclick="closeModal()" aria-label="关闭">×</button></div>' +
    '<div class="modal-body"><p class="modal-desc">' + esc(desc || '') + '</p></div>' +
    '<div class="modal-foot"><button class="btn btn--ghost" onclick="closeModal()">取消</button><button class="btn btn--primary" onclick="confirmOk()">' + esc(okText || '确定') + '</button></div>');
  pendingConfirm = onOk;
}
function confirmOk() { const cb = pendingConfirm; pendingConfirm = null; closeModal(); if (cb) cb(); }
function openSheet(html, triggerEl) {
  hideToast();
  const sb = $('sheetBackdrop'); const wasOpen = sb.classList.contains('is-open');
  if (!wasOpen) overlayTriggers.sheet = triggerEl || ((document.activeElement && document.activeElement !== document.body) ? document.activeElement : null);
  const box = $('sheetBox'); box.innerHTML = html; prepareDialog(box, 'sheetTitle');
  sb.classList.add('is-open'); syncAppInert();
  focusIntoPanel(box);
}
function closeSheet() {
  const sb = $('sheetBackdrop'); if (!sb) return;
  const wasOpen = sb.classList.contains('is-open');
  sb.classList.remove('is-open'); syncAppInert();
  if (wasOpen) restoreOverlayFocus('sheet');
}
function toast(msg) {
  clearTimeout(toastTimer); toastTimer = null;
  const a = $('toastAct');
  if (a) { a.hidden = true; a.textContent = ''; }
  toastActionCb = null;
  $('toastMsg').textContent = msg;
  $('toast').classList.add('is-show');
  toastTimer = setTimeout(hideToast, 2200);
}
function toastAction(msg, label, fn) {
  clearTimeout(toastTimer); toastTimer = null;
  $('toastMsg').textContent = msg;
  const a = $('toastAct'); a.textContent = label; a.hidden = false; toastActionCb = fn;
  $('toast').classList.add('is-show');
  setTimeout(() => {
    const act = $('toastAct'), t = $('toast');
    if (!act || act.hidden || !t || !t.classList.contains('is-show')) return;
    const ae = document.activeElement;
    if (!ae || ae === document.body || ae === document.documentElement) { try { act.focus({ preventScroll: true }); } catch (e) {} }
  }, 40);
}
function runToastAction() {
  const cb = toastActionCb; hideToast(); if (cb) cb();
}

function paletteActions() {
  const list = [
    { label: '小说库', group: '页面', ic: 'library', run: () => { closePalette(); go('library'); } },
    { label: '全书（当前作品）', group: '页面', ic: 'bookOpen', run: () => { closePalette(); go('book'); } },
    { label: '写作台', group: '页面', ic: 'pen', run: () => { closePalette(); go('write'); } },
    { label: '大纲', group: '页面', ic: 'list', run: () => { closePalette(); go('outline'); } },
    { label: '故事卡片 · 全部', group: '故事档案', ic: 'layers', run: () => { closePalette(); openCardsTab('all'); } },
    { label: '人物卡', group: '故事档案', ic: 'users', run: () => { closePalette(); openCardsTab('chars'); } },
    { label: '设定卡', group: '故事档案', ic: 'cube', run: () => { closePalette(); openCardsTab('settings'); } },
    { label: '伏笔卡', group: '故事档案', ic: 'bookmark', run: () => { closePalette(); openCardsTab('fs'); } },
    { label: '剧情卡', group: '故事档案', ic: 'list', run: () => { closePalette(); openCardsTab('plot'); } },
    { label: '笔记（收件箱）', group: '故事档案', ic: 'notes', run: () => { closePalette(); go('notes'); } },
    { label: '知识体检（提醒 / 亮点）', group: '助手', ic: 'pulse', run: () => { closePalette(); go('health'); } }
  ];
  if (advMode) {
    list.push(
      { label: '知识库（AI 底账）', group: 'AI 后台', ic: 'archive', run: () => { closePalette(); go('archive'); } },
      { label: '技能库', group: 'AI 后台', ic: 'sparkles', run: () => { closePalette(); go('skills'); } },
      { label: '回写记录', group: 'AI 后台', ic: 'layers', run: () => { closePalette(); go('writebacks'); } },
      { label: '模型与规则', group: 'AI 后台', ic: 'command', run: () => { closePalette(); go('aiRules'); } },
      { label: 'AI 任务', group: 'AI 后台', ic: 'wand', run: () => { closePalette(); go('tasks'); } },
      { label: '关闭高级模式（收起 AI 后台）', group: 'AI 后台', ic: 'command', run: () => { closePalette(); toggleAdvMode(false); } }
    );
  } else {
    list.push({ label: '开启高级模式（显示 AI 后台）', group: 'AI 后台', ic: 'command', run: () => { closePalette(); toggleAdvMode(true); } });
  }
  list.push(
    { label: '完结与导出', group: '页面', ic: 'checkCircle', run: () => { closePalette(); go('finish'); } },
    { label: '使用指南', group: '页面', ic: 'helpCircle', run: () => { closePalette(); go('guide'); } },
    { label: '新建立项', group: '页面', ic: 'sparkles', run: () => { closePalette(); newBook(); } },
    { label: '一键写当前章', group: '写作', ic: 'wand', run: () => { closePalette(); go('write'); setTimeout(() => openAiSheet('whole'), 60); } },
    { label: 'AI 润色当前章', group: '写作', ic: 'wand', run: () => { closePalette(); go('write'); setTimeout(openPolishModal, 60); } },
    { label: '收起 / 展开章节列表（⌘B）', group: '写作', ic: 'list', run: () => { closePalette(); if (currentPage !== 'write') go('write'); toggleWritePane('left'); } },
    { label: '收起 / 展开助手面板', group: '写作', ic: 'notes', run: () => { closePalette(); if (currentPage !== 'write') go('write'); toggleWritePane('right'); } },
    { label: '专注模式（隐藏侧栏与两栏）', group: '写作', ic: 'pen', run: () => { closePalette(); if (currentPage !== 'write') go('write'); toggleFocus(); } },
    { label: '皮肤：极简白（Quiet Light）', group: '皮肤', ic: 'sun', run: () => { closePalette(); setSkin('quiet'); } },
    { label: '皮肤：纸墨（Ink & Paper）', group: '皮肤', ic: 'bookOpen', run: () => { closePalette(); setSkin('ink'); } },
    { label: '皮肤：夜写（Night Studio）', group: '皮肤', ic: 'moon', run: () => { closePalette(); setSkin('night'); } },
    { label: '重置原型数据', group: '其他', ic: 'trash', run: () => { closePalette(); resetDemo(); } }
  );
  return list;
}

function openPalette() {
  hideToast();
  const bd = $('paletteBackdrop'); const wasOpen = bd.classList.contains('is-open');
  if (!wasOpen) overlayTriggers.palette = (document.activeElement && document.activeElement !== document.body) ? document.activeElement : null;
  $('paletteInput').value = ''; paletteIdx = 0; bd.classList.add('is-open'); renderPalette();
  syncAppInert();
  try { $('paletteInput').focus({ preventScroll: true }); } catch (e) {}
  setTimeout(() => { const pi = $('paletteInput'); if (pi && document.activeElement !== pi) { try { pi.focus({ preventScroll: true }); } catch (e) {} } }, 30);
}
function closePalette() {
  const bd = $('paletteBackdrop'); if (!bd) return;
  const wasOpen = bd.classList.contains('is-open');
  bd.classList.remove('is-open'); syncAppInert();
  if (wasOpen) restoreOverlayFocus('palette');
}
function filteredPalette() {
  const q = ($('paletteInput').value || '').trim().toLowerCase();
  return paletteActions().filter(a => !q || a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q));
}
function renderPalette() {
  const list = filteredPalette(); if (paletteIdx >= list.length) paletteIdx = Math.max(0, list.length - 1);
  const all = paletteActions();
  $('paletteList').innerHTML = list.length ? list.map((a, i) =>
    `<button type="button" class="palette-item${i === paletteIdx ? ' is-active' : ''}" role="option" aria-selected="${i === paletteIdx}" onclick="runPaletteItem(${all.indexOf(a)})">` +
    `${icon(a.ic, 'ico--sm')}<span>${esc(a.label)}</span><span class="pi-group">${esc(a.group)}</span></button>`
  ).join('') : `<div class="palette-empty">没有匹配的操作</div>`;
  const act = document.querySelector('.palette-item.is-active');
  if (act && act.scrollIntoView) act.scrollIntoView({ block: 'nearest' });
}
function runPaletteItem(idx) { const a = paletteActions()[idx]; if (a) a.run(); }
function paletteKey(e) {
  if (e.key === 'Escape') { closePalette(); return; }
  const list = filteredPalette(); if (!list.length) return;
  if (e.key === 'ArrowDown') { e.preventDefault(); paletteIdx = Math.min(list.length - 1, paletteIdx + 1); renderPalette(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); paletteIdx = Math.max(0, paletteIdx - 1); renderPalette(); }
  if (e.key === 'Enter' && list.length) { e.preventDefault(); const a = list[paletteIdx]; if (a) a.run(); }
}
function maybeShowOnboarding() {
  let seen = false; try { seen = localStorage.getItem(ONBOARD_KEY) === '1'; } catch (e) {}
  if (seen) return;
  onboardingOpen = true; const c = $('coachCard'); if (c) c.hidden = false;
}
function closeOnboarding() {
  onboardingOpen = false; const c = $('coachCard'); if (c) c.hidden = true;
  try { localStorage.setItem(ONBOARD_KEY, '1'); } catch (e) {}
}
function resetDemo() {
  openConfirmModal('重置原型数据？', '会清空本机保存的所有作品和进度，恢复成初始的三本示例书。', '重置', () => {
    try { localStorage.removeItem(STORAGE_KEY); localStorage.removeItem(ONBOARD_KEY); } catch (e) {}
    location.reload();
  });
}

/* ============================================================
   AI 后台：高级模式 · 技能库 · 回写记录 · 模型与规则 · AI 任务
============================================================ */
const SKILLS = [
  {
    id: 'prose-everyday-four-steps', name: '日常小事写成散文 · 四步法', category: '文笔', version: 'v1.0', status: 'active',
    goal: '把一件日常小事写出余味：先给画面，再放慢细节，中途轻轻岔开，最后停在不说破的地方。',
    agents: ['Writer', 'Stylist', 'Editor', 'Coach'],
    fit: ['散文、日常过渡段、氛围描写、感情戏里的静景。'],
    unfit: ['章末钩子、爽点兑现这类驱动型段落（改用「章末钩子」「爽点 / 兑现」技能）。'],
    steps: [
      { name: '定格画面开头——只呈现，不解释，不抒情感慨', principle: '读者先看见，才愿意跟着感受；开头先解释会替读者下结论。', signals: '开头 1–2 句出现解释 / 总结 / 抒情（「那是一个……」「我一直记得……」「我不禁……」「真是……」）；用美好、难忘、温暖、伤感等抽象判断词代替画面。', fix: '删掉解释，直接给一个可见、可听的画面、动作或物件，让情绪自己出来。', template: '「开头这句在解释 / 感慨（第 1 步）。试试直接给画面：……（只改这一句）。」' },
      { name: '慢镜头放大细节——调动五感，多用名词、动词', principle: '镜头推近，读者才进入场景；名词和动词比形容词更能让人「看到」。', signals: '形容词 / 副词密度偏高（很、非常、特别 + 抽象形容词）；五感单一（只有视觉）；动词笼统（走、看、拿、说）。', fix: '把「很 + 形容词」换成具体名词或动词；一个动作拆成 2–3 个慢动作；补上至少两种非视觉感官。', template: '「『很安静』是抽象判断（第 2 步）。可以落到一个声音 / 触感上：……。」' },
      { name: '岔开一笔——插入记忆、对比或追问，不要发散太远', principle: '一笔联想让小事有纵深；岔太远就散了。', signals: '场景写完就停，没有记忆 / 对比 / 追问（平铺到底）；联想 3 句以上还没回到当前画面（跑题）。', fix: '用 1–3 句插一个相似记忆、对比或追问；结尾用同一个物件把镜头拉回眼前的动作。', template: '「第 3 段之后可以岔开一笔（第 3 步），但别超过三句；然后用同一个物件把镜头拉回来。」' },
      { name: '留白收尾——收在不说破的地方，不直接总结道理', principle: '结论让读者自己下，余味才留得住。', signals: '结尾出现点题 / 讲道理（「我明白了」「这就是……」「那一刻我才知道」「人生……」）；最后一句是总结句而不是画面 / 动作 / 对话。', fix: '删掉最后一句道理，停在动作、物件、环境或没说完的话上。', template: '「最后一句把道理说破了（第 4 步）。删掉它，停在上一句的物件 / 动作上试试。」' }
    ],
    bad: '那是一个让我难忘的早晨，我望着母亲忙碌的背影，心里非常感动。我明白了母爱的伟大。',
    good: '清早的雾还没散。灶间的门半开着，母亲把两个鸡蛋塞进我书包的侧袋，蛋壳上还沾着一点灶灰。我摸了摸，还是热的。',
    goodNote: '删掉开头解释（第 1 步）；换成「鸡蛋 / 灶灰 / 摸 / 还是热的」名词动词与触觉（第 2 步）；删掉结尾的道理（第 4 步）。',
    constraints: ['只在日常 / 氛围段落启用：开头两句不做解释；以名词、动词为主，至少两种感官；不写「我明白了」式结尾；篇幅克制（80–200 字）。'],
    source: '02-功能与写作流程 / 07-写作指导技能库.md · 第 2 节'
  },
  {
    id: 'chapter-hook', name: '章末钩子', category: '结构', version: 'v1.0', status: 'active',
    goal: '结尾留下让读者想翻下一章的悬念，而不是把话说满。',
    agents: ['Writer', 'Editor', 'Coach'],
    fit: ['章节最后 1–3 段、卷末收束段。'],
    unfit: ['已经计划好下一章开篇直承的过渡段（避免重复留钩）。'],
    steps: [
      { name: '找未解决的问题', principle: '钩子来自「还差一点」：一个没答的问题、一个刚出现的新信息，或一个反常动作。', signals: '章末把所有问题都解决了、没有新问题；最后一句是总结或感慨。', fix: '把本章的目标 / 钩子拿出来对照正文，确认至少留一个未解决的问题；优先用大纲里的章末钩子。', template: '「这一章结尾把冲突收完了（悬念不足）。试试停在：……（只改最后一段）。」' },
      { name: '用画面 / 动作 / 对话落地', principle: '悬念要落在具体画面上，读者才会自己追问「然后呢」。', signals: '结尾用「他决定明天去查清楚」这类解释句交代下一步。', fix: '改成一个动作、一句没说完的话或一个异常物件；不要解释它意味着什么。', template: '「最后一句在替读者解释。可以改成一个人物动作或一句对话：……。」' },
      { name: '核对与下一章的衔接', principle: '钩子要能自然接到下一章目标，不然像硬加的噱头。', signals: '钩子与下一章章纲无关；引入大纲外的新角色或新事件。', fix: '优先回收本章伏笔或指向下一章目标；不制造与大纲无关的新钩子。', template: '「这个钩子与下一章目标无关，建议换成：……。」' }
    ],
    bad: '他决定明天去查清楚，然后回家睡觉了。',
    good: '他把那张纸折好塞进袖口。门外，有人轻轻敲了三下。',
    goodNote: '用「敲了三下」留下谁在门外的悬念，不用解释。',
    constraints: ['不制造与大纲无关的新钩子；章末钩子优先与下一章目标衔接；一次只指出一个问题，不替作者改写整段。'],
    source: '03-文笔与吸引力.md · 第 1 项'
  },
  {
    id: 'payoff-catharsis', name: '爽点 / 兑现', category: '结构', version: 'v1.0', status: 'active',
    goal: '让爽点兑现落在动作和结果上，而不是空喊「厉害」。',
    agents: ['Writer', 'Editor'],
    fit: ['冲突 / 升级 / 高潮章的情绪释放点、反转揭晓。'],
    unfit: ['铺垫章、过渡章（不要为了爽点硬塞爆发）。'],
    steps: [
      { name: '确认兑现的是什么', principle: '爽点来自前文承诺的回收：被压制的反击、被质疑的证明、伏笔的答案。', signals: '读者看不出这一章兑现了哪条承诺；爆发与前面的铺垫无关。', fix: '找到对应的大纲「爽点 / 兑现」，让角色用本章已建立的能力或信息赢一次。', template: '「这个爆点没有对应前文的承诺（爽点落空）。可以回收：……。」' },
      { name: '写清动作与结果', principle: '动作越具体、结果越可见，情绪释放越强。', signals: '只用「他太厉害了」「全场震惊」等抽象反应；没有对方的具体反应。', fix: '把关键动作拆成 2–3 个镜头，补一个旁观者的具体反应（动作 / 表情 / 一句话）。', template: '「这里在直接宣告结果。可以落到一个具体动作 + 旁观者反应：……。」' },
      { name: '控制节奏与间隔', principle: '爽点需要前后留白：前置压一下，后面停一拍。', signals: '爆发前没有压力；爆发后立刻切走或连续堆叠同类爽点。', fix: '爆发前压 1 句，爆发后留 1 句静场；同级爽点之间至少隔 2–3 章。', template: '「爆发来得太顺了。前面压一句、后面停一拍，试试：……。」' }
    ],
    bad: '他使出了最强一击，全场都震惊了，大家都觉得他太厉害了。',
    good: '他抬手，认证石上的九道纹路同时亮起。台下一片死寂，随后有人手里的名册“啪”地掉在地上。',
    goodNote: '把「厉害」拆成纹路亮起与名册落地的具体反应。',
    constraints: ['不新增大纲外的能力或外挂；每次反馈只改一个局部；不替作者写完整场戏。'],
    source: '03-文笔与吸引力.md · 第 2 项'
  },
  {
    id: 'show-not-tell', name: '展示而非告知', category: '文笔', version: 'v1.0', status: 'active',
    goal: '把情绪与判断写成可看见的动作、细节或对话，让读者自己感受到。',
    agents: ['Writer', 'Stylist', 'Editor'],
    fit: ['情绪、性格、关系变化的描写；告知句较多的草稿。'],
    unfit: ['必要的过渡交代（一句话带过的行程、时间跳过）。'],
    steps: [
      { name: '标出告知句', principle: '先找到直接说出情绪 / 判断的句子，才能替换它。', signals: '「心里很紧张」「非常生气」「他很难过」「她很善良」等「程度词 + 情绪 / 性格判断」。', fix: '用「情绪 / 判断词」做一次检索，一次只圈一句；不整段改写。', template: '「『心里很紧张』直接把情绪说出来了（告知句）。可以改成动作：……。」' },
      { name: '选一个身体动作或细节', principle: '身体反应与物件细节比情绪词更可信。', signals: '替换后仍是抽象动作（「看起来很紧张」）；动作与角色设定不符。', fix: '从手、呼吸、视线、声音、物件中选一个最贴合角色的反应；考虑人物设定（如顾衡始终克制）。', template: '「可以落到手上的动作 / 呼吸上：……（符合他克制的性格）。」' },
      { name: '删掉解释，留白给读者', principle: '动作已经足够，再解释就削弱了力量。', signals: '动作后面又跟一句「显然他很紧张」；同一个情绪重复描写两次。', fix: '删掉后面的解释句；只保留动作与一个细节。', template: '「动作后不用再解释情绪，删掉『显然……』这一句试试。」' }
    ],
    bad: '他心里很紧张，脸上却什么都没露出来。',
    good: '他把认证石握得更紧，指节压得发白，脸上却没什么表情。',
    goodNote: '用「握紧 / 指节发白」替换「很紧张」，保留「脸上没表情」的反差。',
    constraints: ['一次最多改 1–2 句；替换动作必须符合人物设定；与硬规则冲突时硬规则优先。'],
    source: '03-文笔与吸引力.md · 第 4 项'
  },
  {
    id: 'dialogue-density', name: '对话信息密度', category: '文笔', version: 'v1.0', status: 'active',
    goal: '让每句对话都推进冲突、透露性格或给出信息，删掉寒暄水分。',
    agents: ['Writer', 'Stylist', 'Editor'],
    fit: ['对话密集的场景、谈判 / 对峙 / 关系戏。'],
    unfit: ['刻意表现日常尴尬或冷场的场景（冷场本身是目的时）。'],
    steps: [
      { name: '问每句对话带回了什么', principle: '有效对话至少完成一项：推进冲突、透露性格、给出信息。', signals: '连续 2 句以上只是「嗯」「好的」「你来了」「坐吧」；删掉后剧情完全不变。', fix: '删除纯寒暄，或用一句带信息的寒暄替代（例如用称呼、试探、拒绝来表态度）。', template: '「这两句寒暄删掉后剧情不变（信息密度低）。可以合并成：……。」' },
      { name: '让潜台词承担冲突', principle: '人物嘴上说的和真正想说的有差距，对话才有张力。', signals: '角色直接把目的和盘托出，没有试探；所有人都同意对方。', fix: '把直白信息改成试探 / 回避 / 反问；让一方不直接回答，用动作或另一个问题回应。', template: '「这里把目的说太直了。可以改成试探：……。」' },
      { name: '拉开人物声音', principle: '不同人物的用词、句长和口癖要可区分。', signals: '遮掉说话人名字后分不清是谁在说；所有人都说完整长句。', fix: '给其中一人换短句 / 口头禅 / 特定称呼；用动作代替一部分「他说」。', template: '「遮住名字分不清是谁。可以让这句带一点……的口癖：……。」' }
    ],
    bad: '“你来了。”“嗯，我来了。”“坐吧。”“好，我坐。”',
    good: '“你迟到了半炷香。”顾衡没抬头，“碑录那边，查到什么了？”',
    goodNote: '把寒暄换成带信息与试探的对话，同时透露顾衡的克制与目的。',
    constraints: ['不改变大纲中的对话结果；不替作者添加新角色；反馈一次最多 3 条。'],
    source: '03-文笔与吸引力.md · 第 5 项'
  },
  {
    id: 'stuck-coach', name: '卡文急救方向', category: '教练', version: 'v1.0', status: 'active',
    goal: '在卡住的位置给出 2–3 个可选的下一步，而不是替作者写完。',
    agents: ['Coach'],
    fit: ['本章写不下去、不知道下一段写什么；大纲目标空泛时。'],
    unfit: ['作者明确要求整章草稿（走「一键写」深度档）。'],
    steps: [
      { name: '定位当前节点', principle: '先确认主角此刻在哪、想要什么、被什么挡住。', signals: '正文停在原地打转；连续两段都在解释心理而没有行动。', fix: '用一句话复述当前节点：主角 + 目标 + 阻碍；从本章任务卡里找目标与钩子。', template: '「现在卡在应用写：主角想……，但……挡住了。可以先选一个动作往下走。」' },
      { name: '给三个方向而不是一个答案', principle: '选择权在作者手里，方向只需要打开可能性。', signals: '只给一个「应该这样写」；直接生成大段正文。', fix: '从「动作 / 对话 / 新信息」各给一个方向，每个不超过两句，标注它推进什么。', template: '「可以试三个方向：① 主角先做一个小动作……；② 让某人先开口……；③ 抛出一条新信息……」' },
      { name: '帮作者选第一个落笔点', principle: '降低动笔门槛，比讲道理有用。', signals: '只给建议不说第一句怎么写；作者仍不知从哪开始。', fix: '为作者选中的一个方向补一句可改的开头，明确「这不是定稿」。', template: '「选①的话，第一句可以先写：……（先写着，不好再删）。」' }
    ],
    bad: '（作者卡住时）直接替他写完整章三千字。',
    good: '“先别想让谁赢。让顾衡先问一句：‘碑录那边，查到什么了？’——他先开口，你就知道苏木该怎么接了。”',
    goodNote: '给方向与第一句落笔点，不越权替作者写完。',
    constraints: ['一次最多 3 个方向；每个方向不超过两句；明确标注「可选 / 可改」，不自动改正文。'],
    source: '辅助功能 / 卡文引导（P1）'
  },
  {
    id: 'consistency-check', name: '设定一致性审校', category: '审校', version: 'v1.0', status: 'active',
    goal: '检查正文与设定、伏笔、大纲和硬规则之间的硬伤与偏离。',
    agents: ['Editor'],
    fit: ['提交审校、定稿前检查；涉及世界观规则、人物能力、伏笔回收的章节。'],
    unfit: ['纯文笔润色（走「展示而非告知」「对话信息密度」）。'],
    steps: [
      { name: '比对设定与硬规则', principle: '硬伤优先：与硬规则 / 设定冲突时硬规则永远优先。', signals: '正文出现与设定矛盾的数值 / 名称（如「三纹」与「九纹」）；出现现代科技名词或 OOC 行为。', fix: '定位到具体句子与设定卡 / 硬规则条目，只报硬伤与警告，不改写。', template: '「第 N 段写『三纹』，与设定《觉醒石》的『九纹混沌色』冲突（硬伤）。依据：设定卡 gx-s2。」' },
      { name: '核对本章伏笔与钩子', principle: '章纲里的伏笔 / 钩子是否真的落到了正文，是可验证的事实。', signals: '章纲计划埋伏笔但正文没出现；章末钩子未落地；计划回收的伏笔没有回收。', fix: '列出章纲条目与正文证据；缺失项提示「去写 / 去改」，不直接补写。', template: '「章纲计划埋『台下的灰袍人』，正文还没出现（提醒）。依据：第 3 章章纲。」' },
      { name: '检查占位词与告知句', principle: '占位词是硬伤；告知句是建议，两者不同级别。', signals: '正文出现「待定」「TODO」；出现「心里很紧张」类告知句。', fix: '占位词标『硬伤』并给出去改入口；告知句标『建议』并附一条具体改法。', template: '「『心里很紧张』是告知句（建议）。可改为动作：……。」' },
      { name: '输出带证据的反馈', principle: '只给带证据的反馈，一次最多 3 条，不越过作者自动改稿。', signals: '一次列出十几条；没有引用原文或依据；直接替换正文。', fix: '按硬伤 → 警告 → 提醒 → 建议排序，取前 3 条，每条附证据与出处。', template: '「先处理这 3 条（硬伤 1、提醒 2）：……；其余可在审校列表查看。」' }
    ],
    bad: '“这章有点问题，很多地方和设定对不上，建议大改。”',
    good: '“第 3 段写『三纹』，与设定《觉醒石》的『九纹混沌色』冲突（硬伤）。依据：设定卡 gx-s2；改法：把『三纹』改回『九纹』。”',
    goodNote: '带原文、级别、依据与最小改法，一次只报关键 3 条。',
    constraints: ['硬规则 / 人物设定冲突时硬规则优先；一次最多 3 条；只给带证据的反馈；不自动改稿。'],
    source: '05-人机边界与模式.md · 审校规则'
  },
  {
    id: 'foreshadow-plant-payoff', name: '伏笔埋与收', category: '结构', version: 'v0.9', status: 'planned',
    goal: '让伏笔埋得自然、收得有回响。',
    agents: ['Planner', 'Writer'],
    fit: ['埋设章与回收章的结构检查。'],
    unfit: ['尚未写到该伏笔的章节。'],
    steps: [
      { name: '埋设要藏在动作 / 细节里', principle: '第一次出现越自然，回收时越有回响。', signals: '伏笔第一次出现就被角色专门解释；旁白直接强调「这很重要」。', fix: '把伏笔藏进动作、物件或一句随口的话，不提前解释。', template: '「这条伏笔第一次出现就解释了（太直）。可以藏进：……。」' },
      { name: '回收要有回响', principle: '回收时让读者想起埋设场景，而不是第一次听说。', signals: '回收时没有回扣埋设时的物件 / 话；读者需要回翻才懂。', fix: '用同一个意象 / 动作 / 称呼回扣埋设；让相关人物给出反应。', template: '「回收时没有回扣埋设画面。可以再用一次：……。」' },
      { name: '检查埋收间隔', principle: '间隔太短像儿戏，太长读者会忘。', signals: '埋设后下一章立刻回收；超过 20 章未收且无提醒。', fix: '按章纲计划回收章控制间隔，逾期由知识体检提醒。', template: '「这条伏笔计划第 N 章回收，当前已写到第 M 章（逾期）。」' }
    ],
    bad: '（旁白）这里要记住，这把剑以后有大用，是主角的关键伏笔。',
    good: '老人把断剑靠在门后，剑鞘上的裂纹里卡着一点干涸的泥。没人多看一眼。',
    goodNote: '把伏笔藏进物件细节，不提前说明。',
    constraints: ['只提示，不自动新增或回收伏笔；与大纲冲突时以大纲为准。'],
    source: '规划中 · P1（伏笔系统）'
  },
  {
    id: 'character-voice', name: '人物声音', category: '文笔', version: 'v0.9', status: 'planned',
    goal: '保持人物口癖、用词与说话节奏一致，让配角一听就能分辨。',
    agents: ['Writer', 'Stylist'],
    fit: ['多人对话、关键关系戏。'],
    unfit: ['单人独白或纯动作段落。'],
    steps: [
      { name: '给每个人一份声音卡', principle: '句长、称呼、口癖、回避的话题构成声音。', signals: '遮住名字分不清谁在说话；所有角色都说完整书面语。', fix: '为主要人物各列 2–3 条用词 / 句长特征，写进人物卡。', template: '「遮住名字分不清是谁在说。可以给顾衡加一个固定称呼：……。」' },
      { name: '检查一致性', principle: '同一人物在不同章节的声音要一致；变化必须有事件依据。', signals: '顾衡在紧张场景突然说网络流行语；苏木话量突增且无原因。', fix: '对照人物设定 / 历史台词，标出不一致的一句并给出贴近原声音的改法。', template: '「这句不像苏木平时会说的话。按他话少、一针见血的特点，可以改成：……。」' },
      { name: '让声音承担潜台词', principle: '同一句话换一种说法，就能透露关系与态度。', signals: '所有角色都用同样礼貌的句式；没有亲疏差别。', fix: '按关系调整称呼与语气（亲人的随意、对手的试探）。', template: '「对顾衡说话不用这么客气，可以改成：……。」' }
    ],
    bad: '“哇塞，这也太酷了吧！”顾衡淡淡地说。',
    good: '顾衡看了一眼，只说：“收起来。别让人看见。”',
    goodNote: '用短句与克制用词贴合顾衡的设定。',
    constraints: ['不改变人物设定；只给带原句的对照建议，不自动改稿。'],
    source: '规划中 · P1（人物声音）'
  }
];
const SKILL_CATS = ['全部', '文笔', '结构', '审校', '教练'];
const SKILL_ICON = { '文笔': 'pen', '结构': 'layers', '审校': 'checkCircle', '教练': 'pulse' };

function skillEnabled(s) { return s.status === 'active' && skillsState[s.id] !== false; }
function enabledSkills() { return SKILLS.filter(skillEnabled); }
function skillsSub() { return 'AI 的写作指导手册 · 跨作品通用，启用的技能会被写作台、润色、审校与卡文引导按需加载'; }
function loadAdv() { try { advMode = localStorage.getItem(ADV_KEY) === '1'; } catch (e) { advMode = false; } }
function loadSkills() {
  const base = {}; SKILLS.forEach(s => { base[s.id] = s.status === 'active'; });
  try { const raw = localStorage.getItem(SKILLS_KEY); if (raw) { const o = JSON.parse(raw); if (o && typeof o === 'object') Object.keys(base).forEach(k => { if (typeof o[k] === 'boolean') base[k] = o[k]; }); } } catch (e) {}
  SKILLS.forEach(s => { if (s.status !== 'active') base[s.id] = false; });
  skillsState = base;
}
function saveSkills() { try { localStorage.setItem(SKILLS_KEY, JSON.stringify(skillsState)); } catch (e) {} }
function loadAiConfig() {
  const def = { tier: 'balanced', prefs: { autoContext: true, evidence: true, lengthCap: true } };
  try {
    const raw = localStorage.getItem(AI_CFG_KEY);
    if (raw) { const o = JSON.parse(raw); if (o) { if (['fast', 'balanced', 'deep'].includes(o.tier)) def.tier = o.tier; if (o.prefs && typeof o.prefs === 'object') Object.keys(def.prefs).forEach(k => { if (typeof o.prefs[k] === 'boolean') def.prefs[k] = o.prefs[k]; }); } }
  } catch (e) {}
  aiConfig = def;
}
function saveAiConfig() { try { localStorage.setItem(AI_CFG_KEY, JSON.stringify(aiConfig)); } catch (e) {} }
function aiFoldNotice() {
  if (advMode) return '';
  return `<div class="ai-fold-note">${icon('command', 'ico--sm')}<span>AI 后台已折叠 · 可在侧栏底部开启「高级模式」</span><button type="button" class="btn btn--sm btn--ghost" onclick="toggleAdvMode(true)">开启高级模式</button></div>`;
}

/* ---------- 技能库 ---------- */
function skillsFiltered() {
  const q = skillsSearch.trim();
  return SKILLS.filter(s => (skillsFilter === '全部' || s.category === skillsFilter) && kbMatch([s.name, s.goal, s.category, s.agents.join(' '), s.version].join(' '), q));
}
function skillsBodyHtml() {
  const rows = skillsFiltered();
  if (!rows.length) {
    return `<div class="cards-empty cards-empty--page">${icon('sparkles', 'ico--lg')}<b>没有找到匹配的技能</b><span>换个关键词，或者看看全部分类。</span><div class="empty-actions"><button type="button" class="btn btn--sm btn--ghost" onclick="skillsClear()">清除筛选</button></div></div>`;
  }
  return `<div class="skills-grid">${rows.map(skillCardHtml).join('')}</div>`;
}
function skillCardHtml(s) {
  const planned = s.status !== 'active'; const on = skillEnabled(s);
  const ag = s.agents.map(a => `<span class="agent-tag">${esc(a)}</span>`).join('');
  return `<article class="skill-card${planned ? ' is-planned' : ''}" role="button" tabindex="0" data-skill="${esc(s.id)}" aria-label="查看技能：${esc(s.name)}" onclick="openSkillDrawer('${s.id}')" onkeydown="if(event.target!==this)return;if(event.key==='Enter'||event.key===' '){event.preventDefault();openSkillDrawer('${s.id}')}">` +
    `<span class="sc-head"><span class="sc-kind">技能 · ${esc(s.category)}</span><span class="sc-badges"><span class="sc-badge sc-badge--blue">${esc(s.category)}</span><span class="sc-badge">${esc(s.version)}</span>${planned ? '<span class="tag tag--line">规划中</span>' : ''}</span></span>` +
    `<span class="sc-title-row"><span class="sc-mark" aria-hidden="true">${icon(SKILL_ICON[s.category] || 'sparkles', 'ico--sm')}</span><span class="sc-title">${esc(s.name)}</span></span>` +
    `<span class="sc-summary">${esc(s.goal)}</span>` +
    `<span class="sc-foot"><span class="skill-agents">${ag}</span>${planned ? `<span class="skill-planned">规划中 · 暂不可启用</span>` : `<button type="button" class="switch-btn skill-toggle" role="switch" aria-checked="${on}" aria-pressed="${on}" aria-label="${on ? '停用' : '启用'}技能「${esc(s.name)}」" onclick="event.stopPropagation();toggleSkill('${s.id}')"><span class="switch" aria-hidden="true"><i></i></span></button>`}</span>` +
  `</article>`;
}
function renderSkills() {
  const el = $('page-skills'); if (!el) return;
  const counts = { '全部': SKILLS.length }; SKILL_CATS.slice(1).forEach(c => { counts[c] = SKILLS.filter(s => s.category === c).length; });
  const chips = SKILL_CATS.map(c => `<button type="button" class="filter-chip${skillsFilter === c ? ' is-active' : ''}" data-sfilter="${c}" aria-pressed="${skillsFilter === c}" onclick="setSkillsFilter('${c}')">${c}<span class="fc-count">${counts[c] || 0}</span></button>`).join('');
  el.innerHTML = pageHead('技能库', skillsSub()) + aiFoldNotice() +
    `<div class="ai-note">${icon('sparkles', 'ico--sm')}<p>技能不是 prompt，而是带步骤、诊断信号、反馈模板与好坏对照的结构化方法包；AI 只给带证据的反馈、一次最多 3 条、不越过作者自动改稿；与硬规则 / 人物设定冲突时硬规则优先。</p></div>` +
    `<div class="cards-toolbar skills-toolbar"><div class="cards-search"><input class="input kb-search" id="skillsSearchInput" type="search" placeholder="搜索技能名称、目标、Agent…" value="${esc(skillsSearch)}" aria-label="搜索技能" oninput="skillsSearchInput(this.value)"></div><div class="kb-filter-row" role="group" aria-label="按技能分类筛选">${chips}</div></div>` +
    `<div id="skillsBody">${skillsBodyHtml()}</div>`;
}
function skillsSubRefresh() { const sub = document.querySelector('#page-skills .page-head-sub'); if (sub) sub.textContent = skillsSub(); }
function setSkillsFilter(c) { skillsFilter = c; renderSkills(); }
function skillsSearchInput(val) { skillsSearch = val; const b = $('skillsBody'); if (b) b.innerHTML = skillsBodyHtml(); }
function skillsClear() { skillsFilter = '全部'; skillsSearch = ''; renderSkills(); setTimeout(() => { const i = $('skillsSearchInput'); if (i) { try { i.focus({ preventScroll: true }); } catch (e) {} } }, 20); }
function toggleSkill(id) {
  const s = SKILLS.find(x => x.id === id); if (!s) return;
  if (s.status !== 'active') { toast('这个技能还在规划中，暂不可启用'); return; }
  const cur = skillEnabled(s); skillsState[s.id] = !cur; saveSkills();
  const inDrawer = !!(drawerCtx && drawerCtx.type === 'skill' && drawerCtx.id === id);
  if (currentPage === 'skills') {
    const b = $('skillsBody'); if (b) b.innerHTML = skillsBodyHtml(); skillsSubRefresh();
    const newCard = document.querySelector(`.skill-card[data-skill="${id}"]`);
    if (newCard) {
      if (inDrawer) overlayTriggers.drawer = newCard;
      else { const sw = newCard.querySelector('.switch-btn'); if (sw) { try { sw.focus({ preventScroll: true }); } catch (e) {} } }
    }
  }
  if (inDrawer) refreshOpenDrawer('skillToggle');
  toast((!cur ? '已启用' : '已停用') + '技能「' + s.name + '」');
}
function openSkillDrawer(id) {
  const s = SKILLS.find(x => x.id === id); if (!s) return;
  const trig = document.querySelector(`.skill-card[data-skill="${id}"]`);
  openDrawer('技能库 · ' + s.category, s.name, skillDrawerHtml(s));
  if (trig) overlayTriggers.drawer = trig;
  drawerCtx = { type: 'skill', id };
}
function skillDrawerHtml(s) {
  const planned = s.status !== 'active'; const on = skillEnabled(s);
  const steps = s.steps.map((st, i) => `<section class="sk-step"><div class="sk-step-head"><span class="sk-step-no">${i + 1}</span><b>${esc(st.name)}</b></div><dl class="sk-step-rows"><dt>原理</dt><dd>${esc(st.principle)}</dd><dt>诊断信号</dt><dd>${esc(st.signals)}</dd><dt>改法</dt><dd>${esc(st.fix)}</dd><dt>反馈模板</dt><dd class="sk-template">${esc(st.template)}</dd></dl></section>`).join('');
  return `<div class="dr-meta"><span class="dr-src dr-src--${planned ? 'seed' : 'ai'}"><i></i>${planned ? '规划中' : '内置技能'}</span><span class="dr-when">${esc(s.category)} · ${esc(s.version)}</span><span class="dr-when">跨作品通用</span></div>` +
    `<div class="dr-body skill-body">` +
      `<div class="skill-drawer-top"><p class="sk-goal">${esc(s.goal)}</p>${planned ? `<span class="tag tag--line">规划中 · 暂不可启用</span>` : `<button type="button" class="switch-btn" id="skillToggle" role="switch" aria-checked="${on}" aria-pressed="${on}" aria-label="${on ? '停用' : '启用'}技能「${esc(s.name)}」" onclick="toggleSkill('${s.id}')"><span class="switch" aria-hidden="true"><i></i></span><span class="skill-switch-label">${on ? '已启用' : '未启用'}</span></button>`}</div>` +
      `<div class="skill-fit-grid"><div><div class="sk-sec-title">适用</div><ul class="sk-list">${s.fit.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div><div class="sk-sec-title">不适用</div><ul class="sk-list">${s.unfit.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>` +
      `<div class="sk-sec-title">步骤（${s.steps.length} 步）</div>${steps}` +
      `<div class="sk-sec-title">好坏对照</div><div class="sk-compare"><div class="sk-bad"><span>坏</span><p>${esc(s.bad)}</p></div><div class="sk-good"><span>好</span><p>${esc(s.good)}</p></div></div>` +
      (s.goodNote ? `<p class="hint sk-good-note">改法说明：${esc(s.goodNote)}</p>` : '') +
      `<div class="sk-sec-title">生成约束</div><ul class="sk-list">${s.constraints.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` +
      `<div class="sk-sec-title">启用的 Agent</div><div class="skill-agents">${s.agents.map(a => `<span class="agent-tag">${esc(a)}</span>`).join('')}</div>` +
      `<div class="sk-sec-title">来源</div><p class="hint">${esc(s.source)}</p>` +
    `</div>`;
}

/* ---------- 回写记录 ---------- */
function wbRowHtml(w, i) {
  const hasSnap = !!(w.snapshot && Array.isArray(w.snapshot.characters));
  return `<button type="button" class="ledger-row wb-row" data-wb="${i}" onclick="openWbDrawer(${i})">` +
    `<span class="lr-main"><span class="lr-top"><span class="lr-type">AI 回写</span><span class="lr-title">${esc((w.label || '') + (w.title ? ' · ' + w.title : ''))}</span></span>` +
    `<span class="wb-changes">${(w.changes || []).map(c => `<span class="chip">${esc(c)}</span>`).join('') || '<span class="hint">（无改动明细）</span>'}</span>` +
    `<span class="lr-meta"><span class="lr-meta-item">${esc(w.at || (w._upd ? fmtWhen(w._upd) : '—'))}</span><span class="lr-meta-item">来源：AI 回写</span><span class="lr-meta-item">${hasSnap ? '有快照 · 可回滚' : '示例记录无快照 · 仅可查看'}</span></span></span>` +
    `<span class="lr-go" aria-hidden="true">${icon('chevronRight', 'ico--sm')}</span></button>`;
}
function renderWritebacks() {
  const book = currentBook(); const el = $('page-writebacks'); if (!el) return;
  if (!book) { el.innerHTML = pageHead('回写记录', '') + aiFoldNotice() + `<div class="empty">${icon('layers', 'ico--lg')}<div>还没有作品</div></div>`; return; }
  const wbs = book.writebacks || [];
  el.innerHTML = pageHead('回写记录', 'AI 每次定稿后改了什么，依据哪一章 · 可追溯、可回滚') + aiFoldNotice() +
    (wbs.length
      ? `<div class="ai-note">${icon('layers', 'ico--sm')}<p>回写快照只保存人物、伏笔、时间线与回写记录的必要副本；<b>有快照</b>的记录可回滚，回滚会把本书恢复到该次定稿之前（之后产生的回写也会被移除）。</p></div><div class="ledger-list wb-list">${wbs.map(wbRowHtml).join('')}</div>`
      : `<div class="ledger-empty">${icon('layers', 'ico--lg')}<b>还没有回写记录</b><span>定稿一章后，AI 会自动回写人物、伏笔与时间线，并在这里留下可追溯的记录。</span><button type="button" class="btn btn--sm btn--ghost" onclick="go('write')">去写作台</button></div>`);
}
function openWbDrawer(i) {
  const book = currentBook(); const w = book && book.writebacks && book.writebacks[i];
  if (!w) { toast('这条回写记录已经不存在了'); renderWritebacks(); return; }
  openDrawer('回写记录 · AI 回写', (w.label || '') + (w.title ? ' · ' + w.title : ''), wbDrawerHtml(book, w, i));
  drawerCtx = { type: 'wb', id: String(i) };
}
function wbDrawerHtml(book, w, i) {
  const hasSnap = !!(w.snapshot && Array.isArray(w.snapshot.characters));
  const tl = (book.timeline || []).filter(t => t.chapterId === w.chapterId);
  const chars = (book.characters || []).filter(c => (c.history || []).some(h => h.chapterId === w.chapterId));
  const fss = (book.foreshadow || []).filter(f => f.plantedChapterId === w.chapterId || f.resolvedByChapterId === w.chapterId);
  return `<div class="dr-meta"><span class="dr-src dr-src--ai"><i></i>AI 回写</span><span class="dr-when">${esc(w.at || (w._upd ? fmtWhen(w._upd) : '—'))}</span><span class="dr-when">${w.chapterId ? '依据 ' + esc(w.label || '') + ' 定稿' : '未关联章节'}</span></div>` +
    `<div class="dr-body wb-body">` +
      `<div class="sk-sec-title">改动清单</div><div class="chips">${(w.changes || []).map(c => `<span class="chip chip--brand">${esc(c)}</span>`).join('') || '<span class="hint">（无改动明细）</span>'}</div>` +
      `<div class="sk-sec-title">该章相关记录</div><div class="wb-rel-grid">` +
        `<div><div class="hint">时间线</div>${tl.length ? `<ul class="sk-list">${tl.map(t => `<li><b>${esc(t.label || '')} · ${esc(t.title || '')}</b>：${esc(t.text || '')}</li>`).join('')}</ul>` : '<p class="hint">本章没有时间线记录</p>'}</div>` +
        `<div><div class="hint">人物历史</div>${chars.length ? `<ul class="sk-list">${chars.map(c => { const h = (c.history || []).filter(x => x.chapterId === w.chapterId).pop(); return `<li><b>${esc(c.name)}</b>：${esc(h ? h.text : '已更新状态')}</li>`; }).join('')}</ul>` : '<p class="hint">本章没有人物状态变化</p>'}</div>` +
        `<div><div class="hint">伏笔变化</div>${fss.length ? `<ul class="sk-list">${fss.map(f => `<li><b>${esc(f.content)}</b>：${f.resolvedByChapterId === w.chapterId ? '本章回收' : '本章埋设'}（${fsCardStatusMeta(f)[0]}）</li>`).join('')}</ul>` : '<p class="hint">本章没有伏笔变化</p>'}</div>` +
      `</div>` +
      `<div class="wb-rollback">` +
        (hasSnap
          ? `<button type="button" class="btn btn--sm btn--danger-line" onclick="confirmRollbackWb(${i})">${icon('layers', 'ico--sm')}回滚本次回写</button><span class="hint">恢复到这次回写之前的人物、伏笔、时间线与章节状态；之后的回写也会被移除。</span>`
          : `<button type="button" class="btn btn--sm btn--danger-line" disabled title="示例记录无快照">回滚本次回写</button><span class="hint">示例记录无快照</span>`) +
      `</div>` +
    `</div>`;
}
function confirmRollbackWb(i) {
  const book = currentBook(); const w = book && book.writebacks && book.writebacks[i]; if (!w) return;
  if (!(w.snapshot && Array.isArray(w.snapshot.characters))) { toast('示例记录无快照，无法回滚'); return; }
  openConfirmModal('回滚本次回写？', '《' + (w.label || '') + ' ' + (w.title || '') + '》将恢复到这次定稿回写之前的状态；如果你之后又定稿了其他章节，那些回写也会一并移除。', '确认回滚', () => rollbackWb(i));
}
function rollbackWb(i) {
  const book = currentBook(); const w = book && book.writebacks && book.writebacks[i]; if (!w) return;
  const hasSnap = !!(w.snapshot && Array.isArray(w.snapshot.characters)); if (!hasSnap) return;
  const pre = snapshotState(); const snap = JSON.parse(JSON.stringify(w.snapshot));
  book.characters = snap.characters || []; book.foreshadow = snap.foreshadow || []; book.timeline = snap.timeline || []; book.writebacks = snap.writebacks || [];
  if (w.chapterId) { const info = findChapter(book, w.chapterId); if (info) { info.ch.status = snap.chapterStatus || 'draft'; delete info.ch.finalizedAt; } }
  book.updatedAt = Date.now(); saveState(); closeDrawer(); renderWritebacks(); updateTopbar();
  toastAction('已回滚本次回写', '撤销', () => restoreSnapshot(pre, '已恢复回写'));
}

/* ---------- 模型与规则 ---------- */
const AI_TIERS = [
  ['fast', '快速', '类型建议 / 卡片抽取', '轻量任务用快速档：章节类型建议、笔记抽取与简单分类，响应快、成本低。'],
  ['balanced', '均衡', '润色 / 审校 / 续写', '默认档位：AI 润色、提交审校、续写与扩写，在质量与速度之间取平衡。'],
  ['deep', '深度', '整章草稿 / 卡文引导', '整章草稿、卡文引导等需要长上下文的任务，装配更多知识库条目并做更深推理。']
];
const AI_PREFS = [
  ['autoContext', '生成前自动装配相关知识库条目与人物', '把本作品的知识库条目、人物卡与相关伏笔放进上下文，而不是让 AI 凭空猜。'],
  ['evidence', '审校附带证据与出处', '每条审校意见都引用原文、设定卡或章纲作为依据，避免空泛点评。'],
  ['lengthCap', '草稿长度不超过章节目标词数', '一键写草稿以本章目标词数为上限，避免越写越长、难以收束。']
];
function ensureHardRules(book) { if (!Array.isArray(book.hardRules)) book.hardRules = []; return book.hardRules; }
function renderAiRules() {
  const book = currentBook(); const el = $('page-aiRules'); if (!el) return;
  if (!book) { el.innerHTML = pageHead('模型与规则', '') + aiFoldNotice() + `<div class="empty">${icon('command', 'ico--lg')}<div>还没有作品</div></div>`; return; }
  const rules = ensureHardRules(book);
  const tiers = AI_TIERS.map(([k, name, use, desc]) => {
    const on = aiConfig.tier === k;
    return `<button type="button" class="tier-card${on ? ' is-active' : ''}" role="radio" aria-checked="${on}" aria-pressed="${on}" data-tier="${k}" onclick="setAiTier('${k}')"><span class="tier-head"><b>${name}</b>${on ? `<span class="tier-check">${icon('check', 'ico--sm')}</span>` : ''}</span><span class="tier-use">${use}</span><span class="tier-desc">${desc}</span></button>`;
  }).join('');
  const prefs = AI_PREFS.map(([k, label, desc]) => {
    const on = !!aiConfig.prefs[k];
    return `<div class="pref-row"><div class="pref-text"><b>${label}</b><small>${desc}</small></div><button type="button" class="switch-btn" id="pref_${k}" role="switch" aria-checked="${on}" aria-pressed="${on}" aria-label="${on ? '关闭' : '开启'}：${label}" onclick="toggleAiPref('${k}')"><span class="switch" aria-hidden="true"><i></i></span></button></div>`;
  }).join('');
  const rulesHtml = rules.length
    ? rules.map((r, i) => `<div class="rule-row"><span class="rule-no">${i + 1}</span><span class="rule-text">${esc(r)}</span><button type="button" class="btn btn--sm btn--quiet" onclick="removeHardRule(${i})">删除</button></div>`).join('')
    : `<div class="hint">这本书还没有硬规则，添加一条吧。</div>`;
  el.innerHTML = pageHead('模型与规则', '模型档位、硬规则与生成偏好') + aiFoldNotice() +
    `<div class="ai-note">${icon('command', 'ico--sm')}<p>原型为本地模板 / 规则模拟，不调用真实模型；这里的设置用于演示 AI 后台如何约束生成。</p></div>` +
    `<div class="ai-rules-grid">` +
      `<section class="card ai-rules-card"><div class="card-title">模型档位</div><div class="tier-grid" role="radiogroup" aria-label="模型档位">${tiers}</div></section>` +
      `<section class="card ai-rules-card"><div class="card-title">生成偏好</div><div class="pref-list">${prefs}</div></section>` +
    `</div>` +
    `<section class="card ai-rules-card rules-card"><div class="card-title">硬规则 <span class="tag tag--line">本书 · ${esc(book.title)}</span><span class="hint">共 ${rules.length} 条</span></div>` +
      `<p class="hint" style="margin-bottom:10px">硬规则优先于技能建议与人物设定；AI 的润色、审校与生成都会先避开这些红线。</p>` +
      `<div class="rules-list">${rulesHtml}</div>` +
      `<div class="rule-add"><input class="input" id="hardRuleInput" placeholder="添加一条硬规则，例如：不出现现代科技名词" aria-label="添加硬规则" onkeydown="if(event.key==='Enter')addHardRule()"><button type="button" class="btn btn--sm btn--primary" onclick="addHardRule()">${icon('plus', 'ico--sm')}添加</button></div>` +
    `</section>`;
}
function setAiTier(k) {
  if (!AI_TIERS.some(t => t[0] === k)) return;
  aiConfig.tier = k; saveAiConfig(); renderAiRules();
  setTimeout(() => { const b = document.querySelector(`.tier-card[data-tier="${k}"]`); if (b) { try { b.focus({ preventScroll: true }); } catch (e) {} } }, 20);
}
function toggleAiPref(k) {
  if (!Object.prototype.hasOwnProperty.call(aiConfig.prefs, k)) return;
  aiConfig.prefs[k] = !aiConfig.prefs[k]; saveAiConfig(); renderAiRules();
  setTimeout(() => { const b = $('pref_' + k); if (b) { try { b.focus({ preventScroll: true }); } catch (e) {} } }, 20);
}
function addHardRule() {
  const book = currentBook(); if (!book) return;
  const el = $('hardRuleInput'); const val = el ? el.value.trim() : '';
  if (!val) { toast('先写一条硬规则'); return; }
  const rules = ensureHardRules(book);
  if (rules.includes(val)) { toast('这条硬规则已经有了'); return; }
  rules.push(val); book.updatedAt = Date.now(); saveState(); renderAiRules();
  setTimeout(() => { const i = $('hardRuleInput'); if (i) { try { i.focus({ preventScroll: true }); } catch (e) {} } }, 20);
  toast('已添加硬规则');
}
function removeHardRule(i) {
  const book = currentBook(); if (!book) return;
  const rules = ensureHardRules(book); if (i < 0 || i >= rules.length) return;
  const snap = snapshotState(); const removed = rules[i]; rules.splice(i, 1); book.updatedAt = Date.now(); saveState(); renderAiRules();
  toastAction('已删除硬规则「' + removed + '」', '撤销', () => restoreSnapshot(snap, '已恢复硬规则'));
}

/* ---------- AI 任务 ---------- */
const TASK_STATUS = { running: ['执行中', 'task-state--running'], done: ['已完成', 'task-state--done'], failed: ['失败', 'task-state--failed'], canceled: ['已取消', 'task-state--canceled'] };
const TASK_TYPE_META = [['draft', '一键写'], ['polish', '润色'], ['review', '审校'], ['type', '类型建议'], ['stuck', '卡文'], ['note', '笔记'], ['writeback', '回写'], ['idea', '立项']];
function aiTaskTypeLabel(t) { const hit = TASK_TYPE_META.find(x => x[0] === t); return hit ? hit[1] : t; }
function ensureAiTasks(book) {
  if (!book) return [];
  if (!Array.isArray(book.aiTasks)) {
    const derived = [];
    (book.writebacks || []).forEach((w, i) => {
      derived.push({ id: 'wb-derived-' + i + '-' + (w.chapterId || 'x'), type: 'writeback', typeLabel: '回写', title: (w.label || '') + (w.title ? ' ' + w.title : '') + ' · 定稿回写（由回写记录派生）', status: 'done', chapterId: w.chapterId || null, chapterTitle: w.title || '', createdAt: w._upd || Date.now(), finishedAt: w._upd || Date.now(), summary: (w.changes || []).join('；') || '定稿回写', steps: [{ label: '回写知识库', state: 'done' }, { label: '生成回写记录', state: 'done' }], skills: ['设定一致性审校'], context: ['本书知识库', '人物当前状态'], resultText: '' });
    });
    book.aiTasks = derived.slice(0, 60);
  }
  return book.aiTasks;
}
function refreshTasksBadge() {
  const b = $('tasksNavBadge'); if (!b) return;
  const book = currentBook(); const n = book ? ensureAiTasks(book).filter(t => t.status === 'running').length : 0;
  if (n) { b.hidden = false; b.textContent = n; } else b.hidden = true;
}
function startAiTask(book, type, title, extra) {
  if (!book) return null;
  const tasks = ensureAiTasks(book);
  const t = Object.assign({ id: uid('task'), type, typeLabel: aiTaskTypeLabel(type), title, status: 'running', chapterId: null, chapterTitle: '', createdAt: Date.now(), finishedAt: null, summary: '', steps: [], skills: [], context: [], resultText: '' }, extra || {});
  tasks.unshift(t); if (tasks.length > 60) book.aiTasks = tasks.slice(0, 60);
  book.updatedAt = Date.now(); saveState(); refreshTasksBadge();
  if (currentPage === 'tasks') tasksRefresh();
  return t;
}
function finishAiTask(book, task, extra) {
  if (!book || !task) return;
  const t = ensureAiTasks(book).find(x => x.id === task.id) || task;
  if (t.status !== 'running') return;
  Object.assign(t, extra || {}, { status: 'done', finishedAt: Date.now() });
  book.updatedAt = Date.now(); saveState(); refreshTasksBadge();
  if (currentPage === 'tasks') tasksRefresh();
  if (drawerCtx && drawerCtx.type === 'task' && drawerCtx.id === t.id) refreshOpenDrawer();
}
function cancelAiTaskObj(book, task, extra) {
  if (!book || !task) return;
  const t = ensureAiTasks(book).find(x => x.id === task.id) || task;
  if (t.status !== 'running') return;
  Object.assign(t, extra || {}, { status: 'canceled', finishedAt: Date.now() });
  book.updatedAt = Date.now(); saveState(); refreshTasksBadge();
  if (currentPage === 'tasks') tasksRefresh();
  if (drawerCtx && drawerCtx.type === 'task' && drawerCtx.id === t.id) refreshOpenDrawer();
}
function cancelTask(id) {
  const book = currentBook(); if (!book) return;
  const t = ensureAiTasks(book).find(x => x.id === id); if (!t || t.status !== 'running') return;
  if (aiSheetState.taskId === id) { clearInterval(aiSheetState.timer); aiSheetState.taskId = null; const el = $('aiSheet'); if (el) el.hidden = true; }
  cancelAiTaskObj(book, t, { summary: (t.summary ? t.summary + ' · ' : '') + '用户取消' });
  toast('已取消任务');
}
function draftContext(book, ch) {
  const ctx = [];
  if (book.settings.length) ctx.push('知识库：' + book.settings.slice(0, 2).map(s => s.title).join('、') + (book.settings.length > 2 ? ' 等 ' + book.settings.length + ' 条' : ''));
  const names = (ch.characters || []).slice(0, 3);
  if (names.length) ctx.push('人物：' + names.join('、'));
  const en = enabledSkills(); const skills = en.slice(0, 3).map(s => s.name);
  return { context: ctx, skills };
}
function taskWhenText(t) {
  if (t.status === 'running') return '开始于 ' + fmtWhen(t.createdAt);
  return fmtWhen(t.finishedAt || t.createdAt);
}
function tasksBodyHtml(book) {
  let rows = ensureAiTasks(book).slice();
  if (tasksStatusFilter !== 'all') rows = rows.filter(t => t.status === tasksStatusFilter);
  if (tasksTypeFilter !== 'all') rows = rows.filter(t => t.type === tasksTypeFilter);
  if (!rows.length) {
    const total = ensureAiTasks(book).length;
    return `<div class="ledger-empty">${icon('wand', 'ico--lg')}<b>${total ? '没有符合筛选条件的任务' : '还没有 AI 任务'}</b><span>${total ? '换个状态或类型看看。' : '在写作台点「一键写」、润色、审校、定稿回写或笔记梳理后，每次 AI 协助都会在这里留下一个独立任务。'}</span>${total ? `<button type="button" class="btn btn--sm btn--ghost" onclick="tasksClearFilters()">清除筛选</button>` : `<button type="button" class="btn btn--sm btn--ghost" onclick="go('write')">去写作台</button>`}</div>`;
  }
  return rows.map(taskRowHtml).join('');
}
function taskRowHtml(t) {
  const st = TASK_STATUS[t.status] || TASK_STATUS.failed;
  return `<button type="button" class="ledger-row task-row" data-task="${esc(t.id)}" onclick="openTaskDrawer('${esc(t.id)}')">` +
    `<span class="lr-main"><span class="lr-top"><span class="task-state ${st[1]}"><i></i>${st[0]}</span><span class="lr-type">${esc(t.typeLabel || aiTaskTypeLabel(t.type))}</span><span class="lr-title">${esc(t.title)}</span></span>` +
    `<span class="lr-desc">${esc(t.summary || (t.status === 'running' ? '任务正在执行中…' : '（无结果摘要）'))}</span>` +
    `<span class="lr-meta"><span class="lr-meta-item">${t.chapterId ? '关联章节：' + esc(t.chapterTitle || '第 ? 章') : '未关联章节'}</span><span class="lr-meta-item">${esc(taskWhenText(t))}</span>${(t.skills || []).length ? `<span class="lr-meta-item">技能 ${t.skills.length}</span>` : ''}</span></span>` +
    `<span class="lr-go" aria-hidden="true">${icon('chevronRight', 'ico--sm')}</span></button>`;
}
function renderTasks() {
  const book = currentBook(); const el = $('page-tasks'); if (!el) return;
  if (!book) { el.innerHTML = pageHead('AI 任务', '') + aiFoldNotice() + `<div class="empty">${icon('wand', 'ico--lg')}<div>还没有作品</div></div>`; return; }
  const tasks = ensureAiTasks(book);
  const stCounts = { all: tasks.length, running: 0, done: 0, failed: 0, canceled: 0 };
  tasks.forEach(t => { const k = Object.prototype.hasOwnProperty.call(stCounts, t.status) ? t.status : 'failed'; stCounts[k]++; });
  const typeCounts = {}; tasks.forEach(t => { typeCounts[t.type] = (typeCounts[t.type] || 0) + 1; });
  if (tasksTypeFilter !== 'all' && !typeCounts[tasksTypeFilter]) tasksTypeFilter = 'all';
  const stFilters = [['all', '全部'], ['running', '执行中'], ['done', '已完成'], ['failed', '失败'], ['canceled', '已取消']];
  const stChips = stFilters.map(([k, label]) => `<button type="button" class="filter-chip${tasksStatusFilter === k ? ' is-active' : ''}" data-tfilter="${k}" aria-pressed="${tasksStatusFilter === k}" onclick="setTasksFilter('status','${k}')">${label}<span class="fc-count">${stCounts[k] || 0}</span></button>`).join('');
  const typeChips = `<button type="button" class="filter-chip${tasksTypeFilter === 'all' ? ' is-active' : ''}" data-ttype="all" aria-pressed="${tasksTypeFilter === 'all'}" onclick="setTasksFilter('type','all')">全部类型<span class="fc-count">${tasks.length}</span></button>` +
    TASK_TYPE_META.filter(([k]) => typeCounts[k]).map(([k, label]) => `<button type="button" class="filter-chip${tasksTypeFilter === k ? ' is-active' : ''}" data-ttype="${k}" aria-pressed="${tasksTypeFilter === k}" onclick="setTasksFilter('type','${k}')">${label}<span class="fc-count">${typeCounts[k]}</span></button>`).join('');
  el.innerHTML = pageHead('AI 任务', '每一次 AI 协助都是一个独立任务 · 像会话一样可追溯，离线也在服务端继续执行') + aiFoldNotice() +
    `<div class="ai-note">${icon('wand', 'ico--sm')}<p>开发阶段入口，用于看清 AI 做了什么；正式环境普通用户不需要看到该页面。任务在服务端排队执行，用户关页 / 离线也会继续，回来看结果（原型为本地模拟）。</p></div>` +
    `<div class="tasks-filters"><div class="kb-filter-row" role="group" aria-label="按状态筛选">${stChips}</div><div class="kb-filter-row" role="group" aria-label="按类型筛选">${typeChips}</div></div>` +
    `<div class="ledger-list task-list" id="tasksBody">${tasksBodyHtml(book)}</div>`;
}
function tasksRefresh() {
  if (currentPage !== 'tasks') return;
  renderTasks();
  const body = $('tasksBody'); if (body) body.scrollTop = 0;
}
function setTasksFilter(kind, val) {
  if (kind === 'status') tasksStatusFilter = val; else tasksTypeFilter = val;
  renderTasks();
}
function tasksClearFilters() { tasksStatusFilter = 'all'; tasksTypeFilter = 'all'; renderTasks(); }
function openTaskDrawer(id) {
  const book = currentBook(); const t = book && ensureAiTasks(book).find(x => x.id === id);
  if (!t) { toast('这个任务已经不存在了'); renderTasks(); return; }
  openDrawer('AI 任务 · ' + (t.typeLabel || aiTaskTypeLabel(t.type)), t.title, taskDrawerHtml(book, t));
  drawerCtx = { type: 'task', id };
}
function taskDrawerHtml(book, t) {
  const st = TASK_STATUS[t.status] || TASK_STATUS.failed;
  const ch = t.chapterId ? findChapter(book, t.chapterId) : null;
  const stepsHtml = (t.steps || []).length ? `<ol class="task-steps">${t.steps.map(s => `<li class="task-step task-step--${s.state || 'todo'}"><span class="ts-dot" aria-hidden="true"></span><div><b>${esc(s.label)}</b>${s.detail ? `<small>${esc(s.detail)}</small>` : ''}</div></li>`).join('')}</ol>` : `<div class="hint">这个任务没有记录步骤。</div>`;
  return `<div class="dr-meta"><span class="task-state ${st[1]}"><i></i>${st[0]}</span><span class="lr-type">${esc(t.typeLabel || aiTaskTypeLabel(t.type))}</span><span class="dr-when">${t.chapterId ? '关联：第 ' + (ch ? ch.no : '?') + ' 章 · ' + esc(t.chapterTitle || (ch ? ch.ch.title : '')) : '未关联章节'}</span><span class="dr-when">${esc(taskWhenText(t))}</span></div>` +
    `<div class="dr-body task-body">` +
      (t.summary ? `<p class="task-summary">${esc(t.summary)}</p>` : '') +
      `<div class="sk-sec-title">步骤</div>${stepsHtml}` +
      `<div class="sk-sec-title">装配的知识库与技能</div><div class="task-ctx-grid">` +
        `<div><div class="hint">上下文（知识库 / 章节）</div><ul class="sk-list">${(t.context || []).length ? t.context.map(c => `<li>${esc(c)}</li>`).join('') : '<li>（无）</li>'}</ul></div>` +
        `<div><div class="hint">加载的技能</div><div class="skill-agents">${(t.skills || []).length ? t.skills.map(s => `<span class="agent-tag">${esc(s)}</span>`).join('') : '<span class="hint">未加载技能</span>'}</div></div>` +
      `</div>` +
      (t.resultText ? `<div class="sk-sec-title">结果预览</div><pre class="task-result">${esc(t.resultText)}</pre>` : '') +
      `<div class="task-actions">` +
        (t.chapterId && ch ? `<button type="button" class="btn btn--sm btn--soft" onclick="taskGoChapter('${t.chapterId}')">去对应章节 →</button>` : '') +
        (t.status === 'running' ? `<button type="button" class="btn btn--sm btn--danger" onclick="cancelTask('${t.id}')">取消任务</button>` : '') +
      `</div>` +
      `<p class="hint">任务在服务端排队执行，关闭页面或离线也会继续；原型为本地模拟会话记录。</p>` +
    `</div>`;
}
function taskGoChapter(id) {
  closeDrawer();
  if (findChapter(currentBook(), id)) selectWriteChapter(id); else go('write');
}

/* ============================================================
   初始化与全局事件
============================================================ */
document.addEventListener('pointerdown', () => { document.documentElement.dataset.modality = 'pointer'; }, true);
document.addEventListener('keydown', e => { if (e.key === 'Tab') document.documentElement.dataset.modality = 'kbd'; }, true);
document.addEventListener('keydown', e => {
  if (e.key === 'Tab') trapTab(e);
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if ($('paletteBackdrop').classList.contains('is-open')) closePalette(); else openPalette();
    return;
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
    if (currentPage === 'write') { e.preventDefault(); toggleWritePane('left'); return; }
  }
  if (e.key === 'Escape') {
    if ($('paletteBackdrop').classList.contains('is-open')) { closePalette(); return; }
    if ($('sheetBackdrop').classList.contains('is-open')) { closeSheet(); return; }
    if ($('modalBackdrop') && $('modalBackdrop').classList.contains('is-open')) { closeModal(); return; }
    if ($('drawer') && $('drawer').classList.contains('is-open')) { closeDrawer(); return; }
    if ($('aiSheet') && !$('aiSheet').hidden) { closeAiSheet(); return; }
    const ncm = $('newCardMenu'); if (ncm && !ncm.hidden) { closeNewCardMenu(true); return; }
    const sm = $('skinMenu'); if (sm && !sm.hidden) { closeSkinMenu(true); return; }
    const pj = $('projMenu'); if (pj && pj.classList.contains('is-open')) { closeProjMenu(); return; }
    const side = $('side'); if (side && side.classList.contains('is-open')) { closeSidebar(); return; }
    if (document.body.classList.contains('focus-mode')) { toggleFocus(); return; }
    const t = $('toast'); if (t && t.classList.contains('is-show')) { hideToast(); return; }
  }
});
function init() {
  loadAdv(); loadSkills(); loadAiConfig(); loadSkin(); loadState(); buildShell(); buildPages(); renderProjectMenu(); updateSkinUI();
  const sm = $('skinMenu');
  if (sm) sm.addEventListener('focusout', e => {
    const to = e.relatedTarget;
    const btn = $('skinBtn');
    if (to && !sm.contains(to) && !(btn && btn.contains(to))) closeSkinMenu();
  });
  const ta = $('editorTA'), st = $('selToolbar');
  ta.addEventListener('input', onEditorInput);
  ta.addEventListener('select', updateSelToolbar);
  ta.addEventListener('mouseup', updateSelToolbar);
  ta.addEventListener('keyup', updateSelToolbar);
  ta.addEventListener('focus', updateSelToolbar);
  const updateEditing = () => { const we = $('wrEditing'); if (we) we.hidden = !(ta && document.activeElement === ta); };
  ta.addEventListener('focus', updateEditing);
  ta.addEventListener('blur', updateEditing);
  ta.addEventListener('blur', e => {
    if (st && e.relatedTarget && st.contains(e.relatedTarget)) return;
    setTimeout(() => { if (!st) return; if (document.activeElement !== ta && !st.contains(document.activeElement)) st.hidden = true; }, 0);
  });
  if (st) st.addEventListener('focusout', () => {
    setTimeout(() => { if (document.activeElement !== ta && !st.contains(document.activeElement)) st.hidden = true; }, 0);
  });
  window.addEventListener('resize', () => { updateWritePaneButtons(); syncSideState(); });
  syncSideState();
  go('library');
  maybeShowOnboarding();
}
init();
