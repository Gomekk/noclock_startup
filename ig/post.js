// IG投稿キットの中身（お店ごとに、このファイルと img フォルダの写真を差し替えます）
window.IG_POST = {
  id: "csg-aoyama",
  updated: "12/18 16:10（04を差し替え）",            // 写真を更新した日時
  note: "表紙の点と最後のチャート画像は、入力した数値から自動で作られます",
  shop: "CSG BLUE CAFE AOYAMA",
  area: "東京・表参道",
  areaEn: "OMOTESANDO",
  // 表紙の小さいチャートの位置（点は入力した数値から自動で打つ）
  cover: { index: 0, x0: 78, y1: 302, S: 190 },
  photos: [
    ["01_cover.jpg", "表紙"],
    ["02_gelato.jpg", "焦がしキャラメルのジェラート"],
    ["03_shop.jpg", "店内（服のショップ）"],
    ["04_interior.jpg", "店内"],
    ["05_entrance.jpg", "入口"]
  ],
  // 自分で同じ店名の下書きを作っていれば、そちらに写真がつながります（その場合この form は使いません）
  form: {
    shop: "CSG BLUE CAFE AOYAMA",
    kana: "しーえすじー ぶるー かふぇ あおやま",
    area: "東京・表参道",
    address: "東京都港区南青山５丁目１２−２７ WISE512",
    map: "https://maps.app.goo.gl/FVfi1qpczTmwVxQG7",
    account: "@csgbluecafe_aoyama",
    items: [
      { type: "sweets", kind: "アイス", name: "焦がしキャラメルのジェラート", price: "605", sdir: "bitter", sval: "3.6", caramel: "8.8", note: "甘さの中に、ほろ苦さも感じる奥深い１品", short: "" }
    ]
  },
  checks: [
    ["写真を番号順に選んだ", "01 が表紙、最後が味わいチャート"],
    ["キャプションを貼り付けた", ""],
    ["位置情報を付けた", "「CSG BLUE CAFE」などで検索"],
    ["お店のアカウントをタグ付けした", "@csgbluecafe_aoyama を1枚目に"],
    ["宣伝する前に全部見直した", "宣伝した投稿はあとから編集できない"],
    ["投稿のリンクを Claude に送った", "サイトにお店を追加してもらう"],
    ["ストーリーに載せて、ハイライトに入れた", "ハイライト「表参道」"]
  ]
};
