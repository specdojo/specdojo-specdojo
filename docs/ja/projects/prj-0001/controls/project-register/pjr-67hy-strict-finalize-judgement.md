---
specdojo:
  id: prj-0001:pjr-67hy-strict-finalize-judgement
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T14:06:59Z"
  due_on: null
  completed_at: "2026-12-27T16:36:26Z"
  conclusion: project の設定 finalize.require_approval を足し、選ぶと承認と読めない確定を止めるようにした。既定では警告にとどめる
  derived_from:
    - PJR-7TJR
  commit_type: feat
  commit_scope: exec
---

# PJR-67HY 人の確定を、承認と読めなければ止める設定を足す

## 1. 概要

確定判断が未記入や曖昧なままでも完了できる。承認と読み取れなければ止める設定を選べるようにし、設定しないときも未記入に警告を出す。

## 2. 入力

- 由来: indie が 2026-12-27 に共有した、ChatGPT による v0.22.0 のレビュー。オーケストレーターが指摘を実物で確かめ、indie が起票を承認した
- 確認（2026-12-27）: `cli:src/exec/finalize-gate.ts` は、確定用の result の確定判断が差し戻しのときだけ完了を止める。読み取れない語は警告して通し、未記入と result なしは、この判定では警告も出さずに通す
- 今の動きは PJR-715Z（案 B）と PJR-7TJR で決めた。未記入と result なしを止めないのは、それまでの流れを変えないためである
- 方針: 既定では完了を止めない動きを保つ。企業や公共の重要な成果物のために、選んで使う設定にする

## 3. 完了条件

- project の設定で、人の確定のタスクを厳格に判定するかを選べる。設定の名前と置き場は executor が選び、理由を対応結果に書く。
- 厳格にしたとき、確定判断を「承認」と読み取れない場合（差し戻し・読み取れない語・未記入・result なし）は、`exec complete` が完了を記録せずに止まり、理由と直し方を示す。`--force` でも通さない。
- 設定しないときは、今までどおり差し戻しだけで止まる。未記入と result なしには、読み取れない語と同じように警告を出す。
- 人の確定でないタスクの完了の動きは変えない。
- 上の場合分けを、日本語と英語の語の両方でテストしてある。
- 設定の schema とリファレンス、確定の手順の説明が、日本語と英語で実装に合っている。タスク完了の業務受入条件（BAC-06）の記述も合わせ、確定済みの文書を変えた箇所と理由を対応結果に書く。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定と文書の `status` は変えない。変更が要るときは、案を対応結果と報告の `handoff` に書く。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                                                       |
| --- | -------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------------------------------- |
| 1   | 今の判定と設定の置き場を読む           | DEV  | done | `src/exec/finalize-gate.ts`・`src/exec/commands.ts`・`src/shared/specdojo-config.ts` と設定の schema・リファレンスを読んだ |
| 2   | 設定と警告を実装し、テストを足す       | DEV  | done | `finalize.require_approval` と未記入・result なしの警告を足し、日本語と英語の語で場合分けをテストした                      |
| 3   | 文書を日英で合わせ、対応結果にまとめる | DEV  | done | 設定リファレンス・確定の標準とレシピを日英で、状態定義と BAC-06 を日本語で合わせた                                         |

## 5. 対応結果

project の設定 `finalize.require_approval` を足し、既定の動きに未記入と result なしの警告を足した。変更は cli リポジトリで、パスは cli のリポジトリルートからの相対で示す。

### 5.1. 動きの変更

人の確定のタスク（`execution: human` で `approach` が `finalize` か `bootstrap-finalize`）に対する `exec complete` の動きである。

| 確定用の result の状態         | 変更前                 | 変更後（設定なし・`false`） | 変更後（`true`） |
| ------------------------------ | ---------------------- | --------------------------- | ---------------- |
| 確定判断が承認                 | 完了を記録する         | 変わらない                  | 完了を記録する   |
| 確定判断が差し戻し             | 止める                 | 変わらない                  | 止める           |
| 確定判断が読み取れない語       | 警告して完了を記録する | 変わらない                  | 止める           |
| 確定判断が未記入（雛形のまま） | 警告なしで記録する     | 警告して完了を記録する      | 止める           |
| result が無い                  | 警告なしで記録する     | 警告して完了を記録する      | 止める           |

- 止めるときは、完了を記録せずに終了コード 1 で終わり、理由に直し方（`fix=`）と次の操作（`need=`）を出す。`--force` でも記録しない。
- 人の確定でないタスクは、設定によらず確定用の result を読まず、警告も出さない。
- 承認・差し戻しと読み取る語の規則は変えていない。

### 5.2. 設定の名前と置き場を選んだ理由

設定は `.specdojo/specdojo.config.json` の `projects.<project-id>.finalize.require_approval`（真偽値、既定は `false`）にした。

- 置き場を project の直下の `finalize` にした。`run` は `exec run`（agent 実行・worktree）の設定であり、人が手で流す `exec complete` の判定はそこに合わない。`evidence` と同じく、対象ごとのキーにまとめた。
- 名前を `require_approval` にした。`strict` のような語は何を厳しくするのかが名前から分からない。「承認が要る」と読める名前にした。
- 共有の設定だけに置き、ローカル設定には書けないままにした。ローカル設定は許可したキーだけを上書きする作りで、このキーを許可に足していない。環境ごとに完了の可否が変わるのを避けるためである。
- 列挙値（`lenient`・`strict` など）ではなく真偽値にした。今ある動きは 2 つだけで、段階を増やす予定が入力に無い。

### 5.3. 変更したファイル

| ファイル                                                                   | 内容                                                                                                    |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `src/shared/finalize-config.ts`（新規）                                    | 設定の型、読み込み時の検証、`finalizeRequiresApproval`                                                  |
| `src/shared/specdojo-config.ts`                                            | project の設定の型に `finalize` を足し、読み込みで検証する                                              |
| `src/exec/finalize-gate.ts`                                                | 承認が要るときに止める理由を足し、警告を未記入・result なしへ広げた（`finalizeJudgementNotice` へ改名） |
| `src/exec/commands.ts`                                                     | `exec complete` の照合に project の設定を渡す                                                           |
| `src/exec/messages/ja.ts`、`src/exec/messages/en.ts`                       | 未記入と result なしの警告の文                                                                          |
| `docs/specdojo/schemas/v1/specdojo-config.schema.yaml`                     | `finalize.require_approval`                                                                             |
| `tests/src/shared/finalize-config.test.ts`（新規）                         | 設定の検証と読み込み                                                                                    |
| `tests/src/exec/finalize-gate.test.ts`                                     | 承認・差し戻し・読み取れない語・未記入・result なしの場合分けを、設定の有無と日英の語で確かめる         |
| `tests/src/exec/complete-finalize-gate.test.ts`                            | `exec complete` が設定に従って止める・警告することと、`--force`、人の確定でないタスクが変わらないこと   |
| `tests/docs/specdojo/schemas/specdojo-config-schema.test.ts`               | schema が真偽値だけを受け付けること                                                                     |
| `docs/ja/specdojo/references/specdojo-config-reference.md` と `docs/en`    | 「`finalize` のキー」の節と、project の非パスキーの表の行                                               |
| `docs/ja/specdojo/standards/exec-human-finalize-standard.md` と `docs/en`  | 読み取れない語・未記入・result なしの扱いと設定を「文書状態と記法」へまとめた                           |
| `docs/ja/specdojo/recipes/exec-human-finalize-recipe.md` と `docs/en`      | 完了の手順に、設定があるときの拒否と直し方を足した                                                      |
| `docs/ja/product/010-business-specs/020-data-model/stsd-task-execution.md` | `T-06` を記録しない場合に、承認を必須にする設定を足した                                                 |
| `docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`  | 下の「確定済みの文書を変えた箇所」のとおり                                                              |

英語の 3 文書は、frontmatter の `translated_from.source_hash` と `date` を、直した後の日本語の文書に合わせた。

### 5.4. 確定済みの文書を変えた箇所

`bac-task-completion`（`status: ready`）の「実装との対応」の表を 3 か所変えた。`status` は変えていない。

| 箇所                  | 変更                                                                                                                             | 理由                                                          |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| BAC-06 の行の実装の列 | `src/exec/finalize-gate.ts` の説明を「確定判断から完了の可否を決める」にし、`src/shared/finalize-config.ts` を足した             | 判定が差し戻しだけでなくなり、設定の実装が増えたため          |
| BAC-06 の行の状況の列 | 末尾の「確定判断を書かずに完了を記録した場合は止まらない」を、既定では警告して記録し、設定を選ぶと記録しない、という記述に替えた | 元の文が、警告と設定のどちらも無い前の動きを述べていたため    |
| BAC-05 の行の状況の列 | 完了が止まる場合の括弧書きに「設定を選べば、承認と読み取れない確定のタスクも含む」を足した                                       | BAC-06 の止まる場合を引いている箇所で、設定の場合が抜けるため |

表の幅が変わったため、整形で表の全行の空白がそろえ直されている。文言の変更は上の 3 か所だけである。受入条件の本文（「BAC-06 grade が良好でも未充足なら完了にしない」の前提・操作・期待結果・判定方法）は変えていない。

### 5.5. 検証

作業ディレクトリ（project の worktree）から cli の作業ツリーを指して実行した。

| 検査                                                                                            | 結果                                          |
| ----------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `npx vitest run --root ../cli --config ../cli/vitest.unit.config.ts`（変えた unit テスト 3 件） | 137 件が成功                                  |
| `npx vitest run --root ../cli --config ../cli/vitest.docs.config.ts`（設定の schema のテスト）  | 81 件が成功                                   |
| `npx tsc -b ../cli --noEmit`                                                                    | エラーなし                                    |
| `npx prettier --write`（変えた ts・yaml・md）                                                   | 整形済み                                      |
| 全件のテスト、`lint:ts`、`lint:md`、`lint:fm`                                                   | executor では流していない。親の検証で確かめる |

- hook の `active-content` の検査（`specdojo-docs-lint active-content`）と変えた ts だけの eslint は、executor の実行環境が起動を許可しなかったため流せていない。eslint は親の `lint:ts` が確かめる。`active-content` は commit の hook が確かめる。
- 隣のテスト `tests/src/shared/local-config.test.ts` を同じ起動の形で流すと 1 件が失敗した。schema を作業ディレクトリからの相対パスで読むテストで、cli の外から起動したことが原因である。今回の変更とは関係がなく、親の `test:unit` は cli の中で流れる。

### 5.6. 判断した点

- 止める理由の文は、今ある差し戻しの理由と同じく英語だけにした。`exec complete` の拒否の理由（`Cannot complete ...`）が英語で、`fix=`・`need=` の形を runner や利用者が読むためである。警告は今ある読み取れない語の警告と同じく、出力の言語に従う。
- result なしで止めたときの直し方は、`exec release` の後に claim し直して確定用の result を作ることにした。確定用の result は claim が作るためである。
- 設定の値は `exec complete` のたびに設定から読む。環境変数だけで schedule を指す使い方（設定ファイルなし）では、設定が無いものとして既定の動きになる。
- 照合の場所は、差し戻しの照合と同じ `exec complete` だけである。ほかに人の確定のタスクの完了を記録する経路があるかは、今回は調べていない。
- _ASSUMPTION_: 英語の標準と設定リファレンスは、変更前に日本語と同じ版（`source_hash` が一致）だったとみなして `source_hash` を更新した。レシピは変更前の一致を実物で確かめた。残りの 2 件は、executor が cli の git の履歴を読めず確かめていない。`specdojo docs stale-translations` を変更前の commit で流せば確かめられる。

### 5.7. CHANGELOG に書く事項

`CHANGELOG.md` は変えていない。次の版の節に足す文案である。

- 区分: Added
  - project の設定 `finalize.require_approval` を足した。`true` にすると、人の確定のタスクは、確定用の result の確定判断が承認と読み取れるときだけ `exec complete` で完了を記録できる。差し戻し・読み取れない語・未記入・result なしは、`--force` でも記録せず、理由と直し方を示す。既定は `false` で、今までどおり差し戻しだけで止まる。
- 区分: Changed
  - 人の確定のタスクを `exec complete` で完了にするとき、確定判断が未記入、または確定用の result が無い場合に警告を出すようにした。完了は今までどおり記録する。

### 5.8. 残課題

- 保護された設定は変えていない。prj-0001 自身で承認を必須にするかは決めていない。選ぶ場合は `.specdojo/specdojo.config.json` の `projects.prj-0001` に `"finalize": { "require_approval": true }` を足す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-7tjr-incomplete-verdict-completion-gate|PJR-7TJR]]: 差し戻しで完了を止める元の実装。
- [[prj-0001:pjr-715z-incomplete-verdict-completion-policy|PJR-715Z]]: 未記入と result なしを止めないと決めた decision。
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]: 「`finalize` のキー」。
- [[specdojo:exec-human-finalize-standard|Human Finalize 実行標準]]、[[specdojo:exec-human-finalize-recipe|Human Finalize 実行レシピ]]: 確定の手順。
- [[stsd-task-execution|ステータス定義（タスク実行）]]、[[bac-task-completion|業務受入条件（タスクの評価と完了）]]: 完了を記録しない場合の定義と BAC-06。
