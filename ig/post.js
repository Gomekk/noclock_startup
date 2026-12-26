// IG投稿キットの中身（お店ごとに、このファイルと img フォルダの写真を差し替えます）
window.IG_POST = {
  id: "cafe-caramel-kitakamakura",
  updated: "12/26 20:15",            // 写真を更新した日時
  note: "表紙の点と最後のチャート画像は、入力した数値から自動で作られます",
  shop: "かふぇ きゃらめる",
  area: "神奈川・鎌倉",
  areaEn: "KAMAKURA",
  // 表紙の小さいチャートの位置（点は入力した数値から自動で打つ）
  cover: { index: 0, x0: 78, y1: 302, S: 190 },
  photos: [
    ["01_cover.jpg", "表紙"],
    ["02_banana_top.jpg", "生クリームキャラメルバナナ（真上から）"],
    ["03_plain_cut.jpg", "プレーン［キャラメリゼ］"],
    ["04_banana.jpg", "生クリームキャラメルバナナ"],
    ["05_plain.jpg", "プレーン［キャラメリゼ］アップ"],
    ["06_counter.jpg", "カウンター"],
    ["07_interior.jpg", "店内"],
    ["08_exterior.jpg", "外観"]
  ],
  // 自分で同じ店名の下書きを作っていれば、そちらに写真がつながります（その場合この form は使いません）
  form: {
    shop: "かふぇ きゃらめる",
    kana: "かふぇ きゃらめる",
    area: "神奈川・鎌倉",
    address: "神奈川県鎌倉市山ノ内１１６ フォレスト北鎌倉 102",
    map: "https://maps.app.goo.gl/5yXprqPPg4KKjeGm7",
    account: "@cafecaramel_kitakama",
    items: [
      { type: "sweets", kind: "ワッフル", name: "プレーン [キャラメリゼ]", price: "700", sdir: "sweet", sval: "0.9", caramel: "0.3", note: "", short: "" },
      { type: "sweets", kind: "ワッフル", name: "生クリームキャラメルバナナ", price: "1300", sdir: "sweet", sval: "1.1", caramel: "0.2", note: "", short: "" }
    ]
  },
  checks: [
    ["写真を番号順に選んだ", "01 が表紙、最後が味わいチャート"],
    ["キャプションを貼り付けた", ""],
    ["位置情報を付けた", "「かふぇ きゃらめる」などで検索"],
    ["お店のアカウントをタグ付けした", "@cafecaramel_kitakama を1枚目に"],
    ["宣伝する前に全部見直した", "宣伝した投稿はあとから編集できない"],
    ["投稿のリンクを Claude に送った", "サイトにお店を追加してもらう"],
    ["ストーリーに載せて、ハイライトに入れた", "ハイライト「神奈川」"]
  ]
};
