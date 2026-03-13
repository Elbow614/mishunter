export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  publishedAt: string;
  seoTitle?: string;
  seoDesc?: string;
  isFeatured: boolean;
  coverImage?: string;
}

export interface FaqMessage {
  id: string;
  userId: string;
  username: string;
  contact: string;
  message: string;
  status: 'pending' | 'approved' | 'rejected';
  moderationReason: string | null;
  adminReply: string | null;
  repliedAt: string | null;
  isPinned: boolean;
  createdAt: string;
}

const defaultArticles: Article[] = [
  {
    id: '1',
    title: '【獨家】2026 新興菸品新法上路前夕：地下市場的最後狂歡？',
    slug: '2026-vape-law-underground-market',
    excerpt: '新法規即將生效，我們潛入多個匿名群組，揭露業者如何在新制上路前進行最後的庫存大傾銷與規避策略。',
    content: '<p>根據本站調查團隊為期一個月的潛伏，我們發現在知名通訊軟體上的數個大型匿名群組中，正上演著一場「最後的狂歡」。</p><h2>規避查緝的新暗號</h2><p>業者不再使用「電子煙」、「加熱菸」等詞彙，取而代之的是「隨身碟」、「果汁」、「口糧」等暗語。更令人驚訝的是，這條地下產業鏈已經發展出一套完整的物流斷點系統...</p><p>專家呼籲，單靠法規的禁止，若缺乏網路執法的配套，最終只會讓市場更加地下化，使消費者暴露於缺乏品管的劣質產品風險中。</p>',
    category: '法規追蹤',
    publishedAt: '2026-03-10',
    seoTitle: '2026新興菸品新法上路：地下市場規避策略獨家揭密',
    seoDesc: '深入調查2026新興菸品新法上路前的地下市場亂象，揭露業者如何透過暗網與匿名群組進行最後的電子煙與加熱菸庫存傾銷。',
    isFeatured: true
  },
  {
    id: '2',
    title: '拋棄式電子煙的暴力利潤：從代工廠到你手上的價格解密',
    slug: 'disposable-vape-profit-margin-revealed',
    excerpt: '一支售價 300 元的拋棄式電子煙，成本究竟多少？我們取得深圳代工廠的內部報價單，為您拆解驚人的利潤結構。',
    content: '<p>拋棄式產品因其便利性，近年來席捲全球新興菸品市場。但你可曾想過，你付出的金錢中，有多少是暴利？</p><h2>驚人的出廠價</h2><p>我們透過管道取得了一份來自深圳某大型代工廠的最新報價單。資料顯示，目前市面上主流的 6000 口拋棄式設備，大量批發的出廠價竟然不到...</p><h2>環保與健康的雙重隱憂</h2><p>除了暴利之外，這些無法回收的鋰電池與塑膠外殼，正成為環保的巨大災難。而在極限壓低成本的狀況下，煙油的成分安全性更令人擔憂。</p>',
    category: '內幕揭秘',
    publishedAt: '2026-03-08',
    seoTitle: '新興菸品成本與暴利解密：代工廠內部報價單曝光',
    seoDesc: '獨家取得深圳代工廠報價單，拆解拋棄式電子煙的驚人利潤結構與背後隱藏的環保、健康風險。',
    isFeatured: true
  },
  {
    id: '3',
    title: '醫學期刊最新報告：電子煙、加熱菸與傳統紙菸的危害比較',
    slug: 'medical-journal-vape-vs-cigarette-2026',
    excerpt: '不再各說各話！彙整英國與美國最新公衛報告，用客觀數據檢視新興菸品氣霧中的有害物質含量。',
    content: '<p>關於新興菸品的健康風險，網路上充斥著各種極端言論。本文彙整了權威醫學期刊的最新實證研究，一次比較電子煙、加熱菸與傳統紙菸的差異。</p><h2>有害物質的減量，但不代表無害</h2><p>根據公共衛生部的最新評估報告指出，與燃燒菸草相比，加熱菸與電子煙確實大幅減少了焦油與一氧化碳的產生。然而，研究也同時警告，氣霧中仍含有特定重金屬與醛類物質。</p><p>這份報告結論很明確：「對於完全戒不掉紙菸的成年人，轉換有其減害潛力；但對於從未吸菸的年輕人，這絕對是一個新的健康陷阱。」</p>',
    category: '健康與科學',
    publishedAt: '2026-03-01',
    seoTitle: '2026電子煙、加熱菸與紙菸危害比較：最新醫學報告解析',
    seoDesc: '彙整英美權威醫學期刊最新報告，用客觀科學數據解析電子煙與加熱菸氣霧成分，打破新興菸品迷思。',
    isFeatured: true
  }
];

const defaultFaqMessages: FaqMessage[] = [
  {
    id: 'faq_m1',
    userId: 'u_1',
    username: '關心法規的讀者',
    contact: '',
    message: '想請問目前台灣有任何一款加熱菸通過健康風險評估審查了嗎？',
    status: 'approved',
    moderationReason: null,
    createdAt: '2026-03-05T10:00:00Z',
    adminReply: '您好！截至目前為止，衛福部國健署仍在審查數家業者的申請，尚未有任何一款加熱菸設備或菸草柱正式通過審查並合法上市。若有最新進度，我們會第一時間在「法規追蹤」分類為大家報導。',
    repliedAt: '2026-03-06T14:30:00Z',
    isPinned: false
  },
  {
    id: 'faq_m2',
    userId: 'u_2',
    username: 'Vape觀察員',
    contact: 'line_obs',
    message: '最近看到很多網紅在推廣某種發光的拋棄式電子煙，這難道沒有違法嗎？',
    status: 'approved',
    moderationReason: null,
    createdAt: '2026-03-10T08:15:00Z',
    adminReply: null,
    repliedAt: null,
    isPinned: false
  }
];

export const DB = {
  getArticles: (): Article[] => {
    const data = localStorage.getItem('vape_articles');
    return data ? JSON.parse(data) : defaultArticles;
  },
  saveArticles: (data: Article[]) => localStorage.setItem('vape_articles', JSON.stringify(data)),
  getArticleBySlug: (slug: string) => DB.getArticles().find(a => a.slug === slug),
  getArticleById: (id: string) => DB.getArticles().find(a => a.id === id),
  deleteArticle: (id: string) => {
    const filtered = DB.getArticles().filter(a => a.id !== id);
    DB.saveArticles(filtered);
  },
  upsertArticle: (article: Article) => {
    let articles = DB.getArticles();
    if(article.id) {
      articles = articles.map(a => a.id === article.id ? article : a);
    } else {
      article.id = Date.now().toString();
      article.publishedAt = new Date().toISOString().split('T')[0];
      articles.unshift(article);
    }
    DB.saveArticles(articles);
  },
  getFaqMessages: (): FaqMessage[] => {
    const data = localStorage.getItem('vape_faq_messages');
    return data ? JSON.parse(data) : defaultFaqMessages;
  },
  saveFaqMessages: (data: FaqMessage[]) => localStorage.setItem('vape_faq_messages', JSON.stringify(data)),
  addFaqMessage: (msg: Omit<FaqMessage, 'id' | 'createdAt' | 'adminReply' | 'repliedAt' | 'isPinned'>) => {
    const msgs = DB.getFaqMessages();
    const newMsg: FaqMessage = {
      ...msg,
      id: 'faq_' + Date.now().toString(),
      createdAt: new Date().toISOString(),
      adminReply: null,
      repliedAt: null,
      isPinned: false
    };
    msgs.unshift(newMsg);
    DB.saveFaqMessages(msgs);
  },
  updateFaqMessage: (msg: FaqMessage) => {
    const msgs = DB.getFaqMessages();
    const idx = msgs.findIndex(m => m.id === msg.id);
    if(idx !== -1) {
      msgs[idx] = msg;
      DB.saveFaqMessages(msgs);
    }
  },
  deleteFaqMessage: (id: string) => {
    const filtered = DB.getFaqMessages().filter(m => m.id !== id);
    DB.saveFaqMessages(filtered);
  }
};
