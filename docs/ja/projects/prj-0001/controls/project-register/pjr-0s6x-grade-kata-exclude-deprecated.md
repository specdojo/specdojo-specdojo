---
specdojo:
  id: prj-0001:pjr-0s6x-grade-kata-exclude-deprecated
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
  registered_at: "2026-12-25T00:16:23Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T00:28:38Z"
  conclusion: 型をまとめて採点するとき、非推奨の文書を対象から外すようにした
  derived_from:
    - PJR-4ZZ7
  commit_type: fix
  commit_scope: grade
---

# PJR-0S6X grade で型をまとめて選ぶとき、非推奨の文書を対象から外す

## 1. 概要

非推奨の型は手本に使わず直さないため、型をまとめて採点するときや要修正を選ぶときの対象から外す。名指しすれば採点できる

## 2. 入力

- indie が 2026-12-25 に、PJR-4ZZ7 の Q-11 をお勧めの案 (a)（非推奨の完成例は直さず、採点の対象から外す）で進めることを承認した。変更は `cli` の feature ブランチに入れる
- `src/grade/target-discovery.ts` では、`--doc-type` と `--standard-changed` は非推奨の文書を除くが、型をまとめて選ぶときは除かない。`grade list --target kata --verdict needs-work` に `atc-index-sample`・`atc-sample`・`imp-test-sample` が出る

## 3. 完了条件

- 型（`--target kata`）を `--path`・`--kata` で名指しせずに選ぶとき、`specdojo.status` が `deprecated` の文書を対象にしない。`grade list`・`grade plan`・`grade run` のほか、同じ選び方を使う絞り込み（`--changed-only`・`--verdict` など）でも同じになる。YAML の型も含める。
- `--path` か `--kata` で名指しした非推奨の文書は、これまでどおり選べる。
- 除いた文書があることを、件数と名指しの方法が分かる形で標準エラー出力に 1 行で知らせる。`grade list` の標準出力（パスの一覧）と機械可読の出力は変わらない。
- 成果物（`--target deliverable`）の選び方と、保存済みの採点の結果は変えない。ダッシュボードなど、採点の結果を集計する所に非推奨の型が残るかを確かめ、残るなら直さずに対応結果に書く。
- 再現するテストを先に足し、直す前に落ちて直した後に通ることを、対応結果に書く。
- コマンドリファレンス（grade）の説明を日英とも合わせ、`index stale-translations` で古い翻訳が 0 件になる。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く。保護された設定は変えない。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                   |
| --- | -------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 選び方の共通の入口 `discoverGradeTargets` で外す。集計する所も確かめた |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 再現するテストを先に足した                                             |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 全件のテスト・lint・型検査は親の検証、`docs:build` は統合の後          |

## 5. 対応結果

### 5.1. 実施内容

- `cli:src/grade/target-discovery.ts`: `--target kata` で `--path`・`--kata` の名指しがないとき、`specdojo.status`（YAML はルートか `x-spec-meta` の `status`）が `deprecated` の文書を、ほかの絞り込みより前に外す。`grade list`・`grade plan`・`grade run` は同じ入口を使うため、どれも同じになる。成果物の選び方は変えていない。
- 外した件数と、`--path` か `--kata` で名指しする方法を、標準エラー出力に 1 行で知らせる（`cli:src/grade/messages/ja.ts`・`en.ts`）。件数は、`--kind` で絞った後、`--verdict` などで絞る前の数である。標準出力は変えていない。
- `cli:src/grade/command-plan.ts`: `--random-reference` は候補を選ぶために 2 回目の選択をするため、2 回目は知らせず、1 行に保つ。
- コマンドリファレンス（grade）の「対象の選択」に、日英とも説明を足した。`index stale-translations` は stale 0 件（467 件すべて fresh）。
- 非推奨の文書を外して 0 件になる場合は、設定の誤りではないため成功とした。
- 同じ入口を使う内部用の `grade validate`・`grade apply` なども、名指ししなければ非推奨の型を対象にしない。

### 5.2. テスト

`cli:tests/src/grade/discovery-kata.test.ts` に 10 件を足した。直す前は 8 件が落ち（残る 2 件は、名指しと成果物の選び方が変わらないことの確かめで、直す前から通る）、直した後はファイルの 16 件がすべて通った。

実際の型でも、`grade list --target kata --kind sample` が非推奨の 21 件を外して 1 行で知らせ、`atc-index-sample`・`atc-sample`・`imp-test-sample` が出ないことを確かめた。prj-0001 の採点の結果を使う `--verdict needs-work` は、直した版では流しておらず、単体テストで確かめた。

### 5.3. 採点の結果を集計する所

ダッシュボードの「Grade」（`cli:src/dashboard/dashboard.ts`）は、保存済みの結果をすべて読み、文書の `status` を見ない。このため、非推奨の型が verdict 別件数・要再確認・最低スコアの 5 件・全件の表に残る。完了条件のとおり直していない。

### 5.4. 残課題

- ダッシュボードの集計から非推奨の型を外すかは、別に判断する。
- 本体の開発者向けの `cli:tools/grade/run-per-document.sh` は、選択条件を付けずに型の全件を流すとき、`grade list` を使わず `find` で列挙するため、非推奨の型も対象に入る。選択条件を付けたときは `grade list` を使うため外れる。今回の完了条件の外なので変えていない。

### 5.5. CHANGELOG に書く事項

区分は「変更」とする。

- `grade list`・`grade run` などで型（`--target kata`）をまとめて選ぶとき、非推奨（`status: deprecated`）の文書を対象から外すようにしました。外した件数は標準エラー出力に出ます。採点するときは `--path` か `--kata` で名指ししてください（PJR-0S6X）。

## 6. 関連ドキュメント

- 元の問いとお勧めの案: [[prj-0001:pjr-4zz7-tza8-triage-samples]] の Q-11
