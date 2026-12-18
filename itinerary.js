// 你的旅行。trip.html 每 1.5 秒讀一次這個檔案，存檔後頁面會自己更新。
// 格式寫在 README.md。「window.ITINERARY =」後面必須是一個 JSON 物件（鍵名加雙引號、最後一項後面不加逗號）。
// 行程照「2027過年名古屋.docx」排。訂位代號、預約番號和電話沒有放進來。
// 經緯度是估的近似值。門票和車資是大人一人份；住宿和租車是總額。
window.ITINERARY = {
  "title": "2027 過年名古屋",
  "country": "JP",
  "length_days": 5,
  "rates_to_twd": { "JPY": 0.2045, "KRW": 0.0249, "TWD": 1 },
  "rates_date": "2026-12-15",
  "days": [
    {
      "day": 1,
      "base": "名古屋",
      "theme": "抵達名古屋",
      "intro": "下午出發，晚上到榮吃鰻魚飯、逛唐吉訶德，看夜裡的 MIRAI TOWER。",
      "stay": { "name": "伏見附近的飯店", "lat": 35.1709, "lng": 136.9086, "cost": 44398, "currency": "JPY" },
      "items": [
        { "start": "11:30", "end": "12:25", "kind": "transit", "name": "桃園機場捷運 → 桃園機場第一航廈", "lat": 25.0810, "lng": 121.2370, "cost": 150, "currency": "TWD", "walk_km": 0.5, "note": "中餐先在家裡吃。起飛前 2.5 小時到機場；台灣和日本都是第一航廈。" },
        { "start": "13:00", "end": "19:00", "kind": "transit", "name": "飛機：桃園機場 → 中部國際機場", "lat": 34.8584, "lng": 136.8054, "cost": 0, "currency": "TWD", "walk_km": 0.8, "wikivoyage": "Nagoya", "note": "時間只寫大概。機票金額沒算進預算。機場旁的 Flight of Dreams 是回程那天的備案。" },
        { "start": "19:30", "end": "20:00", "kind": "transit", "name": "名鐵 μ-SKY：中部國際機場 → 金山站", "lat": 35.1430, "lng": 136.9007, "cost": 1230, "currency": "JPY", "walk_km": 0.5, "note": "特急、急行、準急 870 円。可以順便買市區的乘車券。" },
        { "start": "20:10", "end": "20:30", "kind": "transit", "name": "地下鐵名城線：金山站 → 榮站", "lat": 35.1709, "lng": 136.9086, "cost": 240, "currency": "JPY", "walk_km": 0.8, "note": "榮站走路約 8 分鐘到飯店，先放行李。" },
        { "start": "21:00", "end": "22:00", "kind": "food", "name": "炭焼 うな富士 栄HAERA店", "map_query": "炭焼 うな富士 HAERA店", "lat": 35.1679, "lng": 136.9058, "cost": 5640, "currency": "JPY", "walk_km": 0.6, "wikivoyage": "Nagoya", "note": "11:00–23:00。上うな重、上うなぎ丼 5640 円。" },
        { "start": "22:10", "end": "23:00", "kind": "shop", "name": "唐吉訶德 榮本店＋夜晚的 Mirai Tower、綠洲21", "website": "https://www.donki.com/", "map_query": "ドン・キホーテ 栄本店", "lat": 35.1675, "lng": 136.9095, "cost": 0, "currency": "JPY", "walk_km": 1.5, "note": "唐吉訶德 24 小時營業。飯店附近還有伏見地下街（昭和風），以及スギ薬局 伏見店（7:30–22:00，一樓超市、二樓 CanDo）。" }
      ]
    },
    {
      "day": 2,
      "base": "名古屋",
      "theme": "豐田與科學館",
      "intro": "搭 Me～guru 觀光巴士，上午看機器怎麼動，下午看星空。",
      "stay": { "name": "伏見附近的飯店", "lat": 35.1709, "lng": 136.9086, "cost": 44398, "currency": "JPY" },
      "items": [
        { "start": "09:00", "end": "09:25", "kind": "transit", "name": "Me～guru 觀光巴士：榮 → 豐田產業技術紀念館", "lat": 35.1828, "lng": 136.8773, "cost": 500, "currency": "JPY", "walk_km": 0.5, "note": "Me～guru 觀光巴士 1 日券：成人 500 円、兒童 250 円，榮地鐵站可以買；門票和餐廳都有優惠。週一停駛。" },
        { "start": "09:30", "end": "12:00", "kind": "sight", "name": "豐田產業技術紀念館", "website": "https://www.tcmit.org/", "map_query": "トヨタ産業技術記念館", "lat": 35.1828, "lng": 136.8773, "cost": 800, "currency": "JPY", "walk_km": 2.0, "wikivoyage": "Nagoya", "note": "大人 1000 円、65 歲 600 円、兒童 200 円；出示觀光 pass 門票 8 折、餐廳 9 折。科技樂園要先抽整理券。汽車館可以做迷你汽車吊飾。表演：環狀織布機 9:55、11:25；蒸汽機 11:00；機器人拉小提琴 11:10（下午還有好幾場）。" },
        { "start": "12:30", "end": "13:30", "kind": "food", "name": "みそかつ矢場とん 名古屋観光ホテル店", "website": "https://www.yabaton.com/", "map_query": "矢場とん 名古屋観光ホテル店", "lat": 35.1677, "lng": 136.8973, "cost": 1800, "currency": "JPY", "walk_km": 0.5, "note": "11:00–22:00。用 Me～guru 1 日券有優惠、送紀念品（要確認有沒有限定店家）。其他分店：矢場丼 榮CentRise店（11:00–22:30）、熱田蓬萊軒 松坂屋店（11:00–20:30）。" },
        { "start": "14:00", "end": "17:00", "kind": "sight", "name": "名古屋市科學館", "website": "https://www.ncsm.city.nagoya.jp/", "map_query": "名古屋市科学館", "lat": 35.1652, "lng": 136.8993, "cost": 900, "currency": "JPY", "walk_km": 1.5, "wikivoyage": "Nagoya", "note": "展覽館＋天文館大人 1000 円，只看展覽館 500 円，兒童免費；觀光 pass 門票 9 折。極地體驗要抽整理券（9:30、12:30、15:00）。附近還有名古屋電力科學館、三菱 UFJ 貨幣浮世繪博物館，都免費。" },
        { "start": "18:00", "end": "19:00", "kind": "food", "name": "山本屋總本家（味噌烏龍麵）", "website": "https://yamamotoya.co.jp/", "map_query": "山本屋総本家 本家", "lat": 35.1665, "lng": 136.9060, "cost": 1800, "currency": "JPY", "walk_km": 0.8, "note": "用 Me～guru 1 日券送飲料。其他有優惠的店：鳥銀總店（交趾雞）送飲料、若鯱家（咖哩烏龍麵）送溫泉蛋、熱田蓬萊軒送冰淇淋。" }
      ]
    },
    {
      "day": 3,
      "base": "名古屋",
      "theme": "熱田神宮與東山",
      "intro": "早上參拜熱田神宮，中午吃鰻魚飯三吃，下午去動植物園。",
      "stay": { "name": "伏見附近的飯店", "lat": 35.1709, "lng": 136.9086, "cost": 44398, "currency": "JPY" },
      "items": [
        { "start": "08:40", "end": "09:00", "kind": "transit", "name": "地下鐵名城線：榮站 → 伝馬町站", "lat": 35.1250, "lng": 136.9130, "cost": 620, "currency": "JPY", "walk_km": 0.5, "note": "週末假日的地下鐵巴士一日券 620 円。" },
        { "start": "09:10", "end": "11:00", "kind": "sight", "name": "熱田神宮（上知我麻神社）", "website": "https://www.atsutajingu.or.jp/", "map_query": "熱田神宮", "lat": 35.1279, "lng": 136.9086, "cost": 0, "currency": "JPY", "walk_km": 2.0, "wikivoyage": "Nagoya", "note": "上知我麻神社求生意興隆、考試學問。" },
        { "start": "11:15", "end": "12:30", "kind": "food", "name": "あつた蓬莱軒 神宮店（鰻魚飯三吃）", "website": "https://www.houraiken.com/", "map_query": "あつた蓬莱軒 神宮店", "lat": 35.1263, "lng": 136.9097, "cost": 3900, "currency": "JPY", "walk_km": 0.5, "note": "11:30–14:30、16:30–20:30，每週二休，每月第 2、4 個週一休；排隊很久，早點去。本店（11:30–14:00，週三休）保有日式庭園裝潢。備案：鰻魚餐廳 旅行的大象 熱田神宮店（11:00–16:00）、熱田うなぎ 天（11:00–17:30）。時間夠的話可以去大須觀音、萬松寺通吃小吃（おにまる炸蝦飯糰、弁才天水果大福、konparu 炸蝦三明治）。" },
        { "start": "13:00", "end": "13:40", "kind": "transit", "name": "地下鐵：伝馬町站 → 東山公園站（H17）", "lat": 35.1590, "lng": 136.9740, "cost": 0, "currency": "JPY", "walk_km": 0.5, "note": "用一日券。市區過去約 20 分鐘。" },
        { "start": "13:45", "end": "17:00", "kind": "sight", "name": "東山動植物園＋東山天空塔", "website": "https://www.higashiyama.city.nagoya.jp/", "map_query": "東山動植物園", "lat": 35.1567, "lng": 136.9764, "cost": 500, "currency": "JPY", "walk_km": 3.5, "wikivoyage": "Nagoya", "note": "9:00–17:00，成人 500 円，國中以下免費。餵食時間多在 13:00、13:30；16:00 是海獅和獅子。" },
        { "start": "18:00", "end": "19:00", "kind": "food", "name": "鳥銀總店（交趾雞）", "map_query": "鳥銀 総本店 名古屋", "lat": 35.1672, "lng": 136.9070, "cost": 3000, "currency": "JPY", "walk_km": 0.8, "note": "晚餐回市區吃。也可以選若鯱家（咖哩烏龍麵）。" }
      ]
    },
    {
      "day": 4,
      "base": "名古屋",
      "theme": "吉卜力公園",
      "intro": "開車到長久手，早上魔女之谷，下午吉卜力大倉庫。",
      "stay": { "name": "伏見附近的飯店", "lat": 35.1709, "lng": 136.9086, "cost": 44396, "currency": "JPY" },
      "items": [
        { "start": "09:00", "end": "09:50", "kind": "transit", "name": "租車：榮 → 吉卜力公園（開車約 40 分鐘）", "lat": 35.1716, "lng": 137.0899, "cost": 6968, "currency": "JPY", "walk_km": 0.5, "note": "租車點在栄 3 丁目，飯店走過去約 6 分鐘，最早 9:00 開。租金 6468 円＋吉卜力公園停車費（平日 500 円、週末 1000 円）。導航設定西口停車場。不開車的話：東山線到藤丘站（約 30 分鐘、約 270 円），再轉 Linimo 磁浮列車 13 分鐘（大人 400 円）。" },
        { "start": "10:00", "end": "11:20", "kind": "sight", "name": "吉卜力公園 魔女之谷", "website": "https://ghibli-park.jp/", "map_query": "ジブリパーク 魔女の谷", "lat": 35.1745, "lng": 137.0874, "cost": 0, "currency": "JPY", "walk_km": 1.5, "wikivoyage": "Nagoya", "note": "建議早上去魔女之谷。10:30 可以加購建築入內券（霍爾城堡 1000 円、魔女家 400 円）。園區內有免費接駁車。" },
        { "start": "11:30", "end": "12:10", "kind": "food", "name": "吉卜力公園午餐（摩斯漢堡或魔女之谷的牧羊人派）", "website": "https://ghibli-park.jp/", "map_query": "ジブリパーク", "lat": 35.1730, "lng": 137.0890, "cost": 1500, "currency": "JPY", "walk_km": 0.3, "note": "大倉庫的咖啡廳也有三明治和披薩。" },
        { "start": "12:15", "end": "15:30", "kind": "sight", "name": "吉卜力公園 吉卜力大倉庫", "website": "https://ghibli-park.jp/", "map_query": "ジブリパーク ジブリの大倉庫", "lat": 35.1726, "lng": 137.0935, "cost": 3300, "currency": "JPY", "walk_km": 2.0, "wikivoyage": "Nagoya", "note": "已預約 12:00 入場的電子票，要在 1 小時內進場。大散步券 Standard 平日 3300 円，兒童半價。購票要填 Terms of Use（飯店地址、護照號碼、國家）。" },
        { "start": "16:00", "end": "18:00", "kind": "shop", "name": "AEON MALL 長久手（購物＋晚餐）", "website": "https://nagakute.aeonmall.jp/", "map_query": "イオンモール長久手", "lat": 35.1690, "lng": 137.0510, "cost": 3000, "currency": "JPY", "walk_km": 1.5, "note": "回程順路。吃完開回市區還車。" }
      ]
    },
    {
      "day": 5,
      "base": "名古屋 → 台灣",
      "theme": "榮町散步，回家",
      "intro": "綠洲21、MIRAI TOWER、買足球鞋、吃水果千層，傍晚往機場。",
      "items": [
        { "start": "10:00", "end": "11:30", "kind": "sight", "name": "綠洲21＋中部電力 MIRAI TOWER", "website": "https://www.sakaepark.co.jp/", "map_query": "オアシス21 名古屋", "lat": 35.1712, "lng": 136.9098, "cost": 1300, "currency": "JPY", "walk_km": 1.5, "wikivoyage": "Nagoya", "note": "綠洲21 屋頂步道 10:00–21:00，地下一樓有商場（哈利波特商店、大創、藥妝店），冬季有豐田合成滑冰場。MIRAI TOWER 10:00–21:00，觀景台成人 1300 円、兒童 800 円，3 樓有紀念品店。" },
        { "start": "11:40", "end": "12:40", "kind": "food", "name": "德兵衛迴轉壽司", "map_query": "徳兵衛 寿司 栄 名古屋", "lat": 35.1710, "lng": 136.9105, "cost": 2500, "currency": "JPY", "walk_km": 0.3, "note": "10:45–22:00。備案：銀座おのでら迴轉壽司（11:00–14:30）、うなぎ和食しら河（11:30–14:30）。" },
        { "start": "13:00", "end": "15:00", "kind": "shop", "name": "Alpen NAGOYA（買足球鞋）", "map_query": "Alpen NAGOYA", "lat": 35.1680, "lng": 136.9045, "cost": 0, "currency": "JPY", "walk_km": 1.0, "note": "10:00–21:00，日本最大的運動用品專門店，有 95 折優惠券又免稅。附近還有 HAERA 商場、榮地下街、中央公園地下街、森之地下街。" },
        { "start": "15:15", "end": "16:15", "kind": "food", "name": "HARBS 榮本店（水果千層）", "website": "https://www.harbs.co.jp/", "map_query": "HARBS 栄本店", "lat": 35.1695, "lng": 136.9075, "cost": 1200, "currency": "JPY", "walk_km": 0.5, "note": "11:00–21:00，在 MIRAI TOWER 旁邊。吃完回飯店拿行李。" },
        { "start": "17:00", "end": "17:15", "kind": "transit", "name": "地下鐵名城線：榮站 → 金山站", "lat": 35.1430, "lng": 136.9007, "cost": 240, "currency": "JPY", "walk_km": 0.8, "note": "市區到機場大約 1 小時，17:00 要離開市區。" },
        { "start": "17:25", "end": "17:55", "kind": "transit", "name": "名鐵 μ-SKY：金山站 → 中部國際機場", "lat": 34.8584, "lng": 136.8054, "cost": 1230, "currency": "JPY", "walk_km": 0.5, "note": "機場 4F 有まるや本店（鰻魚飯 2980 円），可以買蝦仙貝、小雞蛋糕。想早點到的話，可以去 Flight of Dreams（10:00–17:00，免費）。" },
        { "start": "19:00", "end": "23:00", "kind": "transit", "name": "飛機：中部國際機場 → 桃園機場", "lat": 25.0797, "lng": 121.2342, "cost": 0, "currency": "TWD", "walk_km": 0.5, "note": "時間只寫大概，兩邊都是第一航廈。機票金額沒算進預算。" }
      ]
    }
  ]
};
