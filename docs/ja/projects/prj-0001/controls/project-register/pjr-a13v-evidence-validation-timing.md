---
specdojo:
  id: prj-0001:pjr-a13v-evidence-validation-timing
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
  registered_at: "2026-12-30T01:09:37Z"
  completed_at: "2026-12-30T01:32:53Z"
  conclusion: 親の検証ごとの所要時間と、失敗した検証の出力の末尾を証跡に残すようにした。ログが無くても原因と時間を追える
  derived_from:
    - PJR-KFGX
---

# PJR-A13V 実行の証跡に、検証ごとの所要時間と、失敗した検証の出力の抜粋を足す

## 1. 概要

今は計測とログのファイルにしか無い情報を証跡に残し、ログを Git に入れなくても原因と時間を追えるようにする

## 2. 入力

- 決定は PJR-KD66、調べた結果は PJR-A623 の「証跡にあるものと足りないもの」にある
- 所要時間は `cli:src/exec/parent-validation.ts` の `validation-end` を書く箇所で手元にある。証跡の schema は `cli:docs/specdojo/schemas/v1/exec-evidence.schema.yaml` で、定めていない項目を許さない
- 統合先は `cli` の `feature/lighten-run-records`（`hotfix/0.23.1` から切る）。0.23.1 に入れるかは indie が決める

## 3. 完了条件

- 親の検証の結果ごとに、開始時刻・所要時間・枠を待った時間が証跡に入る
- 失敗した検証（時間切れを含む）は、要約に加えて、伏せ字にした出力の末尾が数 KB まで証跡に入る。成功した検証には入らない
- 足した項目は schema で任意とし、これまでの証跡がそのまま検査を通る
- 再開と段の引き継ぎで、足した項目が失われない
- 秘密の値が抜粋に残らないことを、自動テストで確かめてある
- 日本語と英語のガイドに、証跡から時間と失敗の原因を読む方法を書いてある
- CHANGELOG は変えず、載せる文案を申し送りに書いてある
- 全体の検査は、親の検証で確かめる

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ                             |
| --- | -------------------------------- | ---- | ---- | -------------------------------- |
| 1   | 証跡の型・schema・書く処理を直す | DEV  | done | 業務データ辞書も合わせた         |
| 2   | 自動テストとガイドを足す         | DEV  | done | テストの実行は親の検証で確かめる |

## 5. 対応結果

### 5.1. 実施内容

- 親の検証の結果に、`started_at`・`duration_ms`・`gate_wait_ms` を足した。枠を待った時間は、まとめて流す検証の全体の値で、同じ回の検証はすべて同じ値を持つ。
- 失敗した検証（時間切れを含む）に、`output_tail` を足した。`stdout` と `stderr` の末尾を、それぞれ 4KiB まで残す。端末の制御コードを除き、伏せ字にしてから切り詰める。
- 検証の前に流すテストのコードの検査と、YAML の表示のページの作り直しの失敗にも、同じ項目が入る。変更の種類で流さなかった検証と、作業ツリーが無くて始められなかった検証には、時間も出力も入らない。
- 再開で検証を流し直すと以前の失敗が置き換わって消えるため、証跡の `superseded_failures` へ移して残すようにした（新しいほうから 20 件）。判定には使わず、reporter にも渡さない。
- 足した項目はすべて schema で任意とし、`schema_version` は上げていない。

### 5.2. 成果物

- コード: `cli:src/exec/validation-evidence.ts`（新規）、`cli:src/exec/parent-validation.ts`、`cli:src/exec/evidence.ts`、`cli:src/exec/validation-metrics.ts`、`cli:src/exec/reporter.ts`、`cli:src/exec/test-code-scan-gate.ts`、`cli:src/exec/worktree-yaml-pages.ts`
- schema と辞書: `cli:docs/specdojo/schemas/v1/exec-evidence.schema.yaml`、`cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-evidence.yaml`
- ガイド（日本語・英語）: `exec-outcome-guide.md` に「証跡から時間と失敗の原因を読む」を足し、`exec-operation-guide.md` から参照した
- テスト: `cli:tests/src/exec/validation-evidence.test.ts`（新規。秘密の値の確認を含む）と、既存の 4 ファイル

### 5.3. 確かめたこと

- このリポジトリの `execution/runs` にあるこれまでの `evidence.json` 3,613 件が、変えた schema の検査を通った。新しい項目を持つ見本も通った。
- `cli` のビルドが通った。自動テスト・型検査・lint は、親の検証で確かめる。executor は流していない。

### 5.4. 申し送り

- CHANGELOG は変えていない。「追加」に載せる文案: 「実行の証跡（`evidence.json`）に、親の検証ごとの開始時刻・所要時間・枠を待った時間と、失敗した検証の出力の末尾（伏せ字にして `stdout`・`stderr` それぞれ 4KiB まで）を残すようにしました。再開で検証を流し直しても、以前の失敗は `superseded_failures` に残ります。これまでの証跡はそのまま使えます（PJR-A13V）。」
- 既存の `summary` と失敗ログは、伏せ字の前に端末の制御コードを除いていない。色付きの出力で、制御コードの直後に鍵が続くと、伏せ字の規則に当たらないことがある。今回の範囲の外なので直していない。直すかの判断が要る。
- ログを Git に入れなくする変更では、ガイドの「evidence ディレクトリは Git の管理対象」などの記述も直す必要がある。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-kd66-project-repository-layout|プロジェクトリポジトリの重さを直す決定]]
- 調査: [[prj-0001:pjr-a623-run-records-usage-survey|実行の記録を読み書きする箇所の調査]]
- 影響先: [[specdojo:exec-outcome-guide|exec結果の判定・再開ガイド]]、[[specdojo:exec-operation-guide|exec運用ガイド]]
