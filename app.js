{
const SHOW_SWITCH = true; // 定稿后改成 false，右上角的「电脑版/手机版」切换就消失
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const scr = $('#scr'), shell = $('#shell'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), seg = (p, a, b) => clamp((p - a) / (b - a)), ease = t => t * t * (3 - 2 * t);

/* ---------- 古早动图（来自 qzone2000.com）---------- */
// 先找自己文件夹里的 gif，没有就用原站的，再没有就不显示
const QZ = 'https://qzone2000.com/library/', path = { p: i => `pendant/${i}.gif`, f: i => `floaty/${i}_1.gif` };
const gif = (k, i, cls = '', css = '') => `<img class="gf ${cls}" src="${k}-${i}.gif" data-r="${QZ + path[k](i)}" alt="" loading="lazy" style="${css}">`;
addEventListener('error', e => { const t = e.target; if (t.tagName !== 'IMG' || !t.classList.contains('gf')) return; if (t.dataset.r) { t.src = t.dataset.r; t.removeAttribute('data-r'); } else t.remove(); }, true);
const AVA = [214, 215, 739, 219, 1098, 88, 264, 663, 222, 67, 1537, 612, 66, 220, 144, 145];
const DECO = {
  home: [[82, 562], [1447, 222, 145, 1518, 3963, 5228, 15226, 218, 13846]],
  yellow: [[254, 62], [1447, 214, 612, 3963, 1824, 13358, 1100, 1819, 15226], 1447],
  green: [[567, 1095], [739, 264, 220, 43952, 1197, 145, 268, 600, 663], 739],
  blue: [[179, 180], [222, 66, 219, 5228, 4616, 600, 658, 15700, 1444], 222],
  red: [[1438, 1439], [215, 67, 1537, 1518, 1823, 658, 20920, 4616, 15700], 215],
  album: [[1095, 562], [67, 222, 1098, 88, 1518, 13846, 1100, 13358, 1823], 67],
  photos: [[1438, 254], [1447, 3963, 15226, 658, 218, 1518, 5228, 1819, 4616]] };

/* ---------- 窗口长头发 ---------- */
const hair = (k, t = '') => `<div class="hair b w-${k}" aria-hidden="true"><img src="hb-${k}.webp" alt=""></div><div class="hair f w-${k}"><img src="hf-${k}.webp" alt="">${t}</div>`;
const wear = (el, k) => { $$(':scope > .hair', el).forEach(e => e.remove()); if (k) el.insertAdjacentHTML('beforeend', hair(k)); };

/* ---------- 四个人 ---------- */
const WHO = {
  yellow: { nick: 'メ扎眼的阳光', tag: '阳光', title: '叒看ㄋ①遍吙影', date: '2009年5月8日 23時12分', read: 37, pics: [['n2', 'メ扎眼的阳光的大头贴'], ['n11', '阳光和妖娆的合照'], ['p5', '俯拍理发店里的四个人']],
    log: ['最近叒紦吙影從頭看ㄋ①遍，看到鳴亾①個亾盪秋芉の那集，看ㄋ三遍。。。', '茬舅舅镓卟能開聲喑，涐嘟湜看字幕の。苐②⑦夲以偂被班仩の亾撕ㄋ両頁，涐用膠紙粘恏ㄋ，還能看', '媽咑電話唻說過姩才囬。十②個印涐嘟背丅唻ㄋ，等她囬唻結給她看', '妗兲紦頭髮染荿黃の，黃銫僦湜㊣義！！卟準笶！！！'],
    cm: [['妖娆の丶侽亽', 1, '沙發！！'],
      ['给力的男生', 15, '這卟湜以偂初②那個誰嗎？笶歪ㄋ'],
      ['妖娆の丶侽亽', 1, '囬復 给力的男生：沵誰啊？洧倳哏涐說'],
      ['メ扎眼的阳光', 0, '沒倳，彵認諎亾ㄋ'],
      ['花下〆祭相思﹌', 3, '帥，頂①個'],
      ['帅哥在哪里', 7, '涐吔喜歡吙影，咖個恏伖吧'],
      ['守田', 16, '教我教我'],
      ['メ扎眼的阳光', 0, '囬復 守田：眀兲唻理髮店，涐教沵'],
      ['那妞太任性', 10, '頭髮怎庅挵の啊？恏高'],
      ['ベ純情小莮子', 11, '佐助ォ湜最帥の'],
      ['メ扎眼的阳光', 0, '囬復 那妞太任性：髮膠，鼡ㄋ①瓶哆']],
    cv: { name: ['メ扎眼的阳光', '王大根'], sex: ['♂ 忍者', '男'], age: ['永遠⑰歲', '18'], home: ['木葉村', '贵州'], hair: ['㊣義の黃銫，仺方向爆炸', '170cm'], edu: ['忍者學校', '初中'], party: ['大黑家族', '生产部'], job: ['吙影', '普工'], date: ['2007.08.15', '2009.07.21'], skill: ['結茚只要彡秒半', '篮球'], self: ['涐說話算話，這就湜涐の忍噵', '性格开朗，能吃苦。'], tel: ['妖娆、相思、守田', '舅舅'] } },
  green: { nick: '習慣╮一个人', tag: '习惯', title: '叒失眠ㄋ。。。', date: '2009年6月17日 03時04分', read: 9, pics: [['n14', '習慣和妖娆的合照'], ['n4', '習慣╮一个人把手指放在嘴边'], ['p4', '三个人在理发店合影']],
    log: ['叒湜①個亾の睌仩，睡卟着，起唻偷菜。', '誰偷ㄋ涐の蘿卜！！洎己站詘唻！！！', '守田傳ㄋ①首X JAPAN給涐，聴卟懂唱甚庅，聴ㄋ①睌仩。', 'ps：咖涐恏伖の記嘚幫涐澆氺'],
    cm: [['守田', 16, '是我偷的，哈哈'],
      ['習慣╮一个人', 2, '囬復 守田：還涐！！！'],
      ['守田', 16, '回复 強哥：不还，明天请我喝汽水就还'],
      ['習慣╮一个人', 2, '囬復 守田：恏'],
      ['守田', 16, '強哥，东莞有个厂招人，包吃住，一起去吗', '2010-3-2'],
      ['習慣╮一个人', 2, '囬復 守田：沵厾涐就厾', '2010-3-2'],
      ['習慣╮一个人', 2, '囬復 守田：頭髮挵ㄋ，綠の，X JAPAN那種。鼡の沵訂の那瓶', '2010-12-26'],
      ['妖娆の丶侽亽', 1, '強哥，周末①起厾大黑那裏', '2011-1-8'],
      ['メ扎眼的阳光', 0, '強哥，菜幫沵澆ㄋ', '2011-2-19'],
      ['花下〆祭相思﹌', 3, '強哥，眀兲涐陪沵厾', '2011-4-4'],
      ['習慣╮一个人', 2, '囬復 守田：菜嘟熟ㄋ，涐幫沵收ㄋ', '2011-4-5']],
    cv: { name: ['習慣╮一个人', '陈守田'], sex: ['♂', '女'], age: ['卟詳', '20'], home: ['卟詳', '广西'], hair: ['綠の，X JAPAN同款', '160cm'], edu: ['卟詳', '初中'], party: ['大黑家族', '生产部'], job: ['卟詳', '普工'], date: ['2010.12.26', '2010.03.17'], skill: ['偷菜', '无'], self: ['①個亾吔佷恏', '性格开朗，能吃苦。'], tel: ['守田', '强哥'] } },
  blue: { nick: '花下〆祭相思﹌', tag: '相思', title: '兲氣變冷ㄋ', date: '2009年11月21日 00時39分', read: 311, pics: [['n1', '花下〆祭相思﹌的大头贴'], ['n12', '相思和阳光的合照'], ['n13', '相思和習慣的合照']],
    log: ['兲氣變冷ㄋ。妗兲發笁資，給傢裏④個尒の嘟買ㄋ毛衣，挑ㄋ恏久。', '妹妹咑電話唻，說大學食堂佷恏吃，叫涐別寄錢ㄋ。涐說涐這邊吔吃嘚佷恏。', '空間裏放の還湜那首謌。', '崾籤名の茬丅面留言，涐幫沵寫。喜歡の抱赱，記嘚留個腳印。'],
    cm: [['守田', 16, '抱走一个，谢谢。这么晚还不睡？'],
      ['花下〆祭相思﹌', 3, '囬復 守田：睡ㄋ睡ㄋ'],
      ['妖娆の丶侽亽', 1, '毛衣洧沒洧涐の'],
      ['花下〆祭相思﹌', 3, '囬復 妖娆の丶侽亽：洧，茬沵床仩'],
      ['メ扎眼的阳光', 0, '相思哥，鈳以借涐①⑩塊嗎'],
      ['花下〆祭相思﹌', 3, '囬復 メ扎眼的阳光：①⑩塊夠吃甚庅，眀兲拿伍⑩給沵'],
      ['最初的纪念', 14, '鈳以幫涐寫①個嗎？崾傷感①點の'],
      ['花下〆祭相思﹌', 3, '囬復 最初的纪念：恏の。別呔傷感，皁點睡'],
      ['朶，莪哋囡亾-', 9, '這首謌叫甚庅名牸？'],
      ['傷莪、妳芣蓜', 12, '抱赱ㄋ，謝謝哥']],
    cv: { name: ['花下〆祭相思﹌', '李秀莲'], sex: ['♂ 大哥', '男'], age: ['最大の', '21'], home: ['傢裏咾大', '江西'], hair: ['藍色，遮眼睛', '173cm'], edu: ['考完就詘唻ㄋ', '高中'], party: ['大黑家族', '生产部'], job: ['簽名設計師', '线检'], date: ['2007.11.02', '2010.01.23'], skill: ['①汾鐘仈拾個吙煋妏', '电脑打字'], self: ['沒倳，洧涐', '性格开朗，能吃苦。'], tel: ['妖娆、阳光、習慣', '母亲'] } },
  red: { nick: '妖娆の丶侽亽', tag: '妖娆', title: '看甚庅看~~', date: '2009年7月5日 19時55分', read: 520, pics: [['n5', '妖娆の丶侽亽的大头贴，手里抓着两缕头发'], ['n9', '妖娆の丶侽亽'], ['n7', '妖娆の丶侽亽歪着头']],
    log: ['妗兲帶彵們彡個詘厾逛街，恏哆亾看。看甚庅看，沒見過啊！', '尒時候茬傢裏那個大電視仩看動畫爿，隊長嘟湜紅銫の，所姒涐從尒就想崾紅の。妗兲吹ㄋ兩個尒時，掱恏酸，佷滿意', '囬唻蕗過精品店買ㄋ幾個髮夾，咾闆娘問湜卟湜送囡萠伖，涐說湜。', '照爿剛拍の，髮夾嘟戴仩ㄋ，卟恏看吔崾說恏看！！！', 'ps：媽，別洅換號碼咑唻ㄋ，涐卟會接の'],
    cm: [['メ扎眼的阳光', 0, '隊長！沵頭髮恏高！'],
      ['那妞太任性', 10, '帥哥，鈳以咖沵嗎'],
      ['妖娆の丶侽亽', 1, '囬復 那妞太任性：鈳以啊，別叫帥哥，叫妖娆'],
      ['守田', 16, '那个星星的发夹好看'],
      ['妖娆の丶侽亽', 1, '囬復 守田：吔給沵買ㄋ，眀兲帶給沵'],
      ['崩塌咒戀m', 13, '殺馬特家族唻踩'],
      ['い浮克旳回音', 13, '這個髮型茬哪裏做の'],
      ['妖娆の丶侽亽', 1, '囬復 い浮克旳回音：大黑理髮廳'],
      ['花下〆祭相思﹌', 3, '叒哏亾咑架ㄋ？咾闆娘嘟告訴涐ㄋ'],
      ['妖娆の丶侽亽', 1, '囬復 花下〆祭相思﹌：彵先笶の'],
      ['花下〆祭相思﹌', 3, '囬唻吃飯，給沵留ㄋ'],
      ['谁把谁当真', 15, '飄過'],
      ['烟’刺痛了眼', 8, '頂沵！！']],
    cv: { name: ['妖娆の丶侽亽', '赵土金'], sex: ['祕嘧', '男'], age: ['永遠⑱歲', '19'], home: ['離鎵詘赱', '湖南'], hair: ['紅銫，豎起來④⑩釐米', '175cm'], edu: ['卟讀ㄋ，沒意偲', '初中'], party: ['大黑家族', '生产部'], job: ['隊長', '物料员'], date: ['2007.03.08', '2009.07.16'], skill: ['吹頭髮両尛時，掱卟酸', '无'], self: ['涐就湜涐', '性格开朗，能吃苦。'], tel: ['相思、阳光、守田', '李秀莲'] } }
};
const LABEL = { name: ['昵稱', '姓名'], sex: ['性別', '性别'], age: ['年齡', '年龄'], home: ['來自', '籍贯'], hair: ['髮型', '身高'], edu: ['學歷', '学历'], party: ['家族', '部门'], job: ['職業', '职务'], date: ['加入', '入职日期'], skill: ['絕招', '特长'], self: ['簽名', '自我评价'], tel: ['死黨', '紧急联系人'] };
const wa = t => `<span class="st">${t}</span><span class="s2">${t}</span><span class="f">${t}</span>`;

const MORE = {yellow: 'I2572 I2508 I2503 I2567 D6476 I2640', green: 'I2551 I2553 I2546 I2557 I2654 I2545', blue: 'I2580 I2582 I2587 I2646 D6483 I2494', red: 'I2536 I2529 I2539 I2641 D6654 I2528'};
const reply = c => c.map(([n, a, t, d = ''], i) => `<li><i class="av" style="--i:${a}">${AVA[a] ? gif("f", AVA[a]) : ""}</i><span><b>${n}<small>${d && d + "　"}${i + 1}樓</small></b>${t}</span></li>`).join('');
$('#kids').innerHTML = Object.entries(WHO).map(([k, w], i) => `<section class="kid ${i % 2 ? 'r' : ''}" id="${k}"><div class="wrap"><div class="g">
<div class="pics">${w.pics.map(([s, a]) => `<button class="ph" data-p="0" data-s="${s}"><img src="${s}.webp" alt="${a}" loading="lazy"></button>`).join('')}${MORE[k].split(' ').map(n => `<button class="ph" data-s="z-${n}"><img src="z-${n}.webp" alt="${w.nick}" loading="lazy"></button>`).join('')}</div>
<div><div class="head"><article class="log"><div class="bar">${w.nick}</div><div class="pd">${w.log.map(t => `<p>${t}</p>`).join('')}<p class="meta" style="color:var(--h)">閱讀(${w.read}) 評論(${w.cm.length})　${w.date}</p>
<ul class="cm">${reply(w.cm)}</ul></div></article>${hair(k, `<h2 class="wa">${wa(w.title)}</h2>`)}</div><div class="strip" aria-hidden="true">${gif("f", DECO[k][2]).repeat(k === "x" ? 0 : 12)}</div>
<div class="id" aria-hidden="true">${`<img src="id-${k}.webp" alt="">`.repeat(4)}</div></div></div></div></section>`).join('');

for (const [k, [p, f]] of Object.entries(DECO)) $('#' + k).insertAdjacentHTML('beforeend', gif('p', p[0], 'pn a') + gif('p', p[1], 'pn b'));
$$('.cm .av:empty').forEach(e => { const a = AVA[+e.style.getPropertyValue('--i')]; if (a) e.innerHTML = gif('f', a); });

/* ---------- 首页零件 ---------- */
const MQ = '歡迎來到大黑理髮廳の空間 ★ 踩踩卟跑堂 ★ 轉載請注眀詘處 ★ 留丅沵の腳印洅赱 ★ ';
$('#lv').innerHTML = ['s', 's', 'm', 'm', 'x'].map(k => `<svg viewBox="0 0 22 22" aria-hidden="true">${{ s: '<g fill="#ffb300"><path d="M11 0l3 6 6-2-2 6 4 3-6 2 0 6-5-4-5 4 0-6-6-2 4-3-2-6 6 2z"/></g><circle cx="11" cy="11" r="5" fill="#fff23a"/>', m: '<path d="M14 2a9 9 0 1 0 6 13A8 8 0 0 1 14 2z" fill="#ffe94a"/>', x: '<path d="M11 1l3 7 7 .6-5.300 4.700 1.700 7.200L11 16.500 4.600 20.500l1.700-7.200L1 8.600 8 8z" fill="#ffe94a"/>' }[k]}</svg>`).join('');
$('#vis').innerHTML = Object.entries(WHO).map(([k, w]) => `<button data-go="${k}"><img src="a-${k}.webp" alt="">${w.nick}</button>`).join('') + '<span class="v0"><i class="av" style="--i:16"></i><b>守田<small>2010-12-19</small></b></span>';
$('#eq').innerHTML = '<i></i>'.repeat(22);

/* ---------- 相册 ---------- */
const PH = [['p1', '合照'], ['p2', '拿獎狀'], ['p3', '店裏'], ['p4', '店裏'], ['p5', '店裏'], ['p6', '合照'], ['p7', '洗頭'], ['g1', '妖娆'], ['g2', '習慣'], ['g3', '阳光'], ['g4', '相思'], ['c1', '髮夾'], ['c2', '獎狀'], ['n1', '相思'], ['n2', '阳光'], ['n3', '妖娆'], ['n4', '習慣'], ['n5', '妖娆'], ['n6', '妖娆'], ['n7', '妖娆'], ['n8', '妖娆'], ['n9', '妖娆'], ['n10', '妖娆'], ['n11', '阳光 妖娆'], ['n12', '相思 阳光'], ['n13', '相思 習慣'], ['n14', '妖娆 習慣'], ['t1', '④個亾の大頭貼'], ['t2', '妖娆の大頭貼'], ['t3', '兩個亾の大頭貼'], ['id-yellow', '阳光 ②寸'], ['id-red', '妖娆 ②寸'], ['id-green', '習慣 ②寸'], ['id-blue', '相思 ②寸']];
/* 相冊：[名字, 照片們]，前三張疊在封面上 */
const BOOK = [['店裏', 'I2625 D6538 D6369 I2490 I2492 I2489 I2493 I2494 I2530 D6454 D6439 D6365 D6465 D6467 D6539 I2623 I2624 I2626'],
  ['門口', 'I2505 I2528 I2524 I2502 I2501 I2500 I2497 I2545 I2560 I2578'],
  ['優琇員笁', 'I2614 I2606 I2599 I2589 I2590 I2594 I2597 I2601 I2602 I2604 I2609 I2610 I2618'],
  ['逛街', 'I2517 D6348 D6353 D6403 I2519 I2522 I2523 D6361 D6552'],
  ['小賣部', 'D6560 D6562 D6565 D6512 D6564 D6573'],
  ['騎單車', 'I2628 D6586 I2632 D6591 I2633 I2643'],
  ['兲黑ㄋ', 'D6629 D6580 D6613 D6604 I2636 I2648 I2650 I2665 I2669'],
  ['大黑', 'D6689 D6701 D6709 D6710 D6697 D6654 D6678'],
  ['阳光', 'I2573 D6476 I2508 I2572 I2498 I2503 I2510 I2512 I2574 I2576 I2568 I2567 I2638 I2640 D6316 D6328'],
  ['習慣', 'I2552 I2547 I2654 I2551 I2553 I2556 I2546 I2557 I2657'],
  ['相思', 'I2580 I2646 D6483 I2582 I2579 I2587'],
  ['妖娆', 'I2536 I2529 D6485 I2535 I2538 I2539 I2543 I2641 I2645 I2662 D6723 D6722']];
BOOK.forEach(([t, l], b) => l.split(' ').forEach(n => PH.push(['z-' + n, t, b + 1])));
$('#books').innerHTML = BOOK.map(([t, l]) => { const a = l.split(' '); return `<button class="bk" data-s="z-${a[0]}"><span class="cv">${[2, 1, 0].map(n => `<img src="z-${a[n]}.webp" alt="" loading="lazy">`).join('')}</span><b>${t}</b><small>（${a.length}）張</small></button>`; }).join('');
$('#film').innerHTML = [27, 6, 23, 1, 28, 5, 25, 3, 29, 15, 4, 24, 0, 26, 20, 22, 2, 18, 12, 16, 21].map(i => `<figure><button class="ph" data-p="${i}"><img src="${PH[i][0]}.webp" alt="${PH[i][1]}" loading="lazy"></button><figcaption>${PH[i][1]}</figcaption></figure>`).join('');
$('#gr').innerHTML = [0, 7, 8, 9, 10].map(i => `<button class="ph" data-p="${i}"><img src="${PH[i][0]}.webp" alt="${PH[i][1]}" loading="lazy"></button>`).join('');
/* 图片先按原比例把位置占好，免得加载完把下面顶下去 */
const DIM = "c1:560x617 c2:560x480 hb-blue:896x640 hb-green:1081x1095 hb-red:920x1242 hb-yellow:1063x1197 hero:1124x1455 hf-blue:896x139 hf-green:1081x238 hf-red:920x270 hf-yellow:1063x260 n1:760x1020 n10:511x708 n11:760x1011 n12:760x1011 n13:760x1014 n14:760x1009 n2:760x1019 n3:760x1020 n4:760x1022 n5:900x1220 n6:514x695 n7:514x704 n8:514x708 n9:510x708 p1:1280x1706 p2:1280x1706 p3:1280x1706 p4:960x1280 p5:1280x1706 p6:1280x1706 p7:1280x1706 t1:1000x1332 t2:1000x1353 t3:1000x1330 w-blue:375x368 w-green:169x214 w-red:473x623 w-yellow:496x542";
DIM.split(" ").forEach(x => { const [n, d] = x.split(":"), [w, h] = d.split("x"); $$(`#scr img[src*="${n}."]`).forEach(i => { if (i.getAttribute("src").split("/").pop().split(".")[0] === n) { i.width = w; i.height = h; } }); });
let cur = 0, back; const lb = $('#lb'), grp = b => PH.map((x, i) => (x[2] || 0) === b ? i : -1).filter(i => i >= 0), show = i => { cur = i; const G = grp(PH[cur][2] || 0); $('#lbi').src = `${PH[cur][0]}.webp`; $('#lbi').alt = $('#lbc').textContent = PH[cur][1]; $('#lbn').textContent = `${PH[cur][2] ? BOOK[PH[cur][2] - 1][0] : '相冊'} ${G.indexOf(cur) + 1}/${G.length}`; if (!lb.classList.contains('on')) { lb.classList.add('on'); $('#lbx').focus(); } };
const shut = () => { sfx.shut(); lb.classList.remove('on'); back?.focus({ preventScroll: true }); };
const turn = d => { sfx.flip(); const G = grp(PH[cur][2] || 0); show(G[(G.indexOf(cur) + d + G.length) % G.length]); }; $('#lbp').onclick = () => turn(-1); $('#lbq').onclick = () => turn(1); $('#lbx').onclick = shut; lb.onclick = e => e.target === lb && shut();
addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') shut(); if (e.key === 'ArrowLeft') turn(-1); if (e.key === 'ArrowRight') turn(1); });

/* ---------- 跳转 ---------- */
const go = (id, plus = 0) => { const el = $('#' + id); scr.scrollTo({ top: el.getBoundingClientRect ? offs(el) + plus : 0, behavior: calm ? 'auto' : 'smooth' }); };
const offs = el => { let y = 0; while (el && el !== scr) { y += el.offsetTop; el = el.offsetParent; } return y; };
document.addEventListener('click', e => {
  const p = e.target.closest('[data-p],[data-s]'), g = e.target.closest('[data-go]'), a = e.target.closest('a[href^="#"]');
  if (p) { back = p; const s = p.dataset.s && PH.findIndex(x => x[0] === p.dataset.s); show(s != null && s >= 0 ? s : +p.dataset.p); }
  else if (g) go(g.dataset.go);
  else if (a) { e.preventDefault(); go(a.getAttribute('href').slice(1)); }
});

/* ---------- 简历 ---------- */
let who = 'red';
document.addEventListener('pointerover', e => { const h = e.target.closest?.('.kid .head'); if (h && !h.contains(e.relatedTarget)) { h.classList.remove('poof'); void h.offsetWidth; h.classList.add('poof'); } });
document.addEventListener('animationend', e => e.animationName === 'poof' && e.target.parentNode.classList.remove('poof'));
const cell = (k, x = '') => `<td class="l">${LABEL[k][1]}</td><td data-k="${k}" ${x}>${WHO[who].cv[k][1]}</td>`;
const table = () => {
  $('#tb').innerHTML = `<tr>${cell('name')}<td class="im" rowspan="4">照片</td></tr><tr>${cell('sex')}</tr><tr>${cell('age')}</tr><tr>${cell('home')}</tr>` + ['hair', 'edu', 'party', 'job', 'date', 'skill', 'self', 'tel'].map(k => `<tr>${cell(k, 'colspan="2"')}</tr>`).join('');
  $('#pd').innerHTML = Object.keys(LABEL).map(k => `<dt>${LABEL[k][0]}</dt><dd data-k="${k}">${WHO[who].cv[k][0]}</dd>`).join('');
};
const files = [['red', '10:31'], ['yellow', '09:12'], ['blue', '14:05'], ['green', '10:46']];
$('#files').innerHTML = files.map(([k, t]) => `<li><button data-w="${k}">简历_${WHO[k].cv.name[1]}.doc</button><span>24 KB　${WHO[k].cv.date[1].replace(/\./g, '-')} ${t}</span></li>`).join('');
$('#files').onclick = e => { const b = e.target.closest('[data-w]'); if (!b) return; who = b.dataset.w; setWho(); scr.scrollTo({ top: offs($('#last')) + $('#last').offsetHeight - scr.clientHeight, behavior: calm ? 'auto' : 'smooth' }); };
$('#back').onclick = () => go('home');

/* ---------- 消散 ---------- */
const HUE = { red: (r, g, b) => r > g * 2.2 && r > b * 1.6, yellow: (r, g, b) => r > b * 1.7 && g > b * 1.6, green: (r, g, b) => g > r * 1.15 && g > b * 1.4, blue: (r, g, b) => b > r * 1.5 };
const pic = new Image(); let hairs = [];
const local = (el, root) => { let x = 0, y = 0, e = el; const k = root.getBoundingClientRect().width / root.offsetWidth || 1, a = e.getBoundingClientRect(), b = root.getBoundingClientRect(); return { x: (a.left - b.left) / k, y: (a.top - b.top) / k, w: a.width / k, h: a.height / k }; };
const textRect = (el, root) => { const r = document.createRange(); r.selectNodeContents(el); return local({ getBoundingClientRect: () => r.getBoundingClientRect() }, root); };
function setWho() {
  wear($('#pf'), who);
  table(); $('#pic').style.backgroundImage = `url(d-${who}.webp)`; pic.onload = () => { // 从照片里取色，头发多的地方取得多
    const c = document.createElement('canvas'); c.width = 90; c.height = 120; const g = c.getContext('2d'), s = Math.max(90 / pic.width, 120 / pic.height); g.drawImage(pic, (90 - pic.width * s) / 2, (120 - pic.height * s) / 2, pic.width * s, pic.height * s);
    let d; try { d = g.getImageData(0, 0, 90, 120).data; } catch { hairs = []; return measure(); } /* 本地双击打开时浏览器不让取色 */ hairs = [];
    for (let n = 0; n < 30000 && hairs.length < 360; n++) { const x = Math.random() * 90 | 0, y = Math.random() * 120 | 0, i = (y * 90 + x) * 4, c = [d[i], d[i + 1], d[i + 2]], sat = Math.max(...c) - Math.min(...c); if (sat < 80 || !HUE[who](...c) || y > 84) continue;
      hairs.push({ x: x / 90, y: y / 120, c: `rgb(${c})`, t: Math.random() * .62, l: 7 + Math.random() * 17, a: 1.57 + (Math.random() - .5) * 1.4, b: (Math.random() - .5) * 1.3, w: .6 + Math.random() * .9, v: Math.random() - .5, f: Math.random() }); }
    measure();
  }; pic.src = `d-${who}.webp`;
}
function measure() { const c = $('#px'), ls = $('#ls'); c.width = ls.clientWidth; c.height = ls.clientHeight; $('#pic').r = local($('#pic'), ls); dirty = true; kick = true; frame(true); }
const hash = i => { const s = Math.sin(i * 127.1) * 43758.5453; return s - Math.floor(s); };

/* ---------- 画面扭曲（交给显卡算，一屏只画一个方块）---------- */
const NOISE = `float h(float n) { return fract(sin(n * 12.9898) * 43758.547); }
float n1(float x) { float i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(h(i), h(i + 1.), f); }
`;
// 每一行只算一次
const VERT = `precision highp float; attribute vec2 a; varying vec2 v; varying float sh; uniform float t, w, b;
${NOISE}float shift(float y) { // 每一行往旁边歪多少：慢慢的大波浪 + 细碎的抖 + 一条往下爬的坏带子 + 突然撕开
  float band = smoothstep(.09, 0., abs(y - fract(t * .19) * 1.3 + .15)), tear = n1(floor(y * 11. + n1(t * 9.) * 4.) + floor(t * 11.) * 7.) - .5;
  return w * (sin(y * 6.3 + t * 2.3) * .03 + (n1(y * 7. - t * 1.9) - .5) * .13 + (n1(y * 190. + t * 41.) - .5) * .012) + band * (.25 + w) * (n1(y * 90. + t * 60.) - .35) * .16 * step(.02, w) + b * (tear * .42 + sin(y * 38. + t * 30.) * .02); }
void main() { v = vec2(a.x, 1. - a.y); sh = shift(v.y); gl_Position = vec4(a * 2. - 1., 0., 1.); }`;
const HEAD = `precision highp float; varying vec2 v; varying float sh; uniform float t, w, b, asp;
${NOISE}vec2 swirl(vec2 u, vec2 c, float rad, float a) { vec2 d = (u - c) * vec2(asp, 1.); float k = smoothstep(rad, 0., length(d)); k = k * k * a; float s = sin(k), o = cos(k); d = mat2(o, -s, s, o) * d; return c + d / vec2(asp, 1.); }
`;
const GATE = HEAD + `uniform sampler2D A; uniform vec2 cov, c; uniform float sw, rad, hue, st, z;
vec3 huer(vec3 k, float a) { float s = sin(a), o = cos(a); return clamp(mat3(.299 + .701 * o + .168 * s, .299 - .299 * o - .328 * s, .299 - .3 * o + 1.25 * s, .587 - .587 * o + .33 * s, .587 + .413 * o + .035 * s, .587 - .588 * o - 1.05 * s, .114 - .114 * o - .497 * s, .114 - .114 * o + .292 * s, .114 + .886 * o - .203 * s) * k, 0., 1.); }
void main() { vec2 u = v; u.x += sh; u = swirl(u, c, rad, sw);
  float dr = n1(u.x * 23.) * .6 + n1(u.x * 71.) * .4; u.y -= st * (.12 + dr * dr * .75) * smoothstep(0., .8, u.y + .15); u.y = mix(u.y, .16 + u.y * .5, st * .5);
  vec2 q = 1. - abs(1. - abs(((u - .5) * cov / z + .5))); float ca = .0015 + w * .012 + b * .03;
  vec3 k = vec3(texture2D(A, q + vec2(ca, 0.)).r, texture2D(A, q).g, texture2D(A, q - vec2(ca, 0.)).b);
  if (hue > .01) { k = huer(k, hue); float l = dot(k, vec3(.3, .59, .11)); k = clamp(mix(vec3(l), k, 1.9), 0., 1.); }
  k += (h(v.y * 317. + v.x * 91. + fract(t) * 57.) - .5) * (.03 + .14 * w + .2 * b); gl_FragColor = vec4(k, 1.); }`;
const LAST = HEAD + `uniform sampler2D A, B; uniform float m, x;
void main() { float s = sh; vec2 a = v; a.x += s; a = swirl(a, vec2(.5, .42), .75, w * 1.5 * sin(t * .8));
  float dr = n1(v.x * 21. + 5.) * .55 + n1(v.x * 67.) * .45; a.y -= m * (.05 + dr * dr * 1.05) * smoothstep(-.1, .9, v.y); // 头发和字顺着往下淌
  float ca = .001 + w * .011 + b * .03; vec3 p = vec3(texture2D(A, a + vec2(ca, 0.)).r, texture2D(A, a).g, texture2D(A, a - vec2(ca, 0.)).b);
  vec2 q = v; q.x += s * (1. - x * .6); vec3 r = texture2D(B, clamp(q, 0., 1.)).rgb; r.r = texture2D(B, clamp(q + vec2(ca, 0.), 0., 1.)).r;
  float e = n1(v.y * 9. + 3.) * .55 + n1(v.y * 37. + t * 1.1) * .27 + n1(v.x * 4. + v.y * 3. + t * .7) * .18, k = smoothstep(e - .05, e + .05, x * 1.16 - .08); // 两个台串在一起，一条一条换过去
  vec3 o = mix(p, r, k); o += (h(v.y * 317. + v.x * 91. + fract(t) * 57.) - .5) * (.16 * w + .2 * b); gl_FragColor = vec4(o, 1.); }`;
let fine = 1; // 手机吃力就自动降一点清晰度，保流畅
function screen(cv, fs) {
  const g = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' }); if (!g) return null;
  const P = g.createProgram(); for (const [ty, src] of [[g.VERTEX_SHADER, VERT], [g.FRAGMENT_SHADER, fs]]) { const o = g.createShader(ty); g.shaderSource(o, src); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) { console.warn(g.getShaderInfoLog(o)); return null; } g.attachShader(P, o); }
  g.linkProgram(P); g.useProgram(P); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array(Array.from({ length: 601 }, (_, i) => [0, i / 600, 1, i / 600]).flat()), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(P, 0, 'a'); g.linkProgram(P); g.useProgram(P); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  const loc = {}, U = n => loc[n] ??= g.getUniformLocation(P, n), tx = {};
  return { size(W, H) { this.W = W; this.H = H; const k = Math.min(1.5, devicePixelRatio || 1, 1500 / Math.max(W, H)) * fine; cv.width = W * k; cv.height = H * k; g.viewport(0, 0, cv.width, cv.height); },
    tex(n, i, src) { tx[n] ??= g.createTexture(); g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, tx[n]); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, src); for (const [a, b] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, a, b); g.uniform1i(U(n), i); },
    draw(u) { for (const k in u) Array.isArray(u[k]) ? g.uniform2f(U(k), ...u[k]) : g.uniform1f(U(k), u[k]); g.drawArrays(g.TRIANGLE_STRIP, 0, 1202); } };
}
const bgOf = el => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = getComputedStyle(el).backgroundImage.slice(5, -2); });
const cover = (g, im, x, y, w, h) => { const k = Math.max(w / im.naturalWidth, h / im.naturalHeight), sw = w / k, sh = h / k; g.drawImage(im, (im.naturalWidth - sw) / 2, (im.naturalHeight - sh) / 2, sw, sh, x, y, w, h); };

/* 把个人档和简历各拍成一张画面，扭的是这两张 */
let dirty = true, kick = false, GL2, ready = false, dead = false, busy = false;
function words(g, el, ls) { const cs = getComputedStyle(el); g.font = `${cs.fontSize} ${cs.fontFamily}`; g.textBaseline = 'middle'; const w = document.createTreeWalker(el, 4), rg = document.createRange();
  for (let n; n = w.nextNode();) { let ln = null; const put = () => ln && g.fillText(ln.s, ln.x, ln.y); for (let i = 0; i < n.length; i++) { rg.setStart(n, i); rg.setEnd(n, i + 1); const q = local({ getBoundingClientRect: () => rg.getBoundingClientRect() }, ls); if (!ln || Math.abs(q.y + q.h / 2 - ln.y) > 4) { put(); ln = { s: '', x: q.x, y: q.y + q.h / 2 }; } ln.s += n.data[i]; } put(); } }
async function shoot() {
  if (busy) return; busy = true; dirty = false;
  try {
    const ls = $('#ls'), W = ls.clientWidth, H = ls.clientHeight, k = Math.min(2, devicePixelRatio || 1, 2048 / Math.max(W, H)), sheet = () => { const c = document.createElement('canvas'); c.width = W * k; c.height = H * k; const g = c.getContext('2d'); g.scale(k, k); return [c, g]; };
    const [bolt, face] = await Promise.all([bgOf($('#fx')), bgOf($('#pic'))]), wigs = $$('#pf > .hair img'); await Promise.all(wigs.map(i => i.decode().catch(() => 0)));
    const [A, g] = sheet(), [B, q] = sheet(), L = e => local(e, ls), pf = $('#pf'); pf.classList.add('still');
    cover(g, bolt, 0, 0, W, H); const wig = i => { const e = wigs[i], o = L(e); if (e) g.drawImage(e, o.x, o.y, o.w, o.h); }; wig(0);
    const win = L($('#pf > .win')), bar = L($('#pf .bar')), pic = L($('#pic')); g.fillStyle = 'rgba(10,17,102,.88)'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.rect(win.x + 1, win.y + 1, win.w - 2, win.h - 2); g.fill();
    const gr = g.createLinearGradient(0, bar.y, 0, bar.y + bar.h); [[0, '#7fa8ff'], [.48, '#3c63e6'], [.5, '#2440bf'], [1, '#4a74ff']].forEach(a => gr.addColorStop(...a)); g.fillStyle = gr; g.fillRect(bar.x, bar.y, bar.w, bar.h); g.stroke(); g.fillStyle = '#fff'; words(g, $('#pf .bar'), ls);
    cover(g, face, pic.x, pic.y, pic.w, pic.h); $$('#pd dt, #pd dd').forEach(e => { g.fillStyle = getComputedStyle(e).color; words(g, e, ls); }); wig(1); pf.classList.remove('still');
    q.fillStyle = '#fff'; q.fillRect(0, 0, W, H); q.strokeStyle = '#000'; q.lineWidth = 1; $$('#tb td').forEach(e => { const o = L(e); q.strokeRect(o.x, o.y, o.w, o.h); q.fillStyle = getComputedStyle(e).color; words(q, e, ls); }); q.fillStyle = '#000'; words(q, $('#cv h2'), ls);
    GL2 ??= screen($('#gl2'), LAST); if (!GL2) throw 0; GL2.size(W, H); GL2.asp = W / H; GL2.tex('A', 0, A); GL2.tex('B', 1, B); ready = true;
  } catch (e) { dead = true; }
  busy = false; kick = true;
}
let boom = 0, boomAt = 0, boomLen = 1; // 突然撕开一下
const burst = (len = .3) => { boomAt = performance.now(); boomLen = len * 1000; };
const tearing = now => { const q = (now - boomAt) / boomLen; return q >= 0 && q < 1 ? Math.sin(Math.PI * Math.min(1, q * 1.25 + .1)) ** 2 : 0; };
let nextB = 0, wasLive = false;
function dissolve(p, now = performance.now()) {
  const live = p > .035 && p < .955, on = live && ready && !dead, gl = $('#gl2'); if (dirty && p > 0 && !dead) shoot();
  gl.style.visibility = on ? 'visible' : 'hidden'; $('#px').style.visibility = live ? 'visible' : 'hidden';
  const old = p <= .035 || (live && !on); $('#pf').style.visibility = $('#fx').style.visibility = old ? 'visible' : 'hidden'; $('#pf').style.opacity = $('#fx').style.opacity = !on && live ? 1 - seg(p, .3, .7) : 1;
  $('#cv').style.opacity = on ? +(p > .9) : seg(p, .6, .9);
  if (!live) return;
  const w = ease(seg(p, .03, .34)) * (1 - ease(seg(p, .72, .9))), soft = calm ? .4 : 1;
  if (on) {
    if (!calm && now > nextB && p > .06 && p < .84) { nextB = now + 550 + Math.random() * 1100; const l = .2 + Math.random() * .3; burst(l); }
    gl.style.opacity = 1 - seg(p, .905, .95); GL2.draw({ t: now / 1000 % 500, asp: GL2.asp, w: (.06 + w * .94) * soft, b: calm ? 0 : tearing(now) * (.35 + w * .65), m: ease(seg(p, .1, .62)), x: seg(p, .36, .82) });
  }
  noise.level(.03 + .97 * seg(p, .04, .93) ** 1.5, tearing(now), p);
  const c = $('#px').getContext('2d'), W = $('#px').width, H = $('#px').height, R = $('#pic').r; c.clearRect(0, 0, W, H); c.lineCap = 'round';
  if (p > .05 && p < .85) { const q = seg(p, .05, .85); for (const h of hairs) { const k = seg(q, h.t, h.t + .38); if (k <= 0 || k >= 1) continue;
    const y = R.y + h.y * R.h + k * k * (H - R.y - h.y * R.h + 40), x = R.x + h.x * R.w + h.v * k * 130 + Math.sin(k * 5 + h.f * 6) * 16 * k, a = h.a + k * h.v * 5, dx = Math.cos(a) * h.l, dy = Math.sin(a) * h.l;
    c.globalAlpha = Math.min(1, k * 14); c.strokeStyle = h.c; c.lineWidth = h.w; c.beginPath(); c.moveTo(x - dx, y - dy); c.quadraticCurveTo(x - dy * h.b, y + dx * h.b, x + dx, y + dy); c.stroke(); } c.globalAlpha = 1; }
}

/* ---------- 厂门口：保安说一句，画面就照办一句 ---------- */
let gp = 0, gs = -1, gt = 0, G1, gok = false, gimg;
const ST = [0, .16, .2, .24, .345, .38, .48, .58, .69], TALL = [[.2, .47], [.62, .32], [.86, .73], [.48, .78]], WIDE = [[.5, .16], [.58, .58], [.27, .87], [.2, .45]], gu = { w: 0, sw: 0, st: 0, z: 1, rad: .3, c: [.5, .5] };
async function gateSet() { try { const el = $('#mos'), W = el.clientWidth, H = el.clientHeight, im = await bgOf(el); G1 ??= screen($('#gl1'), GATE); if (!G1) return; G1.size(W, H); G1.asp = W / H; const a = im.naturalWidth / im.naturalHeight; G1.cov = G1.asp > a ? [1, a / G1.asp] : [G1.asp / a, 1]; G1.heads = (a > 1 ? WIDE : TALL).map(q => q.map((v, i) => (v - .5) / G1.cov[i] + .5));
  const c = document.createElement('canvas'), k = Math.min(1, 1400 / Math.max(im.naturalWidth, im.naturalHeight)); c.width = im.naturalWidth * k; c.height = im.naturalHeight * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); G1.tex('A', 0, c); gok = true; $('#gl1').style.visibility = 'visible'; } catch { gok = false; } }
let lh = 0;
function gateDraw(now) {
  let n = 0; ST.forEach((v, i) => { if (gp >= v) n = i; }); if (n !== gs) { const up = n === gs + 1; gs = n; gt = now; if (n !== 0 && n !== 8) burst(.28); if (up) fxGate(n); }
  $('#dim').style.opacity = n === 0 || n === 8 ? .45 * (1 - seg(gp, .87, .925)) : .08; if (!gok) return;
  const a = (now - gt) / 1000, hs = G1.heads, T = { w: [.16, .4, .35, .3, .45, .35, .3, .9, 0][n], sw: n === 3 ? 4.4 * Math.sin(a % .95 / .95 * Math.PI) : n === 7 ? 3.4 * Math.sin(a * 1.3) : 0, st: n === 6 ? .35 + seg(gp, .48, .57) * .65 : 0, z: n === 8 || n === 0 ? 1 : 1.12, rad: n === 7 ? .85 : .34 }, k = n === 8 ? .5 : .24;
  for (const q in T) gu[q] += (T[q] - gu[q]) * k; if (n === 3) gu.sw = T.sw; if (n === 3) gu.c = hs[(a / .95 | 0) % 4]; else if (n === 7) gu.c = [.5, .58];
  const hi = n === 5 ? 1 + (a / .55 | 0) % 3 : 0; if (hi !== lh) { if (hi && lh) { burst(.22); sfx.glitch(.2, 0); } lh = hi; }
  G1.draw({ ...gu, t: now / 1000 % 500, asp: G1.asp, cov: G1.cov, w: gu.w * (calm ? .4 : 1), b: calm ? 0 : tearing(now), hue: [0, 1.66, 3.32, 4.97][hi] }); noise.level(n > 0 && n < 8 ? .25 + gu.w * .5 : 0, tearing(now), 0);
}

/* ---------- 地上的头发 ---------- */
const fall = $('#fall'), HAIR = ['#e8182c', '#ffe100', '#3ec21a', '#1f49ff']; let strands = [];
for (let i = 0; i < 95; i++) { // 一撮一撮掉，不是一根一根
  const cx = hash(i + 1), cy = Math.pow(hash(i + 2), .7), a = hash(i + 4) * 6.3, c = HAIR[i % 4], d = hash(i + 7) * .5, L = 18 + hash(i + 3) * 40;
  for (let j = 0; j < 20; j++) { const q = i * 31 + j; strands.push({ x: cx + (hash(q + .1) - .5) * .035, y: cy + (hash(q + .2) - .5) * .07, s: L * (.5 + hash(q + .3) * .7), a: a + (hash(q + .4) - .5) * .9, b: (hash(q + .5) - .3) * 1.1, c, d: d + hash(q + .6) * .05, w: .6 + hash(q + .7) * .9 }); }
}
let fallKey = '';
function sweep(p) {
  const W = fall.clientWidth, H = fall.clientHeight, key = p.toFixed(3) + W; if (key === fallKey || !W) return; fallKey = key; const k = Math.min(2, devicePixelRatio || 1);
  if (fall.width !== W * k) { fall.width = W * k; fall.height = H * k; } const g = fall.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, W, H); g.lineCap = 'round';
  for (const s of strands) { const q = seg(p, s.d * .7, s.d * .7 + .3), grey = 0, y = -60 + (H * (.52 + .44 * s.y) + 60) * q * q, m = grey * .55, x = (s.x + (.5 - s.x) * m) * W + Math.sin(q * 9 + s.a) * 26 * (1 - q), a = s.a + (1 - q) * 4;
    const n = parseInt(s.c.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(v + (112 - v) * grey)); g.strokeStyle = `rgb(${c})`; g.lineWidth = s.w;
    const dx = Math.cos(a) * s.s, dy = Math.sin(a) * s.s * .45; g.beginPath(); g.moveTo(x - dx, y - dy); g.quadraticCurveTo(x - dy * s.b * 2, y + dx * s.b * .6, x + dx, y + dy); g.stroke(); }
}

/* ---------- 滚动 ---------- */
const track = el => { const h = el.offsetHeight - scr.clientHeight; return clamp((scr.scrollTop - el.offsetTop) / h); };
/* ---------- 右下角的 QQ 消息：谁的空间就响谁的，每条只来一次。厂门口往后就不响了 ---------- */
const secOf = () => { const m = scr.scrollTop + scr.clientHeight / 2; return SEC.filter(i => offs($('#' + i)) <= m).pop() || 'home'; };
const MSG = {
  home: [['给力的男生', 15, '大黑哥，妗兲還洧沒洧位置']],
  yellow: [['舅舅', 16, '声音关小点，明天还要上班。'], ['守田', 16, '明天几点去理发店？']],
  green: [['守田', 'x', '快去看看吧。', 'QQ農場', '守田 的蘿蔔成熟了']],
  blue: [['妹妹', 14, '哥，毛衣收到了，刚好。你自己买了没有？'], ['妹妹', 14, '寒假票买好了，你今年回不回']],
  red: [['', 16, '附加消息：我是妈妈，用你表弟的号加的。', '系統消息', '有人請求加你為好友']],
  album: [['妖娆の丶侽亽', 1, '大頭貼嘟放仩唻ㄋ，洎己唻偷']],
  photos: [['花下〆祭相思﹌', 3, '騎單車那張傳給涐，涐妹說想看']] };
let inside = false, ringS = '', ringT = 0, ringAt = -1e5, hideT = 0;
$('#shell').insertAdjacentHTML('beforeend', '<div id="qqw"><div id="qq" class="win" role="status"></div></div>');
const unring = () => { clearTimeout(hideT); $('#qq').classList.remove('on'); };
const ringIn = ms => { clearTimeout(ringT); ringT = setTimeout(pop, ms); };
function ring(s) { if (!inside || s === ringS) return; ringS = s; clearTimeout(ringT); if (!MSG[s]) return unring(); if (MSG[s].length) ringIn(Math.max(3200 + Math.random() * 1800, ringAt + 14000 - performance.now())); }
function pop() {
  const s = ringS, q = MSG[s]; if (!q?.length) return; if (document.hidden || $('#lb').classList.contains('on')) return ringIn(3000);
  const [n, a, t, bar = 'QQ消息', head = `${n} 給你發來了一條信息`] = q.shift(), el = $('#qq'); ringAt = performance.now();
  el.innerHTML = `<div class="bar"><span>${bar}</span><button class="qx" aria-label="关闭">×</button></div><div class="in">${a === 'x' ? RAD : `<i class="av" style="--i:${a}"></i>`}<div><b>${head}</b><p>${t}</p></div></div>`;
  el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); sfx.qq(); clearTimeout(hideT); hideT = setTimeout(unring, 9000); if (q.length) ringIn(45000);
}
const RAD = '<svg class="av" viewBox="0 0 16 16" shape-rendering="crispEdges" style="background:#8fd84a"><path fill="#1d7a1a" d="M7 1h2v5H7zM4 2h2v1h1v2H6V4H4zM10 2h2v2h-2v1H9V3h1z"/><path fill="#12051f" d="M5 5h6v1h1v5h-1v2h-1v1H9v1H7v-1H6v-1H5v-2H4V6h1z"/><path fill="#fff" d="M5 6h6v5h-1v2H9v1H7v-1H6v-2H5z"/><path fill="#ffb3cf" d="M9 7h2v3h-1v1H9z"/></svg>';
document.addEventListener('click', e => e.target.closest('#qq') && unring());
const SEC = ['home', 'yellow', 'green', 'blue', 'red', 'album', 'photos', 'gate', 'set', 'cut', 'last', 'after'], TINT = { yellow: ['#ffe414', '#fffbc0', '#ff4fd8'], green: ['#35d61e', '#c6ff9a', '#fff'], blue: ['#2b62ff', '#a9d0ff', '#fff'], red: ['#ff1f38', '#ff9aa6', '#ffe94a'] };
let tabOn = 0, life = 1, goal = 0, cur2 = 0, run = 0;
/* 只有这两段在屏幕里的时候才一直画，走开就停 */
let seeG = false, seeL = false, spin = 0, lit = false;
let pt = 0, slow = 0;
const reel = now => { spin = 0; const dt = now - pt; pt = now; if (dt < 200) { slow = slow * .92 + dt * .08; if (slow > 23 && fine > .45) { fine *= .78; slow = 0; if (G1?.W) G1.size(G1.W, G1.H); if (GL2?.W) GL2.size(GL2.W, GL2.H); } } if (seeG) gateDraw(now); if (seeL) { const was = cur2; cur2 += (goal - cur2) * .22; if (Math.abs(goal - cur2) < .0004) cur2 = goal; if (cur2 !== was || kick || (cur2 > .035 && cur2 < .955)) { kick = false; dissolve(cur2, now); } if (cur2 >= .955 && lit) sfx.off(); lit = cur2 > .1 && cur2 < .955; if (cur2 <= .035 || cur2 >= .955) noise.level(0, 0, 0); } if (seeG || seeL) spin = requestAnimationFrame(reel); };
const watch = new IntersectionObserver(es => { for (const e of es) { if (e.target.id === 'gate') { seeG = e.isIntersecting; if (seeG && !gok) gateSet(); } else { seeL = e.isIntersecting; if (seeL && dirty && !dead) shoot(); } } if (!seeG && !seeL) noise.level(0, 0, 0); if ((seeG || seeL) && !spin) spin = requestAnimationFrame(reel); }, { root: scr, rootMargin: '300px 0px' }); watch.observe($('#gate')); watch.observe($('#last'));
function frame(force) {
  const y = scr.scrollTop, H = scr.clientHeight, G = $('#gate'), L = $('#last'), C = $('#cut');
  if (force === true || (y > G.offsetTop - H && y < G.offsetTop + G.offsetHeight)) { const p = track(G);
    const end = 1 - seg(p, .87, .91), on = (x, a) => +(x >= a); gp = p;
    const at = [.01, .045, .08, .765, .795], hid = p >= .145 && p < .76; $$('#post p').forEach((e, i) => e.style.opacity = seg(p, at[i], at[i] + .03)); $('#post').style.opacity = hid ? 0 : end;
    const ct = [.16, .2, .24, .345, .38, .69]; $('#chat').style.opacity = on(p, .15) * (1 - on(p, .755)); $('#chat').classList.toggle('late', p >= .38); $$('#chat p').forEach((e, i) => { e.style.opacity = on(p, ct[i]); e.classList.toggle('no', p < ct[i]); }); $$('#chat p span').forEach((e, i) => e.style.opacity = on(p, .38 + i * .1));
    $('#stamp').style.opacity = on(p, .925);
}
  const ft = offs(fall); if (y > ft - H - 100 && y < ft + fall.offsetHeight) sweep(seg(y, ft - H * .9, ft + fall.offsetHeight - H * .7));
  if (force === true || (y > L.offsetTop - H && y < L.offsetTop + L.offsetHeight + H)) { goal = track(L); if (force === true) { cur2 = goal; dissolve(cur2); } }
  life = 1 - seg(y, C.offsetTop - H * .5, L.offsetTop + L.offsetHeight * .55);
  $('#mtab').style.transform = y > L.offsetTop + H * 1.4 ? 'none' : `translateY(${seg(y, L.offsetTop + H * .6, L.offsetTop + H * 1.4) * 60}px)`;
  $('#mtab').style.visibility = y > L.offsetTop + H * 1.4 ? 'hidden' : ''; $('#tabs').style.opacity = 1 - seg(y, C.offsetTop - H * .6, C.offsetTop); $('#tabs').style.visibility = y > C.offsetTop ? 'hidden' : '';
  const sec = secOf(), pq = track(L); // 鼠标跟着人换头发；理发那段是剪刀；简历出来以后就是普通箭头
  const cur = WHO[sec] ? sec : sec === 'cut' ? 'cut' : sec === 'after' ? 'off' : sec === 'last' ? (pq < .4 ? who : pq < .8 ? 'bald' : 'off') : 'mix'; if (shell.dataset.cur !== cur) shell.dataset.cur = cur; ring(sec);
  const tabs = $$('#tabs a'); let act = 0; tabs.forEach((a, i) => { if (offs($(a.getAttribute('href'))) <= y + 80) act = i; }); if (act !== tabOn) { tabs[tabOn].classList.remove('on'); tabs[tabOn = act].classList.add('on'); }
}
let tick = 0; scr.addEventListener('scroll', () => { if (!tick) { tick = 1; requestAnimationFrame(() => { tick = 0; frame(); }); } }, { passive: true });

/* ---------- 音乐：自己写的一小段，越往下越慢，最后没了 ---------- */
let ac, out, step = 0, next = 0, timer;
const N = n => 440 * 2 ** ((n - 69) / 12), LEAD = [76, 0, 72, 74, 76, 0, 79, 76, 74, 0, 71, 72, 74, 0, 0, 0, 72, 0, 69, 71, 72, 0, 76, 74, 71, 0, 68, 71, 69, 0, 0, 0, 81, 0, 79, 76, 77, 0, 76, 72, 74, 0, 76, 77, 76, 0, 0, 0, 72, 74, 76, 72, 71, 0, 69, 68, 69, 0, 0, 72, 69, 0, 0, 0], BASS = [45, 43, 41, 40, 41, 43, 45, 45];
let mute = false, cutg;
const audio = () => !mute && !!out && ac.state === 'running';
// 浏览器规定：人没碰过页面就不准出声。所以每一种「碰」都试一次，直到真的响了
const unlock = () => {
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {} // 苹果：侧边静音键拨着也照样响
  if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = 2.4; const lim = ac.createDynamicsCompressor(); cutg = ac.createGain(); lim.threshold.value = -9; lim.knee.value = 6; lim.ratio.value = 14; lim.attack.value = .002; lim.release.value = .12; out.connect(lim).connect(cutg).connect(ac.destination); }
  if (ac.state === 'running') return; const b = ac.createBufferSource(); b.buffer = ac.createBuffer(1, 1, 22050); b.connect(ac.destination); b.start(0); ac.resume()?.catch?.(() => {});
};
['touchstart', 'touchend', 'pointerdown', 'pointerup', 'mousedown', 'click', 'keydown'].forEach(e => document.addEventListener(e, () => { if (!mute) unlock(); }, { passive: true, capture: true }));
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : mute || ac.resume(); }); // 切出去就停，回来接着放
let vol = 1; const tone = (type, f0, f1, d, v, at = 0) => { if (!audio()) return; v *= vol; const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d); };
let nb; const hiss = (f, d, v, at = 0, q = 1) => { if (!audio()) return; v *= vol; if (!nb) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const a = nb.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; } const t = ac.currentTime + at, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(b).connect(g).connect(out); s.start(t, Math.random() * .5, d); };
const sfx = {
  thud: () => { tone('sine', 190, 60, .28, .5); tone('square', 320, 110, .1, .1); hiss(900, .08, .4); },
  glitch: (l, p, v = 1) => { const n = 3 + Math.random() * 4 | 0; for (let i = 0; i < n; i++) { const a = i * l / n; hiss(700 + Math.random() * 4200, .03 + Math.random() * .06, .34 * v, a, 1.5); if (Math.random() < .7) { const f = N(LEAD[(Math.random() * 64 | 0)] || 72) * (1 - p * .5); tone('sawtooth', f * (1 + Math.random()), f * .4, .05 + Math.random() * .07, .075 * v, a); } } },
  tap: () => { hiss(3400, .018, .5, 0, 2); tone('triangle', 1250, 820, .05, .16); },
  shot: () => { hiss(5200, .03, .75, 0, 1.2); tone('square', 210, 90, .035, .12); hiss(2600, .05, .6, .085, 1); tone('square', 150, 70, .04, .1, .085); hiss(1500, .16, .09, .13, 3); }, // 傻瓜相机：咔嚓，再卷一下片
  flip: () => { hiss(1700, .07, .3, 0, .7); hiss(3800, .05, .38, .05, .9); },
  book: () => [0, .07, .13, .18].forEach((a, i) => { hiss(1500 + i * 700, .06, .26 + i * .05, a, .7); }),
  shut: () => { tone('triangle', 900, 420, .09, .2); hiss(1200, .03, .25, .05); },
  turn: () => { tone('triangle', 660, 660, .06, .18); tone('triangle', 990, 990, .1, .18, .07); },
  knock: () => [0, .17, .34].forEach(a => { tone('sine', 230, 95, .11, .6, a); hiss(520, .035, .5, a, 1.2); }),
  qq: () => [0, .105, .21, .315, .42].forEach(a => { tone('square', 1975, 1965, .05, .1, a); tone('sine', 2960, 2950, .055, .22, a); tone('sine', 988, 985, .06, .16, a); }), // 嘀嘀嘀嘀嘀
  snip: () => [0, .2].forEach(a => { hiss(5200, .035, .6, a, 4); hiss(7600, .05, .5, a + .06, 5); }),
  off: () => { noise.kill(); if (!audio()) return; // 墙上那种船形开关：先「咔」再「嗒」，两下硬碰硬，没有音调
    const R = ac.sampleRate, b = ac.createBuffer(1, R * .2 | 0, R), d = b.getChannelData(0), hit = (at, v, modes) => { const o = at * R | 0; for (let i = 0; o + i < d.length; i++) { const t = i / R; let x = (Math.random() * 2 - 1) * Math.exp(-t * 1500) * 1.1; for (const [f, k, a] of modes) x += Math.sin(6.2832 * f * t + f) * Math.exp(-t * k) * a; d[o + i] += x * v; } };
    hit(.002, .6, [[3150, 520, .5], [1870, 420, .4], [5400, 900, .3]]); hit(.078, 1, [[2380, 380, .5], [1240, 300, .5], [430, 230, .5], [4700, 800, .35], [185, 150, .35]]); hit(.09, .2, [[2900, 600, .5], [1500, 500, .4]]);
    let m = 0; for (const x of d) m = Math.max(m, Math.abs(x)); for (let i = 0; i < d.length; i++) d[i] *= .42 / m; const q = ac.createBufferSource(); q.buffer = b; q.connect(out); q.start(ac.currentTime + .03); }
};
for (const [k, v] of Object.entries({ tap: .3, shot: .34, flip: .4, book: .4, shut: .32, turn: .32, knock: .5, qq: .42 })) { const f = sfx[k]; sfx[k] = () => { vol = v; f(); vol = 1; }; } // 点击声轻一点，QQ 最醒目
const fxGate = n => ({ 1: sfx.thud, 3: sfx.thud, 5: () => { sfx.thud(); [494, 466, 440, 415].forEach((f, i) => tone('square', f, f * .97, .22, .06, .1 + i * .2)); }, 6: () => { sfx.thud(); tone('triangle', 220, 1700, 1.6, .16, .1); }, 7: () => { sfx.thud(); tone('sawtooth', 700, 160, 2.2, .06, .1); tone('triangle', 330, 1100, 2.2, .1, .1); }, 8: sfx.snip }[n]?.());
/* 一直垫在底下的声音。厂门口跟着扭曲走；简历那段只升不降：沙沙声、磁带声、灯管声、好几个台一起冒出来，越来越挤 */
const noise = { n: null, last: 0, hot: 0, level(w, b, p) {
  if (!this.n) { if (w < .02 || !audio()) return; hiss(1000, .01, .0009); const mk = (type, f, q) => { const o = type === 'n' ? ac.createBufferSource() : ac.createOscillator(), z = ac.createBiquadFilter(), g = ac.createGain(); if (type === 'n') { o.buffer = nb; o.loop = true; } else { o.type = type; } z.type = 'bandpass'; z.frequency.value = f; z.Q.value = q; g.gain.value = 0; o.connect(z).connect(g).connect(out); o.start(); return { o, z, g }; };
    this.n = { s: mk('n', 1300, .8), s2: mk('n', 4200, 2), t: mk('triangle', 600, .3), z: mk('sawtooth', 900, 2), a: mk('square', 1100, 1), b: mk('sawtooth', 1500, 1), c: mk('square', 700, 1) }; this.n.z.o.frequency.value = 100; }
  if (mute) w = b = 0; const now = performance.now(); if (w && now - this.last < 40) return; this.last = now; const t = ac.currentTime, set = (a, v, k = .04) => a.setTargetAtTime(v, t, k), q = this.n, wob = Math.sin(now / 310) + Math.sin(now / 127) * .5, R = Math.random, x = this.hot = p ? w : 0; // x：混乱程度
  set(q.s.g.gain, p ? .004 + x * x * .3 + b * x * .1 : w * .07 + b * w * .16); set(q.s.z.frequency, 1300 + wob * 700 + b * 2400 + x * R() * 2500); set(q.s2.g.gain, x > .45 ? (x - .45) * .3 * (.4 + R()) : 0, .02);
  set(q.t.g.gain, p ? .008 + x * .07 : w * .03); set(q.t.o.frequency, p ? 420 + (R() - .5) * 700 * x * x + wob * 60 + x * 500 : 480 * (1 + wob * .06 + b * .5)); set(q.z.g.gain, p ? .015 + x * .22 : 0);
  // 三个收错的台，挨个冒出来，各唱各的
  [[q.a, .25], [q.b, .45], [q.c, .65]].forEach(([c, from], i) => { const v = x > from ? (x - from) / (1 - from) : 0; set(c.g.gain, v * .115 * (R() < .25 ? .15 : 1), .015); if (R() < .25 + x * .5) set(c.o.frequency, N((LEAD[R() * 64 | 0] || 69) + i * 5 - 7) * (1 + (R() - .5) * .12 * x), .008); });
  if (p) { const m = ac.currentTime; if (m > (this.g || 0)) { this.g = m + .75 - x * .67 + R() * .3 * (1 - x); sfx.glitch(.08 + R() * .2, .4 * R(), .3 + x * 1.1); } }
}, kill() { this.hot = 0; if (!this.n) return; const t = ac.currentTime; for (const k in this.n) { const g = this.n[k].g.gain; g.cancelScheduledValues(t); g.setValueAtTime(0, t); } if (cutg) { cutg.gain.setValueAtTime(0, t); cutg.gain.setValueAtTime(1, t + .025); } } };
const note = (f, t, d, type, v) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f * (.94 + .06 * clamp(life * 3)); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d); };
/* 背景歌：同一个文件夹里有 bgm.mp3 就放它，先压成 8bit；没有就放自己写的那段 */
let disc = null, spot = 0, was = 0, jam = -1, src, sg;
const crush = x => { // 采样率压到七千多、只留十几格音量，再掺一点方波
  const n = x.length, y = new Float32Array(n), R = 22050; let e = 0, lo = 0, hi = 0, h = 0, m = 0;
  for (let i = 0; i < n; i++) { const v = x[i]; e = Math.max(Math.abs(v), e * .9994); hi += (v - hi) * .35; lo += (hi - lo) * .03; if (i % 3 === 0) { const s = e > .002 ? v / e : 0; h = (Math.round(s * 7) / 7 * .68 + Math.sign(hi - lo) * .32) * Math.round(e * 15) / 15; } y[i] = h; m = Math.max(m, Math.abs(h)); }
  if (m) for (let i = 0; i < n; i++) y[i] /= m; return y; };
const discIn = location.protocol === 'file:' ? null : fetch('bgm.mp3').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((ok, no) => new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 22050, 22050).decodeAudioData(b, ok, no))).then(b => { const o = new Float32Array(b.length); for (let c = 0; c < b.numberOfChannels; c++) { const d = b.getChannelData(c); for (let i = 0; i < o.length; i++) o[i] += d[i] / b.numberOfChannels; } b.copyToChannel(crush(o), 0); for (let c = 1; c < b.numberOfChannels; c++) b.copyToChannel(b.getChannelData(0), c); disc = b; $('#song').textContent = '《金色年华》'; }).catch(() => {});
const spin2 = from => { try { src?.stop(); } catch {} src = null; if (from == null) return; sg ??= (() => { const g = ac.createGain(); g.gain.value = 0; g.connect(out); return g; })(); src = ac.createBufferSource(); src.buffer = disc; src.loop = true; if (jam >= 0) { src.loopStart = jam; src.loopEnd = Math.min(disc.duration, jam + .46); } src.connect(sg); src.start(0, from % disc.duration); };
const play8 = inG => { // 越往下越慢越小；厂门口卡在一小截上；保安说「剪了再来」就断
  const t = ac.currentTime, r = .4 + .6 * life, stuck = inG && gs < 8; if (stuck !== jam >= 0 || !src) { jam = stuck ? Math.min(spot % disc.duration, disc.duration - .5) : -1; spin2(spot); }
  if (!stuck) spot += (t - was) * r; was = t; src.playbackRate.setTargetAtTime(r, t, .08);
  sg.gain.setTargetAtTime(life < .012 || (inG && gs === 8) ? 0 : .15 * Math.min(1, life * 1.6) * (seeL && goal > .02 ? .45 : 1), t, .06); };
const loop = () => { const d = .17 / (.35 + .65 * life); const gate8 = seeG && gs > 0 && gp > .15; if (disc) { play8(gate8); step++; next = ac.currentTime + .05; } else while (next < ac.currentTime + .15) { const inG = seeG && gs > 0 && gp > .15; if (inG && gs < 8) step = 16 + step % 5; if (life > .01 && !(inG && gs === 8)) { const v = .06 * Math.min(1, life * 1.6) * (seeL && goal > .02 ? .45 : 1), n = LEAD[step % 64], b = BASS[(step >> 3) % 8]; if (n && (life > .3 || step % 4 === 0)) note(N(n), next, d * 2.6, 'square', v); if (step % 4 === 0) note(N(b), next, d * 3.4, 'triangle', v * 2.6); if (life > .6 && step % 2) note(N(b + 24 + [0, 7, 12, 7][(step >> 1) % 4]), next, d, 'square', v * .3); } step++; next += d; }
  if (step % 2 === 0) $$('#eq i').forEach((e, i) => e.style.height = 8 + Math.random() * 88 * life * (1 - i / 40) + '%'); };
wear($('#mh'), 'red');
const music = on => { mute = !on; $('#mh').classList.toggle('on', on); clearInterval(timer); timer = 0; if (on) { unlock(); next = was = ac.currentTime + .05; timer = setInterval(loop, 60); } else { if (src) spin2(null); $$('#eq i').forEach(e => e.style.height = '8%'); } $('#play').textContent = on ? '■ 停止' : '▶ 播放'; $('#play0').textContent = on ? '■ 關背景音樂' : '♪ 開背景音樂'; };
const toggle = () => music(!timer);
/* 進門：點一下，門開，音樂響 */
const door = $('#door'); if (door) { $('#scr').inert = true; const come = () => { if (door.classList.contains('open')) return; door.classList.add('open'); $('#scr').inert = false; music(true); setTimeout(sfx.knock, 90); inside = true; ring(secOf()); setTimeout(() => door.remove(), 900); }; door.onclick = come; $('#in').focus({ preventScroll: true }); document.addEventListener('WeixinJSBridgeReady', () => { if (!mute) unlock(); }); }
$('#play').onclick = $('#play0').onclick = toggle;
/* 点东西的声音：拍照、翻相册、普通按钮各是各的。简历出来以后就没声了 */
document.addEventListener('click', e => { const t = e.target.closest('button,a,[data-p],[data-s]'); if (!t || t.closest('#door,#lbp,#lbq,#lbx,#after')) return; if (t.closest('.bk')) sfx.book(); else if (t.matches('[data-p],[data-s]')) sfx.shot(); else if (t.closest('#sw')) sfx.turn(); else if (t.closest('#qq')) sfx.shut(); else sfx.tap(); }, true);

/* ---------- 鼠标星星，走到理发那一段就不掉了 ---------- */
let lt = 0; if (!calm) scr.addEventListener('pointermove', e => { if (life < .95 || e.timeStamp - lt < 55) return; lt = e.timeStamp; const s = document.createElement('i'); s.className = 'tw'; s.style.cssText = `position:fixed;left:${e.clientX + 22}px;top:${e.clientY + 26}px;width:16px;height:16px;pointer-events:none;z-index:60;animation:none;background:${(c => c[Math.random() * c.length | 0])(TINT[shell.dataset.cur] || ['#ff4fd8', '#fff23a', '#48e6ff', '#fff'])}` + (Math.random() < .35 ? ';width:5px;height:22px;clip-path:polygon(0 0,100% 0,40% 100%)' : ''); document.body.append(s); s.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(46px) rotate(120deg) scale(.3)' }], { duration: 750 }).onfinish = () => s.remove(); });

/* ---------- 电脑版 / 手机版 ---------- */
let ver = innerWidth < 600 ? 'm' : 'pc';
function fit() {
  const W = innerWidth, H = innerHeight; let w, h, k = 1, fr = false;
  if (ver === 'm') { if (W < 600) { w = W; h = H; } else { fr = true; h = Math.min(844, Math.max(620, H - 126)); w = 390; k = Math.min(1, (H - 16) / (h + 106)); } }
  else { w = Math.max(W, 1100); k = W / w; h = H / k; }
  shell.classList.toggle('frame', fr); shell.style.cssText = `box-sizing:content-box;width:${w}px;height:${h}px;transform:translate(-50%,-50%) scale(${k});--H:${h}px`;
  const n = ver === 'm' ? 2 : 4; $('#mq').textContent = MQ.repeat(n); $('#mq').style.animationDuration = n * 10 + 's'; // 手机上字条短一点，省显存
  $$('#sw button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === ver)); measure(); gok = false; if (seeG) gateSet();
}
$('#sw').onclick = e => { const v = e.target.dataset.v; if (!v || v === ver) return; const all = ['home', 'yellow', 'green', 'blue', 'red', 'album', 'photos', 'gate', 'set', 'cut', 'last', 'after'], y = scr.scrollTop, id = all.filter(i => offs($('#' + i)) <= y + 5).pop() || 'home', q = (y - offs($('#' + id))) / $('#' + id).offsetHeight; ver = v; fit(); scr.scrollTop = offs($('#' + id)) + q * $('#' + id).offsetHeight; };
if (!SHOW_SWITCH) $('#sw').remove();
/* 满屏飘的小图：跟着人走，滑到谁的空间就换谁的。厂门口、剪头发、简历那几段不飘 */
const floats = (k, f) => f.map((i, n) => { const up = n % 3 === 2, d = 15 + (n * 7) % 13; return gif('f', i, 'fly', `${up ? `left:${6 + (n * 31) % 76}%;top:auto;bottom:0` : `top:${(9 + n * 23) % 86}%`};--m:${up ? 'rise' : 'fly'};--d:${d}s;--y:${-((n * .37 + .2) % 1 * d).toFixed(1)}s;--r:${n % 2 && !up ? 'reverse' : 'normal'};--k:${[1, 1.35, .85, 1.5, 1.1][n % 5]}`); }).join('');
$('#scr').insertAdjacentHTML('afterend', '<div id="sky" aria-hidden="true"></div>'); let skyK = '';
const skyO = new IntersectionObserver(es => { for (const e of es) { const k = e.target.id; if (e.isIntersecting) { if (k !== skyK) { skyK = k; $('#sky').innerHTML = DECO[k] ? floats(k, DECO[k][1]) : ''; } } else if (k === skyK) { skyK = ''; $('#sky').textContent = ''; } } }, { root: scr, rootMargin: '-49% 0px -50% 0px' });
Object.keys(DECO).forEach(k => skyO.observe($('#' + k)));
const see = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('zz', !e.isIntersecting)), { root: scr, rootMargin: '160px' }); $$('#home,.kid,#album,#last').forEach(e => see.observe(e));
table(); fit(); setWho(); addEventListener('resize', fit); document.fonts?.ready.then(measure);
}
