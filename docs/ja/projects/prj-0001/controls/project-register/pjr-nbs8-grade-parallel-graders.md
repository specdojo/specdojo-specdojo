---
specdojo:
  id: prj-0001:pjr-nbs8-grade-parallel-graders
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
  registered_at: "2026-12-15T12:44:18Z"
  block_reason: "parent validation failed: cli:test-docs"
---

# PJR-NBS8 grade run で複数の文書を評価役を振り分けて並べて評価できるようにする

## 1. 概要

grade run は project ごとに 1 本ずつ文書を順に評価するため、26 文書で約 2.5 時間かかった。1 つの run の中で評価役（claude・codex・agy）を振り分けて並べ、結果の書き込みだけを順にする

## 2. 入力

- 2026-12-15、indie の依頼: grade を claude 3・codex 1・agy 2 で並べて早く終わらせたい。今の CLI は project の grade のロックで直列になり、agy の同時実行は exec-defaults で 1 のため、そのままではできなかった
- 1 文書あたり codex（sol-review-executor）で約 6 分かかった（run kata-cbt-k-and-592z-grade）

## 3. 完了条件

- `specdojo grade run` が、1 つの run の中で複数の文書を並べて評価できる。並べる数と評価役の振り分けを指定できる（例: `--parallel <n>` と、`--by` の繰り返しで評価役を並べる。claude 3・codex 1・agy 1 のような混ぜ方を表せる）。指定の仕方は設計で決め、対応結果に書く。
- 評価役ごとの同時実行の上限（`.specdojo/exec-defaults.yaml` の `providers.<provider>.max_concurrency`。agy は 1）を守る。上限を超える指定は、超えた分を待たせるか、始める前に止めて理由を示す。
- 結果のファイル（文書ごとの grade の結果と基準）への書き込みと commit は、今と同じロックの下で 1 本ずつ行う。並べるのは agent の評価だけとし、project の grade のロック（`grade/generated/run.lock`）の意味は変えない。
- 途中で止めたとき（`exec stop`・SIGINT）は、評価中の文書を終えずに止め、終わった文書の結果は失わない。同じ `--run-id` での再開で、残りと途中で止めた文書だけを評価する。
- rate limit の代わりの評価役（`--fallback-by`）が、並べた評価役ごとに働く。
- テスト（並べた評価、上限、止めと再開、結果の書き込みが重ならないこと）があり、コマンドリファレンスと CHANGELOG に書く事項を対応結果に書いている。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
