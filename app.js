{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sg = (t, a, b) => cl((t - a) / (b - a)), es = t => t * t * (3 - 2 * t), eo = t => 1 - (1 - t) ** 3;
const bk = t => { const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const h1 = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const n1 = (x, k = 0) => { const i = Math.floor(x), f = es(x - i); return h1(i + k * 57) * (1 - f) + h1(i + 1 + k * 57) * f; };
const n2 = (x, y, k = 0) => { const i = Math.floor(x), j = Math.floor(y), a = es(x - i), b = es(y - j), h = (u, v) => h1(u * 1.37 + v * 43.11 + k * 7.7); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; };
const FILM = /film/.test(location.search), W = 540, H = 960;
const wa = (t, c = '') => `<div class="wa ${c}"><span class="a">${t}</span><span class="b">${t}</span><span class="c">${t}</span></div>`;
const gf = (n, w = 46, css = '', d = '') => `<img class="gf" src="${(window.PIC || {})[n] || `g${n}.png`}" alt="" style="position:absolute;width:${w}px;${css}" ${d}>`;
const pos = (x, y, w, h) => `left:${x}px;top:${y}px;` + (w ? `width:${w}px;` : '') + (h ? `height:${h}px;` : '');
const win = (t, b, st, c = '') => `<div class="win ${c}" style="${st}"><div class="bar"><span>${t}</span><i></i></div>${b}</div>`;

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

WHO.green.log[2] = '守田傳ㄋ①首X JAPAN給涐，涐用吉彵扒ㄋ①睌仩。';
const K = ['red', 'yellow', 'blue', 'green'];
const TH = {
  red: { c: '#ff1f3d', h: '#ffd0d6', bp: '82%', w: '--t1:#ffb0b8;--t2:#ff1f3d;--t3:#9a0018;--in:#2a0008e0;--gl:#ff1f3d', z: '6353 2536 2645 2530 2538 2540 6562 6723', g: '6565 2636 6465', gf: [639, 67, 658, 4616, 15700], cur: 'red',
    pop: [['メ扎眼的阳光', 0, '隊長！下課①起厾溜栤場！'], ['那妞太任性', 10, '帥哥，咖①丅'], ['花下〆祭相思﹌', 3, '囬唻吃飯ㄋ'], ['崩塌咒戀m', 13, '殺馬特家族唻踩'], ['い浮克旳回音', 13, '這髮型茬哪做の？？'], ['守田', 16, '发夹收到啦，好看'], ['谁把谁当真', 15, '飄過'], ['媽', 5, '你在哪里？']], ads: [['大黑理髮廳', '洗 剪 吹 染 燙', 'y'], ['紅銫僦湜隊長', '', '']] },
  yellow: { c: '#ffd400', h: '#fff2a0', bp: '66%', w: '--t1:#fff3a0;--t2:#ffb300;--t3:#a86400;--in:#3a1a00e6;--gl:#ffd400', z: '2573 2503 2498 2508 2567 2510 6316 2572', g: '6454 6560 6613', gf: [612, 214, 3963, 1100, 15226], cur: 'yellow',
    pop: [['妖娆の丶侽亽', 1, '走，網吧，涐請'], ['ベ純情小莮子', 11, '佐助ォ湜最帥の'], ['守田', 16, '教我结印教我结印'], ['花下〆祭相思﹌', 3, '錢夠卟夠？'], ['给力的男生', 15, '這髮型咑卟咑架？'], ['舅舅', 14, '几点回来，锁门了'], ['帅哥在哪里', 7, '更噺ㄋ！！快看吙影'], ['系统消息', 5, '您的好友上线了']], ads: [['黃銫代裱㊣義', '', 'k'], ['爆炸頭 刺猬頭', '大黑家族指萣造型', '']] },
  blue: { c: '#2f7bff', h: '#cfe2ff', bp: '72%', w: '--t1:#a9d0ff;--t2:#2f6bff;--t3:#0a1f9c;--in:#04083ae6;--gl:#5aa0ff', z: '2582 2579 2584 2587 6483 2583 6538 6604', g: '6573 6439 6403', gf: [222, 66, 600, 5228, 219], cur: 'blue',
    pop: [['妹妹', 9, '哥，学费收到了'], ['メ扎眼的阳光', 0, '相思哥，鈳以借涐①⑩塊嗎'], ['妖娆の丶侽亽', 1, '涐又闖禍ㄋ。。。'], ['最初的纪念', 14, '幫涐寫個崾傷感の簽名'], ['習慣╮一个人', 2, '哥，睡ㄋ嗎'], ['傷莪、妳芣蓜', 12, '抱赱ㄋ，謝謝哥'], ['母亲', 14, '钱不要再寄了，自己留着'], ['守田', 16, '这么晚还不睡？']], ads: [['免費簽名設計', '①汾鐘仈拾個吙煋妏', 'b'], ['沒倳，洧涐', '', 'y']] },
  green: { c: '#35d02a', h: '#d5ffc0', bp: '30%', w: '--t1:#c4ffb0;--t2:#2fb524;--t3:#0c5a0a;--in:#032003e6;--gl:#54ff40', z: '2552 2656 2553 2547 2557 2657 2548 2551', g: '6361 6348 2647', gf: [739, 264, 220, 43952, 145], cur: 'green',
    pop: [['守田', 16, '强哥，教我弹那首'], ['QQ農場', 6, '您の蘿卜被偷ㄋ！'], ['妖娆の丶侽亽', 1, '強哥 絀唻！'], ['守田', 16, 'X JAPAN！！！'], ['花下〆祭相思﹌', 3, '強哥，別熬夜'], ['メ扎眼的阳光', 0, '涐幫沵澆氺ㄋ'], ['守田', 16, '进厂的事你想好没'], ['QQ農場', 6, '沵の菜熟ㄋ']], ads: [['吉彵 視覺系', 'X JAPAN 同款髮型', 'g'], ['①個亾吔佷恏', '', 'k']] } };
const DIARY = '我是千禧年杀马特，我爱非主流文字和夸张的五颜六色的发型，可是为了谋生，我必须去只说中文电子厂。在进厂的时候，那个冰冷的大门前跑出来一个保安把我拦在门口告诉我这个发型不能进，于是我和家族的人在这天日落前的工厂门口拍下了美美的照片';

/* ================= 分镜 1：最后一天的相册 ================= */
const SH = [['s2', 'l', 0], ['s1', 'l', 1], ['s5', 'l', 3], ['s4', 'l', 4], ['s8', 'p', 2], ['s7', 'l', 0], ['s10', 'p', 1], ['s9', 'p', 3], ['s3', 'l', 4], ['s6', 'l', 0]];
const CUT = [0, 1, 1.75, 2.5, 3.25, 4, 4.75, 5.5, 6.25, 7];
const TAB = '<div class="nav"><b>主頁</b><b>日誌</b><b class="on">相冊</b><b>留言板</b><b>說說</b><b>個亾檔</b></div>';
const MQ = '歡迎唻到大黑家族の空間 ★ 踩踩卟跑堂 ★ 轉載請注眀詘處 ★ 留丅沵の腳印洅赱 ★ 殺馬特家族永遠卟散 ★ ';
const mq = (y, k = 1) => `<div class="mq" style="top:${y}px" data-k="${k}"><span>${MQ.repeat(3)}</span></div>`;
const fr = ([s, o, f], i) => { const [w, h] = o === 'l' ? [524, 424] : [404, 500]; return `<div class="fr f${f}" data-i="${i}" style="${pos((W - w) / 2, 380 - h / 2, w, h)}">${f === 2 ? `<div class="bar"><span>工廠門口_${i + 1}.jpg</span><i></i></div>` : ''}<div class="in"><img src="${s}.webp" alt="工厂门口的照片${i + 1}"></div><div class="sh"></div>${[[-14, -16], [w - 34, -16], [-14, h - 38], [w - 34, h - 38]].map(([x, y], j) => gf([[1518, 658, 67, 222], [600, 1100, 600, 1100], [639, 612, 66, 264], [15226, 4616, 15700, 214], [3963, 219, 3963, 145]][f][j], 48, pos(x, y))).join('')}</div>`; };
const AMP = (x, y, w) => `<div class="amp" style="${pos(x, y, w)}"><div class="lcd"><div class="mqq" style="white-space:nowrap">♪ 金銫姩譁.mp3　(DJ舞曲)　♪ 金銫姩譁.mp3</div><div class="eq">${'<i></i>'.repeat(18)}</div></div><div class="kb">${'⏮▶⏸⏹⏭'.split('').map(() => '').join('') || ['|◀', '▶', 'II', '■', '▶|'].map(t => `<i style="font-style:normal">${t}</i>`).join('')}</div></div>`;
const S1 = `<section class="sc" id="s1"><div class="tint"></div>${mq(0)}${TAB}
<div style="${pos(18, 66)};transform:rotate(-3deg)">${wa('工廠門口の最後①兲').replace('class="wa ', 'style="font-size:52px" class="wa ')}</div>
${gf(254, 40, pos(494, 24))}${gf(62, 34, pos(4, 128))}
<div id="stage1" class="ab" style="inset:0">${SH.map(fr).join('')}</div>
<div class="ad y" style="${pos(6, 604)};transform:rotate(-5deg)">大黑理髮廳<small>洗 剪 吹 ♥ 染 ♥ 燙</small></div>
<div class="ad" style="${pos(376, 600)};transform:rotate(4deg)">殺馬特家族 永遠卟散</div>
<div class="ad g" style="${pos(410, 634)};transform:rotate(-3deg)">囡孒 髮型</div>
<div class="win" style="${pos(146, 634, 250)}"><div style="display:flex;justify-content:space-between;align-items:center;padding:5px 8px"><span class="btn" id="pv">上①張</span><span id="cnt" style="font-size:15px;color:#ffe94a">1 / 10</span><span class="btn" id="nx">丅①張</span></div></div>
<div class="th" style="top:680px">${SH.map(([s]) => `<img src="${s}.webp" alt="">`).join('')}</div>
${win('照爿評論(520)', `<ul class="cm" style="--h:#ffe94a">${[['メ扎眼的阳光', 0, '進厰偂最後①張ㄋ'], ['妖娆の丶侽亽', 1, '頭髮別塌！！看鏡頭！'], ['花下〆祭相思﹌', 3, '太陽赽丅屾ㄋ，洅拍①張'], ['守田', 16, '拍得真好看，发我一份']].map(([n, a, t]) => `<li><i class="av" style="--i:${a}"></i><span><b>${n}</b><br>${t}</span></li>`).join('')}</ul>`, pos(10, 752, 300, 178))}
${AMP(320, 752, 210)}
<div class="ab" style="${pos(320, 838)}">${gf(1098, 44, pos(0, 0))}${gf(88, 44, pos(54, 4))}${''}${gf(1518, 50, pos(104, 0))}${gf(20920, 50, pos(160, 2))}</div>
<div class="ad b" style="${pos(326, 898)};transform:rotate(-2deg)">紅黃藍綠 總洧①款適合沵</div>
${mq(938, -1)}<img class="cur" src="cur-mix.png" alt=""></section>`;

/* ================= 分镜 2–5：四个人 ================= */
const PP = [[256, 10, 274, 366], [256, 388, 132, 172], [398, 388, 132, 172], [256, 572, 86, 114], [350, 572, 86, 114], [444, 572, 86, 114], [256, 698, 86, 114], [350, 698, 86, 114], [444, 698, 86, 114]];
const POPS = [[58, 300], [214, 330], [20, 560], [150, 690], [300, 610], [40, 820], [340, 760], [180, 470]];
const kid = (k, n) => { const w = WHO[k], t = TH[k], z = ['m-' + k, ...t.z.split(' ').map(x => 'z' + x)], g = t.g.split(' ');
  return `<section class="sc kid" id="k-${k}" style="--c:${t.c};--h:${t.h};--bp:${t.bp};${t.w};background-image:url(sk-${k}.webp)">
${win(w.nick, `<div class="tx"><div class="q"><div class="qf"><img class="qq" src="qq-${k}.png?v=2162a0" alt="${w.nick}的QQ秀"></div></div>${w.log.map(p => `<p>${p}</p>`).join('')}<p style="color:var(--h);font-size:11px">閱讀(${w.read}) ${w.date}</p></div>${k === 'red' ? '' : `<div class="dt">${`<img src="d-${k}.webp" alt="大头贴">`.repeat(3)}</div>`}`, pos(8, 10, 240, 494), 'log')}
${win('留言板', `<ul class="cm">${w.cm.slice(0, 6).map(([n, a, s]) => `<li><i class="av" style="--i:${a}"></i><span><b>${n}</b>：${s}</span></li>`).join('')}</ul>`, pos(8, 512, 240, 250))}
${PP.map(([x, y, a, b], i) => `<div class="ph ${i ? '' : 'big'}" data-i="${i}" style="${pos(x, y, a, b)}"><img src="${z[i]}.webp" alt="${w.nick}"></div>`).join('')}
${g.map((x, i) => `<div class="ph" data-i="${9 + i}" style="${pos(8 + i * 82, 772, 76, 86)}"><img src="z${x}.webp" alt="合照"></div>`).join('')}
<div class="ab ttl" style="${pos(12, 872)}">${wa(w.title).replace('class="wa ', `style="font-size:${w.title.length > 6 ? 44 : 50}px" class="wa `)}</div>
${t.ads.map(([a, b, c], i) => `<div class="ad ${c}" style="${i ? pos(262, 826) : pos(388, 828)};transform:rotate(${i ? -3 : 3}deg)">${a}${b ? `<small>${b}</small>` : ''}</div>`).join('')}
${AMP(396, 874, 136).replace('class="amp"', 'class="amp" data-s')}
${t.gf.map((n, i) => gf(n, [50, 44, 46, 42, 48][i], pos([484, 236, 228, 226, 330][i], [350, 372, 742, 246, 806][i]))).join('')}
${mq(938, n % 2 ? 1 : -1)}
${t.pop.map(([a, i, s], j) => `<div class="pop" style="${pos(...POPS[j])}"><div class="bar"><span>${a}</span><i></i></div><div><i class="av" style="--i:${i}"></i><span>${s}</span></div></div>`).join('')}
<img class="cur" src="cur-${t.cur}.png" alt=""></section>`; };

/* ================= 分镜 6：日记 ================= */
const KEYS = [['Esc', ...'1234567890-=', 'Bksp*1.6'], ['Tab*1.5', ...'QWERTYUIOP[]', '\\'], ['Caps*1.8', ...'ASDFGHJKL;', "'", 'Enter*1.8'], ['Shift*2.3', ...'ZXCVBNM,./', 'Shift*2.3'], ['Ctrl*1.5', 'Win*1.2', 'Alt*1.2', '空格*7', 'Alt*1.2', 'Win*1.2', 'Ctrl*1.5']];
const S6 = `<section class="sc" id="s6"><canvas class="ab" id="star" width="135" height="240" style="width:100%;height:100%;image-rendering:pixelated"></canvas>
<div class="ab" style="${pos(20, 10)}">${wa('寫日誌', 'hot').replace('class="wa ', 'style="font-size:32px" class="wa ')}</div>${gf(568, 34, pos(168, 8))}
${win('涐の日誌 - 新建', `<div class="txt" id="txt"><span></span><u></u></div>`, '', 'dia')}
${gf(219, 40, pos(480, 520))}${gf(600, 40, pos(28, 516))}
<div class="osk w98"><div class="bar"><span>屏幕键盘</span><i></i></div>${KEYS.map(r => `<div class="r">${r.map(k => { const [a, w] = k.length > 2 ? k.split('*') : [k]; return `<i style="--w:${w || 1}">${a}</i>`; }).join('')}</div>`).join('')}</div>
<div class="ime w98 ab">智能ABC　标准　，。</div></section>`;

/* ================= 分镜 8：宣传栏 ================= */
const CVS = [['yellow', 14, 12, -1.6, '#ffd400'], ['blue', 240, 16, 1.2, '#2f7bff'], ['green', 12, 326, 1.4, '#35c02a'], ['red', 242, 322, -1.1, '#e02020']];
const cv = ([k, x, y, r, p]) => { const c = WHO[k].cv, v = n => `<span class="hw">${c[n][1]}</span>`;
  return `<div class="cv" id="cv-${k}" style="${pos(x, y)}transform:rotate(${r}deg);--p:${p}"><h3>员工入职登记表</h3><h4>只说中文电子厂　人事科</h4><table><colgroup><col style="width:17%"><col style="width:23%"><col style="width:15%"><col style="width:17%"><col></colgroup>
<tr><td>姓名</td><td>${v('name')}</td><td>性别</td><td>${v('sex')}</td><td class="pt" rowspan="4"><div><img src="id-${k}.webp" alt="${c.name[1]}的证件照"></div></td></tr>
<tr><td>年龄</td><td>${v('age')}</td><td>籍贯</td><td>${v('home')}</td></tr><tr><td>学历</td><td>${v('edu')}</td><td>身高</td><td>${v('hair')}</td></tr><tr><td>发色</td><td><span class="hw">黑</span></td><td>发长</td><td><span class="hw">合格</span></td></tr>
<tr><td>部门</td><td>${v('party')}</td><td>岗位</td><td colspan="2" style="text-align:left">${v('job')}</td></tr><tr><td>特长</td><td>${v('skill')}</td><td>入职</td><td colspan="2" style="text-align:left">${v('date')}</td></tr>
<tr><td colspan="5" class="l">自我评价：<br>${v('self')}</td></tr><tr><td colspan="2">紧急联系人</td><td colspan="3" style="text-align:left">${v('tel')}</td></tr></table></div>`; };
const S8 = `<section class="sc" id="s8"><div class="cam ab"><div class="wall ab"></div><div class="board ab"><div class="hd">只说中文电子厂<small>新员工宣传栏</small></div><div class="fl">${CVS.map(cv).join('')}</div><div class="gl"></div></div></div></section>`;

$('#scr').innerHTML = S1 + K.map(kid).join('') + S6 + S8 + '<canvas class="fx" id="fx" width="135" height="240"></canvas><div class="vbar"><i></i></div><div class="ab" id="flash" style="inset:0;background:#fff;opacity:0;z-index:80;pointer-events:none"></div>';
const el = [$('#s1'), ...K.map(k => $('#k-' + k)), $('#s6'), null, $('#s8')], [s1, , , , , s6, , s8] = el;

/* ---------- 时间表 ---------- */
const DUR = [10, 3, 3, 3, 3, 3, 1, 3, .5], TR = [1, .62, .62, .62, .62, 0, 0, 0, 0], N = 9;
const T0 = DUR.map((_, i) => DUR.slice(0, i).reduce((a, b) => a + b, 0));
const PT = [.30, .58, .84, 1.08, 1.32, 1.56, 1.80, 2.02]; // 弹窗出现
// 音效：[分镜, 分镜内时间, 声音, 音量]
const EV = [];
CUT.forEach(t => EV.push([0, t || .02, 'click', .9]));
EV.push([0, 9, 'swish', .7]);
for (let i = 1; i < 5; i++) { PT.forEach((t, j) => EV.push([i, t, 'msg', j % 3 ? .75 : 1])); [.2, .42, .7, .96, 1.2, 1.44, 1.68, 1.92].forEach((t, j) => EV.push([i, t + .05, 'tick', .4])); EV.push([i, 2.34, 'click', 1], [i, 2.38, 'fire', .9]); }
EV.push([5, 0, 'type', 1], [6, 0, 'boom', 1], [6, .05, 'glass', .9], [7, .12, 'cry', .95], [8, 0, 'off', 1]);
window.__timeline = { DUR, T0, EV, N };

/* ---------- 单镜画面 ---------- */
const wig = (e, t, i) => { e.style.transform = `translateY(${(Math.sin(t * 5 + i * 1.7) * 4).toFixed(2)}px) rotate(${(Math.sin(t * 3.4 + i) * 9).toFixed(2)}deg)`; };
const common = (root, t) => {
  root._g ??= $$('.gf', root); root._m ??= $$('.mq span', root); root._e ??= $$('.eq i', root); root._q ??= $$('.mqq', root);
  root._g.forEach((e, i) => wig(e, t, i)); root._m.forEach(e => { e.style.transform = `translateX(${+e.parentNode.dataset.k > 0 ? -((t * 70 + 200) % 640) : -640 + ((t * 70 + 200) % 640)}px)`; });
  root._e.forEach((e, i) => { e.style.transform = `scaleY(${cl(.2 + .8 * n1(t * 9 + i * 3.1, i) * (.6 + .4 * Math.abs(Math.cos(t * Math.PI / .375)))).toFixed(3)})`; }); root._q.forEach(e => { e.style.transform = `translateX(${-(t * 40 + 20) % 150}px)`; });
};
const cur = (root, pts, t, clicks = []) => { const c = root._c ??= $('.cur', root); let i = 0; while (i < pts.length - 2 && t > pts[i + 1][0]) i++; const [a, b] = [pts[i], pts[i + 1] || pts[i]], p = es(sg(t, a[0], b[0] || a[0] + 1)); const s = clicks.some(k => t >= k - .05 && t < k + .09) ? .8 : 1; c.style.transform = `translate(${a[1] + (b[1] - a[1]) * p}px,${a[2] + (b[2] - a[2]) * p}px) scale(${s})`; };
let pick = null; // 网页里自己点的照片
const f1 = $$('.fr', s1), thm = $$('.th img', s1), idx1 = t => { let n = 0; CUT.forEach((c, i) => { if (t >= c) n = i; }); return n; };
const D1 = t => { common(s1, t);
  let n = idx1(t), at = CUT[n]; if (t > 10.2 || pick) { if (!pick) pick = { n: 9, at: t - 1, from: 9 }; n = pick.n; at = pick.at; }
  const prev = pick ? pick.from : n - 1, q = t - at;
  f1.forEach((e, i) => { const on = i === n, was = i === prev && n !== prev && q < .3; e.style.visibility = on || was ? '' : 'hidden'; if (!on && !was) return; e._i ??= $('.in img', e); e._s ??= $('.sh', e);
    if (on) { const p = n || pick ? sg(q, 0, .3) : 1, z = 1.5 - .5 * eo(p); e.style.opacity = es(sg(p, 0, .55)); e.style.zIndex = 5; const hit = Math.exp(-q * 9) * (n ? 1 : 0); e.style.transform = `scale(${(n || pick ? .86 + .14 * bk(p) : 1) + .012 * Math.sin(t * Math.PI / .1875) * hit}) rotate(${(i % 2 ? 1.1 : -1.1) * (1 - .4 * p)}deg)`; e._i.style.transform = `scale(${(1.02 + .05 * Math.min(q, 4)).toFixed(4)})`; e._s.style.backgroundPosition = `${130 - 160 * sg(q, .04, .4)}% 0`; }
    else { const p = sg(q, 0, .26); e.style.opacity = 1 - es(p); e.style.zIndex = 4; e.style.transform = `scale(${1 + .1 * p}) rotate(${i % 2 ? 1 : -1}deg)`; } });
  thm.forEach((e, i) => e.classList.toggle('on', i === n)); $('#cnt').textContent = `${n + 1} / 10`;
  const P = [[0, 350, 646]]; CUT.slice(1).forEach((c, i) => P.push([c - .3, 352 + h1(i) * 40 - 10, 640 - h1(i + 9) * 60], [c, 350 + h1(i) * 14, 650])); P.push([8.2, 380, 560], [9, 512, 420], [9.9, 512, 500]); cur(s1, P, t, CUT);
};
const Dk = k => { const r = el[k]; return t => { common(r, t); r._p ??= $$('.ph', r); r._o ??= $$('.pop', r); r._l ??= $$('.log,.win:not(.log)', r); r._t ??= $('.ttl', r); r._x ??= $$('.ad', r);
  r._p.forEach((e, i) => { const a = i ? -.36 + i * .035 : -9, p = sg(t, a, a + .26), fl = i && i % 3 !== 1; e.style.opacity = p < .01 ? 0 : cl(p * 1.6); const z = i ? .4 + .6 * bk(p) : 1 + .015 * Math.sin(t * 2.2); e.style.transform = `translate(${fl ? (Math.sin(t * 1.9 + i) * 4).toFixed(2) : 0}px,${fl ? (Math.cos(t * 2.3 + i * 2) * 5).toFixed(2) : 0}px) rotate(${i ? ((h1(i + k) - .5) * 7 + (fl ? Math.sin(t * 2 + i) * 2 : 0)).toFixed(2) : 0}deg) scale(${z.toFixed(3)})`; e.style.zIndex = i ? 3 + i % 4 : 2; });
  r._t.style.transform = `rotate(-3deg) scale(${1 + .05 * Math.abs(Math.sin(t * Math.PI / .375))})`; r._t.style.transformOrigin = '0 60%'; r._t.style.zIndex = 12; r._x.forEach(e => e.style.zIndex = 11);
  r._o.forEach((e, i) => { let q = t - PT[i], life = 9; if (t > 3.2) { const c = 7.2, u = (t - 3.4 - i * .9) % c; q = t > 3.4 + i * .9 ? u : 3 - PT[i]; life = t > 3.4 + i * .9 ? 2.6 : 9; if (t <= 3.4 + i * .9) life = PT[i] + 1.2 + i * .25 > t - 0 ? 9 : 0; } const on = q >= 0 && q < life; e.style.visibility = on ? '' : 'hidden'; if (on) { const p = sg(q, 0, .12); e.style.transform = `scale(${.3 + .7 * bk(p)}) translate(${q < .22 ? Math.sin(q * 70) * 3 : 0}px,0)`; e.style.zIndex = 30 + i; } });
  cur(r, [[-.6, 300, 700], [.3, 330, 420], [1.1, 420, 180], [1.9, 200, 640], [2.34, 470, 900], [3, 480, 880]], t, [2.34]);
}; };
const st = $('#star').getContext('2d'), sp = $('#txt span'), kk = $$('.osk .r i').filter(e => e.textContent.length === 1 || e.textContent === '空格' || e.textContent === 'Enter'), us = $('#txt u');
const D6 = t => { root6(t); };
const root6 = t => { common(s6, t); const n = Math.floor(sg(t, .12, 2.72) * DIARY.length); if (sp._n !== n) { sp._n = n; sp.textContent = DIARY.slice(0, n); } us.style.opacity = t < 2.8 || t % .8 < .45 ? 1 : 0;
  const s = Math.floor(t * 22), ty = t > .06 && t < 2.8, a = Math.floor(h1(s) * kk.length), b = Math.floor(h1(s + 99) * kk.length); kk.forEach((e, i) => e.classList.toggle('dn', ty && (i === a || i === b)));
  st.fillStyle = '#000'; st.fillRect(0, 0, 135, 240); for (let i = 0; i < 90; i++) { const v = .5 + .5 * Math.sin(t * (2 + h1(i) * 4) + i); st.fillStyle = `rgba(${i % 3 ? 255 : 255},${i % 3 ? 160 : 255},${i % 3 ? 225 : 255},${v * .8})`; const x = h1(i + 5) * 135 | 0, y = (h1(i + 77) * 240 + t * 6 * h1(i)) % 240 | 0; st.fillRect(x, y, 1, 1); if (i % 7 === 0 && v > .7) { st.fillRect(x - 2, y, 5, 1); st.fillRect(x, y - 2, 1, 5); } }
  // 音乐卡死时画面跟着抖
  const g = t >= 0 && t < 1.9 && h1(Math.floor(t * 14)) > .62; s6.style.filter = g ? `hue-rotate(${Math.floor(h1(Math.floor(t * 14) + 3) * 300)}deg) contrast(1.5)` : ''; s6._x = g ? (h1(Math.floor(t * 14) + 8) - .5) * 34 : 0;
};
const cam = $('.cam', s8);
const D8 = t => { const p = es(sg(t, .1, 2.1)), z0 = 5.1, z = z0 * (1 / z0) ** p, k = (z0 - z) / (z0 - 1); // 近景：黄色那张的证件照
  const fx = 212 + (270 - 212) * k, fy = 268 + (480 - 268) * k, sx = Math.sin(t * 2.1) * 1.6 * z * .5, sy = Math.cos(t * 1.7) * 1.4 * z * .5; cam.style.transform = `translate(${270 - fx * z + sx}px,${480 - fy * z + sy}px) scale(${z})`; };
const DRAW = [D1, Dk(1), Dk(2), Dk(3), Dk(4), D6, null, D8];

/* ---------- 火焰腐蚀 ---------- */
const fx = $('#fx'), fc = fx.getContext('2d'), FI = fc.createImageData(135, 240), R = [[255, 255, 230], [255, 244, 130], [255, 200, 30], [255, 120, 0], [225, 30, 0], [110, 0, 0]];
const edge = (x, p, t) => 240 * (1.16 - p * 1.42) + (n1(x * .07 + 3, 1) - .5) * 70 + (n1(x * .23 + t * 3, 2) - .5) * 22;
const burn = (e, p, t) => { const d = FI.data; d.fill(0); const pts = [];
  for (let x = 0; x < 135; x++) { const y0 = edge(x, p, t), h = 26 + 46 * n1(x * .16 + t * 7, 3) * n1(x * .05 - t * 4, 4) * 1.6; if (x % 3 === 0) pts.push(`${x * 4}px ${Math.max(0, Math.round(y0) * 4)}px`);
    for (let y = Math.max(0, y0 - h | 0); y < Math.min(240, y0 + 5); y++) { let f = y > y0 ? 1.25 - (y - y0) * .2 : 1 - (y0 - y) / h; f += (n1(x * .3 + y * .11 + t * 11, 5) - .5) * .7; if (f < .12) continue; const c = R[f > .95 ? 0 : f > .75 ? 1 : f > .55 ? 2 : f > .38 ? 3 : f > .22 ? 4 : 5], i = (y * 135 + x) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; } }
  for (let i = 0; i < 40; i++) { const x = (h1(i) * 135 + Math.sin(t * 5 + i) * 4) | 0, y = (edge(x, p, t) - 20 - ((t * 160 * (.5 + h1(i + 3)) + i * 31) % 90)) | 0; if (y > 0 && y < 240 && x >= 0 && x < 135) { const j = (y * 135 + x) * 4; d[j] = 255; d[j + 1] = 210; d[j + 2] = 60; d[j + 3] = 255; } }
  fc.putImageData(FI, 0, 0); e.style.clipPath = `polygon(0 0,${W}px 0,${W}px ${Math.max(0, Math.round(edge(134, p, t)) * 4)}px,${pts.reverse().join(',')})`; };

/* ---------- 玻璃 ---------- */
let shards = null; const CX = 262, CY = 520;
const mkShards = () => { const box = document.createElement('div'); box.className = 'ab'; box.style.cssText = 'inset:0;z-index:40;perspective:900px;visibility:hidden'; const A = 11, rr = [0, 105, 290, 900], P = (a, r, i) => { const th = (a + (h1(a * 7 + r * 3) - .5) * .5 * (r ? 1 : 0)) / A * 6.283, q = rr[r] * (r && r < 3 ? .8 + h1(a * 13 + r) * .45 : 1); return [CX + Math.cos(th) * q, CY + Math.sin(th) * q]; }; shards = [];
  for (let r = 0; r < 3; r++) for (let a = 0; a < A; a++) { const b = (a + 1) % A, pl = r ? [P(a, r), P(b, r), P(b, r + 1), P(a, r + 1)] : [P(a, 0), P(a, 1), P(b, 1)]; const e = document.createElement('div'); e.className = 'shard'; e.style.clipPath = `polygon(${pl.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')})`; const c = s6.cloneNode(true); c.removeAttribute('id'); c.style.cssText = 'visibility:inherit;position:absolute;inset:0;contain:none;background:#12000f'; $$('[id]', c).forEach(z => z.removeAttribute('id')); $$('canvas', c).forEach(z => z.remove());
    const m = pl.reduce((s, [x, y]) => [s[0] + x / pl.length, s[1] + y / pl.length], [0, 0]); c.insertAdjacentHTML('beforeend', `<div class="ab" style="inset:0;background:linear-gradient(${h1(a + r * 20) * 360}deg,#ffffff66,#fff0 45%,#bfe0ff44);"></div>`); e.append(c); e.style.transformOrigin = `${m[0]}px ${m[1]}px`; e.style.filter = 'drop-shadow(0 0 1px #fff) drop-shadow(0 0 1px #fff)'; box.append(e); shards.push({ e, m, r, k: a + r * 20 }); }
  box.id = 'gl7'; $('#scr').append(box); shards.box = box; };
// 图里的 id 样式要能套到碎片上
document.head.insertAdjacentHTML('beforeend', `<style>${[...document.styleSheets].length ? '' : ''}.shard .dia{left:18px;right:18px;top:54px;height:512px;--in:#000000d9;--t1:#ffb7e8;--t2:#ff2fae;--t3:#a8006c}.shard .txt{padding:14px 18px;font:33px/1.45 kuai;color:#ff8fdc;text-shadow:0 0 12px #ff2fae,2px 2px 0 #7a0050}</style>`);
const boom = t => { const d = FI.data; d.fill(0); const cx = CX / 4, cy = CY / 4, rad = 112 * eo(sg(t, .0, .42)), fade = sg(t, .3, .85);
  if (t < .9) for (let y = 0; y < 240; y++) for (let x = 0; x < 135; x++) { const dx = x - cx, dy = y - cy, th = Math.atan2(dy, dx), r = Math.hypot(dx, dy), e = rad * (.78 + .34 * n1(th * 2.6 + 20, 6) + .12 * n1(th * 9 + t * 6 + 40, 7)); if (r > e) continue; let f = 1.25 - r / e * .95 - fade * 1.5 + (n2(x * .09 + t * 2, y * .09 - t * 3, 8) - .5) * .95 + (n2(x * .28 - t * 3, y * .28, 9) - .5) * .45; if (f < .1) continue; const c = f < .26 && fade > .1 ? [70, 60, 66] : R[f > .85 ? 0 : f > .68 ? 1 : f > .5 ? 2 : f > .34 ? 3 : f > .2 ? 4 : 5], i = (y * 135 + x) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; }
  fc.putImageData(FI, 0, 0); };
const D7 = t => { if (!shards) { root6(3); mkShards(); } shards.box.style.visibility = 'visible'; boom(t); const q = sg(t, .07, 1);
  shards.forEach(({ e, m, r, k }) => { const dx = m[0] - CX, dy = m[1] - CY, l = Math.hypot(dx, dy) || 1, v = 260 + h1(k) * 520 + (2 - r) * 160; if (t < .07) { e.style.transform = `translate(${dx / l * 3}px,${dy / l * 3}px)`; return; } e.style.transform = `translate3d(${dx / l * v * q}px,${dy / l * v * q + 1100 * q * q}px,${(h1(k + 4) * 460) * q}px) rotate3d(${h1(k + 1) - .5},${h1(k + 2) - .5},${h1(k + 3) - .5},${(h1(k + 5) * 420 + 120) * q}deg)`; });
  flash.style.opacity = t < .05 ? 1 : .8 * (1 - sg(t, .05, .2)); };
const flash = $('#flash'), crt = $('#crt'), scr = $('#scr'), vb = $('.vbar');

/* ---------- 总画面 ---------- */
const show = (i, t) => { const e = el[i]; e.style.visibility = 'visible'; DRAW[i](t); };
function render(i, t, tr) { // tr: null 或转场进度 0..1
  el.forEach(e => { if (e) { e.style.visibility = 'hidden'; e.style.clipPath = ''; e.style.transform = ''; e.style.zIndex = 1; } });
  if (shards) shards.box.style.visibility = 'hidden'; vb.style.visibility = 'hidden'; fx.style.visibility = 'hidden'; flash.style.opacity = 0; scr.style.transform = scr.style.filter = ''; scr.style.visibility = '';
  if (i === 6) { show(7, 0); fx.style.visibility = 'visible'; D7(t); return; }
  if (i === 8) { show(7, 3 + t); const a = sg(t, 0, .16), b = sg(t, .17, .32); if (t > .36) { scr.style.visibility = 'hidden'; el[7].style.visibility = 'hidden'; } scr.style.transform = `scale(${1 - .995 * es(b)},${1 - .994 * es(a)})`; scr.style.filter = `brightness(${1 + 6 * a}) contrast(${1 + a})`; return; }
  show(i, t);
  if (i === 5) s6.style.transform = `translateX(${s6._x || 0}px)`;
  if (tr === null || tr <= 0) return;
  if (i === 0) { const p = es(tr); show(1, (tr - 1) * TR[0]); el[0].style.transform = `translateY(${-H * p}px)`; el[1].style.transform = `translateY(${H * (1 - p)}px)`; vb.style.visibility = 'visible'; vb.firstChild.style.top = 60 + 640 * p + 'px'; }
  else if (i < 5) { show(i + 1, (tr - 1) * TR[i]); el[i].style.zIndex = 2; fx.style.visibility = 'visible'; burn(el[i], tr, t); }
}
window.__film = T => { let i = N - 1; while (i && T < T0[i] - 1e-6) i--; const t = T - T0[i], a = DUR[i] - TR[i]; render(i, t, TR[i] && t > a ? (t - a) / TR[i] : null); };

/* ---------- 声音 ---------- */
let ac = null, buf = {}, mg, bg = null, bgmName = null, snd = true;
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer;
const audio = async () => { if (ac) return ac.resume(); ac = new (window.AudioContext || window.webkitAudioContext)(); mg = ac.createGain(); mg.connect(ac.destination); await Promise.all(Object.entries(window.SFX || {}).map(async ([k, v]) => { try { buf[k] = await ac.decodeAudioData(b64(v)); } catch { } })); const s = document.createElement('script'); s.src = 'bgm.js?v=69ee1b42'; s.onload = async () => { for (const [k, v] of Object.entries(window.BGM || {})) buf[k] = await ac.decodeAudioData(b64(v)); syncBgm(true); }; document.head.append(s); };
const play = (n, v = 1) => { if (!ac || !buf[n] || !snd) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf[n]; g.gain.value = v; s.connect(g).connect(mg); s.start(); return s; };
let typing = null;
const stopBgm = () => { if (bg) { try { bg.stop(); } catch { } bg = null; bgmName = null; } };
function syncBgm(force) { if (!ac) return; const want = S.done || !started ? null : S.i < 5 ? 'main' : S.i === 5 && S.t < 2 ? 'glitch' : null; if (want === bgmName && !force) return; stopBgm(); if (!want || !buf[want]) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf[want]; g.gain.value = .8; s.connect(g).connect(mg); if (want === 'main') { s.loop = true; s.loopStart = 1; s.loopEnd = 22; s.start(0, S.i || S.t > .3 ? 1 + ((T0[S.i] + Math.min(S.t, DUR[S.i]) - 1 + 21) % 21) : 0); } else s.start(); bg = s; bgmName = want; }

/* ---------- 播放 ---------- */
const S = { i: 0, t: 0, tr: null, auto: true, done: false }; let started = false, last = 0, wheelAt = 0;
const go = d => { if (!started || S.tr !== null) return; pick = d < 0 ? null : pick; if (d > 0) { if (S.done) return; if (S.i === 7) return enter(8); if (S.i === 5 || !TR[S.i]) return enter(S.i + 1); S.tr = 0; if (S.i) { play('click'); play('fire', .8); } else play('swish', .7); } else { let j = S.i - 1; if (j === 6) j = 5; if (j >= 0) enter(j); } };
const enter = (j, t = 0) => { if (typing) { try { typing.stop(); } catch { } typing = null; } S.i = Math.min(j, N - 1); S.t = t; S.tr = null; S.done = false; pick = null; $('#again').style.visibility = 'hidden'; if (S.i !== 5) s6.style.filter = ''; fire(t - .001, t + .001); };
const fire = (a, b) => EV.forEach(([i, t, n, v]) => { if (i === S.i && t > a && t <= b && !(!S.auto && ((i === 0 && (n === 'swish' || pick)) || (i > 0 && i < 5 && t > 2.3)))) { const x = play(n, v); if (n === 'type') typing = x; } });
const setAuto = a => { S.auto = a; $('#bPlay').textContent = a ? 'II' : '▶'; };
function tick(now) { requestAnimationFrame(tick); const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; if (!started || !$('#box').hidden) return render(S.i, S.t, S.tr);
  const a = S.t; S.t += dt;
  if (S.tr !== null) { S.tr += dt / TR[S.i]; if (S.tr >= 1) { const e = S.i; S.tr = null; S.i++; S.t = 0; pick = null; if (e < 5) fire(-.001, 0); } }
  else { if (!S.done) fire(a, S.t);
    if (S.i === 6 && S.t >= DUR[6]) enter(7); else if (S.i === 8) { if (S.t > 1.1 && !S.done) { S.done = true; $('#again').style.visibility = 'visible'; } }
    else if (S.auto && S.t >= DUR[S.i] - TR[S.i]) { if (TR[S.i]) S.tr = 0; else enter(S.i + 1); } }
  syncBgm(); render(S.i, S.t, S.tr); }
if (!FILM) {
  const fit = () => { const k = Math.min(document.documentElement.clientWidth / W, innerHeight / H); $('#fit').style.transform = `scale(${k}) translate(-50%,-50%)`; }; fit(); addEventListener('resize', fit);
  $('#enter').onclick = () => { $('#gate').remove(); started = true; audio().then(() => syncBgm(true)); enter(0); };
  $('#bPlay').onclick = () => { setAuto(!S.auto); if (S.auto && S.done) enter(0); }; $('#bNext').onclick = () => { setAuto(false); go(1); }; $('#bPrev').onclick = () => { setAuto(false); go(-1); };
  $('#bSnd').onclick = e => { snd = !snd; e.currentTarget.classList.toggle('off', !snd); if (mg) mg.gain.value = snd ? 1 : 0; };
  $('#again').onclick = () => { setAuto(true); enter(0); };
  addEventListener('wheel', e => { const n = performance.now(); if (Math.abs(e.deltaY) < 8 || n - wheelAt < 750) return; wheelAt = n; setAuto(false); go(Math.sign(e.deltaY)); }, { passive: true });
  addEventListener('keydown', e => { if (e.key === 'Escape') return $('#box').hidden = true; if (/^(ArrowDown|PageDown)$/.test(e.key)) { setAuto(false); go(1); } if (/^(ArrowUp|PageUp)$/.test(e.key)) { setAuto(false); go(-1); } });
  let y0 = null, x0; addEventListener('pointerdown', e => { y0 = e.clientY; x0 = e.clientX; }); addEventListener('pointerup', e => { if (y0 === null) return; const d = y0 - e.clientY; const dx = e.clientX - x0; y0 = null; if (!started || !$('#box').hidden) return; if (Math.abs(d) > 45 && Math.abs(d) > Math.abs(dx)) { setAuto(false); go(Math.sign(d)); return; } if (Math.abs(d) > 10 || Math.abs(dx) > 10) return; tap(e); });
  const step = d => { const n = pick ? pick.n : idx1(S.t); pick = { n: (n + d + 10) % 10, at: S.t, from: n }; play('click'); };
  const tap = e => { const t = document.elementFromPoint(e.clientX, e.clientY); if (!t || t.closest('#ctl,#gate,#again')) return; if (S.i === 0) { if (t.closest('#pv')) { setAuto(false); return step(-1); } const j = thm.indexOf(t); if (j >= 0) { setAuto(false); const n = pick ? pick.n : idx1(S.t); if (j !== n) { pick = { n: j, at: S.t, from: n }; play('click'); } return; } if (t.closest('.fr,#nx')) { setAuto(false); return step(1); } return; }
    const p = t.closest('.ph'); if (p) { setAuto(false); play('click'); $('#box img').src = $('img', p).src; $('#box').hidden = false; } };
  $('#box').onclick = e => { e.stopPropagation(); $('#box').hidden = true; };
  render(0, 0, null); requestAnimationFrame(tick);
} else { document.documentElement.classList.add('film'); $('#fit').style.cssText = 'left:0;top:0;transform:none'; }
window.__S = S;
}
