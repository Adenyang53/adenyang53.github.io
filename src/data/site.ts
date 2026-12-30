// 全站內容都在這裡。只寫履歷或專案文件查得到的事；團隊成果要標明「團隊專案」。
export const owner = {
  name: '楊禮瑄',
  intro: '我是楊禮瑄，目前就讀臺科大資管系二年級，在 XREX 鏈科擔任 Operation Intern，同時也是敦煌書局校園大使。課餘時間與不同學校、不同科系的同學組隊參加競賽，拿過黑客松特別獎，也兩度闖進決賽，累積了溝通協調與跨科系合作的經驗。我做事有責任心，會朝著目標持續努力，也希望在實習中不斷成長。',
};

// 內頁的內容區塊，對應模板的四種模組
export type Block =
  | { type: 'image'; src: string; alt: string; caption: string }
  | { type: 'survey'; title: string; note: string; questions: { q: string; rows: [string, number, boolean?][] }[] } // true＝強調這一項
  | { type: 'two'; images: { src: string; alt: string }[] }
  | { type: 'video'; src: string; poster: string; caption: string; ratio?: string; tall?: boolean };

export type Work = {
  title: string; group: string; tag?: string;
  event?: string; // 競賽名稱
  homeFacts?: [string, string, string][]; // 首頁只放這些數字，沒填就放全部 facts
  headline: string; facts: [string, string, string][]; cover: string; coverAlt: string;
  overview: [string, string][]; // [小標, 內容]
  links?: { href: string; label: string }[];
  noCover?: boolean; // 內頁不重複放封面
  content: Block[];
};

export const works: Record<string, Work> = {
  mindwork: {
    title: 'MindWork', group: '競賽經驗', tag: '團隊專案', headline: '從 292 份問卷，做出學生心理支持與經驗交流平台',
    event: '2026 臺北市青年局公共政策創意提案競賽', homeFacts: [['15', '強', '131 組中入選決賽']],
    facts: [['292', '份', '問卷回收'], ['15', '強', '131 組中入選決賽']],
    cover: '/img/cover-mindwork-home.jpg', coverAlt: 'MindWork 平台首頁，標題是「對未來的焦慮，先說得出來，再找得到路。」',
    overview: [
      ['我的角色', '擔任三人團隊隊長，負責分工與進度安排，參加 2026 臺北市青年局公共政策創意提案競賽。'],
      ['發現', '292 份問卷裡，近七成學生遇到壓力時選擇自己消化，只有 6.8% 會尋求專業協助；他們最需要的是有人陪伴、傾聽。'],
      ['平台設計', '依問卷結果設計一個匿名平台：學生先做 1 分鐘小芽測驗，再記錄當天心情；有煩惱就匿名提問，由有經驗的學長姐分享。'],
      ['獎勵設計', '完成心情記錄、回覆提問或分享經驗，就能獲得青年幣，規劃可兌換課程、活動票券等。為了避免沉迷，不獎勵使用時間。'],
      ['成果', '從 131 組中入選 15 強決賽，並使用 Claude 協助做出可以操作的展示版網站。'],
    ],
    links: [{ href: 'https://mindwork-wine.vercel.app', label: '打開展示版網站' }, { href: 'https://youth.gov.taipei/announcement/latest-announcement/2101c71e-df0a-450c-87b2-93342e4734ee', label: '青年局公告：決賽入圍名單' }],
    content: [
      { type: 'image', src: '/img/mindwork-team-photo.jpg', alt: 'MindWork 三人團隊在公共政策創意提案競賽背板前合照', caption: '決賽當天，MindWork 團隊合照' },
      { type: 'survey', title: '我們問了 292 位大學生', note: '《大學生生活與心理壓力調查》，292 份有效問卷、117 則開放式回饋。三題皆可複選，這裡節錄部分選項。結果只反映填答者，不代表所有大學生。', questions: [
        { q: '最近一年，因為什麼感到壓力？', rows: [['課業／GPA', 69.2, true], ['人際／交友', 49.7], ['對未來迷惘', 45.9], ['履歷／能力不足', 38.7]] },
        { q: '遇到壓力或低落時，通常怎麼做？', rows: [['自己消化', 68.8, true], ['找朋友／同學', 45.2], ['找家人', 27.4], ['尋求專業協助', 6.8]] },
        { q: '目前最需要哪一種支持？', rows: [['情緒陪伴／傾聽', 46.6, true], ['人際／感情支持', 37.0], ['課業／學習', 32.2], ['認識朋友／互助', 24.3]] },
      ] },
      { type: 'video', src: '/video/mindwork-journey.mp4', poster: '/img/mw-final.jpg', caption: '參賽紀錄，2 分 30 秒' },
      { type: 'image', src: '/img/mw-flow-5.jpg', alt: '使用流程：小芽測驗、記錄心情、說出煩惱、匿名提問、找到方向', caption: '平台使用流程' },
    ],
  },
  trustai: {
    title: '可信 AI 政府服務代理', group: '競賽經驗', tag: '守天使團隊', headline: '讓 AI 代辦學貸申請，但不替你做決定',
    event: '2026 可信 AI 黑客松', homeFacts: [['特別獎', '', '團隊獲獎']],
    facts: [['特別獎', '', '2026 可信 AI 黑客松'], ['5', '層', '驗證機制']],
    cover: '/img/cover-trustai-home.jpg', coverAlt: '可信 AI 政府服務代理平台首頁，個人代理向使用者打招呼',
    overview: [
      ['我的角色', '負責 Demo Day 的上台簡報，用 5 分鐘講完題目切入點、系統架構、信任設計和 Demo 影片。'],
      ['痛點', '申請學貸要在學校、銀行和政府機關間來回辦理，耗時太長，可能影響學生權益。'],
      ['做法', '個人 AI 代理替學生整理需求、取得授權，再和政府端的代理溝通。AI 只協助辦理，資格由規則判定，每一步都留下紀錄。原型使用模擬資料，沒有串接真實的政府系統。'],
      ['成果', '隊伍「守天使」獲得 2026 可信 AI 黑客松特別獎，作品收錄在《可信 AI 經濟政策白皮書》第四章與附錄 E。'],
    ],
    links: [{ href: 'https://hackathon.chain.tw/#results', label: '黑客松官網：得獎名單' }, { href: 'https://doi.org/10.5281/zenodo.25193377', label: '查看白皮書' }],
    content: [
      { type: 'image', src: '/img/trustai-team-photo.jpg', alt: '守天使團隊三人拿著特別獎獎牌合照', caption: '守天使團隊獲得特別獎' },
      { type: 'video', src: '/video/trustai.mp4', poster: '/img/trustai-poster.jpg', ratio: '1870 / 912', caption: '原型操作，38 秒' },
      { type: 'image', src: '/img/trustai-solution.jpg', alt: '個人代理與政府代理的協作流程', caption: '個人代理和政府代理怎麼分工' },
    ],
  },
  ais3: {
    title: '待查清單系統', group: '競賽經驗', tag: '「這組隊名有8個字」團隊', headline: '從採購紀錄，找出可能漏查的設備',
    event: '2026 AIS3 資安專題黑客松', homeFacts: [['入選決賽', '', '共 11 隊']],
    facts: [['入選決賽', '', '2026 AIS3 資安專題黑客松']],
    cover: '/img/cover-ais3.jpg', coverAlt: '影片封面：清冊沒列到的設備，採購紀錄找得到；公開採購紀錄轉成機關待查清單',
    noCover: true,
    overview: [
      ['我的角色', '負責初賽展示影片的腳本撰寫、影片製作與剪輯。'],
      ['痛點', '機關的設備如果沒有登記在清冊上，出現資安漏洞時，就可能漏掉沒查。'],
      ['做法', '從政府公開的採購紀錄，找出機關可能在用的設備，再比對已知漏洞，整理成「先查哪些」的清單。清單只是提醒，實際情況要由機關確認。'],
      ['影片製作', '展示影片使用 Claude 協助撰寫腳本、製作畫面與剪輯，旁白使用 AI 語音。'],
      ['成果', '入選 2026 AIS3 資安專題黑客松決賽（共 11 隊），決賽於 2027 年 1 月 9 日舉行。'],
    ],
    links: [{ href: 'https://ais3.org/hackathon/2026/registration.html', label: '官方公告：決賽名單' }],
    content: [
      { type: 'video', src: '/video/ais3.mp4', poster: '/img/cover-ais3.jpg', caption: '初賽展示影片，5 分鐘' },
      { type: 'image', src: '/img/ais3-cve.jpg', alt: '長條圖：新增漏洞編號從 2022 年 14,458 個增加到 2026 年（至 10/31）46,727 個，3.2 倍', caption: '為什麼要排順序：新漏洞越來越多，2026 年（至 10/31）是 2022 年的 3.2 倍' },
      { type: 'image', src: '/img/ais3-names.jpg', alt: '已決標 52,446 件標案中，從案名看得出產品的只有 1,626 件，3.1%', caption: '為什麼不好找：只有 3.1% 的標案，看名稱就知道買了什麼產品' },
      { type: 'image', src: '/img/ais3-cards.jpg', alt: '15 個名額不夠用的機關，共有 6 張國內漏洞待查卡。國內外混在一起、只用國際訊號排，會有 4 張被擠出清單；國內外分開排，6 張都留在清單上', caption: '怎麼避免漏掉：國內和國際漏洞分開排，這個例子裡的 6 張國內待查卡都留在清單上' },
    ],
  },
  logitech: {
    title: '羅技鍵盤開箱', group: '敦煌校園大使', headline: '想用機械鍵盤，又怕吵到別人？',
    facts: [['1,817', '次', 'IG 瀏覽'], ['47', '個', '按讚']],
    cover: '/img/cover-logitech-unbox.jpg', coverAlt: '楊禮瑄手捧剛開箱的羅技 ALTO KEYS K98M 鍵盤，旁邊是鍵盤背光近照',
    overview: [
      ['我的角色', '敦煌校園大使，負責影片提案、拍攝和發佈。'],
      ['成果', '72 秒的影片累積 1,817 次瀏覽，約是我 IG 粉絲數（343 人）的 5 倍。數據截至 2026 年 12 月。'],
    ],
    links: [{ href: 'https://www.instagram.com/adenn_0411/reel/DdoJ1lASZMb/', label: '在 Instagram 看影片' }],
    content: [
      { type: 'video', src: '/video/logitech.mp4', poster: '/img/logi-poster.jpg', tall: true, caption: 'ALTO KEYS K98M 開箱影片，72 秒' },
    ],
  },
  mytb: {
    title: 'MyTB 購書專案', group: '敦煌校園大使', headline: '把繁瑣的購書流程，拆成照著做的圖卡',
    facts: [['1,489', '次', 'IG 瀏覽'], ['28', '個', '按讚']],
    cover: '/img/cover-mytb-full.jpg', coverAlt: '兩張 MyTB 購書圖卡：楊禮瑄手拿課本的封面，和購書步驟說明',
    overview: [
      ['我的角色', '敦煌校園大使，負責圖卡製作和貼文文案。'],
      ['痛點', '優惠碼要先換成紅利金才能折抵，第一次買的人容易卡住。'],
      ['做法', '把購書流程拆成 10 步、做成 8 頁圖卡，每一步都配上官網截圖和標示。'],
      ['成果', '貼文與敦煌校園官方帳號共同發佈，累積 1,489 次瀏覽，約是我 IG 粉絲數（343 人）的 4 倍。數據截至 2026 年 12 月。'],
    ],
    links: [{ href: 'https://www.instagram.com/adenn_0411/p/Dc00KuVFEee/', label: '在 Instagram 看貼文' }],
    noCover: true,
    content: [
      ...[1, 3, 5, 7].map((n): Block => ({ type: 'two', images: [n, n + 1].map((i) => ({ src: `/img/mytb-post-${i}.jpg`, alt: `圖卡第 ${i} 頁` })) })),
    ],
  },
};

// 首頁左欄的經歷與學歷
export const about = {
  linkedin: 'https://www.linkedin.com/in/aden-yang-8539453a8',
  jobs: [
    { time: '2026.3 – 至今', org: 'XREX 鏈科', role: 'Operation Intern' },
    { time: '2026.8 – 至今', org: '敦煌書局', role: '校園大使' },
    { time: '2025.6 – 2026.3', org: '言亭國際法律事務所（仙塔律師）', role: '行政實習生' },
    { time: '2019.3 – 2024.5', org: '中華民國陸軍', role: '財務會計' },
  ],
  schools: [
    { time: '2026.9 入學', org: '國立臺灣科技大學', role: '資訊管理系' },
    { time: '2025.9 – 2026.6', org: '國立臺北大學', role: '經濟學系進修部' },
  ],
};

// 每件作品的顏色，取自封面：[按鈕, 滑過按鈕, 按鈕文字, 外框按鈕文字, 淺底色]
const colors: Record<string, [string, string, string, string, string]> = {
  mindwork: ['#1f7a55', '#175f42', '#fff', '#1f7a55', '#e4f3eb'],
  trustai: ['#ffcf1f', '#f2bd00', '#1b1d1f', '#1b1d1f', '#fff5cc'],
  ais3: ['#c9211e', '#a31815', '#fff', '#c9211e', '#fde9e7'],
  logitech: ['#2c5d8c', '#21496f', '#fff', '#2c5d8c', '#e3edf6'],
  mytb: ['#b24d12', '#8f3c0c', '#fff', '#b24d12', '#fcebdd'],
};
export const colorVars = (id: string) => {
  const [go, dark, on, text, tint] = colors[id];
  return `--go:${go};--go-dark:${dark};--on:${on};--go-text:${text};--tint:${tint}`;
};
