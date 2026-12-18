---
specdojo:
  id: prj-0001:pjr-bayz-doc-grade-periodic
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-16T14:44:38Z"
  due_on: null
  completed_at: "2026-12-18T00:02:14Z"
  conclusion: grade に --doc-type と --standard-changed を足し、メタ情報のない文書を飛ばすようにして cli の develop へ取り込んだ（6f945a5）。
  derived_from:
    - PJR-C5HG
  depends_on:
    - PJR-VD9B
  commit_type: feat
  commit_scope: grade
---

# PJR-BAYZ guide・standard などを、文書を並べずに選んで定期に grade できるようにする

## 1. 概要

本文が変わった guide などが定期の採点から漏れるため、種類でまとめて選べるようにする

## 2. 入力

- 2026-12-16、indie が、epic を起票して grade から手直しまでを一気に進めること、Claude だけでなく agy も使うことを依頼した。push とリリースは含まない

- 版の計画（indie、2026-12-17）: 0.19.0 に含める

## 3. 完了条件

- 前提: guide・standard・reference・philosophy は、成果物カタログ（`dct-framework-docs.yaml`）に載せてある（PJR-VD9B）。カタログから選ぶ `--target deliverable` で足りる部分は作らない。
- `grade list` と `grade run` の `--target deliverable` の自動の選び方が、カタログにある、SpecDojo のメタ情報を持たない文書（例: `typescript.instructions.md`）1 件で全体を止めない。その文書を警告に出して飛ばし、残りを選ぶ。`--path` で明示したときは今のとおり止める。当たる例のテストがある。
- guide・standard・reference・philosophy のうち、本文が変わったものと記録のないものを、文書を 1 件ずつ書き並べずに選べる。今は `--path` で明示する必要がある。選び方（`grade` の引数か、job の入力か）は executor が決め、理由を対応結果に書く。非推奨の文書は選ばない。
- 今の `--target kata`・`--target deliverable` の既定の選び方は変えない。
- `<type>-authoring-standard` の本文が変わったとき、その種類の文書を採点し直す対象として選べる。
- 定期の採点（`rtn-grade-recheck` などの今の routine と job）に入れる定義の案を、対応結果に書いている。有効にするかと時刻・評価者・1 回の上限は利用者が決めるため、routine は `enabled: false` のままにする。
- 1 回に採点する件数の上限を指定できる（今の引数で足りるならそれを使う）。
- 単体テストがあり、コマンドリファレンスの `grade` の節が実装に揃っている。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に区分と行の文案を書く。依存、`package.json`、保護された設定は変えない。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業                                                 | 担当               | 状態 | メモ                                                                                                       |
| --- | ---------------------------------------------------- | ------------------ | ---- | ---------------------------------------------------------------------------------------------------------- |
| 1   | 完了条件の内容を直す                                 | DEV                | done | cli の `grade` の選び方・単体テスト・コマンドリファレンスを直した。内容は「対応結果」                      |
| 2   | 差分を読み、実物で確かめて cli の develop へ取り込む | オーケストレーター | open | executor の担当外（実物の `grade list` の実行は sandbox で承認が要り、取り込みはオーケストレーターが行う） |

## 5. 対応結果

### 5.1. 実施内容

- カタログからの自動の選び方（`--target deliverable` で `--path`・`--kata` なし）で、SpecDojo のメタ情報を持たない文書を `grade: skipped <path>: ...` と警告して飛ばし、残りを選ぶようにした。これまでは Markdown を絞り込みの段で読んだときに `typescript.instructions.md` などで全体が止まっていた。`--path` で明示した文書は今のとおりエラーで止まる。`--target kata` の選び方は変えていない。
- 選び方は `grade` の引数にした。`--doc-type <type>`（繰り返し・カンマ区切り、成果物だけ）は `specdojo.type` が一致し `status: deprecated` でない文書だけに絞る。ほかの条件と AND で組むため、`--doc-type guide,standard,reference,philosophy --changed-only` で「本文が変わったもの」と「記録のないもの」を選べる。理由: 選択の規則を `grade list`・`grade run` の 1 か所に置けば、手動の実行・job・routine が同じ結果になり、job は `grade list` に引数を足すだけで済む。job の入力だけで解くと、種類での絞り込みを job の shell で frontmatter を読んで行うことになり、規則が CLI の外へ分かれる。
- `--standard-changed`（成果物だけ）を足した。guide・philosophy・standard・reference のうち、評価の後に `<type>-authoring-standard.md` の内容が変わった文書を選ぶ。判定は日時ではなく内容の hash で、`grade apply` がこれらの種類の文書でサイドカーの `source_hashes` の `authoring-standard` に標準の SHA-256 を記録する。記録のない結果は初回だけ変更として選ぶ。未評価・非推奨・標準そのものは選ばない。`--changed-only` の判定には使わないため、既定の選び方は変わらない。
- 1 回の件数の上限は、今の `grade run --limit` で足りるため引数を足していない。
- `grade run` は `--doc-type`・`--standard-changed` を指定したときだけ run の要求（再開の照合）に含める。この版より前に始めた run を同じ `--run-id` で再開できる。
- 単体テストを `cli:tests/src/grade/triggers.test.ts` に足した（メタ情報のない文書を飛ばす・`--path` では止まる・種類と非推奨の絞り込み・kata での拒否・標準の hash の記録・標準の変更での選択）。
- コマンドリファレンスの `grade` の節（[[specdojo:command-reference|コマンドリファレンス]]）を実装に揃えた。guide などは `--path` が要るという古い記述を直し、新しい 2 つの引数・メタ情報のない文書の扱い・例を足した。

### 5.2. 変更ファイル

- `cli:src/grade/target-discovery.ts`
- `cli:src/grade/targets.ts`
- `cli:src/grade/core.ts`
- `cli:src/grade/command-shared.ts`
- `cli:src/grade/command-run.ts`
- `cli:src/grade/command-plan.ts`
- `cli:src/grade/command-apply.ts`
- `cli:src/grade/command-inspect.ts`
- `cli:tests/src/grade/triggers.test.ts`
- `cli:docs/ja/specdojo/references/command-reference.md`

### 5.3. 定期の採点に入れる定義の案

有効にするか・時刻・評価者・1 回の上限は利用者が決める。routine は `enabled: false` のまま足す案である。今回は job と routine のファイルを変えていない。

`job-grade-deliverable` に次の 2 つの入力を足す。

- `doc_types`（string、既定 `""`）: 空でなければ、選択のすべての `grade list` に `--doc-type {{inputs.doc_types}}` を足す。
- `standard_changed`（boolean、既定 `false`）: `true` のとき `grade list ... --standard-changed` の結果を和集合に足す。「条件がないときは全件」の判定と `run.idempotency_key` にも 2 つを足す。

routine の案（`routines/rtn-grade-framework-docs.yaml`）:

```yaml
id: rtn-grade-framework-docs
name: guide・standard・reference・philosophy の定期評価
description: 本文が変わった、記録のない、または書き方の標準が変わった guide などを評価する。
enabled: false
trigger:
  cron: "30 5 * * *"
  timezone: Asia/Tokyo
action:
  kind: job
  job: job-grade-deliverable
  inputs:
    period: "{{scheduled_at | iso_week}}"
    by: _UNDECIDED_
    limit: "10"
    doc_types: guide,standard,reference,philosophy
    changed_only: "true"
    standard_changed: "true"
    incomplete: "true"
policy:
  missed_run: skip
  overlap: skip
```

`changed_only` は記録のない文書も選ぶため、`ungraded` は要らない。`rtn-grade-recheck`（`job-grade-kata`）とは job が違うため、既存の routine は変えずに別の routine にする案とした。

### 5.4. CHANGELOG に書く事項

- 区分 Added: `grade list`・`grade run` などに `--doc-type <type>` を追加。guide・standard などを種類でまとめて選べる（非推奨の文書は選ばない）。
- 区分 Added: `--standard-changed` を追加。書き方の標準（`<type>-authoring-standard.md`）の変更後に、その種類の文書を採点し直す対象として選べる。`grade apply` は `source_hashes` に `authoring-standard` を記録する。
- 区分 Fixed: `--target deliverable` の自動の選び方が、カタログにある SpecDojo のメタ情報を持たない文書 1 件で止まらず、警告して飛ばすようにした。

### 5.5. 残課題

- オーケストレーターが、実物のカタログで `grade list --target deliverable --project prj-0001 --doc-type guide,standard,reference,philosophy --changed-only` と `--standard-changed` を流して確かめる（executor の sandbox では CLI の実行に承認が要り、流していない）。
- 定期の採点の定義（上の案）を入れるかは利用者が決める。

## 6. 関連ドキュメント

- [[prj-0001:pjr-c5hg-doc-grade-1216|PJR-C5HG]]: 起票元。
- [[prj-0001:pjr-vd9b-doc-grade-catalog-schedule|PJR-VD9B]]: guide などをカタログに載せた前提。
- [[prj-0001:dct-framework-docs|成果物カタログ（ガイドと標準）]]: 選ぶ対象のカタログ。
- [[specdojo:command-reference|コマンドリファレンス]]: `grade` の節を更新した。
