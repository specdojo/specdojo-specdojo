---
specdojo:
  id: prj-0001:pjr-s7x7-review-grade-context-staleness
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T22:00:59Z"
  due_on: "2027-01-05"
  block_reason: "integrate failed: cli: pre-integration check failed (no repository was integrated in this attempt): cli: merge conflicts with feature/day-1226-code: docs/en/specdojo/guides/review-guide.md, docs/ja/pr…"
  derived_from:
    - PJR-9T1P
  commit_type: fix
  commit_scope: grade
---

# PJR-S7X7 review の前の鮮度の判断が、依存先と型の変化を見ない

## 1. 課題内容

採点の鮮度を対象の文書の内容だけで判断するため、依存先や型が変わっても古い採点のまま review に進む

## 2. 入力

- 2026-12-26 の監査で見つかり、indie が同じ日に起票と対応を承認した
- 照合の結果（PJR-9T1P）: `src/review/grade.ts` は `content_hash` だけを比べる。BAC-02 と BAC-07 の C-07 に足りない
- 選定（`grade run --dependency-changed` など）は、依存先と rulebook の変化を内容のハッシュで見つけられる

## 3. 影響範囲

| 観点         | 影響                                            |
| ------------ | ----------------------------------------------- |
| スコープ     | review の前の採点の鮮度の判定。採点の枠の使用量 |
| スケジュール | 影響なし                                        |
| コスト       | 小さい                                          |
| 品質         | 古い根拠での合格や完了を防ぐ                    |
| 関係者       | review を含む schedule を使う人                 |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | `classifyReviewGrade` が内容のハッシュだけを比べる                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 対応策   | 保存された `source_hashes` と、依存先・型の今の内容を比べて判定する                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 依存事項 | なし                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 完了条件 | 1. 依存先の文書か型（rulebook・標準・観点）の内容が採点の後に変わったら、review の前に採点し直す。内容が変わらない再採点だけでは古いとみなさない。 2. 採点し直せないときの扱いは今の決まり（`grade-stale`）のままとする。採点の枠を必要以上に使わないよう、判定の範囲を対応結果に書く。 3. review の手順の鮮度の確認に型の変化が入り、テストと日英の文書がそろう。 共通: `CHANGELOG.md`・保護された設定・文書の `status` は変えず、文案と設定の案を対応結果に書く（設定の案は報告の `handoff` にも書く）。日英の文書とテストをそろえ、変えた範囲の検査を流す。全件のテストと lint は親の検証で確かめる。 |

## 5. 対応結果

### 5.1. 実施内容

- `cli:src/grade/changed-sources.ts`（新規）: 評価結果の `source_hashes` と、依存先・型・観点の今の内容のハッシュを比べ、変わった根拠を返す。
- `cli:src/grade/viewpoints-source.ts`（新規）と `cli:src/grade/targets.ts`: 文書に適用される観点とルーブリックのハッシュを、`source_hashes` の新しいキー `viewpoints` に記録する。schema（`grade-result.schema.yaml`）にも加えた。
- `cli:src/review/grade.ts`: 内容が同じでも、根拠が変わっていれば古い結果とみなして review の前に採点し直す。根拠を比べられないときも最新とはみなさない。review plan の鮮度に、変わった根拠の名前を示す。
- `cli:src/exec/run/schedule-prepare.ts`・`plans-core.ts`・`review-kata.ts`: review の前の採点、review plan の表示、型の整備の review の完了前の確認で、同じ判定を使う。
- `cli:src/exec/reporter-validation-applicability.ts`: review の担当が `--dependency-changed`・`--rulebook-changed`・`--standard-changed` の確認を失敗として記録しても、`--changed-only` と同じく verdict で判断し、それだけでは止めない。
- 文書: review の手順（`xrp-common-conventions-template.md`）、レビューガイド、grade のコマンドリファレンスの日英と、[[bac-task-completion|業務受入条件（タスクの評価と完了）]] の BAC-02・BAC-07 の確認状況。
- テスト: `cli:tests/src/grade/changed-sources.test.ts`（新規）のほか、review・grade・exec の既存のテストを追加・更新した。grade の結果の snapshot 3 件は、`viewpoints` の記録が増えたため更新した。

### 5.2. 判定の範囲

比べるのは内容のハッシュだけで、依存先や型を採点し直しただけでは古いとみなさない。採点し直すのは、これから review する文書だけである。

| 根拠                                                | 対象の文書                             | 評価時の記録がない結果の扱い                     |
| --------------------------------------------------- | -------------------------------------- | ------------------------------------------------ |
| 依存先（`depends_on`）                              | 成果物                                 | 古いとみなす                                     |
| rulebook                                            | rulebook を宣言した文書                | 古いとみなす                                     |
| 書き方の標準                                        | guide・philosophy・standard・reference | 古いとみなす                                     |
| 観点とルーブリック                                  | すべて。文書に適用される観点だけ       | ルーブリックの版だけを比べ、同じなら最新とみなす |
| 観点が宣言した突き合わせ先（カタログ・Schedule 等） | 成果物                                 | 古いとみなす                                     |

- 観点は、これまでの結果のどれにも記録がない。古いとみなすと、review のたびに一度は採点し直すことになるため、版だけを比べることにした。次の採点から内容で比べる。
- rulebook の記録がない結果は、prj-0001 では 619 件のうち 344 件ある（rulebook を宣言しない文書を含む）。該当する文書は、次に review するときに一度だけ採点し直す。
- 突き合わせ先も含めた。review の手順の `--changed-only` がすでにこれを古いと判定するため、runner だけが見逃すと、review が `grade-stale` で止まって手動の採点が要る。Schedule やメンバー定義を変えた後の review では、採点が 1 回増える。
- 採点し直せないときの扱い（3 回まで試し、だめなら blocked。verdict は `grade-stale` など）は変えていない。

### 5.3. 残る制約

- npm package に同梱した rulebook の変化は、`grade list --rulebook-changed` と同じく見つけない。package の更新で rulebook だけが変わった場合が当たる。このため BAC-02・BAC-07 の確認状況は「一部不足」のままとした。
- 観点の変化は `grade list` の条件では選べない。review の担当は、runner が plan に示す鮮度で確かめる。

### 5.4. CHANGELOG に書く事項

- 不具合修正: 依存先の文書、rulebook、書き方の標準、観点の内容が採点の後に変わったとき、review の前に採点し直すようにしました。これまでは、対象の文書の内容が同じなら古い採点のまま review に進んでいました。評価結果の `source_hashes` に `viewpoints` を記録します。依存先や rulebook などの記録がない古い評価結果は、次の review の前に一度だけ採点し直します（PJR-S7X7）。

保護された設定の変更は要らない。

## 6. 関連ドキュメント

- [[bac-task-completion|業務受入条件（タスクの評価と完了）]]: BAC-02 と、BAC-07 の C-07
- [[specdojo:review-guide|レビューガイド]]: review の前の採点と鮮度の判定
- [[specdojo:command-reference-grade|CLIコマンドリファレンス（grade）]]: `source_hashes` の記録と選定の条件
- [[prj-0001:pjr-9t1p-task-completion-acceptance-check|PJR-9T1P]]: 照合の結果
