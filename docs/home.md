# Home（トップ）

パス: `/`  
← [README](./README.md) / [共通](./common.md)

## 構成

1. メインビジュアル（フルスクリーン）
2. About 抜粋
3. Work 抜粋
4. Blog 抜粋（カルーセル）
5. Contact

## メインビジュアル

- 背景: ネイビー + 星空アニメーション（[common.md](./common.md)）
- サイト名: `YUYA KIGURE`
- サブ: `WEB ENGINEER & CREATOR`
- CTA: VIEW WORKS → `#work`（**スマホでは非表示**。`sm` 以上のみ）
- ローディング終了後、タイトルが現在位置に配置される挙動
- ローディングの「YUYA KIGURE」はヒーロー見出しと同じ Cinzel・サイズ・字間（`normal`）で出す
- Cinzel の読み込み完了前は文字を出さない。フォールバック書体で書き始めると、到着時に字間が詰まって見える
- ローディング中も `scrollbar-gutter: stable` で幅を確保し、終了時にタイトルが左右へ動かないようにする

## About 抜粋

- 背景: `#f3efe6`（クリーム）
- 左上帯あり
- 見出し: 自分について
- 画像 + 短い紹介文 + VIEW ABOUT → `/about`

## Work 抜粋

- 背景: ネイビー想定
- 英字ラベル `WORK` は字間を広め（`tracking-[0.55em]`）。末尾の字間分は左 padding で中央を保つ
- 最大 6 件をグリッド表示（スライダーなし）
- 作品タグは一覧・詳細と同じオレンジ塗りピル（`WorkTag`）
- スマホの左右余白はサイト共通の `px-[8%]`（[common.md](./common.md)）
- VIEW ALL WORKS → `/work`
- 詳細は [work.md](./work.md)

## Blog 抜粋

- **1 行のみ**、カルーセル（スライダー）
- 自動再生なし（手動スワイプ/操作）
- 件名の上にカテゴリー（角丸枠）。色分けは [blog.md](./blog.md) と同じ
- 公開記事が 0 件のときは「記事は準備中です。」を表示し、READ MORE は出さない
- 公開記事があるときはカルーセルと READ MORE を出す（現在は考えたこと 1 本）
- 詳細は [blog.md](./blog.md)

## Contact

- 共通 CONTACT セクション（[common.md](./common.md)）
