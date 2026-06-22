# NOISE // DECODE — メディア型トップ（静的プロトタイプ）

WordPress 本番反映前のチェック用静的サイトです。

## 場所

`デスクトップ/noise-decode-media/`

## 確認方法

`index.html` をブラウザで開くか、ローカルサーバーで表示してください。

## トップページ構成（改訂版）

1. **HERO FEATURE** — 表紙記事 1本 + サブ FEATURE 3本
2. **EDITOR'S PICK** — 編集部セレクト 6本
3. **LATEST** — 新着 5件（横スクロール・コンパクト）+ 「すべて見る」→ `articles.html`
4. **MUSIC ANALYSIS** — 音楽考察（横スクロール）
5. **MOVIE ESSAY** — 映画記事グリッド
6. **GUIDE / LIST** — まとめ・入門
7. **OTHER** — 機材・カルチャー・アフィリエイト想定記事

## タグ設計（追加）

- `other` — 機材・ライフスタイル・おすすめ商品系（アフィリエイト導入予定）

## 記事ページの導線（サンプル）

`article-buffalo-66.html` に以下を実装済み：

- 同タグ記事 3件
- FEATURE関連 2件
- 次に読むべき記事 1件
- FEATURE への回帰バナー

## 次のステップ（WordPress化）

- タグ: `feature`, `music-analysis`, `movie`, `guide`, `list`
- Customizer またはカスタムフィールドで Editor's Pick 手動選定
- `front-page.php` を本構造に差し替え
