// Supabase の接続情報（Project Settings → API で確認できます）
// ※ anon key は公開しても大丈夫な鍵です。データは「ログインしたメンバーだけ」が見られるよう、データベース側で守っています。
window.NOCLOCK_CONFIG = {
  SUPABASE_URL: "https://mspzgfkommmuucjvdvbm.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_sj2rETV0MdsP1hA56C70kQ_F5eS1Via",
  LOGIN_DOMAIN: "noclock.local" // ログインIDの後ろに付ける文字。ID「gome」→「gome@noclock.local」でログイン
};
// 2つとも空のままだと「お試しモード」（この端末の中だけに保存）で動きます。
