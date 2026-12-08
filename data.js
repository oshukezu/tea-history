/**
 * 世界茶葉歷史年表 — 史料資料庫
 * 來源：《賣茶如金．席捲全球的秘史》附錄〈茶葉年表〉（作者：威廉．H．烏克斯）
 * 注意：year 與 text 欄位完全保留 source.md 原文與年份，嚴禁改寫任何字詞或標點。
 */
window.TEA_HISTORY_META = {
  bookTitle: "賣茶如金．席捲全球的秘史",
  originalTitle: "All About Tea",
  appendixTitle: "附錄 茶葉年表",
  author: "威廉．H．烏克斯（William H. Ukers）",
  translator: "華子恩",
  publisher: "柿子文化",
  publishYear: "2024",
  copyrightHolder: "J. J. Wang",
  copyrightYear: "2026"
};

window.TEA_REGIONS = [
  { id: "cn", label: "中國", shortLabel: "中" },
  { id: "jp", label: "日本", shortLabel: "日" },
  { id: "uk", label: "英國", shortLabel: "英" },
  { id: "us", label: "美國", shortLabel: "美" },
  { id: "tw", label: "台灣", shortLabel: "台" },
  { id: "other", label: "其他／世界", shortLabel: "世" }
];

window.TEA_ERAS = [
  { id: "origin", label: "上古～宋元", range: "前4094–1191" },
  { id: "ming-voyage", label: "明代～17世紀", range: "1368–1696" },
  { id: "c18", label: "18世紀", range: "1700–1793" },
  { id: "c19-early", label: "19世紀上半", range: "1802–1859" },
  { id: "c19-late", label: "19世紀下半", range: "1860–1899" },
  { id: "c20-modern", label: "20世紀～當代", range: "1900–2002" }
];

window.TEA_TIMELINE_DATA = [
  {
    "id": 1,
    "year": "西元前4094～西元前3955年",
    "startYear": -4094,
    "era": "origin",
    "regions": [
      "cn"
    ],
    "text": "相傳神農氏嘗百草而得茶。"
  },
  {
    "id": 2,
    "year": "西元25～221年",
    "startYear": 25,
    "era": "origin",
    "regions": [
      "cn",
      "other"
    ],
    "text": "根據明代《茶譜》（成書於西元1440年前後）所載，甘露寺普慧禪師吳理真，從印度攜茶樹至中國。"
  },
  {
    "id": 3,
    "year": "西元313～317年",
    "startYear": 313,
    "era": "origin",
    "regions": [
      "cn"
    ],
    "text": "郭璞完成《爾雅注》，描述茶樹及茶之飲用。"
  },
  {
    "id": 4,
    "year": "西元386～535年",
    "startYear": 386,
    "era": "origin",
    "regions": [
      "cn"
    ],
    "text": "中國川鄂邊界居民把茶製成茶餅；將茶餅烘烤到發紅後，敲碎成小塊，再放進陶瓷製的茶罐中，隨後注入沸水。"
  },
  {
    "id": 5,
    "year": "西元475年左右",
    "startYear": 475,
    "era": "origin",
    "regions": [
      "other"
    ],
    "text": "土耳其人至蒙古邊境，以物易茶。"
  },
  {
    "id": 6,
    "year": "西元500年",
    "startYear": 500,
    "era": "origin",
    "regions": [
      "cn"
    ],
    "text": "茶在中國的飲用逐漸普及；主要是藥用。"
  },
  {
    "id": 7,
    "year": "西元589～620年",
    "startYear": 589,
    "era": "origin",
    "regions": [
      "cn"
    ],
    "text": "隋文帝時代，開始以茶為社交飲料。"
  },
  {
    "id": 8,
    "year": "西元593年左右",
    "startYear": 593,
    "era": "origin",
    "regions": [
      "jp"
    ],
    "text": "日本文學中出現對茶的介紹。"
  },
  {
    "id": 9,
    "year": "西元725年左右",
    "startYear": 725,
    "era": "origin",
    "regions": [
      "cn"
    ],
    "text": "確定了「茶」這個名稱。"
  },
  {
    "id": 10,
    "year": "西元760～780年",
    "startYear": 760,
    "era": "origin",
    "regions": [
      "cn"
    ],
    "text": "陸羽創作《茶經》。"
  },
  {
    "id": 11,
    "year": "西元780年",
    "startYear": 780,
    "era": "origin",
    "regions": [
      "cn"
    ],
    "text": "中國在唐德宗建中元年開始徵收茶稅。"
  },
  {
    "id": 12,
    "year": "西元805年",
    "startYear": 805,
    "era": "origin",
    "regions": [
      "cn",
      "jp"
    ],
    "text": "日僧最澄自中國攜帶茶種返國，是日本有茶種之始。"
  },
  {
    "id": 13,
    "year": "西元815年",
    "startYear": 815,
    "era": "origin",
    "regions": [
      "jp"
    ],
    "text": "日本嵯峨天皇下詔在近江、畿內、丹波、播磨等地種植茶。"
  },
  {
    "id": 14,
    "year": "西元850年",
    "startYear": 850,
    "era": "origin",
    "regions": [
      "cn",
      "other"
    ],
    "text": "兩名走訪中國的阿拉伯旅行者，提供了一段關於茶的記述。"
  },
  {
    "id": 15,
    "year": "西元907～923年",
    "startYear": 907,
    "era": "origin",
    "regions": [
      "cn"
    ],
    "text": "中國的下層階級開始飲茶。"
  },
  {
    "id": 16,
    "year": "西元951年",
    "startYear": 951,
    "era": "origin",
    "regions": [
      "jp"
    ],
    "text": "日本人把茶當作防疫飲料。"
  },
  {
    "id": 17,
    "year": "西元960年",
    "startYear": 960,
    "era": "origin",
    "regions": [
      "cn"
    ],
    "text": "宋太祖詔設茶庫。"
  },
  {
    "id": 18,
    "year": "西元1159年左右",
    "startYear": 1159,
    "era": "origin",
    "regions": [
      "jp"
    ],
    "text": "日本禪宗僧侶制訂最初始的「茶道」儀式，人們要在達摩或釋迦牟尼的神像前方，從碗中飲茶。"
  },
  {
    "id": 19,
    "year": "西元1191年",
    "startYear": 1191,
    "era": "origin",
    "regions": [
      "jp"
    ],
    "text": "日本榮西禪師傳授茶樹種植方法給國人，並撰寫《喫茶養生記》，是日本第一部茶書。"
  },
  {
    "id": 20,
    "year": "西元1368～1628年",
    "startYear": 1368,
    "era": "ming-voyage",
    "regions": [
      "cn"
    ],
    "text": "中國在明代發明紅茶製造法。"
  },
  {
    "id": 21,
    "year": "西元1559年",
    "startYear": 1559,
    "era": "ming-voyage",
    "regions": [
      "cn",
      "other"
    ],
    "text": "威尼斯人巴蒂斯塔．喬萬尼．拉穆西奧出版了《航海與旅行》，是首次提及中國茶文化的歐洲文獻。"
  },
  {
    "id": 22,
    "year": "西元1560年",
    "startYear": 1560,
    "era": "ming-voyage",
    "regions": [
      "cn",
      "other"
    ],
    "text": "葡萄牙神父加斯帕．達克魯斯撰寫的《中國論》中，提及了茶。"
  },
  {
    "id": 23,
    "year": "西元1567年",
    "startYear": 1567,
    "era": "ming-voyage",
    "regions": [
      "cn",
      "other"
    ],
    "text": "伊萬．佩特羅夫與博納什．亞利謝夫從前往中國的旅程返回俄羅斯時，寫下了關於茶的記述。"
  },
  {
    "id": 24,
    "year": "西元1582年左右",
    "startYear": 1582,
    "era": "ming-voyage",
    "regions": [
      "jp"
    ],
    "text": "日本高僧千利休讓日本中產階級得以接觸茶道，也將茶道儀式引進更高等級的美學階段。"
  },
  {
    "id": 25,
    "year": "西元1588年",
    "startYear": 1588,
    "era": "ming-voyage",
    "regions": [
      "jp"
    ],
    "text": "豐臣秀吉在京都北野天滿宮境內，舉辦大型茶會「北野大茶湯」。"
  },
  {
    "id": 26,
    "year": "西元1588年",
    "startYear": 1588,
    "era": "ming-voyage",
    "regions": [
      "other"
    ],
    "text": "羅馬神父喬瓦尼．彼得羅．馬菲撰寫的印度歷史中，有關於茶的敘述，並引用士路易斯．阿爾梅達神父的茶相關記述。"
  },
  {
    "id": 27,
    "year": "西元1588年",
    "startYear": 1588,
    "era": "ming-voyage",
    "regions": [
      "other"
    ],
    "text": "威尼斯人喬萬尼．博泰羅發表的《論城市偉大的原因》一書中，論及茶飲。"
  },
  {
    "id": 28,
    "year": "西元1597～1650年",
    "startYear": 1597,
    "era": "ming-voyage",
    "regions": [
      "other"
    ],
    "text": "約翰．博安（Johann Bauhin）所著的植物百科全書中，談及種茶的概要。"
  },
  {
    "id": 29,
    "year": "西元1597年",
    "startYear": 1597,
    "era": "ming-voyage",
    "regions": [
      "jp",
      "other"
    ],
    "text": "揚．哈伊根．范林斯霍滕（Jan Huyghen van Linschoten）撰寫的《葡萄牙航海在東方的旅行記》，包含了歐洲最早的日本飲茶記述之一。"
  },
  {
    "id": 30,
    "year": "西元1606～1607年",
    "startYear": 1606,
    "era": "ming-voyage",
    "regions": [
      "cn",
      "other"
    ],
    "text": "荷蘭人從葡萄牙的殖民地澳門，帶了一些茶葉到爪哇。"
  },
  {
    "id": 31,
    "year": "西元1610年左右",
    "startYear": 1610,
    "era": "ming-voyage",
    "regions": [
      "other"
    ],
    "text": "荷蘭人開始將茶引入歐洲。"
  },
  {
    "id": 32,
    "year": "西元1615年",
    "startYear": 1615,
    "era": "ming-voyage",
    "regions": [
      "uk",
      "jp"
    ],
    "text": "英國東印度公司派駐在平戶市的代理人理查．韋克漢，在其報告書信中提到了茶，是「英國人最早提到茶」的文獻。"
  },
  {
    "id": 33,
    "year": "西元1618年",
    "startYear": 1618,
    "era": "ming-voyage",
    "regions": [
      "cn",
      "other"
    ],
    "text": "中國大使以茶葉當作小禮物，贈送給莫斯科的沙皇亞歷西斯。"
  },
  {
    "id": 34,
    "year": "西元1635年",
    "startYear": 1635,
    "era": "ming-voyage",
    "regions": [
      "other"
    ],
    "text": "德國籍醫師西蒙．保利撰文抨擊人們過度使用茶與菸。"
  },
  {
    "id": 35,
    "year": "西元1637年",
    "startYear": 1637,
    "era": "ming-voyage",
    "regions": [
      "cn",
      "jp",
      "other"
    ],
    "text": "茶飲習慣風靡全荷蘭，荷蘭東印度公司要求返國的船隻需要購買中國和日本的茶葉，以供應市場需求。"
  },
  {
    "id": 36,
    "year": "西元1638年",
    "startYear": 1638,
    "era": "ming-voyage",
    "regions": [
      "other"
    ],
    "text": "德國的亞當．奧利留斯與約翰．阿爾布雷希特．德．曼德爾斯洛的旅行見聞著作中，提到當時茶飲已遍於波斯與印度的蘇拉特。"
  },
  {
    "id": 37,
    "year": "西元1640年",
    "startYear": 1640,
    "era": "ming-voyage",
    "regions": [
      "other"
    ],
    "text": "茶成為荷蘭海牙地區的時髦飲料。"
  },
  {
    "id": 38,
    "year": "西元1641年",
    "startYear": 1641,
    "era": "ming-voyage",
    "regions": [
      "other"
    ],
    "text": "荷蘭醫師尼可拉斯．迪爾克斯，在著作《觀察醫學》中對茶十分稱譽。"
  },
  {
    "id": 39,
    "year": "西元1648年",
    "startYear": 1648,
    "era": "ming-voyage",
    "regions": [
      "other"
    ],
    "text": "法國醫師兼作家蓋伊．帕丁批評茶是「本世紀最不合宜的新鮮事物」，並說青年醫師莫里塞特撰寫的關於茶的論文，已經受到醫界猛烈的非難。"
  },
  {
    "id": 40,
    "year": "西元1650年左右",
    "startYear": 1650,
    "era": "ming-voyage",
    "regions": [
      "uk"
    ],
    "text": "英國人已開始飲茶，其價格每磅約6鎊至10鎊。"
  },
  {
    "id": 41,
    "year": "西元1650年左右",
    "startYear": 1650,
    "era": "ming-voyage",
    "regions": [
      "us",
      "other"
    ],
    "text": "荷蘭人將茶帶入新阿姆斯特丹（現今的紐約）。"
  },
  {
    "id": 42,
    "year": "西元1651年",
    "startYear": 1651,
    "era": "ming-voyage",
    "regions": [
      "jp",
      "other"
    ],
    "text": "荷蘭東印度公司的商船開往日本，運回30磅日本茶到荷蘭。"
  },
  {
    "id": 43,
    "year": "西元1655年",
    "startYear": 1655,
    "era": "ming-voyage",
    "regions": [
      "cn",
      "other"
    ],
    "text": "約翰．紐霍夫在1655年至1657年到中國旅行，在後來出版的《荷使初訪中國記》一書中，提到茶與牛奶一起飲用，始自廣州的中國官吏宴請荷蘭使者之時。"
  },
  {
    "id": 44,
    "year": "西元1657年",
    "startYear": 1657,
    "era": "ming-voyage",
    "regions": [
      "other"
    ],
    "text": "法國醫師丹尼斯．瓊奎特譽茶為神草，可媲美聖酒仙藥，象徵法國醫藥界對茶之態度的轉變。"
  },
  {
    "id": 45,
    "year": "西元1657年",
    "startYear": 1657,
    "era": "ming-voyage",
    "regions": [
      "uk"
    ],
    "text": "英國倫敦的加威咖啡館開始售茶。"
  },
  {
    "id": 46,
    "year": "西元1659年",
    "startYear": 1659,
    "era": "ming-voyage",
    "regions": [
      "uk"
    ],
    "text": "英國倫敦九月三十日《政治快報》登載蘇丹王妃頭像咖啡館的售茶廣告，為茶葉登報廣告之始。"
  },
  {
    "id": 47,
    "year": "西元1659年",
    "startYear": 1659,
    "era": "ming-voyage",
    "regions": [
      "uk"
    ],
    "text": "湯瑪斯．呂格的著作Mercurius Politicus Redivivus中，提到每條街上都在販售茶、咖啡和巧克力。"
  },
  {
    "id": 48,
    "year": "西元1661年",
    "startYear": 1661,
    "era": "ming-voyage",
    "regions": [
      "cn",
      "jp"
    ],
    "text": "從中國福建到日本傳播佛法的隱元隆琦禪師，把炒茶法也帶進日本。"
  },
  {
    "id": 49,
    "year": "西元1664年",
    "startYear": 1664,
    "era": "ming-voyage",
    "regions": [
      "uk"
    ],
    "text": "英國東印度公司購買了大約2磅2盎司的「優良茶葉」，獻給英王查理二世。"
  },
  {
    "id": 50,
    "year": "西元1666年",
    "startYear": 1666,
    "era": "ming-voyage",
    "regions": [
      "uk",
      "other"
    ],
    "text": "阿靈頓男爵亨利．班奈特及奧索里伯爵托瑪斯．巴特勒，攜帶大量茶葉從海牙回到倫敦，他們開始提供這些茶飲，使得喝茶這件事成為時髦娛樂活動。"
  },
  {
    "id": 51,
    "year": "西元1666年",
    "startYear": 1666,
    "era": "ming-voyage",
    "regions": [
      "uk",
      "other"
    ],
    "text": "法國歷史學家雷納爾神父提到：「每磅茶葉在倫敦的售價接近70里弗爾（2英鎊18先令4便士）。」"
  },
  {
    "id": 52,
    "year": "西元1667年",
    "startYear": 1667,
    "era": "ming-voyage",
    "regions": [
      "uk",
      "other"
    ],
    "text": "東印度公司進口茶葉的第一筆訂單送交到派駐萬丹的代理人手中，指示他「送100磅能買到的上等茶葉回國」。"
  },
  {
    "id": 53,
    "year": "西元1669年",
    "startYear": 1669,
    "era": "ming-voyage",
    "regions": [
      "uk",
      "other"
    ],
    "text": "英國東印度公司首次直接進口茶葉到英國，從爪哇的萬丹送來143磅8盎司的兩罐茶葉。英國禁止從荷蘭進口茶。"
  },
  {
    "id": 54,
    "year": "西元1672年",
    "startYear": 1672,
    "era": "ming-voyage",
    "regions": [
      "jp"
    ],
    "text": "日本人上林彌平（Mihei Kamibayashi）首度用烘焙機製茶。"
  },
  {
    "id": 55,
    "year": "西元1672年",
    "startYear": 1672,
    "era": "ming-voyage",
    "regions": [
      "other"
    ],
    "text": "熱那亞的西蒙．德．莫里納利出版亞洲茶（或茶之特點與功用）一書。"
  },
  {
    "id": 56,
    "year": "西元1678年",
    "startYear": 1678,
    "era": "ming-voyage",
    "regions": [
      "uk"
    ],
    "text": "亨利．塞維羅寫信給在政府中擔任考文垂部長的叔父，指責某些朋友，「晚餐後要求來杯茶，而非菸斗和一瓶酒。」認為這是「惡劣的印度式作法」。"
  },
  {
    "id": 57,
    "year": "西元1680年",
    "startYear": 1680,
    "era": "ming-voyage",
    "regions": [
      "uk"
    ],
    "text": "約克公爵夫人「摩德納的瑪麗」在蘇格蘭愛丁堡的荷里路德宮中，將茶這種新奇的飲料介紹給蘇格蘭貴族圈。"
  },
  {
    "id": 58,
    "year": "西元1680年",
    "startYear": 1680,
    "era": "ming-voyage",
    "regions": [
      "uk"
    ],
    "text": "倫敦的報紙刊登了每磅以30先令出售的茶葉廣告。"
  },
  {
    "id": 59,
    "year": "西元1680年",
    "startYear": 1680,
    "era": "ming-voyage",
    "regions": [
      "other"
    ],
    "text": "書信作家塞維涅夫人，記下了德拉．薩布利埃夫人想出把牛奶加進茶裡的主意。"
  },
  {
    "id": 60,
    "year": "西元1681年",
    "startYear": 1681,
    "era": "ming-voyage",
    "regions": [
      "uk",
      "other"
    ],
    "text": "英國東印度公司指示在萬丹的代理人，每年要送回價值1千美元的茶葉。"
  },
  {
    "id": 61,
    "year": "西元1684年",
    "startYear": 1684,
    "era": "ming-voyage",
    "regions": [
      "uk",
      "other"
    ],
    "text": "荷蘭人將英國人逐出爪哇，以便占有茶產業。"
  },
  {
    "id": 62,
    "year": "西元1684年",
    "startYear": 1684,
    "era": "ming-voyage",
    "regions": [
      "jp",
      "other"
    ],
    "text": "德國自然學家兼醫學博士安德里亞斯．克萊爾，首度從日本買進茶的種子，並種在位於爪哇的巴達維亞的自家花園住宅裡。"
  },
  {
    "id": 63,
    "year": "西元1684年",
    "startYear": 1684,
    "era": "ming-voyage",
    "regions": [
      "uk",
      "other"
    ],
    "text": "英國東印度公司向派駐在馬德拉斯的代理人，下了一筆「每年五或六罐最好且最新鮮茶葉」的長期訂單。"
  },
  {
    "id": 64,
    "year": "西元1689年",
    "startYear": 1689,
    "era": "ming-voyage",
    "regions": [
      "uk",
      "cn"
    ],
    "text": "英國東印度公司出現第一筆從廈門進口的紀錄。"
  },
  {
    "id": 65,
    "year": "西元1689年",
    "startYear": 1689,
    "era": "ming-voyage",
    "regions": [
      "cn",
      "other"
    ],
    "text": "俄羅斯與中國簽訂《尼布楚條約》後，開始定期從中國進口茶葉。"
  },
  {
    "id": 66,
    "year": "西元1690年",
    "startYear": 1690,
    "era": "ming-voyage",
    "regions": [
      "us"
    ],
    "text": "班傑明．哈里斯和丹尼爾．維儂獲得了在波士頓銷售茶葉的執照。"
  },
  {
    "id": 67,
    "year": "西元1696年",
    "startYear": 1696,
    "era": "ming-voyage",
    "regions": [
      "cn"
    ],
    "text": "中國准許西藏人在打箭爐（現在的康定）購買茶磚。"
  },
  {
    "id": 68,
    "year": "西元1700年左右",
    "startYear": 1700,
    "era": "c18",
    "regions": [
      "us"
    ],
    "text": "美洲殖民地的民眾開始將牛奶或乳酪加入茶中飲用。"
  },
  {
    "id": 69,
    "year": "西元1700年左右",
    "startYear": 1700,
    "era": "c18",
    "regions": [
      "uk"
    ],
    "text": "英國雜貨商開始販售茶葉，在此之前僅能在藥店或咖啡館購買。"
  },
  {
    "id": 70,
    "year": "西元1705年",
    "startYear": 1705,
    "era": "c18",
    "regions": [
      "uk"
    ],
    "text": "愛丁堡盧肯布斯的金匠喬治．史密斯，推出了販售和武夷茶的廣告。"
  },
  {
    "id": 71,
    "year": "西元1710～1744年左右",
    "startYear": 1710,
    "era": "c18",
    "regions": [
      "jp"
    ],
    "text": "日本將軍德川吉宗終止了「御茶壺道中」活動。"
  },
  {
    "id": 72,
    "year": "西元1712年左右",
    "startYear": 1712,
    "era": "c18",
    "regions": [
      "us"
    ],
    "text": "波士頓藥劑師扎布迪爾．博伊爾斯頓，廣告宣傳綠茶、武夷茶和一般茶葉。"
  },
  {
    "id": 73,
    "year": "西元1715年",
    "startYear": 1715,
    "era": "c18",
    "regions": [
      "uk"
    ],
    "text": "英國人開始飲用綠茶。"
  },
  {
    "id": 74,
    "year": "西元1718年",
    "startYear": 1718,
    "era": "c18",
    "regions": [
      "cn",
      "other"
    ],
    "text": "法國東方學家歐塞貝．勒諾多將《第九世紀兩名阿拉伯旅人前往印度和中國的古代記述》，從阿拉伯文翻譯為法文，書中提到了阿拉伯人開始喝茶的歷史。"
  },
  {
    "id": 75,
    "year": "西元1721年",
    "startYear": 1721,
    "era": "c18",
    "regions": [
      "uk"
    ],
    "text": "英國進口的茶葉首次超過100萬磅。"
  },
  {
    "id": 76,
    "year": "西元1721年",
    "startYear": 1721,
    "era": "c18",
    "regions": [
      "uk",
      "other"
    ],
    "text": "英國政府為了加強東印度公司的茶葉專利權，禁止從歐陸其他國家進口茶葉。"
  },
  {
    "id": 77,
    "year": "西元1725年",
    "startYear": 1725,
    "era": "c18",
    "regions": [
      "uk"
    ],
    "text": "英國通過了第一條禁止茶葉摻假的法律。"
  },
  {
    "id": 78,
    "year": "西元1728年",
    "startYear": 1728,
    "era": "c18",
    "regions": [
      "other"
    ],
    "text": "荷蘭東印度公司在爪哇種茶的計畫失敗。"
  },
  {
    "id": 79,
    "year": "西元1728年",
    "startYear": 1728,
    "era": "c18",
    "regions": [
      "uk"
    ],
    "text": "傳記作家瑪麗．德拉尼寫道，當時有20先令到30先令的武夷茶（紅茶），還有12先令到30先令的綠茶。"
  },
  {
    "id": 80,
    "year": "西元1730年",
    "startYear": 1730,
    "era": "c18",
    "regions": [
      "uk"
    ],
    "text": "蘇格蘭醫師湯瑪斯．沙特出版了關於茶的專題論文。"
  },
  {
    "id": 81,
    "year": "西元1730～1731年",
    "startYear": 1730,
    "era": "c18",
    "regions": [
      "uk"
    ],
    "text": "英國國會再次通過禁止茶葉摻假的條例。"
  },
  {
    "id": 82,
    "year": "西元1734年",
    "startYear": 1734,
    "era": "c18",
    "regions": [
      "other"
    ],
    "text": "荷蘭進口的茶葉總額達到了885,567磅。"
  },
  {
    "id": 83,
    "year": "西元1735年",
    "startYear": 1735,
    "era": "c18",
    "regions": [
      "cn",
      "other"
    ],
    "text": "伊莉莎白女皇在俄羅斯和中國之間建立了定期的私人商隊貿易。"
  },
  {
    "id": 84,
    "year": "西元1738年",
    "startYear": 1738,
    "era": "c18",
    "regions": [
      "jp"
    ],
    "text": "人稱「三之亟」的永谷宗圓，發明了製作綠茶的工藝。"
  },
  {
    "id": 85,
    "year": "西元1739年",
    "startYear": 1739,
    "era": "c18",
    "regions": [
      "other"
    ],
    "text": "茶葉的價值在所有由荷蘭東印度公司的船隻運往荷蘭的貨物項目中獨占鰲頭。"
  },
  {
    "id": 86,
    "year": "西元1748年",
    "startYear": 1748,
    "era": "c18",
    "regions": [
      "us"
    ],
    "text": "紐約當地為了取得可飲用以及用來煮茶的好水，在泉水上方建造了一個煮茶專用水的抽水泵浦。"
  },
  {
    "id": 87,
    "year": "西元1749年",
    "startYear": 1749,
    "era": "c18",
    "regions": [
      "uk",
      "us",
      "other"
    ],
    "text": "茶葉稅的修改，使得倫敦成為茶葉中轉到愛爾蘭和美國的免稅港。"
  },
  {
    "id": 88,
    "year": "西元1750年",
    "startYear": 1750,
    "era": "c18",
    "regions": [
      "other"
    ],
    "text": "紅茶在荷蘭開始取代了綠茶，也在某種程度上取代了咖啡，成為早餐飲品。"
  },
  {
    "id": 89,
    "year": "西元1750年",
    "startYear": 1750,
    "era": "c18",
    "regions": [
      "jp"
    ],
    "text": "日本茶首次從長崎出口。"
  },
  {
    "id": 90,
    "year": "西元1753年",
    "startYear": 1753,
    "era": "c18",
    "regions": [
      "other"
    ],
    "text": "瑞典植物學家林奈所著的《植物種志》中，將茶分為二屬：Thea Camellia、Thea Sinensis。"
  },
  {
    "id": 91,
    "year": "西元1753年",
    "startYear": 1753,
    "era": "c18",
    "regions": [
      "uk"
    ],
    "text": "英國的農村人家已經習慣把茶葉當成生活用品。"
  },
  {
    "id": 92,
    "year": "西元1762年",
    "startYear": 1762,
    "era": "c18",
    "regions": [
      "other"
    ],
    "text": "林奈在《植物種志》的第二版中捨棄了T. sinensis這個名稱，並將一個具有六片花瓣的樣本鑑別在T. bohea的名稱之下，同時將另一種有九片花瓣的樣本歸於T. viridis的名稱下。"
  },
  {
    "id": 93,
    "year": "西元1763年",
    "startYear": 1763,
    "era": "c18",
    "regions": [
      "other"
    ],
    "text": "歐洲首次種植茶樹，以供瑞典的林奈進行研究。"
  },
  {
    "id": 94,
    "year": "西元1766～1767年",
    "startYear": 1766,
    "era": "c18",
    "regions": [
      "uk"
    ],
    "text": "英國在禁止茶葉摻假的條例中，加上了拘禁的罰則。"
  },
  {
    "id": 95,
    "year": "西元1767年",
    "startYear": 1767,
    "era": "c18",
    "regions": [
      "uk",
      "us"
    ],
    "text": "英國國會通過查理．湯森的《貿易暨稅務法案》，此法案加重了茶及其他物品進口到美洲殖民地的稅賦，遭到美洲人大力反抗。"
  },
  {
    "id": 96,
    "year": "西元1770年",
    "startYear": 1770,
    "era": "c18",
    "regions": [
      "uk",
      "us",
      "other"
    ],
    "text": "英國國會廢止了《貿易暨稅務法案》所規定的一切稅則，但是茶稅除外。當時，殖民地人民所飲用的茶葉，均從荷蘭私運而來。"
  },
  {
    "id": 97,
    "year": "西元1773年",
    "startYear": 1773,
    "era": "c18",
    "regions": [
      "uk",
      "us"
    ],
    "text": "英國國會通過《茶葉法案》，授權東印度公司將茶葉輸入殖民地。東印度公司可以得到英國關稅的百分之百退稅，而殖民地海關卻只能收取每磅3便士的茶葉稅。"
  },
  {
    "id": 98,
    "year": "西元1773年",
    "startYear": 1773,
    "era": "c18",
    "regions": [
      "uk",
      "us"
    ],
    "text": "東印度公司指派特派員在支付小額美洲關稅後，負責接收波士頓、紐約、費城及查爾斯頓等地所寄售的茶葉。"
  },
  {
    "id": 99,
    "year": "西元1773年",
    "startYear": 1773,
    "era": "c18",
    "regions": [
      "us",
      "uk"
    ],
    "text": "十二月十六日，波士頓多人喬裝為印地安人，將東印度公司運到的茶葉沉入水中。"
  },
  {
    "id": 100,
    "year": "西元1773年",
    "startYear": 1773,
    "era": "c18",
    "regions": [
      "us",
      "uk"
    ],
    "text": "十二月二十六日，有一艘開往費城的茶船，被阻擋於港口，在縱火焚船的威脅下，被迫返回英國。"
  },
  {
    "id": 101,
    "year": "西元1773年",
    "startYear": 1773,
    "era": "c18",
    "regions": [
      "us",
      "uk"
    ],
    "text": "有茶船首次運送茶葉到查爾斯頓，但因未繳納稅金，海關扣留茶葉，存放在潮濕地窖中，茶葉很快就變質腐壞。"
  },
  {
    "id": 102,
    "year": "西元1774年",
    "startYear": 1774,
    "era": "c18",
    "regions": [
      "us",
      "uk"
    ],
    "text": "四月，有兩艘運茶船抵達紐約，倫敦號上的茶葉被民眾丟下船，南西號則載著茶葉返回英國。"
  },
  {
    "id": 103,
    "year": "西元1774年",
    "startYear": 1774,
    "era": "c18",
    "regions": [
      "us",
      "uk"
    ],
    "text": "八月，某貨船載著茶葉前往安納波利斯，還未抵達港口，就被迫駛返。"
  },
  {
    "id": 104,
    "year": "西元1774年",
    "startYear": 1774,
    "era": "c18",
    "regions": [
      "us",
      "uk"
    ],
    "text": "十月，佩姬．史都華號載著兩千磅英國茶葉，在抵達安納波利斯後，被迫選擇放火燒船。"
  },
  {
    "id": 105,
    "year": "西元1774年",
    "startYear": 1774,
    "era": "c18",
    "regions": [
      "us",
      "uk"
    ],
    "text": "十一月，大不列顛舞會號載了七箱茶葉抵達查爾斯頓，卸貨時，船主為了避免船和其他商品被燒，將茶葉倒入海中。"
  },
  {
    "id": 106,
    "year": "西元1774年",
    "startYear": 1774,
    "era": "c18",
    "regions": [
      "uk"
    ],
    "text": "英國人約翰．瓦德漢首先獲得煮茶機器的專利權。"
  },
  {
    "id": 107,
    "year": "西元1776年",
    "startYear": 1776,
    "era": "c18",
    "regions": [
      "uk",
      "us"
    ],
    "text": "英國當局不顧殖民地的輿情，強徵茶稅，美國大革命因此展開。"
  },
  {
    "id": 108,
    "year": "西元1777年",
    "startYear": 1777,
    "era": "c18",
    "regions": [
      "uk"
    ],
    "text": "英國國會第三次通過禁止茶摻假的條例。"
  },
  {
    "id": 109,
    "year": "西元1779年",
    "startYear": 1779,
    "era": "c18",
    "regions": [
      "uk"
    ],
    "text": "當局下令強迫茶商把售茶標記設置在店面，以便顧客辨識。"
  },
  {
    "id": 110,
    "year": "西元1780年",
    "startYear": 1780,
    "era": "c18",
    "regions": [
      "uk",
      "cn",
      "other"
    ],
    "text": "華倫．黑斯廷斯總督將一些從中國帶來的茶樹種子。"
  },
  {
    "id": 111,
    "year": "西元1780年",
    "startYear": 1780,
    "era": "c18",
    "regions": [
      "uk",
      "other"
    ],
    "text": "他把種子送給在印度東北部不丹的喬治．博格爾，以及孟加拉步兵團的羅伯特．基德中校。"
  },
  {
    "id": 112,
    "year": "西元1780年",
    "startYear": 1780,
    "era": "c18",
    "regions": [
      "uk",
      "other"
    ],
    "text": "基德將種子種在加爾各答的私人植物園中，長勢良好，成為第一批在印度生長的耕作茶樹植株。"
  },
  {
    "id": 113,
    "year": "西元1782年",
    "startYear": 1782,
    "era": "c18",
    "regions": [
      "cn"
    ],
    "text": "中國改組廣州行商，以便管理中國茶葉的對外貿易。"
  },
  {
    "id": 114,
    "year": "西元1784年",
    "startYear": 1784,
    "era": "c18",
    "regions": [
      "uk"
    ],
    "text": "英國的茶稅持續增加，竟達到120%。"
  },
  {
    "id": 115,
    "year": "西元1784年",
    "startYear": 1784,
    "era": "c18",
    "regions": [
      "uk"
    ],
    "text": "理查．唐寧在1785年撰寫的小冊子中，抱怨政府在禁止茶葉摻假上的失敗。"
  },
  {
    "id": 116,
    "year": "西元1784年",
    "startYear": 1784,
    "era": "c18",
    "regions": [
      "uk"
    ],
    "text": "小威廉．皮特（William Pitt）任內，英國國會通過減稅條例，將茶稅減至其舊稅率的十分之一。"
  },
  {
    "id": 117,
    "year": "西元1785年",
    "startYear": 1785,
    "era": "c18",
    "regions": [
      "cn",
      "us"
    ],
    "text": "中國皇后號抵達紐約，為美籍船運送中國茶葉到美國的開端。"
  },
  {
    "id": 118,
    "year": "西元1785年",
    "startYear": 1785,
    "era": "c18",
    "regions": [
      "uk"
    ],
    "text": "英國註冊的茶葉躉售及零售商人共計3萬家。"
  },
  {
    "id": 119,
    "year": "西元1785～1791年",
    "startYear": 1785,
    "era": "c18",
    "regions": [
      "other"
    ],
    "text": "荷蘭每年進口的茶葉總額，平均約為350萬磅，比五十年前增加四倍。"
  },
  {
    "id": 120,
    "year": "西元1788年",
    "startYear": 1788,
    "era": "c18",
    "regions": [
      "uk",
      "other"
    ],
    "text": "英國自然學家約瑟夫．班克斯爵士建議在印度栽種茶樹，並提出研究報告。"
  },
  {
    "id": 121,
    "year": "西元1788年",
    "startYear": 1788,
    "era": "c18",
    "regions": [
      "cn",
      "uk",
      "other"
    ],
    "text": "英國東印度公司認為在印度種茶會防礙對中國茶葉的貿易，便加以阻撓。"
  },
  {
    "id": 122,
    "year": "西元1789年",
    "startYear": 1789,
    "era": "c18",
    "regions": [
      "us"
    ],
    "text": "美國政府對所有紅茶課徵每磅15美分的關稅，貢茶和珠茶的關稅22美分，雨前茶的關稅則是55美分。"
  },
  {
    "id": 123,
    "year": "西元1790～1800年",
    "startYear": 1790,
    "era": "c18",
    "regions": [
      "uk"
    ],
    "text": "十八世紀的最後十年，英國東印度公司每年進口到英國的茶葉，平均約有330萬磅。"
  },
  {
    "id": 124,
    "year": "西元1793年",
    "startYear": 1793,
    "era": "c18",
    "regions": [
      "uk",
      "cn",
      "other"
    ],
    "text": "陪同馬戛爾尼伯爵的使節團一同前往中國的科學家，將中國茶樹的種子發送到加爾各答，種植在植物園中。"
  },
  {
    "id": 125,
    "year": "西元1802年",
    "startYear": 1802,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "錫蘭試種茶樹失敗。"
  },
  {
    "id": 126,
    "year": "西元1805年",
    "startYear": 1805,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "詹姆斯．科迪納提到錫蘭有野生茶樹，但後世認為那是一種肉桂樹。"
  },
  {
    "id": 127,
    "year": "西元1810年",
    "startYear": 1810,
    "era": "c19-early",
    "regions": [
      "cn",
      "tw"
    ],
    "text": "中國商人將茶葉種植引進臺灣島。"
  },
  {
    "id": 128,
    "year": "西元1813年",
    "startYear": 1813,
    "era": "c19-early",
    "regions": [
      "uk",
      "other"
    ],
    "text": "英國國會終止了東印度公司對印度的獨占權。"
  },
  {
    "id": 129,
    "year": "西元1813年",
    "startYear": 1813,
    "era": "c19-early",
    "regions": [
      "uk",
      "cn"
    ],
    "text": "但主要由茶葉貿易組成的中國壟斷權，則被同意再延續二十年。"
  },
  {
    "id": 130,
    "year": "西元1814年",
    "startYear": 1814,
    "era": "c19-early",
    "regions": [
      "us"
    ],
    "text": "戰時利得者煽動費城居民組織不消費會，會員同意不購買價值每磅25分以上的咖啡，也不購買新進口的茶葉。"
  },
  {
    "id": 131,
    "year": "西元1815年",
    "startYear": 1815,
    "era": "c19-early",
    "regions": [
      "uk",
      "other"
    ],
    "text": "最早提到原生印度茶樹的紀錄，可能是在派駐於印度的英國雷特上校的報告中，提到了阿薩姆的景頗族採集野生茶葉所製作的飲料。"
  },
  {
    "id": 132,
    "year": "西元1815年",
    "startYear": 1815,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "戈文博士提出應該將茶樹種植引進孟加拉西北部的建議。"
  },
  {
    "id": 133,
    "year": "西元1815年",
    "startYear": 1815,
    "era": "c19-early",
    "regions": [
      "uk"
    ],
    "text": "拿破崙戰爭結束後，英國增加茶稅到96%。"
  },
  {
    "id": 134,
    "year": "西元1821年",
    "startYear": 1821,
    "era": "c19-early",
    "regions": [
      "cn"
    ],
    "text": "上海開始進行綠茶的貿易。"
  },
  {
    "id": 135,
    "year": "西元1823年",
    "startYear": 1823,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "羅伯特．布魯斯在印度阿薩姆發現原生種茶樹。"
  },
  {
    "id": 136,
    "year": "西元1824年",
    "startYear": 1824,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "荷蘭政府命令菲利普．法蘭茲．馮．西博德，將分類後的茶樹植株和種子運往爪哇的巴達維亞。"
  },
  {
    "id": 137,
    "year": "西元1825年",
    "startYear": 1825,
    "era": "c19-early",
    "regions": [
      "uk"
    ],
    "text": "英國藝術協會懸賞一面金質獎章。在英屬殖民地種植茶樹，並製作出大量品質最佳茶葉的人，將能獲得此獎章。"
  },
  {
    "id": 138,
    "year": "西元1825年",
    "startYear": 1825,
    "era": "c19-early",
    "regions": [
      "uk",
      "other"
    ],
    "text": "英國駐阿薩姆事務官大衛．史考特上尉，把在曼尼普爾邦野外發現的野生茶樹葉片和種子，寄給加爾各答植物園的納薩尼爾．瓦立池，但沒證實這是茶葉。"
  },
  {
    "id": 139,
    "year": "西元1826年",
    "startYear": 1826,
    "era": "c19-early",
    "regions": [
      "jp",
      "other"
    ],
    "text": "爪哇試種西博德從日本送來的茶樹種子。"
  },
  {
    "id": 140,
    "year": "西元1826年",
    "startYear": 1826,
    "era": "c19-early",
    "regions": [
      "uk"
    ],
    "text": "約翰．霍尼曼首先開始販售包裝茶葉。"
  },
  {
    "id": 141,
    "year": "西元1827年",
    "startYear": 1827,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "爪哇成功栽種茶樹，在茂物的植物園有一千株，而牙津的實驗園有五百株。"
  },
  {
    "id": 142,
    "year": "西元1827年",
    "startYear": 1827,
    "era": "c19-early",
    "regions": [
      "cn",
      "other"
    ],
    "text": "爪哇政府派J．I．L．L．雅各布森赴中國考察茶葉之栽培與製造。"
  },
  {
    "id": 143,
    "year": "西元1828年",
    "startYear": 1828,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "爪哇首次製作茶葉樣品。"
  },
  {
    "id": 144,
    "year": "西元1828～1829年",
    "startYear": 1828,
    "era": "c19-early",
    "regions": [
      "cn",
      "other"
    ],
    "text": "J．I．L．L．雅各布森第二次從中國返回爪哇，帶回11株茶樹。"
  },
  {
    "id": 145,
    "year": "西元1830年",
    "startYear": 1830,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "爪哇在華那加沙設有小規模的製茶廠。"
  },
  {
    "id": 146,
    "year": "西元1830年",
    "startYear": 1830,
    "era": "c19-early",
    "regions": [
      "uk",
      "us",
      "other"
    ],
    "text": "英國每年茶葉消費量為3千萬磅，其他歐美國家每年茶葉消費的總額則為2200萬磅。"
  },
  {
    "id": 147,
    "year": "西元1831年",
    "startYear": 1831,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "安德魯．查爾頓將阿薩姆的野生茶樹幼苗送到加爾加答國家植物園，但被認為是山茶，很快就枯死了。"
  },
  {
    "id": 148,
    "year": "西元1832年",
    "startYear": 1832,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "馬德拉斯的醫師克里斯蒂在南印度的尼爾吉爾山試種茶樹。"
  },
  {
    "id": 149,
    "year": "西元1832年",
    "startYear": 1832,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "查爾斯．亞歷山大．布魯斯促使政府官員注意阿薩姆的野生茶樹。"
  },
  {
    "id": 150,
    "year": "西元1832年",
    "startYear": 1832,
    "era": "c19-early",
    "regions": [
      "us",
      "cn"
    ],
    "text": "巴爾的摩爾商人艾薩克．麥金姆首先建造快速貨船，用於載運中國茶。"
  },
  {
    "id": 151,
    "year": "西元1833年",
    "startYear": 1833,
    "era": "c19-early",
    "regions": [
      "cn",
      "other"
    ],
    "text": "J．I．L．L．雅各布森第六次（也是最後一次）從中國返回爪哇，帶回了七百萬顆茶樹種子，15名茶工及多種製茶工具。J．I．L．L．雅各布森被任命為爪哇公營茶葉企業的主持人。"
  },
  {
    "id": 152,
    "year": "西元1833年",
    "startYear": 1833,
    "era": "c19-early",
    "regions": [
      "uk",
      "cn"
    ],
    "text": "英國國會廢止東印度公司對中國茶的貿易專利權。"
  },
  {
    "id": 153,
    "year": "西元1834年",
    "startYear": 1834,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "印度總督威廉．本廷克下令組織茶葉委員會，研究在印度種植茶葉的可能性。"
  },
  {
    "id": 154,
    "year": "西元1834年",
    "startYear": 1834,
    "era": "c19-early",
    "regions": [
      "uk"
    ],
    "text": "英國東印度公司的茶葉專利權停止後，倫敦的切碎巷開始進行茶葉交易。"
  },
  {
    "id": 155,
    "year": "西元1834年",
    "startYear": 1834,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "安德魯．查爾頓再次前將阿薩姆的茶樹標本送至加爾加答，並附有茶果、茶花、茶葉，結果證實為阿薩姆原生茶樹。"
  },
  {
    "id": 156,
    "year": "西元1835年",
    "startYear": 1835,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "第一批爪哇茶葉運到阿姆斯特丹。"
  },
  {
    "id": 157,
    "year": "西元1835～1836年",
    "startYear": 1835,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "印度將成功生長於加爾加答的4萬2千株中國茶樹，分植種於上阿薩姆、庫馬盎及南印度。"
  },
  {
    "id": 158,
    "year": "西元1835～1836年",
    "startYear": 1835,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "2千株中國茶樹從加爾加答運抵南印度，但都枯死了。"
  },
  {
    "id": 159,
    "year": "西元1838年",
    "startYear": 1838,
    "era": "c19-early",
    "regions": [
      "uk",
      "other"
    ],
    "text": "阿薩姆首次外銷8箱茶運往倫敦。"
  },
  {
    "id": 160,
    "year": "西元1839年",
    "startYear": 1839,
    "era": "c19-early",
    "regions": [
      "uk",
      "other"
    ],
    "text": "第一批阿薩姆茶抵達英國，總計8箱，由東印度公司在倫敦之印度大廈出售。"
  },
  {
    "id": 161,
    "year": "西元1839年",
    "startYear": 1839,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "阿薩姆的原生茶樹之種子，首次從加爾加答運往錫蘭。"
  },
  {
    "id": 162,
    "year": "西元1839年",
    "startYear": 1839,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "印度茶葉種植公司之先驅阿薩姆公司成立了。"
  },
  {
    "id": 163,
    "year": "西元1840年",
    "startYear": 1840,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "阿薩姆公司接辦政府在印度東北省份所經營的茶園的三分之二範圍。"
  },
  {
    "id": 164,
    "year": "西元1840年",
    "startYear": 1840,
    "era": "c19-early",
    "regions": [
      "uk",
      "other"
    ],
    "text": "第二批印度茶葉共95箱，運抵倫敦後安排上市。"
  },
  {
    "id": 165,
    "year": "西元1840年",
    "startYear": 1840,
    "era": "c19-early",
    "regions": [
      "uk",
      "other"
    ],
    "text": "英屬印度吉大港開始種植茶樹。"
  },
  {
    "id": 166,
    "year": "西元1840年",
    "startYear": 1840,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "錫蘭的佩拉德尼亞（Peradeniya）的植物園，收到了從加爾加答植物園送過來的200多株阿薩姆茶樹。"
  },
  {
    "id": 167,
    "year": "西元1841年",
    "startYear": 1841,
    "era": "c19-early",
    "regions": [
      "cn",
      "other"
    ],
    "text": "從中國之旅歸來的墨利斯．B．沃爾姆斯帶回一些中國茶樹的扦插枝條，種植在普塞拉瓦地區的羅斯柴爾德咖啡莊園裡。"
  },
  {
    "id": 168,
    "year": "西元1842年",
    "startYear": 1842,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "荷蘭政府開始放棄其在爪哇種植茶樹之專利。"
  },
  {
    "id": 169,
    "year": "西元1842年",
    "startYear": 1842,
    "era": "c19-early",
    "regions": [
      "cn",
      "uk"
    ],
    "text": "中國和英國簽訂《南京條約》，廢除公行制度，並開放上海、寧波、福州、廈門為通商口岸。"
  },
  {
    "id": 170,
    "year": "西元1842年",
    "startYear": 1842,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "印度的德拉敦開始種植茶樹。"
  },
  {
    "id": 171,
    "year": "西元1843年",
    "startYear": 1843,
    "era": "c19-early",
    "regions": [
      "uk",
      "other"
    ],
    "text": "第一批庫馬盎茶是由種植在印度的中國變種茶樹植株所生產的茶葉，由即將退休的庫馬盎省茶葉栽種經理人法爾科納博士帶到倫敦。"
  },
  {
    "id": 172,
    "year": "西元1843年",
    "startYear": 1843,
    "era": "c19-early",
    "regions": [
      "other"
    ],
    "text": "雅各布森的《茶的栽種與加工手冊》，於巴達維亞出版。"
  },
  {
    "id": 173,
    "year": "西元1843年",
    "startYear": 1843,
    "era": "c19-early",
    "regions": [
      "uk"
    ],
    "text": "英國稅務局針對涉及再乾燥茶葉的案件進行起訴。"
  },
  {
    "id": 174,
    "year": "西元1848年",
    "startYear": 1848,
    "era": "c19-early",
    "regions": [
      "cn",
      "uk",
      "us",
      "other"
    ],
    "text": "羅伯特．福鈞為了將茶樹植株和中國工匠帶回英屬印度而航向中國，最早的嘗試便是在美國種植茶樹。"
  },
  {
    "id": 175,
    "year": "西元1850年",
    "startYear": 1850,
    "era": "c19-early",
    "regions": [
      "cn",
      "uk",
      "us"
    ],
    "text": "東方號為第一艘運送中國茶至倫敦的美國快速貨船。"
  },
  {
    "id": 176,
    "year": "西元1851年",
    "startYear": 1851,
    "era": "c19-early",
    "regions": [
      "uk"
    ],
    "text": "英國有一件控告愛德華．邵斯及其妻涉嫌大量加工假冒偽劣茶葉的案件。"
  },
  {
    "id": 177,
    "year": "西元1853年",
    "startYear": 1853,
    "era": "c19-early",
    "regions": [
      "us",
      "jp"
    ],
    "text": "美國海軍准將馬修．卡爾布萊斯．培里藉著武力展示及成功的外交手段，揭開美日茶葉貿易的序幕。"
  },
  {
    "id": 178,
    "year": "西元1853年",
    "startYear": 1853,
    "era": "c19-early",
    "regions": [
      "jp"
    ],
    "text": "長崎的茶葉商人凱．大浦夫人，成為嘗試進行直接出口業務的第一人。"
  },
  {
    "id": 179,
    "year": "西元1856年",
    "startYear": 1856,
    "era": "c19-early",
    "regions": [
      "uk",
      "jp"
    ],
    "text": "英國茶葉採購員歐特向大浦夫人訂購了約1萬3千磅嬉野珠茶"
  },
  {
    "id": 180,
    "year": "西元1859年",
    "startYear": 1859,
    "era": "c19-early",
    "regions": [
      "jp"
    ],
    "text": "橫濱為日本最佳茶產區之門戶，這一年起開放，總計輸出茶葉40萬磅。"
  },
  {
    "id": 181,
    "year": "西元1860年",
    "startYear": 1860,
    "era": "c19-late",
    "regions": [
      "uk"
    ],
    "text": "英國通過第一項禁止食品摻假的法案。"
  },
  {
    "id": 182,
    "year": "西元1861年",
    "startYear": 1861,
    "era": "c19-late",
    "regions": [
      "cn",
      "other"
    ],
    "text": "俄羅斯人在漢口設立了第一間磚茶工廠。"
  },
  {
    "id": 183,
    "year": "西元1861～1865年",
    "startYear": 1861,
    "era": "c19-late",
    "regions": [
      "us"
    ],
    "text": "美國南北戰爭期間，對茶葉課徵了每磅25美分的關稅。"
  },
  {
    "id": 184,
    "year": "西元1862年",
    "startYear": 1862,
    "era": "c19-late",
    "regions": [
      "jp"
    ],
    "text": "在日本橫濱的外國租界中，設立了第一座再焙燒貨棧。"
  },
  {
    "id": 185,
    "year": "西元1862年",
    "startYear": 1862,
    "era": "c19-late",
    "regions": [
      "cn",
      "jp"
    ],
    "text": "中國製茶專家在此處傳授表面加工和人工上色的做法，被稱為「釜炒茶」。"
  },
  {
    "id": 186,
    "year": "西元1862～1865年",
    "startYear": 1862,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "爪哇政府將茶園租給私人經營，使得爪哇茶樹栽種事業開始繁榮。"
  },
  {
    "id": 187,
    "year": "西元1863年",
    "startYear": 1863,
    "era": "c19-late",
    "regions": [
      "jp",
      "us"
    ],
    "text": "三桅帆船「行善者號」帶回第一批日本茶葉船貨到美國紐約。"
  },
  {
    "id": 188,
    "year": "西元1863年",
    "startYear": 1863,
    "era": "c19-late",
    "regions": [
      "us",
      "cn"
    ],
    "text": "由約翰．馬菲特船長指揮的南方邦聯之劫掠輪船「佛羅里達號」，搶劫了駛往紐約的「雅各．貝爾號」，船上裝載了價值150萬美元的茶葉船貨；之後又擄獲了從上海駛往紐約、載運百萬船貨的「奧奈達號」。"
  },
  {
    "id": 189,
    "year": "西元1863～1866年",
    "startYear": 1863,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "印度茶園價格飛漲，加上茶產業投機行為熱烈，導致了茶產業在之後崩潰。"
  },
  {
    "id": 190,
    "year": "西元1867年",
    "startYear": 1867,
    "era": "c19-late",
    "regions": [
      "tw",
      "cn"
    ],
    "text": "寶順洋行將一批商品經由廈門運往澳門。同年，一位中國茶葉採購員為了廈門德記洋行前往淡水並運走了幾籃茶葉。這是臺灣烏龍茶出口之始。"
  },
  {
    "id": 191,
    "year": "西元1868年",
    "startYear": 1868,
    "era": "c19-late",
    "regions": [
      "cn"
    ],
    "text": "中國海關開始統計茶葉輸出量。"
  },
  {
    "id": 192,
    "year": "西元1868年",
    "startYear": 1868,
    "era": "c19-late",
    "regions": [
      "jp",
      "us"
    ],
    "text": "有第一批直接從橫濱運抵舊金山的日本茶葉。"
  },
  {
    "id": 193,
    "year": "西元1868年",
    "startYear": 1868,
    "era": "c19-late",
    "regions": [
      "jp"
    ],
    "text": "外國洋行在日本神戶設辦事處及貨棧。"
  },
  {
    "id": 194,
    "year": "西元1868年",
    "startYear": 1868,
    "era": "c19-late",
    "regions": [
      "tw",
      "cn"
    ],
    "text": "寶順洋行在臺北艋舺建立了茶葉再焙燒貨棧，並且從廈門和福州帶來經驗豐富的中國工作人員，以進行這項工作。"
  },
  {
    "id": 195,
    "year": "西元1869年",
    "startYear": 1869,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "蘇伊士運河的開通，縮短了運茶路線。"
  },
  {
    "id": 196,
    "year": "西元1870年",
    "startYear": 1870,
    "era": "c19-late",
    "regions": [
      "cn"
    ],
    "text": "中國福州開始設立磚茶廠。"
  },
  {
    "id": 197,
    "year": "西元1872年",
    "startYear": 1872,
    "era": "c19-late",
    "regions": [
      "jp"
    ],
    "text": "日本神戶開始有茶葉烘焙設備。"
  },
  {
    "id": 198,
    "year": "西元1873年",
    "startYear": 1873,
    "era": "c19-late",
    "regions": [
      "uk",
      "other"
    ],
    "text": "錫蘭茶首次出口，運往英國。"
  },
  {
    "id": 199,
    "year": "西元1875年",
    "startYear": 1875,
    "era": "c19-late",
    "regions": [
      "uk"
    ],
    "text": "英國通過了《英國食品藥物法案》"
  },
  {
    "id": 200,
    "year": "西元1875～1876年",
    "startYear": 1875,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "咖啡駝孢銹菌對錫蘭的咖啡植株造成毀滅性的打擊，農民開始轉而種植茶樹。"
  },
  {
    "id": 201,
    "year": "西元1876年",
    "startYear": 1876,
    "era": "c19-late",
    "regions": [
      "jp"
    ],
    "text": "日本的赤崛玉三郎等人發明了製作竹筐焙茶的工序。"
  },
  {
    "id": 202,
    "year": "西元1876年",
    "startYear": 1876,
    "era": "c19-late",
    "regions": [
      "us",
      "jp"
    ],
    "text": "費城的百年博覽會上有日本茶的展覽。"
  },
  {
    "id": 203,
    "year": "西元1877年",
    "startYear": 1877,
    "era": "c19-late",
    "regions": [
      "uk",
      "other"
    ],
    "text": "爪哇茶葉栽培業將所製作的樣茶，送給倫敦茶葉經紀人，徵求品評。"
  },
  {
    "id": 204,
    "year": "西元1878年",
    "startYear": 1878,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "爪哇茶園輸入阿薩姆茶種的種子，並採用阿薩姆地區的種植方法。"
  },
  {
    "id": 205,
    "year": "西元1878年",
    "startYear": 1878,
    "era": "c19-late",
    "regions": [
      "cn"
    ],
    "text": "漢口磚茶廠採用水力製造茶磚。"
  },
  {
    "id": 206,
    "year": "西元1879年",
    "startYear": 1879,
    "era": "c19-late",
    "regions": [
      "jp"
    ],
    "text": "日本第一場茶農的競爭性展示會在橫濱舉行，整場展示會以茶葉樣本所組成，參加茶商共有848家。"
  },
  {
    "id": 207,
    "year": "西元1881年",
    "startYear": 1881,
    "era": "c19-late",
    "regions": [
      "jp"
    ],
    "text": "所有的日本紅茶公司被合併為名叫「橫濱紅茶會社」的單一企業。"
  },
  {
    "id": 208,
    "year": "西元1883年",
    "startYear": 1883,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "哥倫坡第一場茶葉公開拍賣於薩默維爾公司的茶葉經紀辦公室舉行。"
  },
  {
    "id": 209,
    "year": "西元1883年",
    "startYear": 1883,
    "era": "c19-late",
    "regions": [
      "us"
    ],
    "text": "美國通過《防止混摻及偽造茶葉進口》法案，意在取締混摻茶葉的進口。"
  },
  {
    "id": 210,
    "year": "西元1883年",
    "startYear": 1883,
    "era": "c19-late",
    "regions": [
      "jp"
    ],
    "text": "日本第二次茶葉競賽會於神戶舉行，參加茶商計2752家。"
  },
  {
    "id": 211,
    "year": "西元1883年",
    "startYear": 1883,
    "era": "c19-late",
    "regions": [
      "jp"
    ],
    "text": "日本中央茶商協會成立。"
  },
  {
    "id": 212,
    "year": "西元1885年",
    "startYear": 1885,
    "era": "c19-late",
    "regions": [
      "jp"
    ],
    "text": "高林謙三獲得兩種茶葉揉捻機的特許專利狀，為日本第一部綠茶加工機器。"
  },
  {
    "id": 213,
    "year": "西元1886年",
    "startYear": 1886,
    "era": "c19-late",
    "regions": [
      "jp",
      "other"
    ],
    "text": "日本中央茶商協會派出橫山孫一郎前往俄羅斯和西伯利亞，調查市場發展性。"
  },
  {
    "id": 214,
    "year": "西元1886年",
    "startYear": 1886,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "H．K．拉塞福發起錫蘭茶葉聯合基金，以用來收集和發送茶葉樣品，募得的茶葉超過6萬7千磅。"
  },
  {
    "id": 215,
    "year": "西元1888年",
    "startYear": 1888,
    "era": "c19-late",
    "regions": [
      "jp"
    ],
    "text": "日本中央茶葉協會調查海外茶葉市場。"
  },
  {
    "id": 216,
    "year": "西元1888年",
    "startYear": 1888,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "錫蘭茶業界發起自動捐集錫蘭茶業基金，以做為宣傳之用。"
  },
  {
    "id": 217,
    "year": "西元1889年",
    "startYear": 1889,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "錫蘭推出提供茶葉免費發放的策略，擴展到南愛爾蘭、俄羅斯、維也納、君士坦丁堡。"
  },
  {
    "id": 218,
    "year": "西元1889年",
    "startYear": 1889,
    "era": "c19-late",
    "regions": [
      "other",
      "uk"
    ],
    "text": "裝飾精美的盒裝錫蘭茶葉，被呈獻給錫蘭的訪客：法夫公爵及公爵夫人，從此開始了委員會向皇室成員和其他著名人士送上錫蘭茶葉禮品的策略。"
  },
  {
    "id": 219,
    "year": "西元1890年左右",
    "startYear": 1890,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "茶葉基金委員會為塔斯馬尼亞、瑞典、德國、加拿大和俄羅斯的商號，提供茶葉和經費。"
  },
  {
    "id": 220,
    "year": "西元1891年",
    "startYear": 1891,
    "era": "c19-late",
    "regions": [
      "uk",
      "other"
    ],
    "text": "錫蘭茶的售價達到每磅25鎊10先令者，造成倫敦競賣市場茶價之新紀錄。"
  },
  {
    "id": 221,
    "year": "西元1891年",
    "startYear": 1891,
    "era": "c19-late",
    "regions": [
      "cn",
      "other"
    ],
    "text": "俄羅斯人在中國的九江大力發展磚茶的加工生產。"
  },
  {
    "id": 222,
    "year": "西元1893年",
    "startYear": 1893,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "錫蘭政府開始徵收出口茶稅，每百磅10錫蘭分。"
  },
  {
    "id": 223,
    "year": "西元1894年",
    "startYear": 1894,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "可倫坡茶商協會成立。"
  },
  {
    "id": 224,
    "year": "西元1894年",
    "startYear": 1894,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "錫蘭茶業基金委員會把活動範圍拓展至澳大利亞、匈牙利、羅馬尼亞、塞爾維亞、英屬哥倫比亞等地。"
  },
  {
    "id": 225,
    "year": "西元1894年",
    "startYear": 1894,
    "era": "c19-late",
    "regions": [
      "uk",
      "other"
    ],
    "text": "倫敦之印度地方茶業協會，與加爾加答之印度茶業協會合併，改名為「印度茶業協會」，會址設於倫敦。"
  },
  {
    "id": 226,
    "year": "西元1894年",
    "startYear": 1894,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "印度茶產業自動認捐茶稅，籌集資金，做為茶葉宣傳之用，以九年為期，至1902年止。"
  },
  {
    "id": 227,
    "year": "西元1894年",
    "startYear": 1894,
    "era": "c19-late",
    "regions": [
      "uk",
      "other"
    ],
    "text": "第一批蘇門答臘茶葉由英國德利與蘭卡特菸草公司從位於德利的林本莊園運往倫敦。"
  },
  {
    "id": 228,
    "year": "西元1894年",
    "startYear": 1894,
    "era": "c19-late",
    "regions": [
      "us",
      "other"
    ],
    "text": "錫蘭茶葉基金委員會由各方代表三十人組成，遂改名為三十人委員會，並派代表赴美國考察錫蘭茶推廣的最佳方法。"
  },
  {
    "id": 229,
    "year": "西元1894年",
    "startYear": 1894,
    "era": "c19-late",
    "regions": [
      "us",
      "other"
    ],
    "text": "威廉．麥肯錫被任為錫蘭駐美茶葉推廣專員。"
  },
  {
    "id": 230,
    "year": "西元1894年",
    "startYear": 1894,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "錫蘭茶出口稅率增為每百磅20錫蘭分。"
  },
  {
    "id": 231,
    "year": "西元1895年",
    "startYear": 1895,
    "era": "c19-late",
    "regions": [
      "cn",
      "jp",
      "tw"
    ],
    "text": "中國將臺灣割讓給日本，日本政府極力推廣臺灣茶葉。"
  },
  {
    "id": 232,
    "year": "西元1895年",
    "startYear": 1895,
    "era": "c19-late",
    "regions": [
      "us",
      "other"
    ],
    "text": "錫蘭駐美茶葉推廣專員威廉．麥肯錫的報告指出，美國人習慣喝綠茶，並建議增加綠茶產量。"
  },
  {
    "id": 233,
    "year": "西元1896年",
    "startYear": 1896,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "錫蘭茶開始在歐洲宣傳，一直持續至1912年止。"
  },
  {
    "id": 234,
    "year": "西元1896年",
    "startYear": 1896,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "錫蘭三十人委員會決議：給予出口綠茶每磅10錫蘭分的獎勵金，以九年為期，至1904年止。"
  },
  {
    "id": 235,
    "year": "西元1896年",
    "startYear": 1896,
    "era": "c19-late",
    "regions": [
      "us",
      "other"
    ],
    "text": "印度和錫蘭茶葉在美國聯合宣傳。"
  },
  {
    "id": 236,
    "year": "西元1897年",
    "startYear": 1897,
    "era": "c19-late",
    "regions": [
      "us"
    ],
    "text": "美國通過第二次茶葉法，禁止攙雜及劣等茶葉進口。"
  },
  {
    "id": 237,
    "year": "西元1897年",
    "startYear": 1897,
    "era": "c19-late",
    "regions": [
      "jp"
    ],
    "text": "日本茶葉的製造工序開始改用機器。"
  },
  {
    "id": 238,
    "year": "西元1897年",
    "startYear": 1897,
    "era": "c19-late",
    "regions": [
      "us"
    ],
    "text": "美國每人的茶葉消費量達到最高峰，為1.56磅。"
  },
  {
    "id": 239,
    "year": "西元1897年",
    "startYear": 1897,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "錫蘭茶推廣委員會駐俄辦事處改組為公司，專營錫蘭茶。"
  },
  {
    "id": 240,
    "year": "西元1897年",
    "startYear": 1897,
    "era": "c19-late",
    "regions": [
      "cn",
      "other"
    ],
    "text": "九江的俄羅斯商磚茶製造廠，開始向錫蘭收買茶葉粉末。"
  },
  {
    "id": 241,
    "year": "西元1898年",
    "startYear": 1898,
    "era": "c19-late",
    "regions": [
      "us"
    ],
    "text": "美國對茶葉開徵每磅10美分的進口關稅當作戰爭稅。"
  },
  {
    "id": 242,
    "year": "西元1898年",
    "startYear": 1898,
    "era": "c19-late",
    "regions": [
      "us",
      "other"
    ],
    "text": "錫蘭茶駐美推廣專員在美國領導推廣綠茶的廣告運動。"
  },
  {
    "id": 243,
    "year": "西元1898年",
    "startYear": 1898,
    "era": "c19-late",
    "regions": [
      "jp"
    ],
    "text": "靜岡富士公司的原崎源作發明了製作綠茶用的省力再焙燒鍋。"
  },
  {
    "id": 244,
    "year": "西元1898年",
    "startYear": 1898,
    "era": "c19-late",
    "regions": [
      "jp",
      "us"
    ],
    "text": "日本茶開始在美國宣傳，一直持續至1906年止。"
  },
  {
    "id": 245,
    "year": "西元1898年",
    "startYear": 1898,
    "era": "c19-late",
    "regions": [
      "jp",
      "other"
    ],
    "text": "日本茶開始在俄羅斯宣傳，僅於1905、1909、1916年曾中斷。"
  },
  {
    "id": 246,
    "year": "西元1898年",
    "startYear": 1898,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "錫蘭茶贈送樣茶的宣傳活動推廣到非洲。"
  },
  {
    "id": 247,
    "year": "西元1898年",
    "startYear": 1898,
    "era": "c19-late",
    "regions": [
      "us"
    ],
    "text": "紐約茶葉協會成立。"
  },
  {
    "id": 248,
    "year": "西元1899年",
    "startYear": 1899,
    "era": "c19-late",
    "regions": [
      "other"
    ],
    "text": "巴黎博覽會開幕，錫蘭茶參加展示。"
  },
  {
    "id": 249,
    "year": "西元1899年",
    "startYear": 1899,
    "era": "c19-late",
    "regions": [
      "jp"
    ],
    "text": "日本開闢清水為通商口岸，茶葉市場中心從橫濱、神戶移至靜岡。"
  },
  {
    "id": 250,
    "year": "西元1900年",
    "startYear": 1900,
    "era": "c20-modern",
    "regions": [
      "cn",
      "other"
    ],
    "text": "印度和錫蘭的茶葉成為中國茶在俄羅斯市場的勁敵。"
  },
  {
    "id": 251,
    "year": "西元1900年",
    "startYear": 1900,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "錫蘭三十人委員會對綠茶出口獎勵，減為每磅7錫蘭分。"
  },
  {
    "id": 252,
    "year": "西元1900年",
    "startYear": 1900,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "J．H．連頓擔任錫蘭茶駐歐洲推廣專員。"
  },
  {
    "id": 253,
    "year": "西元1900年",
    "startYear": 1900,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "法屬印度支那開始輸出茶葉。"
  },
  {
    "id": 254,
    "year": "西元1900年",
    "startYear": 1900,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "受生產過剩影響，印度和錫蘭停止種茶。"
  },
  {
    "id": 255,
    "year": "西元1901年",
    "startYear": 1901,
    "era": "c20-modern",
    "regions": [
      "jp",
      "tw",
      "other"
    ],
    "text": "巴黎博覽會開幕，日本茶和臺灣茶參加展示。"
  },
  {
    "id": 256,
    "year": "西元1901年",
    "startYear": 1901,
    "era": "c20-modern",
    "regions": [
      "us"
    ],
    "text": "《茶與咖啡貿易雜誌》在紐約刊行。"
  },
  {
    "id": 257,
    "year": "西元1901年",
    "startYear": 1901,
    "era": "c20-modern",
    "regions": [
      "us"
    ],
    "text": "茶稅廢止協會在紐約成立。"
  },
  {
    "id": 258,
    "year": "西元1902年",
    "startYear": 1902,
    "era": "c20-modern",
    "regions": [
      "us",
      "other"
    ],
    "text": "為了供應美國的茶葉市場，少數印度茶園繼續製作綠茶。"
  },
  {
    "id": 259,
    "year": "西元1902年",
    "startYear": 1902,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "錫蘭出口茶稅率增加至每百磅徵收三十錫蘭分。"
  },
  {
    "id": 260,
    "year": "西元1902年",
    "startYear": 1902,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "爪哇茂物茶葉研究所成立。"
  },
  {
    "id": 261,
    "year": "西元1903年",
    "startYear": 1903,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "印度當局徵出口茶稅每磅四分之一派薩，以促進世界印度茶的銷售量。"
  },
  {
    "id": 262,
    "year": "西元1903～1904年",
    "startYear": 1903,
    "era": "c20-modern",
    "regions": [
      "us",
      "other"
    ],
    "text": "印度茶開始在美國宣傳，直至1918年三月底止。"
  },
  {
    "id": 263,
    "year": "西元1903年",
    "startYear": 1903,
    "era": "c20-modern",
    "regions": [
      "us"
    ],
    "text": "美國國家茶產業協會在紐約成立。"
  },
  {
    "id": 264,
    "year": "西元1903年",
    "startYear": 1903,
    "era": "c20-modern",
    "regions": [
      "us"
    ],
    "text": "美國通過廢止茶稅。"
  },
  {
    "id": 265,
    "year": "西元1904年",
    "startYear": 1904,
    "era": "c20-modern",
    "regions": [
      "us",
      "jp",
      "other"
    ],
    "text": "聖路易斯展覽會開幕，印度、錫蘭和日本茶均參加展示。"
  },
  {
    "id": 266,
    "year": "西元1904年",
    "startYear": 1904,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "錫蘭研究產製烏龍茶的可能性。"
  },
  {
    "id": 267,
    "year": "西元1904～1905年",
    "startYear": 1904,
    "era": "c20-modern",
    "regions": [
      "us",
      "other"
    ],
    "text": "印度茶開始在美國宣傳。"
  },
  {
    "id": 268,
    "year": "西元1905年",
    "startYear": 1905,
    "era": "c20-modern",
    "regions": [
      "jp",
      "other"
    ],
    "text": "日本茶開始廣告宣傳，贈送茶葉樣本給澳洲。"
  },
  {
    "id": 269,
    "year": "西元1905年",
    "startYear": 1905,
    "era": "c20-modern",
    "regions": [
      "jp",
      "us",
      "other"
    ],
    "text": "日本茶在法國報紙刊登廣告，參加列日及波特蘭博覽會。"
  },
  {
    "id": 270,
    "year": "西元1905年",
    "startYear": 1905,
    "era": "c20-modern",
    "regions": [
      "cn",
      "other"
    ],
    "text": "中國茶葉考察團赴印度和錫蘭，考察茶葉產製工序。"
  },
  {
    "id": 271,
    "year": "西元1905年",
    "startYear": 1905,
    "era": "c20-modern",
    "regions": [
      "uk"
    ],
    "text": "反茶稅聯盟在倫敦成立。"
  },
  {
    "id": 272,
    "year": "西元1905～1906年",
    "startYear": 1905,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "印度茶開始在歐洲宣傳。"
  },
  {
    "id": 273,
    "year": "西元1906年",
    "startYear": 1906,
    "era": "c20-modern",
    "regions": [
      "us"
    ],
    "text": "舊金山大火摧毀了大部分的茶葉公司。"
  },
  {
    "id": 274,
    "year": "西元1906年",
    "startYear": 1906,
    "era": "c20-modern",
    "regions": [
      "us",
      "other"
    ],
    "text": "繼威廉．麥肯錫之後，華特．艾倫．寇特尼擔任錫蘭茶駐美推廣專員。"
  },
  {
    "id": 275,
    "year": "西元1907年",
    "startYear": 1907,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "因1900年生產過剩而停頓的印度和錫蘭種茶事業，在這一年復業。"
  },
  {
    "id": 276,
    "year": "西元1907年",
    "startYear": 1907,
    "era": "c20-modern",
    "regions": [
      "jp",
      "us",
      "other"
    ],
    "text": "日本在美國與加拿大的茶葉宣傳結束。"
  },
  {
    "id": 277,
    "year": "西元1907年",
    "startYear": 1907,
    "era": "c20-modern",
    "regions": [
      "cn",
      "uk"
    ],
    "text": "中國茶葉協會在倫敦成立。"
  },
  {
    "id": 278,
    "year": "西元1908年",
    "startYear": 1908,
    "era": "c20-modern",
    "regions": [
      "us",
      "other"
    ],
    "text": "錫蘭停徵茶稅，駐美推廣專員華特．艾倫．寇特尼隨即辭職。"
  },
  {
    "id": 279,
    "year": "西元1909年",
    "startYear": 1909,
    "era": "c20-modern",
    "regions": [
      "uk"
    ],
    "text": "四十家大不列顛茶葉批發商行展開「優質茶葉宣傳活動」。"
  },
  {
    "id": 280,
    "year": "西元1909～1910年",
    "startYear": 1909,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "爪哇茶葉在澳洲的宣傳，由巴達維亞茶葉專家局的H．蘭姆主持。"
  },
  {
    "id": 281,
    "year": "西元1910年",
    "startYear": 1910,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "蘇門答臘開始大規模種植茶樹。"
  },
  {
    "id": 282,
    "year": "西元1910年",
    "startYear": 1910,
    "era": "c20-modern",
    "regions": [
      "tw"
    ],
    "text": "臺灣政府給予某公司津貼以製造紅茶。"
  },
  {
    "id": 283,
    "year": "西元1911年",
    "startYear": 1911,
    "era": "c20-modern",
    "regions": [
      "us"
    ],
    "text": "美國禁止人工染色茶輸入。"
  },
  {
    "id": 284,
    "year": "西元1911～1912年",
    "startYear": 1911,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "印度茶開始在南美宣傳。"
  },
  {
    "id": 285,
    "year": "西元1912年",
    "startYear": 1912,
    "era": "c20-modern",
    "regions": [
      "us"
    ],
    "text": "紐約茶葉協會改組成立美國茶葉協會。"
  },
  {
    "id": 286,
    "year": "西元1912年",
    "startYear": 1912,
    "era": "c20-modern",
    "regions": [
      "jp",
      "us"
    ],
    "text": "日本茶在美國繼續宣傳。"
  },
  {
    "id": 287,
    "year": "西元1914～1918年",
    "startYear": 1914,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "歐洲戰爭時，德國人購茶遭遇困難。"
  },
  {
    "id": 288,
    "year": "西元1915年",
    "startYear": 1915,
    "era": "c20-modern",
    "regions": [
      "cn",
      "other"
    ],
    "text": "由於俄軍大量採購紅茶，歐洲戰爭給予中國茶極好的復興機會。"
  },
  {
    "id": 289,
    "year": "西元1915～1916年",
    "startYear": 1915,
    "era": "c20-modern",
    "regions": [
      "uk",
      "other"
    ],
    "text": "印度茶開始在英屬印度宣傳。"
  },
  {
    "id": 290,
    "year": "西元1917年",
    "startYear": 1917,
    "era": "c20-modern",
    "regions": [
      "us",
      "other"
    ],
    "text": "巴達維亞茶葉專家局的H．J．艾德華斯訪問美國，期望改善爪哇茶葉在美國的銷售市場。"
  },
  {
    "id": 291,
    "year": "西元1917年",
    "startYear": 1917,
    "era": "c20-modern",
    "regions": [
      "uk"
    ],
    "text": "英國食品部成立，以進行戰時控制和分配食物的措施，並實施茶葉控管。"
  },
  {
    "id": 292,
    "year": "西元1917年",
    "startYear": 1917,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "俄國大革命，茶葉貿易隨而崩潰。"
  },
  {
    "id": 293,
    "year": "西元1918年",
    "startYear": 1918,
    "era": "c20-modern",
    "regions": [
      "cn",
      "other"
    ],
    "text": "漢口的俄商茶廠均停業。"
  },
  {
    "id": 294,
    "year": "西元1918年",
    "startYear": 1918,
    "era": "c20-modern",
    "regions": [
      "tw"
    ],
    "text": "臺灣政府對臺灣茶葉開始採取普遍扶植政策。"
  },
  {
    "id": 295,
    "year": "西元1919年",
    "startYear": 1919,
    "era": "c20-modern",
    "regions": [
      "uk"
    ],
    "text": "英國停止茶葉控管。"
  },
  {
    "id": 296,
    "year": "西元1919年",
    "startYear": 1919,
    "era": "c20-modern",
    "regions": [
      "uk"
    ],
    "text": "英國啟動帝國優惠關稅制度系統，大英帝國境內種植的茶葉每磅可減收2便士的關稅。"
  },
  {
    "id": 297,
    "year": "西元1920年",
    "startYear": 1920,
    "era": "c20-modern",
    "regions": [
      "uk",
      "other"
    ],
    "text": "本世紀第二次茶葉生產過剩所引起的恐慌，使得英屬殖民地的種茶業者約定節制生產。"
  },
  {
    "id": 298,
    "year": "西元1921年",
    "startYear": 1921,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "印度和錫蘭的種茶業採精細摘茶法，以降低產量。"
  },
  {
    "id": 299,
    "year": "西元1921年",
    "startYear": 1921,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "印度茶稅稅率由每磅四分之一派薩增加至每百磅4安那。"
  },
  {
    "id": 300,
    "year": "西元1922年",
    "startYear": 1922,
    "era": "c20-modern",
    "regions": [
      "us",
      "tw"
    ],
    "text": "臺灣政府開始為臺灣茶在美國做報紙宣傳運動。"
  },
  {
    "id": 301,
    "year": "西元1922年",
    "startYear": 1922,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "印度和錫蘭繼續限制茶葉生產。"
  },
  {
    "id": 302,
    "year": "西元1922～1923年",
    "startYear": 1922,
    "era": "c20-modern",
    "regions": [
      "us",
      "other"
    ],
    "text": "爪哇茶在美國開始商業性宣傳。"
  },
  {
    "id": 303,
    "year": "西元1922～1923年",
    "startYear": 1922,
    "era": "c20-modern",
    "regions": [
      "us",
      "other"
    ],
    "text": "印度茶繼續在歐美國家宣傳。"
  },
  {
    "id": 304,
    "year": "西元1923年",
    "startYear": 1923,
    "era": "c20-modern",
    "regions": [
      "tw"
    ],
    "text": "臺灣政府設茶葉檢驗所。"
  },
  {
    "id": 305,
    "year": "西元1923年",
    "startYear": 1923,
    "era": "c20-modern",
    "regions": [
      "jp"
    ],
    "text": "日本地震摧毀了東京橫濱所儲存的茶葉約300萬磅。"
  },
  {
    "id": 306,
    "year": "西元1923年",
    "startYear": 1923,
    "era": "c20-modern",
    "regions": [
      "us",
      "other"
    ],
    "text": "印度茶葉稅捐委員會的哈羅德．W．紐比到美國，尋求推廣印度茶銷往美國的可能性。"
  },
  {
    "id": 307,
    "year": "西元1923年",
    "startYear": 1923,
    "era": "c20-modern",
    "regions": [
      "us",
      "other"
    ],
    "text": "印度茶葉稅捐委員會決議每年撥20萬美元，提供印度茶在美國的宣傳費用，並交由查爾斯．海厄姆負責。"
  },
  {
    "id": 308,
    "year": "西元1923年",
    "startYear": 1923,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "印度茶出口稅率增加至每百磅6安那。"
  },
  {
    "id": 309,
    "year": "西元1924年",
    "startYear": 1924,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "爪哇茶業會議在萬丹開幕。"
  },
  {
    "id": 310,
    "year": "西元1924年",
    "startYear": 1924,
    "era": "c20-modern",
    "regions": [
      "jp"
    ],
    "text": "日本化學家宣稱，在日本綠茶內發現維生素C。"
  },
  {
    "id": 311,
    "year": "西元1925年",
    "startYear": 1925,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "蘇聯將茶葉收購設為政府專利事業，在各茶市大規模收購茶葉。"
  },
  {
    "id": 312,
    "year": "西元1925年",
    "startYear": 1925,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "錫蘭茶葉研究所成立，政府為其徵收出口茶稅每百磅10分來貼補。"
  },
  {
    "id": 313,
    "year": "西元1926年",
    "startYear": 1926,
    "era": "c20-modern",
    "regions": [
      "tw"
    ],
    "text": "臺灣紅茶產量增加，每年約達40萬磅。"
  },
  {
    "id": 314,
    "year": "西元1926年",
    "startYear": 1926,
    "era": "c20-modern",
    "regions": [
      "jp",
      "us"
    ],
    "text": "日本中央茶業會在美國展開五年的宣傳運動。"
  },
  {
    "id": 315,
    "year": "西元1927年",
    "startYear": 1927,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "印度茶停止在法國宣傳運動。"
  },
  {
    "id": 316,
    "year": "西元1927年",
    "startYear": 1927,
    "era": "c20-modern",
    "regions": [
      "us",
      "other"
    ],
    "text": "李奧波德．貝林擔任印度茶駐美專員。"
  },
  {
    "id": 317,
    "year": "西元1927年",
    "startYear": 1927,
    "era": "c20-modern",
    "regions": [
      "us"
    ],
    "text": "美國廢止了具有二百六十九年悠久歷史的茶稅。"
  },
  {
    "id": 318,
    "year": "西元1930年",
    "startYear": 1930,
    "era": "c20-modern",
    "regions": [
      "uk",
      "other"
    ],
    "text": "英國和荷蘭的種茶業者互相節制生產，年產量因此減少4100萬磅。"
  },
  {
    "id": 319,
    "year": "西元1931年",
    "startYear": 1931,
    "era": "c20-modern",
    "regions": [
      "cn"
    ],
    "text": "中國將茶葉檢驗機關設於上海、漢口。"
  },
  {
    "id": 320,
    "year": "西元1931年",
    "startYear": 1931,
    "era": "c20-modern",
    "regions": [
      "uk",
      "other"
    ],
    "text": "英國和荷蘭的種茶業者廢止限制茶葉產量的協定。"
  },
  {
    "id": 321,
    "year": "西元1931年",
    "startYear": 1931,
    "era": "c20-modern",
    "regions": [
      "uk"
    ],
    "text": "英國發動的購買英茶運動，在歷時二年後停止。"
  },
  {
    "id": 322,
    "year": "西元1932年",
    "startYear": 1932,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "錫蘭國務院通過議決案：設立錫蘭茶宣傳委員會，進行錫蘭茶對內對外宣傳，並規定茶葉出口稅每磅不得超過1分。"
  },
  {
    "id": 323,
    "year": "西元1932年",
    "startYear": 1932,
    "era": "c20-modern",
    "regions": [
      "uk"
    ],
    "text": "四月起英國恢復徵收茶稅，外國茶每磅課4便士，帝國茶則每磅課2便士。"
  },
  {
    "id": 324,
    "year": "西元1932年",
    "startYear": 1932,
    "era": "c20-modern",
    "regions": [
      "us",
      "jp"
    ],
    "text": "芝加哥世界博覽會開幕，日本展示茶葉及新出樣茶。"
  },
  {
    "id": 325,
    "year": "西元1932年",
    "startYear": 1932,
    "era": "c20-modern",
    "regions": [
      "uk"
    ],
    "text": "英國帝國茶葉運動重新組織命名為「帝國茶產者」（Empire Tea Growers）。"
  },
  {
    "id": 326,
    "year": "西元1932年",
    "startYear": 1932,
    "era": "c20-modern",
    "regions": [
      "us",
      "other"
    ],
    "text": "印度、錫蘭、爪哇的茶產業界代表，組織調查團赴美國，期望增加茶葉銷量。"
  },
  {
    "id": 327,
    "year": "西元1936年",
    "startYear": 1936,
    "era": "c20-modern",
    "regions": [
      "uk",
      "other"
    ],
    "text": "南印度名貴的「橙黃白毫」，在倫敦以每磅36鎊13先令4便士之驚人高價售出，創下了倫敦公開拍賣市場的全新紀錄。"
  },
  {
    "id": 328,
    "year": "西元1937年",
    "startYear": 1937,
    "era": "c20-modern",
    "regions": [
      "tw"
    ],
    "text": "臺灣開闢高山茶園，謀提高茶葉品質。"
  },
  {
    "id": 329,
    "year": "西元1937年",
    "startYear": 1937,
    "era": "c20-modern",
    "regions": [
      "uk"
    ],
    "text": "英國提高茶稅，外國茶進口每磅課6便士，帝國茶進口每磅課4便士。"
  },
  {
    "id": 330,
    "year": "西元1966～1976年",
    "startYear": 1966,
    "era": "c20-modern",
    "regions": [
      "cn"
    ],
    "text": "中國文化大革命，大規模鎮壓茶產業。"
  },
  {
    "id": 331,
    "year": "西元1975年",
    "startYear": 1975,
    "era": "c20-modern",
    "regions": [
      "tw"
    ],
    "text": "臺灣光復後第一次舉辦茶葉比賽。"
  },
  {
    "id": 332,
    "year": "西元1975年",
    "startYear": 1975,
    "era": "c20-modern",
    "regions": [
      "tw"
    ],
    "text": "臺灣最早的高山茶開始種植。"
  },
  {
    "id": 333,
    "year": "西元1981年",
    "startYear": 1981,
    "era": "c20-modern",
    "regions": [
      "jp"
    ],
    "text": "日本罐裝茶誕生。"
  },
  {
    "id": 334,
    "year": "西元1982年",
    "startYear": 1982,
    "era": "c20-modern",
    "regions": [
      "tw"
    ],
    "text": "臺灣製茶管理規則廢除，茶農開始可以自產、自製、自銷，進而造就臺灣烏龍茶的生產技術突飛猛進。"
  },
  {
    "id": 335,
    "year": "西元1990年",
    "startYear": 1990,
    "era": "c20-modern",
    "regions": [
      "other"
    ],
    "text": "PET瓶裝（寶特瓶）茶開始上市。"
  },
  {
    "id": 336,
    "year": "西元2002年",
    "startYear": 2002,
    "era": "c20-modern",
    "regions": [
      "tw"
    ],
    "text": "臺灣加入WTO後，正式進入精品茶的時代。"
  }
];
