# Blog（一覧）

パス: `/blog`  
← [README](./README.md) / [共通](./common.md) / [詳細](./blog-detail.md)

## レイアウト

- 左上・右下に帯
- パンくずなし（詳細のみ。仕様は [common.md](./common.md) / [blog-detail.md](./blog-detail.md)）
- **3 カラム**
- ページネーション（下部、○デザイン）

## 季節背景アニメーション

- **適用**: 一覧 `/blog` のみ（詳細は非適用）
- **自動切替**: `Asia/Tokyo` の月で判定
  - 春 3–5: 花びら
  - 夏 6–8: 光の粒子
  - 秋 9–11: 紅葉
  - 冬 12–2: 雪
- 上品・控えめ、閲覧を邪魔しない透明度
- 軽量 CSS、`prefers-reduced-motion` では非表示
- デバッグ: `?season=spring|summer|autumn|winter` で上書き可

## フィルター

角丸。4 つとも同じ幅に揃える（PC は 4 列 1 行、スマホは 2 列 2 行）。選択肢:

- All
- 考えたこと（日常で思いついたこと・考えたこと）
- 仕事（仕事と仕事観）
- プライベート（プライベートの出来事）

カテゴリ / アーカイブ（年）で絞り込み可。詳細サイドバーからのリンクでも一覧をフィルター状態にする。

- 公開記事の有無にかかわらず、カテゴリフィルターは常に表示する
- 選んだカテゴリ（または年）に公開記事が 0 件のときは、一覧グリッドの代わりに **「記事は準備中です。」** を出す（ページネーションは出さない）

## カード表示

- 件名の上にカテゴリー（角丸枠）。フィルターメニューの見た目は変えない
- カテゴリー角丸は色分けする
  - 考えたこと: オレンジ
  - 仕事: ブラウン
  - プライベート: グリーン（トリコロールの緑）
  - 例: `考えたこと`（角丸）+ タイトル
- 幅は文字サイズ程度

## HOME との関係

- HOME の Blog は **1 行カルーセル**（自動再生なし）
- 詳細は [home.md](./home.md)

## 公開 / 非公開

- 記事ごとに `published` で切替（`content/blog/details_*.md` の frontmatter）
  - `published: true`（または省略）: 公開
  - `published: false`: 非公開（一覧・Home・詳細・サイドバー件数・サイトマップから除外。詳細 URL は 404）
- **現状**:
  - 考えたこと: `details_1.md` を公開（`published: true`）。タイトル「AI時代に、あえて筆ペンを持ってみた」。日付 `2026.12.22`。カバー画像は `/products/blog/blog_think01.png`。本文に練習帳の表紙 `/products/blog/blog_hyakunin.jpg` を載せる
  - 仕事 `details_2.md` / プライベート `details_5.md` はサンプルのまま `published: false`
  - 仕事・プライベートはカテゴリは出す。該当記事がなければフィルター時に「記事は準備中です。」
- 公開記事が 0 件のときも、一覧はカテゴリフィルターを出す。All / 各カテゴリとも「記事は準備中です。」（ページネーションは出さない）
- Home は公開記事が 0 件のとき「記事は準備中です。」を表示し、READ MORE は出さない。1 件以上あればカルーセルと READ MORE を出す

## コンテンツ配置

記事データ: `content/blog/details_*.md`（先頭がメタ、本文は Markdown。書き方は [blog-detail.md](./blog-detail.md)）  
画像（仮）: `public/products/blog/`（一覧サムネ = 各記事の `image`、本文は HTML の `<img>` / `<div class="blog-row">`）

書き方の流れ:

1. `_template.md` をコピーして `details_N.md` を作る
2. 本文を Markdown で書く
3. 画像は HTML ではめ込む。枠付きの囲みは `<div class="blog-box">`
4. `published: true` で公開（`details_*.md` は自動で読み込む）

記事はカテゴリごとに追加・差し替えできる。考えたことは `details_1.md` を公開済み。仕事・プライベートのサンプルは未公開のまま:

| カテゴリ | ファイル | タイトル | 公開 |
| --- | --- | --- | --- |
| 考えたこと (`life`) | `details_1.md` | AI時代に、あえて筆ペンを持ってみた（`blog_think01.png`） | 公開 |
| 仕事 (`career`) | `details_2.md` | AIによるこれからのキャリアについて考える（`career-ai-*.jpg`） | 非公開サンプル |
| プライベート (`private`) | `details_5.md` | 異国情緒あふれる結婚式（`wedding-*.jpg`） | 非公開サンプル |
