// IG投稿キットの中身（お店ごとに、このファイルと img フォルダの写真を差し替えます）
window.IG_POST = {
  id: "madu-aoyama",
  updated: "12/16 16:25（表紙を差し替え）",            // 写真を更新した日時
  note: "表紙の点と最後のチャート画像は、入力した数値から自動で作られます",
  shop: "カフェ マディ 青山店",
  area: "東京・表参道",
  areaEn: "OMOTESANDO",
  // 表紙の小さいチャートの位置（点は入力した数値から自動で打つ）
  cover: { index: 0, x0: 78, y1: 302, S: 190 },
  photos: [
    ["01_cover.jpg", "表紙"],
    ["02_crepe.jpg", "キャラメルサレ"],
    ["03_macchiato.jpg", "キャラメルマキアート"],
    ["04_interior.jpg", "店内"],
    ["05_exterior.jpg", "外観"]
  ],
  // 自分で同じ店名の下書きを作っていれば、そちらに写真がつながります（その場合この form は使いません）
  form: {
    shop: "カフェ マディ 青山店",
    kana: "かふぇ までぃ あおやまてん",
    area: "東京・表参道",
    address: "東京都港区南青山５丁目８−１ 1F",
    map: "https://maps.google.com/?q=%E3%80%92107-0062%20%E6%9D%B1%E4%BA%AC%E9%83%BD%E6%B8%AF%E5%8C%BA%E5%8D%97%E9%9D%92%E5%B1%B1%EF%BC%95%E4%B8%81%E7%9B%AE%EF%BC%98%E2%88%92%EF%BC%91%201F%20%E3%82%AB%E3%83%95%E3%82%A7%20%E3%83%9E%E3%83%87%E3%82%A3%20%E9%9D%92%E5%B1%B1%E5%BA%97&ftid=0x60188b607014bfc3:0x82d3bce8e8024fd2",
    account: "@cafemadu_aoyama",
    items: [
      { type: "sweets", kind: "クレープ", name: "キャラメルサレ", price: "700", sdir: "bitter", sval: "1.8", caramel: "6.2", note: "キャラメルソース・ナッツ・オレンジコンフィ", short: "" },
      { type: "drink", kind: "マキアート", name: "キャラメルマキアート", price: "800", sdir: "sweet", sval: "3.8", caramel: "3.2", note: "", short: "" }
    ]
  },
  checks: [
    ["写真を番号順に選んだ", "01 が表紙、最後が味わいチャート"],
    ["キャプションを貼り付けた", ""],
    ["位置情報を付けた", "「カフェ マディ 青山」などで検索"],
    ["お店のアカウントをタグ付けした", "@cafemadu_aoyama を1枚目に"],
    ["宣伝する前に全部見直した", "宣伝した投稿はあとから編集できない"],
    ["投稿のリンクを Claude に送った", "サイトにお店を追加してもらう"],
    ["ストーリーに載せて、ハイライトに入れた", "ハイライト「表参道」"]
  ]
};
