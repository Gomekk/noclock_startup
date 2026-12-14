// IG投稿キットの中身（お店ごとに、このファイルと img フォルダの写真を差し替えます）
window.IG_POST = {
  id: "gcha-shibuya",
  updated: "12/14 14:36",            // 写真を更新した日時（ページに表示されます）
  note: "表紙の点と最後のチャート画像は、入力した数値から自動で作られます",
  shop: "G-CHA & Ba-CHA",
  area: "東京・渋谷",
  areaEn: "SHIBUYA",
  // 表紙の小さいチャートの位置（点は入力した数値から自動で打つ）
  cover: { index: 0, x0: 78, y1: 302, S: 190 },
  photos: [
    ["01_cover.jpg", "表紙"],
    ["02_caramel.jpg", "キャラメル（赤）"],
    ["03_matcha.jpg", "キャラメル（緑）"],
    ["04_carrier.jpg", "テイクアウト"],
    ["05_neon.jpg", "健康ネオン"],
    ["06_shoji.jpg", "店内"],
    ["07_graffiti.jpg", "店内"],
    ["08_scroll.jpg", "店内"],
    ["09_exterior.jpg", "外観"]
  ],
  // キャプションの元になる情報（ページ上で入力・編集できます）
  form: {
    shop: "G-CHA & Ba-CHA",
    kana: "",
    area: "東京・渋谷",
    address: "",
    map: "",
    account: "",
    items: [
      { type: "drink", kind: "", name: "", price: "", sdir: "sweet", sval: "", caramel: "", note: "", short: "" },
      { type: "drink", kind: "", name: "", price: "", sdir: "sweet", sval: "", caramel: "", note: "", short: "" }
    ]
  },
  checks: [
    ["写真を番号順に選んだ", "01 が表紙"],
    ["キャプションを貼り付けた", ""],
    ["位置情報を付けた", "「G-CHA」などで検索"],
    ["お店のアカウントをタグ付けした", "アカウントがあれば1枚目に"],
    ["宣伝する前に全部見直した", "宣伝した投稿はあとから編集できない"],
    ["投稿のリンクを Claude に送った", "サイトの更新ファイルをもらう"],
    ["ストーリーに載せて、ハイライトに入れた", "ハイライト「渋谷」（なければ作る）"]
  ]
};
