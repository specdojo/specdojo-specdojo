---
specdojo:
  id: prj-0001:pjr-c9st-conventions-bundled-package-refs
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-08T15:17:55Z"
  completed_at: "2026-12-08T15:52:45Z"
  conclusion: exec のテンプレートと schema を実行中の CLI のパッケージから読み、規約の写しに specdojo:`<path>` で記録して渡すときに開けるパスへ直すようにした（specdojo-cli ce6c768）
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

| No  | 作業                                                                                        | 担当 | 状態 | メモ                                                                                                                                                   |
| --- | ------------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | exec のテンプレートと schema の解決を、実行中の CLI のパッケージからにする                  | DEV  | done | `template-resolution.ts`・`plan-templates.ts`                                                                                                          |
| 2   | 写しに `specdojo:<path>` で書き、渡すときに開けるパスへ直す                                 | DEV  | done | `plan-conventions.ts` の写しを戻す処理                                                                                                                 |
| 3   | テストを足す（prj-0001 の形、npm・symlink・外のパッケージ、既存の写し）                     | DEV  | done | -                                                                                                                                                      |
| 4   | plan・result ライフサイクルガイドに `specdojo:<path>` を定義する                            | DEV  | done | -                                                                                                                                                      |
| 5   | 対応結果に、CHANGELOG に書く事項と残課題を書く                                              | DEV  | done | -                                                                                                                                                      |
| 6   | 統合の後、オーケストレーターが build し、PJR-JSEY の smoke で実際の写しと渡す文面を確かめる | DEV  | done | 2026-12-09 に JSEY の smoke で確かめた: 写し a7b288b5 は `specdojo:docs/...`、渡す文面は `node_modules/specdojo/docs/...` で開ける。旧版の写しも読める |

## 5. 対応結果

### 5.1. 実施内容

- `cli:src/shared/template-resolution.ts`: `docs/ja/specdojo/exec-templates/` と `docs/specdojo/schemas/` を CLI の版と対になる資源とし、候補から宣言したリポジトリの作業版を外した。順は「利用リポジトリ（eject）→ 同梱」のまま。型（rulebook・sample など）の解決は変えていない。
- `cli:src/shared/package-paths.ts`: `specdojoPackageRef`（パッケージの中のファイルを `specdojo:<path>` にする。SpecDojo 自身のリポジトリ、eject したファイルは対象外）、`openableSpecdojoPackagePath`（`<repo>/node_modules/specdojo` から届けば symlink でも link 側のパス、リポジトリの中なら相対、外なら絶対）、`renderSpecdojoPackageRefs`（文面の `specdojo:docs/...` だけを直す。`[[specdojo:<id>]]` は対象外）を足した。
- `cli:src/shared/plan-templates.ts`: 規約の写しの参照（テンプレートと `_SCHEMA_REF_`）を、同梱のものは `specdojo:<path>` で書く。写しにしない呼び出しでは、その場で開けるパスへ直す。
- `cli:src/shared/plan-conventions.ts`: 写しを戻すとき（`expandPlanConventions`・`readPlanFile`）に、plan のリポジトリから開けるパスへ直す。SHA-256 は写しの文面（`specdojo:<path>` のまま）で照合するため、既存の写しも従来どおり読める。
- `cli:src/exec/executor-outcome-checks.ts`: `targetedProductRepos` は、本文・`targets`・hints の `specdojo:docs/...` を対象と数えない。
- テスト: `cli:tests/src/shared/package-paths.test.ts`（npm・npm link・pnpm・外のパッケージ、eject との区別、書き換えの範囲）、`cli:tests/src/exec/plan-conventions.test.ts`（外のパッケージの写しと渡す文面、`cli:`・`docs/` で書いた既存の写し、既存の同梱の例の期待値を `specdojo:` へ更新）、`cli:tests/src/kata/working-kata.integration.test.ts`（prj-0001 と同じ形でも写しが `specdojo:<path>`、渡す文面が `node_modules/specdojo/...`、型の参照は `core:` のまま）、`cli:tests/src/exec/run/edit-outcome-targets.test.ts`（`specdojo:<path>` を対象と数えない）。
- ガイド: `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md` の「planテンプレート」に、`docs/<path>`・`<repo>:<path>`・`specdojo:<path>` の記法の表と、CLI の版と対になる資源の読み先・渡すときのパスを書いた。

### 5.2. CHANGELOG に書く事項

- 区分: 変更
  - 文案: 「exec のテンプレートと言語共通の schema を、`repos` で宣言した SpecDojo 本体のリポジトリの作業版ではなく、実行中の CLI のパッケージから読むようにしました（eject したものは従来どおり優先します）。plan の共通規約の写しには、同梱の資源を導入のしかたに依存しない `specdojo:<path>` で書き、agent・reporter へ渡すときに作業ディレクトリから開けるパスへ直します（PJR-C9ST）。」
- 区分: 移行の注意
  - 文案: 「`cli:docs/...`・`docs/...` で書いた既存の共通規約の写しは、そのまま読めます。新しく作る plan では、同じ規約でも写しの版（SHA-256）が変わります（PJR-C9ST）。」

### 5.3. 残課題

- doc index の `[[specdojo:<id>]]` は、prj-0001 では宣言したリポジトリの作業版（`cli:docs/...`）へ引き当たる。exec のテンプレート・schema と同じく同梱へそろえるかは未決（完了条件で今回は変えないとした範囲）。型を編集する plan との整合を見て、別の項目で判断する。
- `docs/ja/specdojo/defaults/` も CLI の版と対になる資源とコードの注記にあるが、完了条件の範囲外のため作業版を優先する順のまま残した。そろえるかは別の項目で判断する。
- 宣言したリポジトリの名前に `specdojo` を使うと `specdojo:<path>` と見分けにくい。設定の検査で予約するかは別の項目で判断する。
- 作業内容 6（統合と build の後に PJR-JSEY の smoke で実際の写しと渡す文面を確かめる）はオーケストレーターの作業のため `open` のまま。
- 1 回目の executor の手元では `tests/src/exec/run/pinned-rate-limit.test.ts` と `tests/src/exec/pipeline-e2e.integration.test.ts` が失敗した。オーケストレーターが `SPECDOJO_REPO_*` を外した環境でこの変更のまま流し、17 件すべて通ることを確かめた（2026-12-09）。失敗は agent の環境変数によるもので、この項目の失敗ではない。親の検証（`cli:test-unit`・`cli:test-integration` を含む）も通っている。
- 再開した executor は、追加・更新したテスト 4 ファイルを cli のルートを作業ディレクトリにして流せなかった（サンドボックスで cli の worktree への移動に承認が要る）。プロジェクトの worktree を作業ディレクトリにして流すと、テストが前提にする cwd（cli のルート）と食い違い、18 件が失敗した（`working-kata.integration.test.ts` は `docs/ja/specdojo/exec-templates` を cwd から写せない）。これは実行の場所による失敗で、変更の確認にはならない。4 ファイルは親の検証（`cli:test-unit`・`cli:test-integration`）に含まれるため、その結果を正とする。

## 6. 関連ドキュメント

- 由来: [[prj-0001:pjr-a9s4-plan-convention-refs-not-product-targets]]
- 確かめる場: [[prj-0001:pjr-jsey-exec-run-split-smoke]]
- 記法の定義: `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`
