// IG投稿キットの中身（お店ごとに、このファイルと img フォルダの写真を差し替えます）
window.IG_POST = {
  id: "balloon-omotesando",
  updated: "12/20 15:15",            // 写真を更新した日時
  note: "表紙の点と最後のチャート画像は、入力した数値から自動で作られます",
  shop: "BALLOON Smile CREPE",
  area: "東京・表参道",
  areaEn: "OMOTESANDO",
  // 表紙の小さいチャートの位置（点は入力した数値から自動で打つ）
  cover: { index: 0, x0: 78, y1: 302, S: 190 },
  photos: [
    ["01_cover.jpg", "表紙"],
    ["02_latte.jpg", "キャラメルクラウドラテ"],
    ["03_crepe.jpg", "キャラメルバナナクリーム"],
    ["04_interior.jpg", "店内"],
    ["05_seats.jpg", "カウンター席"],
    ["06_exterior.jpg", "外観"]
  ],
  // 自分で同じ店名の下書きを作っていれば、そちらに写真がつながります（その場合この form は使いません）
  form: {
    shop: "BALLOON Smile CREPE",
    kana: "ばるーんすまいるくれーぷ",
    area: "東京・表参道",
    address: "東京都港区南青山５丁目８−３ equboビル 1F",
    map: "https://maps.app.goo.gl/ekgLjuNgoTh28max6",
    account: "@balloonsmilecrepe_omotesando",
    items: [
      { type: "sweets", kind: "クレープ", name: "キャラメルバナナクリーム(クレープ)", price: "800", sdir: "sweet", sval: "4.0", caramel: "8.2", note: "", short: "" },
      { type: "drink", kind: "ラテ", name: "キャラメルクラウドラテ(HOT)", price: "700", sdir: "sweet", sval: "2.9", caramel: "7.7", note: "", short: "" }
    ]
  },
  checks: [
    ["写真を番号順に選んだ", "01 が表紙、最後が味わいチャート"],
    ["キャプションを貼り付けた", ""],
    ["位置情報を付けた", "「BALLOON Smile CREPE」などで検索"],
    ["お店のアカウントをタグ付けした", "@balloonsmilecrepe_omotesando を1枚目に"],
    ["宣伝する前に全部見直した", "宣伝した投稿はあとから編集できない"],
    ["投稿のリンクを Claude に送った", "サイトにお店を追加してもらう"],
    ["ストーリーに載せて、ハイライトに入れた", "ハイライト「表参道」"]
  ]
};
