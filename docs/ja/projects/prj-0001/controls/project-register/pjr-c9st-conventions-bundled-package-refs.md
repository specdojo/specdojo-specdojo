---
specdojo:
  id: prj-0001:pjr-c9st-conventions-bundled-package-refs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-08T15:17:55Z"
  block_reason: "executor validation failed or not run: npx vitest run tests/src/exec tests/src/kata tests/src/shared tests/src/job tests/src/docs tests/src/grade tests/src/register tests/src/schedule (in cli)"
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

- exec のテンプレート（`docs/ja/specdojo/exec-templates/`）と schema を、repos で宣言したリポジトリの作業版ではなく、実行中の CLI のパッケージ（`specdojoPackageRootDir()`）から読む。eject したものを優先する既存の順は変えない。
- 規約の写し（`execution/conventions/<SHA-256>.txt`）に、同梱のテンプレートの参照を `specdojo:<path>`（パッケージのルートからのパス。例: `specdojo:docs/ja/specdojo/exec-templates/xp-common-conventions-template.md`）で書く。`node_modules` や絶対パスを書かない。
- agent・reporter に渡す文面では、`specdojo:<path>` を作業ディレクトリから開けるパスに直す。パッケージがリポジトリの中にあれば、symlink（npm link・pnpm）でも実体ではなく link 側のリポジトリからのパス（`node_modules/specdojo/...`）、リポジトリの外（npx・global）なら絶対パスにする。
- 既存の写し（`cli:docs/...`・`docs/...` で書いたもの）は、そのまま読めて SHA-256 の照合も通る。
- 対象のリポジトリの判定（`targetedProductRepos`）は `specdojo:<path>` を対象と数えない。
- 型（rulebook・sample など）を編集の対象にする plan の `cli:<path>` の参照、grade の結果の参照、doc index の `[[specdojo:<id>]]` の引き当ては変えない。
- 次をテストで確かめる。
  - prj-0001 と同じ形（宣言したリポジトリに型一式がある）でも、写しの参照が `specdojo:<path>` になる。
  - npm（`node_modules/specdojo` が実ディレクトリ）、npm link・pnpm（symlink）、リポジトリの外のパッケージのそれぞれで、渡す文面のパスが開ける。
  - 既存の写しを使う plan が従来どおり読める。
- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md` に、`specdojo:<path>` を「SpecDojo のパッケージの中のパス」として、`cli:<path>` と並べて定義する。
- 変更は `cli:src/`・`cli:tests/`・上記のガイドに限る。
- 親の検証が通る。
- 個票の対応結果に、「CHANGELOG に書く事項」の小節（区分と行の文案）と、残課題（doc index の `[[specdojo:<id>]]` が prj-0001 では `cli:` へ引き当たる件を同梱へそろえるか）を書く。

## 4. 作業内容

| No  | 作業                                                                                        | 担当 | 状態 | メモ                                          |
| --- | ------------------------------------------------------------------------------------------- | ---- | ---- | --------------------------------------------- |
| 1   | exec のテンプレートと schema の解決を、実行中の CLI のパッケージからにする                  | DEV  | open | `template-resolution.ts`・`plan-templates.ts` |
| 2   | 写しに `specdojo:<path>` で書き、渡すときに開けるパスへ直す                                 | DEV  | open | `plan-conventions.ts` の写しを戻す処理        |
| 3   | テストを足す（prj-0001 の形、npm・symlink・外のパッケージ、既存の写し）                     | DEV  | open | -                                             |
| 4   | plan・result ライフサイクルガイドに `specdojo:<path>` を定義する                            | DEV  | open | -                                             |
| 5   | 対応結果に、CHANGELOG に書く事項と残課題を書く                                              | DEV  | open | -                                             |
| 6   | 統合の後、オーケストレーターが build し、PJR-JSEY の smoke で実際の写しと渡す文面を確かめる | DEV  | open | executor の作業ではない                       |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
