// IG投稿キットの中身（お店ごとに、このファイルと img フォルダの写真を差し替えます）
window.IG_POST = {
  id: "crossing-shinjuku",
  updated: "12/24 19:40",            // 写真を更新した日時
  note: "表紙の点と最後のチャート画像は、入力した数値から自動で作られます",
  shop: "Shinjuku CROSSING cafe&dining",
  area: "東京・新宿",
  areaEn: "SHINJUKU",
  // 表紙の小さいチャートの位置（点は入力した数値から自動で打つ）
  cover: { index: 0, x0: 78, y1: 302, S: 190 },
  photos: [
    ["01_cover.jpg", "表紙"],
    ["02_latte_top.jpg", "キャラメルラテ（真上から）"],
    ["03_interior.jpg", "店内"],
    ["04_interior2.jpg", "店内"],
    ["05_exterior.jpg", "外観"]
  ],
  // 自分で同じ店名の下書きを作っていれば、そちらに写真がつながります（その場合この form は使いません）
  form: {
    shop: "Shinjuku CROSSING cafe&dining",
    kana: "しんじゅく くろっしんぐ かふぇあんどだいにんぐ",
    area: "東京・新宿",
    address: "東京都渋谷区千駄ケ谷５丁目３３−８ South Gate 新宿 1階",
    map: "https://maps.app.goo.gl/erPNPoGLHhebzJqcA",
    account: "@_crossing___",
    items: [
      { type: "drink", kind: "ラテ", name: "キャラメルラテ(HOT･深煎り)", price: "580", sdir: "bitter", sval: "2.1", caramel: "1.2", note: "", short: "" }
    ]
  },
  checks: [
    ["写真を番号順に選んだ", "01 が表紙、最後が味わいチャート"],
    ["キャプションを貼り付けた", ""],
    ["位置情報を付けた", "「Shinjuku CROSSING」などで検索"],
    ["お店のアカウントをタグ付けした", "@_crossing___ を1枚目に"],
    ["宣伝する前に全部見直した", "宣伝した投稿はあとから編集できない"],
    ["投稿のリンクを Claude に送った", "サイトにお店を追加してもらう"],
    ["ストーリーに載せて、ハイライトに入れた", "ハイライト「新宿周辺」"]
  ]
};
