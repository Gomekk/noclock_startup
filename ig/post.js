// IG投稿キットの中身（お店ごとに、このファイルと img フォルダの写真を差し替えます）
window.IG_POST = {
  id: "atoz-omotesando",
  updated: "12/12 15:50",            // 写真を更新した日時（ページに表示されます）
  note: "ポートレート版",
  shop: "A to Z cafe",
  area: "東京・表参道",
  photos: [
    ["01_cover.jpg", "表紙"],
    ["02_tea.jpg", "キャラメルティー"],
    ["03_terrine.jpg", "テリーヌ"],
    ["04_interior.jpg", "店内"],
    ["05_corner.jpg", "店内"],
    ["06_entrance.jpg", "入口"],
    ["09_chart.jpg", "味わいチャート"]
  ],
  // キャプションの元になる情報（ページ上で編集できます。編集した内容はこのスマホに保存されます）
  form: {
    shop: "A to Z cafe",
    kana: "えーとぅぜっとかふぇ",
    area: "東京・表参道",
    address: "東京都港区南青山5-8-3 equboビル 5F",
    map: "https://maps.app.goo.gl/hxFwFFiCUY5UfCh38",
    account: "",
    items: [
      { type: "drink", name: "キャラメルティー", price: "760", sdir: "zero", sval: "0", caramel: "2.0",
        note: "ほんのり香るキャラメル", short: "" },
      { type: "sweets", name: "ベリーとチーズのキャラメルテリーヌ", price: "950", sdir: "sweet", sval: "0.3", caramel: "0.1",
        note: "濃厚でなめらか、ほろ苦いキャラメルのコクのある甘さを楽しめる一品", short: "濃厚なめらか、ほろ苦キャラメルのコク" }
    ]
  },
  checks: [
    ["写真を番号順に選んだ", "01 が表紙、最後が味わいチャート"],
    ["キャプションを貼り付けた", ""],
    ["位置情報を付けた", "「A to Z cafe」で検索"],
    ["お店のアカウントをタグ付けした", "アカウントがあれば1枚目に"],
    ["宣伝する前に全部見直した", "宣伝した投稿はあとから編集できない"],
    ["投稿のリンクを Claude に送った", "サイトの更新ファイルをもらう"],
    ["ストーリーに載せて、ハイライトに入れた", "ハイライト「表参道」"]
  ]
};
