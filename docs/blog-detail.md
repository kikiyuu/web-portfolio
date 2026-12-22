# Blog 詳細

パス: `/blog/[id]`  
← [README](./README.md) / [一覧](./blog.md)

## 方針

- いずれ WordPress 連携を想定したレイアウト
- デザインは Blog 一覧と揃える

## レイアウト

- パンくずあり（帯あり `withRibbon`）。例: Home / Blog / 記事タイトル
- パンくずは途中で折り返してよい。区切りの `/` は次の項目と同じ行に置き、行頭に `/` だけが残らないようにする
- 現在ページの記事タイトルは日本語のまま読めるよう、通常の本文フォントで出す
- タイトル上のカテゴリー角丸は一覧と同じ色分け（考えたこと=オレンジ、仕事=ブラウン、プライベート=グリーン）。詳細は [blog.md](./blog.md)
- **2 カラム**
  - 左: 本文
  - 右: サイドバー（Category / Archive）
- 背景: `paper`（`#faf9f6`）。真っ白ではなく、額縁内側と同系の温かい紙色。クリームより可読性優先
- Category・Archive をクリック → 一覧を該当フィルター状態で表示
  - 例: 「考えたこと」→ `/blog?category=life`
  - 例: 「2026年」→ `/blog?year=2026`

## SNS アイコン

- Instagram / X（準備中・遷移なし）、note（https://note.com/key209 ・別タブ）
- note アイコンは公式の n マーク
- **上下どちらか一方のみ**（重複表示しない）
- 配置: 本文下（BACK TO BLOG と同じフッタ行）
- タイトル直下（日付横）には置かない

## サイドバー（条件）

- PC（`lg`〜）で **sticky 固定**。本文をスクロールしても Category / Archive が上に流れて消えない
- sticky の `top` はヘッダー高さに合わせる（`py-4`×2 + ロゴ `4.5vw` + 余白）。例: `top-[calc(2rem+4.5vw+0.75rem)]`。固定値だと広い画面でカテゴリーが見切れる
- 親セクションに `overflow-hidden` を付けない（sticky が無効化される）
- 帯のクリップは `absolute inset-0 overflow-hidden` の別レイヤーで行う（帯仕様は [common.md](./common.md)）
- SP では sticky 不要（1 カラム想定）

## 記事データ

- `content/blog/details_*.md`（記事 1 本 = MD 1 ファイル）
- 新規は `_template.md` をコピーして `details_N.md` を作る。`details_*.md` は自動で読み込む
- 公開制御: frontmatter の `published`（`false` で非公開・省略/`true` で公開）。非公開記事の `/blog/[id]` は 404。詳細は [blog.md](./blog.md)
- 考えたこと: `details_1.md` を公開。タイトルは frontmatter（現在「AI時代に、あえて筆ペンを持ってみた」）。本文の `#` 見出しはページ見出しと重複するため置かない。`##` 見出し・箇条書き・太字・リンクは Markdown のまま
- 本文の `##` 見出しは太字・やや大きめ・下に細い罫線。見出しの上は `margin-top: 2.25rem`（従来より約 1rem 広い）。本文リンクはオレンジ＋下線。`http` / `https` の外部リンクは別タブで開く
- 仕事 `details_2.md` / プライベート `details_5.md` はサンプル（`published: false`。一覧で該当カテゴリを選ぶと「記事は準備中です。」）
- `details_1` のカバー画像は `/products/blog/blog_think01.png`。本文には練習帳の表紙 `/products/blog/blog_hyakunin.jpg` を載せる
- `details_1` 本文の研究リンク先は https://www.edutechnology.co.jp/post/20261203 。文中の参照注記は置かず、末尾の `## 参考・引用` にこの記事だけを記す
- `details_1` の役割分担リスト（手書き / AI / PC）は `<div class="blog-box">` で囲む。枠線は ink の薄い線、背景は白
- `details_1` の筆ペン練習帳は、崩し字・続け字の段落の直後に同じ `blog-box` で紹介する。表紙画像と書名リンクを置き、リンク先は https://www.amazon.co.jp/dp/4537218452 （岡田崇花『4週間でくずし字・つづけ字　筆ペンで百人一首』）。表紙は切り抜かず、縦長のまま出す
- 本文は句点「。」のあとで改行する（`<br>`）。同じ段落の続きとして出し、段落間の余白は広げない
- メタ（frontmatter）: `id` / `category` / `title` / `date` / `image` / `excerpt` / `published`
- 本文: Markdown。段落は空行で区切る
- 画像は HTML ではめ込む
  - `<img src="..." alt="..." />` 単体画像
  - `<div class="blog-row"><img ... /><img ... /></div>` 2カラム
- 枠付きの囲みは `<div class="blog-box">`。中のリストは HTML の `<ul>` / `<li>` で書く
- HTML ブロックの前後は空行を入れる
- カバー画像: `image`（`public/products/blog/`）
