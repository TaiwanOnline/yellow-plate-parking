/* 黃牌停車觀察 — 內容與互動 */

/* ---------- 圖解（內嵌 SVG） ---------- */

function artBays({ label = '斜停 2 格', wide = true } = {}) {
  return `<svg viewBox="0 0 320 180" role="img" aria-label="${label}示意圖">
    <rect width="320" height="180" fill="#f5f4ef"/>
    <g stroke="#dedcd3" stroke-width="1">
      <path d="M0 148h320M0 32h320"/>
    </g>
    <g fill="none" stroke="#c4c1b6" stroke-width="1.4">
      <path d="M86 46v104M154 46v104M222 46v104M86 46h136"/>
    </g>
    <g transform="rotate(36 154 100)">
      <rect x="146" y="56" width="17" height="86" rx="8.5" fill="#1b1b1b"/>
      <rect x="148" y="46" width="13" height="12" rx="5" fill="#1b1b1b"/>
      <rect x="148" y="128" width="13" height="12" rx="4" fill="#1b1b1b"/>
      <rect x="150.5" y="112" width="9" height="7" rx="1" fill="#f5c518"/>
    </g>
    <g font-family="Noto Sans TC, sans-serif" fill="#8a887f">
      <text x="20" y="26" font-size="9" letter-spacing="2">黃牌大型重型機車</text>
      <text x="20" y="168" font-size="9" letter-spacing="2">機車停車格</text>
    </g>
    <g stroke="#8a887f" stroke-width="1" fill="none">
      <path d="M265 60v52M261 60h8M261 112h8"/>
    </g>
    <text x="272" y="90" font-family="Noto Sans TC, sans-serif" font-size="8" fill="#8a887f" letter-spacing="1">2 格</text>
  </svg>`;
}

function artPlate() {
  return `<svg viewBox="0 0 320 180" role="img" aria-label="黃牌示意">
    <rect width="320" height="180" fill="#f5f4ef"/>
    <g transform="translate(96 44)">
      <rect x="0" y="0" width="128" height="92" rx="6" fill="#e9e6dc"/>
      <rect x="10" y="10" width="108" height="72" rx="4" fill="#f5c518" stroke="#1b1b1b" stroke-width="2"/>
      <g font-family="Noto Sans TC, sans-serif" fill="#1b1b1b" text-anchor="middle">
        <text x="64" y="40" font-size="20" font-weight="700">250–550</text>
        <text x="64" y="58" font-size="10" letter-spacing="2">c.c. 黃牌</text>
      </g>
      <g fill="#1b1b1b"><circle cx="10" cy="10" r="3"/><circle cx="118" cy="10" r="3"/><circle cx="10" cy="82" r="3"/><circle cx="118" cy="82" r="3"/></g>
    </g>
    <text x="20" y="168" font-family="Noto Sans TC, sans-serif" font-size="9" fill="#8a887f" letter-spacing="2">大型重型機車 · 黃牌 250–550c.c.</text>
  </svg>`;
}

function artSign() {
  return `<svg viewBox="0 0 320 180" role="img" aria-label="停車場示意">
    <rect width="320" height="180" fill="#f5f4ef"/>
    <g stroke="#dedcd3" stroke-width="1"><path d="M0 150h320"/></g>
    <rect x="128" y="24" width="64" height="64" rx="6" fill="#1b1b1b"/>
    <text x="160" y="70" font-family="Noto Sans TC, sans-serif" font-size="38" font-weight="700" fill="#ffffff" text-anchor="middle">P</text>
    <rect x="156" y="88" width="8" height="56" fill="#c4c1b6"/>
    <g font-family="Noto Sans TC, sans-serif" fill="#1b1b1b">
      <text x="128" y="164" font-size="10" letter-spacing="2">公有路外停車場</text>
    </g>
    <g stroke="#c4c1b6" stroke-width="1.4" fill="none">
      <path d="M40 150v-40h40M240 150v-40h-40"/>
    </g>
  </svg>`;
}

const ART = { bays: artBays, plate: artPlate, sign: artSign };

/* ---------- 內容 ---------- */

const ARTICLES = [
  {
    id: 'taichung',
    kicker: '台中 · 全市上路',
    title: '台中 11 月 1 日起，全市路邊機車格對大型重機開門',
    dek: '公有路邊機車格與機慢車停放區全面開放，採「一格一輛、不得跨格」，費率比照一般機車。',
    date: '2026年11月14日',
    source: '台中市政府交通局、自由時報（2026/10/28）、風傳媒（2026/11/14）',
    graphic: 'plate',
    caption: '圖解：黃牌大型重型機車（250c.c.–550c.c.）。',
    featured: true,
    body: [
      '台中市政府交通局宣布，自 2026 年 11 月 1 日起，全市公有路邊機車停車格及機慢車停放區全面開放大型重型機車（紅牌、黃牌）停放。過去只在逢甲、勤美草悟道、文心秀泰與台中火車站周邊試辦，如今擴及全市，停車費比照各路段現行機車費率與收費時段計算。',
      '這項政策並非一步到位。台中市自 2024 年 2 月起，先在 13 處路外停車場試辦大型重機停放機車格；2026 年 5 月再把試辦範圍推進到四大商圈的路邊機車格，共 3,315 格，並在格位旁地面繪設「大重機共用」標字。交通局長葉昭甫表示，試辦期間停放秩序與收費方式獲民眾肯定，經評估後決定全面開放。',
      '新制最容易踩線的地方，是停放方式。台中市停車管理處規定，大型重機停放路邊機車格必須「一格停放一輛」，依現場標線標示方向停放，車身完整位於格線內，不得壓線或越線；也不得跨越或占用兩格以上，即使願意付兩格停車費也不行。',
      '若車體較大、無法完整停進單一機車格，騎士應改停機慢車停放區，可依現場空間採直向或斜向停放，斜停以最小傾斜角度為原則，車身同樣不得超出標線；也可選擇一般汽車停車格，依汽車費率計費。',
      '月票也有一項容易誤解的規定：汽車月票與機車月票屬不同票種，必須依實際停放的格位類型使用，不能互相通用。台中市機車月票每輛每月 200 元或 300 元，限購買區域內使用，且不保留車位。',
      '開放範圍僅限公有路邊劃設的機車停車格與機慢車停放區，人行道、騎樓不在其中；路外停車場仍依各場管理規定辦理。'
    ]
  },
  {
    id: 'taipei',
    kicker: '台北 · 6.3 萬格',
    title: '台北 10 月 6 日起，全市 6.3 萬格路邊收費機車格開放',
    dek: '可斜向停放兩個機車格，計次 40 元；台北車站、逸仙公園周邊採計時，每小時 20 元、當日上限 100 元。',
    date: '2026年10月1日',
    source: '中央社（2026/10/1）、台北市停車管理工程處、今周刊（2026/10/4）',
    graphic: 'bays',
    caption: '圖解：大型重機可斜向停放於兩個機車格內。',
    body: [
      '台北市交通局停車管理工程處宣布，2026 年 10 月 6 日起，全市約 6.3 萬個公有路邊收費機車格開放紅牌、黃牌大型重型機車停放。停管處營運科長李杰儒表示，經民意調查與試辦觀察，超過五成市民支持，且未對一般機車停車造成衝擊。',
      '台北的試辦是一路滾動調整的結果：2024 年 4 月先開放 2 路段路邊停車格，2025 年 5 月擴大到 14 路段；路外停車格則從 2026 年 4 月的 24 處，7 月增至 36 處，8 月再於 12 個行政區各增 1 處。',
      '收費分兩種：一般計次路段每次 40 元；台北車站、逸仙公園周邊約 400 格屬計時路段，每小時 20 元、當日上限 100 元。為兼顧車身尺寸與其他機車空間，大型重機可斜向停放於兩個機車格內；若加裝箱體或車身過大，仍可選擇汽車格，依汽車費率計費。',
      '機車限時停車格的規則更嚴格：前 20 分鐘免費，第 21 至 40 分鐘收費 40 元，第 41 分鐘起即屬逾時違規，可依《道路交通管理處罰條例》第 56 條第 1 項第 9 款處 600 元以上、1,200 元以下罰鍰。',
      '要注意的是，開放範圍僅限「公有路邊收費機車格」。未納入收費的巷弄機車格，或設有特殊禁停標誌、標線與禁停時段的路段，仍不得停放。',
      '供給仍是爭議點。台北市議員李明賢指出，北市紅黃牌重機超過 3 萬輛，開放格數僅 4,869 格，即使持續新增仍供不應求，要求市府加速盤點。'
    ]
  },
  {
    id: 'newtaipei',
    kicker: '新北 · 全國唯一全面開放',
    title: '新北 7 月起全市 1.6 萬格收費機車格開放，每 4 小時 30 元',
    dek: '車身不得超出格線，車身較長可跨兩格；兩處立體停車場試辦每小時 10 元。',
    date: '2026年6月30日',
    source: '風傳媒（2026/6/30）、工商時報（2026/1/15）、新北市交通局',
    graphic: 'sign',
    caption: '圖解：公有路外停車場亦納入試辦。',
    body: [
      '新北市交通局自 2026 年 7 月 1 日起，全面開放全市 1 萬 6 千餘格路邊收費機車格供大型重機停放，成為全國唯一全面開放的直轄市。此前板橋、新店已先行開放 6 萬 8 千餘格。',
      '收費比照大型重機專用停車格，採計次每 4 小時 30 元。交通局同步更新各停車格收費牌面，讓騎士在現場就能辨識適用費率。',
      '停放規範相對單純：車身不得超出格線範圍；若車身較長，可跨兩格停放，但仍須完整停妥於格線內。',
      '路外停車場方面，新北市選定新莊捷運幸福立體停車場與金山立體停車場試辦停放一般機車格，8 月起改採每小時 10 元計費，並以當日停車費不超過該場汽車當日最高收費為原則。',
      '新北市登記大型重機超過 5 萬輛。交通局表示，擴大開放的同時也持續增設一般機車格，例如三峽、鶯歌、汐止近半年增設 354 格，以降低對一般機車族的影響。'
    ]
  },
  {
    id: 'taoyuan',
    kicker: '桃園 · 先全面開放',
    title: '桃園 4 月起全市機車格都可停，含免費格位',
    dek: '一車一格、車身不越線，車身較長最多斜停跨兩格；大重機收費單占比僅約 0.3%。',
    date: '2026年8月27日',
    source: '聯合報（2026/8/27）、風傳媒（2026/9/16）、桃園市政府交通局',
    graphic: 'bays',
    caption: '圖解：一車一格、車身不越線為原則。',
    body: [
      '桃園市自 2026 年 4 月 1 日起，開放全市轄內路邊機車停車格供大型重機停放，範圍包含收費與不收費格位，騎士不必事先查詢路段即可直接停放，費率比照一般機車。',
      '停放原則為一車一格，車身不得超出格線；若車身較長，最多可採斜向方式跨停兩格，但仍須確保車身完整落在格線範圍內。',
      '桃園的作法被視為「彎道超車」台中的試辦模式。政策上路後的數據也成為其他縣市的參考：桃園路邊收費機車格平均每月開出約 27 萬張收費單，其中大型重機不到 900 張，占比約 0.3%。',
      '交通局表示，目前沒有大型重機排擠一般機車停車需求的疑慮，也未接獲相關停車爭議或陳情，將持續執行。'
    ]
  },
  {
    id: 'kaohsiung',
    kicker: '高雄 · 下半年試辦',
    title: '高雄仍在汽車格階段，年底前試辦共用機車格',
    dek: '全市大型重機 2.8 萬餘輛，黃牌 14,158 輛；智慧車格車牌辨識成為新難題。',
    date: '2026年7月9日',
    source: 'TVBS 地球黃金線（2026/7/9）、交通部公路局統計（2026/5 底）',
    graphic: 'sign',
    caption: '圖解：高雄目前以指定停車場試辦為主。',
    body: [
      '高雄市紅、黃牌大型重機目前依法仍須停放汽車停車格，無法使用一般機車格。高雄市交通局表示，已規劃於 2026 年下半年，在仍有停車容量的公有路外收費機車停車場試辦「大型重機共用機車格」，作為後續政策評估依據。',
      '交通局指出，此議題涉及各界使用習慣與安全考量，交通部仍在研議大型重機停車相關規範，地方政府需配合中央政策方向審慎評估。',
      '需求端壓力明確。依交通部公路局統計，截至 2026 年 5 月底，高雄市大型重機突破 2.8 萬輛，其中紅牌（550c.c. 以上）13,963 輛、黃牌（250c.c. 至 550c.c.）14,158 輛，占全台大型重機總數約 10.76%，是數量最多的縣市之一，近三年每月仍增加約 10 至 50 輛。',
      '另一個障礙是設備。高雄已有超過 5,000 格智慧停車格，大型重機可能平行、垂直或斜向停放，部分車位車牌無法完整拍攝，影響辨識並衍生繳費爭議。交通局表示，辨識失敗時仍會透過告警與巡場人員補拍完成收費，並要求廠商持續優化。'
    ]
  },
  {
    id: 'central',
    kicker: '中央 · 法規',
    title: '中央規範仍待研議，違規停放最高罰 1,200 元',
    dek: '各縣市自行試辦，騎士跨市移動前，最好先看清楚當地的開放範圍與費率。',
    date: '2026年12月1日',
    source: '交通部、各縣市交通局公告、《道路交通管理處罰條例》第 56 條',
    graphic: 'plate',
    caption: '圖解：紅牌與黃牌同屬大型重型機車，適用相同開放對象。',
    body: [
      '大型重機停放機車格目前仍以地方試辦為主，中央的統一規範尚在研議。這使全台出現多種版本：台北限公有路邊收費格、可斜停兩格；新北全面開放收費格、跨兩格；桃園含免費格；台中嚴格一車一格、不得跨格。',
      '共同點是罰則。未依規定車種、位置或方式停車，可依《道路交通管理處罰條例》第 56 條處 600 元以上、1,200 元以下罰鍰；在限時停車格逾時，也適用相同條文。',
      '對黃牌騎士而言，差異感受最直接的是車身尺寸。250c.c. 至 550c.c. 的黃牌車款中，有不少是車身較緊湊的大羊，較容易完整停進單一機車格；但加裝後箱、側箱後往往超出格線，就得改停機慢車停放區或汽車格。',
      '實務建議是：停車前先看格位種類與標線方向，確認整車能否落在線內；再看收費牌面的費率與時段；最後留意該路段是否屬公告的開放範圍。跨縣市移動時，這三步幾乎每次都要重做一次。'
    ]
  }
];

const CITIES = [
  {
    name: '台北市',
    status: 'open',
    statusLabel: '全面開放',
    note: '2026 年 10 月 6 日起，全市約 6.3 萬格公有路邊收費機車格開放紅、黃牌停放。',
    facts: [
      ['開放範圍', '公有路邊收費機車格；巷弄未收費格與禁停路段仍不可停'],
      ['停放方式', '可斜向停放 2 格；車身過大或加裝箱體可停汽車格'],
      ['費率', '計次 40 元／次；台北車站、逸仙公園周邊計時 20 元／小時，當日上限 100 元'],
      ['限時格', '前 20 分鐘免費、21–40 分鐘 40 元，第 41 分鐘起違規']
    ]
  },
  {
    name: '新北市',
    status: 'open',
    statusLabel: '全面開放',
    note: '2026 年 7 月 1 日起，全市 1.6 萬餘格路邊收費機車格全面開放。',
    facts: [
      ['開放範圍', '全市路邊收費機車格；車身不得超出格線'],
      ['停放方式', '可跨停 2 格，須完整停於線內'],
      ['費率', '計次每 4 小時 30 元，比照大重機專用格'],
      ['路外場', '新莊捷運幸福、金山立體停車場試辦，每小時 10 元']
    ]
  },
  {
    name: '桃園市',
    status: 'open',
    statusLabel: '全面開放',
    note: '2026 年 4 月 1 日起，全市路邊機車格開放，含收費與不收費格位。',
    facts: [
      ['開放範圍', '全市路邊機車格（收費＋免費），無須事先查詢路段'],
      ['停放方式', '一車一格；車身較長最多斜停跨 2 格'],
      ['費率', '比照一般機車費率與時段'],
      ['成效', '每月約 27 萬張收費單，大重機不到 900 張（約 0.3%）']
    ]
  },
  {
    name: '台中市',
    status: 'open',
    statusLabel: '全面開放',
    note: '2026 年 11 月 1 日起，全市公有路邊機車格及機慢車停放區開放。',
    facts: [
      ['開放範圍', '公有路邊機車格與機慢車停放區；不含人行道、騎樓'],
      ['停放方式', '一格一輛、依標示方向、不得越線；不得跨格或付兩格佔多格'],
      ['車身過大', '改停機慢車停放區（最小傾斜角斜停）或汽車格'],
      ['費率', '比照該路段機車費率；汽車／機車月票不通用']
    ]
  },
  {
    name: '高雄市',
    status: 'pilot',
    statusLabel: '試辦中',
    note: '目前仍須停汽車格；2026 年下半年於部分公有路外收費停車場試辦共用機車格。',
    facts: [
      ['開放範圍', '指定公有路外收費機車停車場（試辦）'],
      ['停放方式', '依各場公告與現場標線'],
      ['數量', '大型重機 2.8 萬餘輛，黃牌 14,158 輛、紅牌 13,963 輛'],
      ['待解問題', '智慧車格車牌辨識率，斜停易拍不到車牌']
    ]
  }
];

const FAQ = [
  ['黃牌也可以停嗎？還是只有紅牌？',
   '各縣市開放對象都是「大型重型機車」，也就是紅牌（550c.c. 以上）與黃牌（250c.c. 至 550c.c.）一起適用。中央法規對兩者並未分開處理。'],
  ['停機車格一定要斜停兩格嗎？',
   '不一定，各縣市規定不同。台北、新北允許斜停 2 格；桃園原則一車一格，車身長才可跨 2 格；台中則是嚴格一車一格，不得跨格，停不進去就要改停機慢車停放區或汽車格。'],
  ['停在免費的巷弄機車格會被罰嗎？',
   '會。台北、新北的開放範圍都限於「收費」機車格；未收費的巷弄格位不在開放範圍，依《道路交通管理處罰條例》第 56 條可罰 600 至 1,200 元。桃園則包含免費格位。'],
  ['加裝後箱、側箱怎麼辦？',
   '重點是車身能否完整落在標線內。多數縣市允許改停汽車格，依汽車費率計費；台中也允許改停機慢車停放區，斜停以最小傾斜角度為原則。'],
  ['汽車月票可以拿來停機車格嗎？',
   '不行。汽車月票與機車月票是不同票種，必須依實際停放的格位類型使用。台中市特別提醒，即使兩種都買，也不能混用。'],
  ['限時停車格可以停多久？',
   '以台北為例，前 20 分鐘免費，第 21 至 40 分鐘收費 40 元；第 41 分鐘起就屬逾時違規，可處 600 至 1,200 元罰鍰。']
];

const SOURCES = [
  ['台北 10/6 起擴大試辦重機使用機車格 全市 6.3 萬格都可停', '中央社 · 2026/10/1', 'https://www.cna.com.tw/news/ahel/202610010249.aspx'],
  ['大型重機停車規定懶人包！北北桃開放機車格範圍、停放方式與收費一次看', '風傳媒 · 2026/10/2', 'https://www.storm.mg/lifestyle/11169394'],
  ['台中 11/1 全面開放重機停機車格 車身不得越界', '自由時報 · 2026/10/28', 'https://news.ltn.com.tw/news/life/breakingnews/5621108'],
  ['臺中市大型重型機車停放路邊機車格計畫專區', '台中市停車管理處 · 2026/11', 'https://tcparking.taichung.gov.tw/ParkWeb/Pages/PublicService/Heavybike'],
  ['交通修法新制正式實施！機車 1 違規不開罰了，最新全台規定一文看', '風傳媒 · 2026/11/13', 'https://www.storm.mg/lifestyle/11181400'],
  ['大型重機也可停路邊機車格了！這縣市全面開放 1.6 萬格', '風傳媒 · 2026/6/30', 'https://www.storm.mg/article/11145911'],
  ['交通革新…一般機車格停重機 中市擬再擴大', '聯合報 · 2026/8/27', 'https://udn.com/news/story/7325/9716428'],
  ['高雄重機停車下半年試辦「共用機車格」！智慧車格辨識問題待改善', 'TVBS 地球黃金線 · 2026/7/9', 'https://cars.tvbs.com.tw/life/331353'],
  ['本處所轄停車場大型重型機車（紅牌、黃牌）收費及停放方式？', '台北市停車管理工程處 · 2026/8/27', 'https://pma.gov.taipei/News_Content.aspx?n=E860B620A78D1DAA&s=0DB7A1C1CB23D433'],
  ['交通新制 10/6 上路！「這群」機車族停車沒注意，最高罰 1200 元', '今周刊 · 2026/10/4', 'https://www.businesstoday.com.tw/article/category/183030/post/202610040005']
];

/* ---------------- rendering ---------------- */

const view = document.getElementById('view');
const reader = document.getElementById('reader');
const readerBody = document.getElementById('readerBody');
const appbar = document.getElementById('appbar');

const byId = id => ARTICLES.find(a => a.id === id);
const art = key => (ART[key] || ART.bays)();

function feed() {
  const lead = ARTICLES.find(a => a.featured);
  const rest = ARTICLES.filter(a => !a.featured);

  const leadHTML = `
    <article class="lead" data-id="${lead.id}">
      <p class="kicker">${lead.kicker}</p>
      <h2 class="lead-title">${lead.title}</h2>
      <p class="lead-dek">${lead.dek}</p>
      <figure class="lead-media">${art(lead.graphic)}</figure>
      <p class="caption">${lead.caption}</p>
      <p class="meta pad">${lead.date}</p>
    </article>`;

  const stats = `
    <div class="stats">
      <div class="stat"><b>6.3 萬</b><span>台北開放格數</span></div>
      <div class="stat"><b>40 元</b><span>台北計次費率</span></div>
      <div class="stat"><b>600–1,200</b><span>違規罰鍰（元）</span></div>
    </div>`;

  const listHTML = rest.map(a => `
    <article class="story" data-id="${a.id}">
      <div class="story-text">
        <p class="kicker muted">${a.kicker}</p>
        <h2 class="story-title">${a.title}</h2>
        <p class="story-dek">${a.dek}</p>
        <p class="meta">${a.date}</p>
      </div>
      <figure class="story-thumb">${art(a.graphic)}</figure>
    </article>`).join('');

  return `${leadHTML}${stats}
    <div class="section-label">最新消息</div>
    ${listHTML}
    <div class="colophon">黃牌停車觀察 · 依各縣市交通局公告與媒體報導彙整。費率與開放範圍以現場標誌及官方最新公告為準。</div>`;
}

function cities() {
  const cards = CITIES.map(c => `
    <article class="city">
      <div class="city-head">
        <h2 class="city-name">${c.name}</h2>
        <span class="pill ${c.status}">${c.statusLabel}</span>
      </div>
      <p class="city-note">${c.note}</p>
      <dl class="city-facts">
        ${c.facts.map(([k, v]) => `<div class="fact"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
      </dl>
    </article>`).join('');

  return `<div class="section-label">各縣市現況</div>${cards}
    <div class="colophon">順序依開放時間排列。台中、台北、新北、桃園為全市開放；高雄為指定停車場試辦。</div>`;
}

function rules() {
  const faq = FAQ.map(([q, a]) => `
    <div class="faq-item">
      <button class="faq-q" aria-expanded="false"><span class="mark">＋</span><span>${q}</span></button>
      <div class="faq-a">${a}</div>
    </div>`).join('');

  return `
    <div class="display">
      <p class="kicker">停放圖解</p>
      <h2>兩種停法，決定你會不會被罰</h2>
      <p>同樣是大型重機，台北、新北允許斜停佔用兩個機車格；台中則要求一車一格，車身不得跨格。停車前先確認當地版本。</p>

      <div class="diagram wide">
        <div class="diagram-label">台北／新北：斜停 2 格</div>
        <div class="bays">
          <div class="bay"><div class="bike"></div></div>
          <div class="bay"></div>
          <div class="bay"></div>
        </div>
        <p class="diagram-caption">斜向停放時車身須落在兩格連線範圍內，不得占用第三格。</p>
      </div>

      <div class="diagram">
        <div class="diagram-label">台中：一車一格，不得跨格</div>
        <div class="bays">
          <div class="bay"><div class="bike"></div></div>
          <div class="bay"></div>
          <div class="bay"></div>
        </div>
        <p class="diagram-caption">車身無法完整停進單一格時，改停機慢車停放區或汽車格。</p>
      </div>

      <div class="two-up">
        <div>
          <h3>可以停</h3>
          <p>公告開放的公有路邊（收費）機車格、機慢車停放區、汽車格（依汽車費率）。</p>
        </div>
        <div>
          <h3>不要停</h3>
          <p>未收費巷弄格（台北、新北）、人行道、騎樓、設有禁停標誌或時段的路段。</p>
        </div>
      </div>
    </div>

    <div class="section" style="padding-top:4px">
      <div class="penalty">
        <h3>罰則</h3>
        <p>未依規定車種、位置或方式停車，依《道路交通管理處罰條例》第 56 條，處新台幣 600 元以上、1,200 元以下罰鍰。限時停車格逾時同樣適用。</p>
      </div>

      <p class="kicker muted">常見問題</p>
      <div class="faq">${faq}</div>
    </div>`;
}

function sources() {
  const items = SOURCES.map(([title, meta, url]) => `
    <article class="src">
      <h3>${title}</h3>
      <p>${meta}</p>
      <a href="${url}" target="_blank" rel="noopener">${url.replace(/^https?:\/\//, '')}</a>
    </article>`).join('');

  return `<div class="section-label">資料來源</div>${items}
    <div class="colophon">
      本頁內容彙整至 2026 年 12 月 1 日，僅供參考；實際開放範圍、費率與罰則以各縣市政府最新公告及現場標誌為準。<br><br>
      圖示為政策示意圖，非新聞現場照片。
    </div>`;
}

const VIEWS = { home: feed, cities, rules, sources };

function render(tab) {
  view.innerHTML = VIEWS[tab]();
  document.querySelectorAll('.tab').forEach(t => {
    const active = t.dataset.tab === tab;
    t.classList.toggle('is-active', active);
    t.setAttribute('aria-selected', String(active));
  });
  window.scrollTo({ top: 0, behavior: 'auto' });
}

/* ---------------- article reader ---------------- */

function openArticle(id) {
  const a = byId(id);
  if (!a) return;

  const paras = a.body.map(p => `<p>${p}</p>`);
  const figure = `
    <figure>
      ${art(a.graphic)}
      <figcaption>${a.caption}</figcaption>
    </figure>`;

  const bodyHTML = paras.length > 2
    ? paras.slice(0, 2).join('') + figure + paras.slice(2).join('')
    : paras.join('') + figure;

  readerBody.innerHTML = `
    <p class="kicker">${a.kicker}</p>
    <h1>${a.title}</h1>
    <p class="standfirst">${a.dek}</p>
    <p class="reader-byline">${a.date} · 黃牌停車觀察</p>
    ${bodyHTML}
    <p class="reader-source">來源：${a.source}</p>`;

  reader.classList.add('is-open');
  reader.setAttribute('aria-hidden', 'false');
  reader.scrollTop = 0;
  document.body.style.overflow = 'hidden';
}

function closeArticle() {
  reader.classList.remove('is-open');
  reader.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/* ---------------- events ---------------- */

document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => render(tab.dataset.tab));
});

view.addEventListener('click', e => {
  const story = e.target.closest('[data-id]');
  if (story) { openArticle(story.dataset.id); return; }

  const q = e.target.closest('.faq-q');
  if (q) {
    const item = q.parentElement;
    const open = item.classList.toggle('open');
    q.setAttribute('aria-expanded', String(open));
  }
});

document.getElementById('readerClose').addEventListener('click', closeArticle);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeArticle();
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 130) appbar.classList.add('is-visible');
  else appbar.classList.remove('is-visible');
}, { passive: true });

const d = new Date();
document.getElementById('appbarDate').textContent =
  `${d.getMonth() + 1}月${d.getDate()}日`;

render('home');
