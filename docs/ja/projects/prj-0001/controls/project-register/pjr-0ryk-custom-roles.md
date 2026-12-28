---
specdojo:
  id: prj-0001:pjr-0ryk-custom-roles
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T06:26:04Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-28T10:03:17Z"
  conclusion: pm-roles.yaml に書いた独自のロールを、名簿・カタログ・schedule・登録簿・--owner で使えるようにした。標準の 8 つは今までどおり使える。0.23.0 に入る。
  derived_from:
    - PJR-4S1A
---

# PJR-0RYK 標準の 8 つのほかに、独自のロールを足せるようにする

## 1. 概要

レビューガイドなどは独自のロールを使える前提で書いてあるが、schema と --owner は標準の 8 つしか受け付けない。pm-roles.yaml に書いたロールを使えるようにする。

## 2. 入力

- 利用者の決定（2026-12-28、PJR-4S1A の D-2）。標準の 8 つは残す。入れる版は 0.23.0
- 今の制限は `cli:docs/specdojo/schemas/v1/pm-roles.schema.yaml` の `code` の列挙と、`cli:src/exec/core.ts` の `--owner` の確認にある。ほかの場所は洗い出す

## 3. 完了条件

- `pm-roles.yaml` に独自の Role code を書くと、schema の検査に通り、名簿の `roles`、成果物カタログ・schedule・登録簿の `owner`、`--owner` で使える
- ロールを 8 つに限っている場所（schema・CLI・VS Code 拡張・文書）を洗い出し、変えた場所と変えなかった場所を対応結果に一覧で書いてある
- code の形（使える文字と長さ、標準の code との重なり、大文字小文字の違い）を決め、合わないときは、何が悪いかと直し方を示して止まる
- `pm-roles.yaml` に無い code を `owner` などに書いたときは、今までどおり見つけて示す。書き間違いを独自のロールとして通さない
- `pm-roles.yaml` が無い、または 8 つだけの既存のプロジェクトは、直さずに今までどおり動く
- 独自のロールの担当のタスクで、plan・agent と reviewer の選び方・レビュー観点・ダッシュボードが、落ちたり担当が空になったりしない
- 使い捨てのリポジトリで、独自のロールを足して起票し、schedule を作るところまで確かめた結果を書いてある。場合分けはテストで確かめてある
- 組織とメンバーの標準・rulebook・sample・ガイド・リファレンスを合わせ、英語版と翻訳元のハッシュも更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                                                            | 担当 | 状態 | メモ                                                                                                                                                   |
| --- | ----------------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | ロールを 8 つに限っている場所を洗い出す                                                         | DEV  | done | 結果は対応結果の「洗い出した場所」                                                                                                                     |
| 2   | code の形を決め、schema 6 本を同じ形にそろえる                                                  | DEV  | done | `^[A-Z][A-Z0-9]{1,7}$`                                                                                                                                 |
| 3   | ロール定義の読み込みと検査を 1 か所にまとめ、`--owner`・カタログの検査・strategy の生成につなぐ | DEV  | done | `cli:src/shared/project-roles.ts`                                                                                                                      |
| 4   | 場合分けのテストを足す                                                                          | DEV  | done | `cli:tests/src/shared/project-roles.test.ts`。実行は親の検証                                                                                           |
| 5   | 標準・rulebook・ガイド・リファレンスと英語版・翻訳元のハッシュを合わせる                        | DEV  | done | `index stale-translations` は stale 0 件                                                                                                               |
| 6   | 使い捨てのリポジトリで、独自のロールを足して起票し、schedule を作る                             | DEV  | open | executor の sandbox では、`/tmp` と worktree の `tmp/` への書き込み、開発版の CLI を別の作業ディレクトリで動かすことができない。手順は対応結果に書いた |

## 5. 対応結果

### 5.1. 実施内容

- `pm-roles.yaml` に書いた独自の Role code を、名簿の `roles`、成果物カタログの `done_criteria.roles`、schedule の `owner`、`exec claim`・`exec scheduler` の `--owner`（と `SPECDOJO_OWNER`）で使えるようにした。登録簿の `owner` と `schedule strategy generate` の `--owner`・`--default-owner` は、もとから `pm-roles.yaml` の code を受け付けていた。
- 使える code は「標準の 8 つ」と「`pm-roles.yaml` に書いた code」の和集合とした。`pm-roles.yaml` が無い、または 8 つだけのプロジェクトでは、標準の 8 つだけが通り、今までと同じ結果になる。
- 変更は `cli` だけで、`vscode` は変えていない。`CHANGELOG.md`・保護された設定・文書の `status` は変えていない。

### 5.2. code の形

| 決めたこと       | 内容                                                                                                                                                           |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 使える文字と長さ | 英大文字で始まり、英大文字と数字だけの 2〜8 文字（`^[A-Z][A-Z0-9]{1,7}$`）。記号を外したのは、`-` が項目 ID と紛れ、`_` が Markdown で囲みを要るため           |
| 大文字と小文字   | 定義は大文字だけ。`--owner` と `SPECDOJO_OWNER` の値は、今までどおり大文字にそろえてから照合する                                                               |
| 標準との重なり   | 標準の code は標準ロールを指す。同じ code を 2 回書くと止まる。`Dev` のように大文字小文字だけが違う code は、`DEV`（標準ロール）と書くよう示して止まる         |
| 合わないとき     | `roles[<番号>]` の場所、何が悪いか、直し方（書くべき code、または形）を示して止まる。止まるのは `catalog validate`・strategy の生成・`--owner` の確認の 3 か所 |

### 5.3. 洗い出した場所

変えた場所:

| 場所                                                                          | 今までの制限                           | 変更                                                                         |
| ----------------------------------------------------------------------------- | -------------------------------------- | ---------------------------------------------------------------------------- |
| `cli:docs/specdojo/schemas/v1/pm-roles.schema.yaml` の `code`                 | 8 つの列挙                             | 形の `pattern` に変え、標準の 8 つは `examples` に残した                     |
| `cli:docs/specdojo/schemas/v1/dct.schema.yaml` の `done_criteria[].roles`     | 8 つの列挙                             | 形の `pattern` に変えた。無い code は `catalog validate` が見つける          |
| `cli:docs/specdojo/schemas/v1/sch-common.schema.yaml` の `Owner`              | 英大文字 2〜4 文字                     | 同じ形にそろえた                                                             |
| `cli:docs/specdojo/schemas/v1/pm-members.schema.yaml` の `RoleLabel`          | 英大文字 2〜4 文字                     | 同じ形にそろえた                                                             |
| `cli:docs/specdojo/schemas/v1/agent-members.schema.yaml` の `RoleLabel`       | 英大文字 2〜4 文字                     | 同じ形にそろえた                                                             |
| `cli:docs/specdojo/schemas/v1/pm-review-viewpoints.schema.yaml` の `RoleCode` | 長さの上限なし、`_` と `-` も可        | 同じ形にそろえた（狭めた）                                                   |
| `cli:src/exec/core.ts` の `--owner`・`SPECDOJO_OWNER`・名簿の先頭のロール     | 8 つの固定の一覧                       | 標準の 8 つと `pm-roles.yaml` の code に照合する                             |
| `cli:src/exec/commands.ts` の `exec scheduler`                                | 8 つに無いロールを持ち主の候補から外す | 同じ集合で絞る。案内の文に出す code も同じ集合にした                         |
| `cli:src/catalog/build.ts`・`cli:src/catalog/catalog.ts`                      | 検査なし（schema の列挙に任せていた）  | `catalog validate` が `done_criteria.roles` とロール定義の形・重複を検査する |
| `cli:src/schedule/strategy-generate.ts`                                       | `pm-roles.yaml` に無い owner を断る    | そのまま。ロール定義の形・重複のエラーを足した                               |
| `cli:src/shared/standard-roles.ts`                                            | 注記が schema の列挙を指していた       | 注記だけ直した                                                               |

変えなかった場所:

| 場所                                                             | 理由                                                                                               |
| ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `vscode` の拡張                                                  | ロールを扱う処理も、ロールの一覧も無い                                                             |
| 登録簿の `owner`（`register add`・`update` と個票の schema）     | もとから制限が無い。人の名前も書けるため、ロール定義との照合は足していない                         |
| `schedule strategy generate` の owner の照合                     | もとから `pm-roles.yaml` と照合している                                                            |
| plan の担当ロールの説明（`cli:src/exec/plans-core.ts`）          | ロール定義の名前と責務をそのまま載せ、観点が無いときは欠落の印を置く。独自のロールでも空にならない |
| agent と reviewer の選び方                                       | strategy と `exec-defaults` の設定で決まり、Role code を見ていない                                 |
| レビュー観点の解決（`cli:src/review/plan.ts`）                   | `role` を文字列として扱い、一覧に限っていない                                                      |
| ダッシュボード                                                   | 担当のロールを読んでいない                                                                         |
| `init` が作るロール定義と名簿                                    | 標準の 8 つを書く動きを残す（利用者の決定）                                                        |
| 実行の event・plan・result の schema の `owner`                  | 形の制限が無い                                                                                     |
| sample（`pm-roles-sample`・`pm-organization-sample`）と template | 標準の 8 つだけの例として正しいまま                                                                |

文書は、[[specdojo:people-and-organization-definition-standard|人と組織の定義標準]]（「独自のロールを足す」を追加、整合性ルールの確かめ方を更新）、[[specdojo:pm-roles-rulebook|ロール定義 作成ルール]]、[[specdojo:dct-rulebook|成果物カタログ 作成ルール]]、[[specdojo:review-guide|レビューガイド]]、[[specdojo:specdojo-config-reference|設定リファレンス]]、[[specdojo:command-reference-deliverables|コマンドリファレンス（成果物と計画）]]、[[specdojo:command-reference-exec|コマンドリファレンス（exec）]] の日本語版と英語版を直し、英語版 7 件の `translated_from.source_hash` を更新した。

### 5.4. 確かめた結果

- 開発版の CLI（`npm --prefix <cli> run dev`）で `exec claim --help`・`schedule strategy generate --help`・`catalog validate` の読み込みを確かめた。`index stale-translations` は 470 件すべて fresh。
- 場合分けは `cli:tests/src/shared/project-roles.test.ts` に書いた（code の形、ロール定義が無い・8 つだけ・一部だけ・独自あり、重複と形の誤り、`--owner` と名簿、カタログの `roles`、strategy の owner、plan の担当ロール、schema）。executor は流しておらず、親の検証で確かめる。型検査も同じ。
- 使い捨てのリポジトリでの確認は、executor では実行できなかった（作業内容の 6）。次の手順で確かめる。
  1. 空のディレクトリで `specdojo init --yes --project prj-0001 --name Example --provider none` を流す。
  2. `pm-roles.yaml` に `code: SEC`・`name: Security Engineer` を足し、名簿の `roles` に `SEC` を足す。
  3. `specdojo register add --project prj-0001 --type todo --title "脅威分析" --owner SEC --by <名簿の人>` で起票する。
  4. カタログの `done_criteria.roles` に `SEC` を書いて `specdojo catalog validate --project prj-0001` が通ること、`SCE` に変えるとエラーになることを見る。
  5. `specdojo schedule strategy generate --project prj-0001 --track <track> --default-owner SEC` と `specdojo build --only schedule --project prj-0001 --track <track>` で schedule を作り、`specdojo exec scheduler --project prj-0001 --by <名簿の人> --owner sec --dry-run` が通ること、`--owner SCE` が使える code を示して止まることを見る。
  6. `pm-roles.yaml` の `SEC` を `Sec` に変え、4 と 5 が場所と直し方を示して止まることを見る。

### 5.5. CHANGELOG に書く事項

0.23.0 に入れる。

- 追加: `pm-roles.yaml` に独自の Role code を書けるようにした。名簿の `roles`、成果物カタログの `done_criteria.roles`、schedule と登録簿の `owner`、`exec claim`・`exec scheduler` の `--owner` と `SPECDOJO_OWNER` で使える。標準の 8 つは今までどおり使える。
- 追加: Role code の形を「英大文字で始まる、英大文字と数字の 2〜8 文字」に決めた。形に合わない code と重複は、`catalog validate`・`schedule strategy generate`・`--owner` の確認が場所と直し方を示して止まる。
- 変更: `catalog validate` が `done_criteria.roles` を、標準の 8 つと `pm-roles.yaml` の code に照合する。今までは schema の検査（8 つの列挙）だけが見つけていた。
- 変更: 名簿と schedule の Role code の長さの上限を 4 文字から 8 文字に広げ、数字も使えるようにした。
- 変更（互換性）: レビュー観点の `role` の形を同じ形にそろえた。`_` や `-` を含む code、9 文字以上の code を観点のプロジェクト差分に書いていた場合は、schema の検査でエラーになる。

### 5.6. 残課題と判断を仰ぐ点

- 使い捨てのリポジトリでの確認（作業内容の 6）が残っている。
- レビュー観点の `role` の形を狭めた点は、互換性に触れる。今まで `pm-roles.yaml` に書けなかった code だけが当たるため、そろえる方を選んだ。戻す場合は `pm-review-viewpoints.schema.yaml` の `RoleCode` だけを元の `^[A-Z][A-Z0-9_-]*$` に戻す。
- 登録簿の `owner` は照合していないため、書き間違えた code はそのまま通る（今までと同じ）。照合を足すかは別の項目で決める。
- 名簿の `roles` は、claim の時に先頭のロールだけを照合する（今までと同じ）。名簿の読み込み時に全件を照合するかは別の項目で決める。
- `status` が `ready` の日本語の rulebook（ロール定義 作成ルールなど）の本文を直した。確定のやり直しと採点が要るかは、オーケストレーターが決める。

### オーケストレーターの確認（2026-12-28）

使い捨てのリポジトリで、残っていた手順を流した。`SEC`（Security Engineer）を足した結果は次のとおり。

- 足す前の `--owner sec` は、使える code と、`pm-roles.yaml` に足す案内を示して止まった。
- 足した後は、`register add --owner SEC`、カタログの `done_criteria.roles`、`schedule strategy generate --default-owner SEC`、schedule の生成（12 タスク、担当はすべて `SEC`）、`exec scheduler --owner sec`、`exec validate`、`dashboard build` が通った。
- `SCE` と書き間違えると、カタログ・strategy・`--owner` のどれでも止まった。
- `Sec` は `SEC` と書くよう、同じ code の重複は 1 つにするよう、場所つきで示して止まった。
- agent のタスクの plan に独自のロールの説明が載ることは、実物では見ていない（作った schedule が人のタスクだったため）。テストで確かめてある。
- 文だけを直した確定済みの rulebook は、`status` を変えない。型の見直しで、まとめて読む。

## 6. 関連ドキュメント

- [[specdojo:people-and-organization-definition-standard|人と組織の定義標準]]: code の形と独自のロールの正本。
- [[specdojo:pm-roles-rulebook|ロール定義 作成ルール]]: `pm-roles.yaml` の書き方。
- [[specdojo:review-guide|レビューガイド]]: 独自のロールのレビュー観点の足し方。
- PJR-4S1A: 利用者の決定（D-2）の出どころ。
