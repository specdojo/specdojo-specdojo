---
specdojo:
  id: prj-0001:pjr-c9st-conventions-bundled-package-refs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-08T15:17:55Z"
  derived_from:
    - PJR-A9S4
---

# PJR-C9ST 規約の写しの同梱のテンプレートを実行中の CLI のパッケージから読み、specdojo:`<path>` で記録する

## 1. 概要

prj-0001 は exec のテンプレートを specdojo-cli の作業版から読み、規約の写しに cli:docs/... と書く。実行中の CLI と同じパッケージから読み、写しには導入のしかたに依存しない specdojo:`<path>` で記録し、agent・reporter に渡すときに開けるパスへ直す。

## 2. 入力

- 2026-12-09 の対話で利用者が決めた方針: 規約の写しのテンプレートは、作業版（cli:）ではなく同梱の npm パッケージを参照する。記録には `node_modules` を付けず、パッケージの中を指す specdojo:`<path>` で書く。[[specdojo:`<id>`]] と見た目が似るのは、どちらも SpecDojo のパッケージの中を指すため問題としない
- 現状: リソースは eject したもの → repos で宣言したリポジトリの作業版（working kata repo）→ 同梱の順で探す（cli:src/shared/template-resolution.ts）。写しの参照は cli:src/shared/plan-templates.ts の conventionsResourceReference が書き、prj-0001 では cli:docs/ja/specdojo/exec-templates/xp-common-conventions-template.md になる。写しは agent に渡すとき文面のまま戻され、パスの書き換えはない
- 背景: exec のテンプレートと schema は CLI の版と対になる前提（eject できない）。作業版を優先すると npm の CLI と specdojo-cli の develop のテンプレートがずれ得る。specdojo-specdojo では npm link で `node_modules/specdojo` が specdojo-cli を指すため、同梱から読んでも手元の直しは使われる
- 導入のしかたで同梱の場所が変わる: npm は `node_modules/specdojo`、pnpm は `node_modules/.pnpm/...` への symlink、npx・global はリポジトリの外、npm link は specdojo-cli の作業ツリー。パッケージの中からの相対パスだけでは、agent が開けず、eject したファイル（利用リポジトリの docs/ja/specdojo/...）と区別できない

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
