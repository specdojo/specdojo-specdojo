---
specdojo:
  id: prj-0001:pjr-cfmz-init-exec-all-providers
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-31T10:48:20Z"
  block_reason: "executor validation failed or not run: npm run validate:history-links"
  derived_from:
    - PJR-MZ88
---

# PJR-CFMZ init で全 provider の実行の設定を置き、割り当ては選んだ provider だけにする

## 1. 概要

init の直後から agent に実行を任せられるようにし、後から別の provider を使うときの設定の追加と main の更新を無くす

## 2. 入力

- PJR-MZ88 の決定に従う。0.24.0 に入れる
- 全 provider を選んだ init --exec の出力は 54 ファイル、claude だけなら 32 ファイル（2026-12-31 に一時フォルダで確かめた）

## 3. 完了条件

- 新しいリポジトリで `init`（対話・オプションの両方）を流すと、選んだ provider によらず、全 provider の agent の定義・権限の設定・agent の名簿・起動の設定がそろう。project を作らない対話の `init` でも同じ。`--exec` は、付けても今までどおり動く。
- 難しさごとの割り当て（`routing`）と、利用者のリポジトリに書く `orch:` の npm script は、選んだ provider だけを使う。
- 割り当ての無い実行（schedule のタスク・grade など、名簿の優先順で選ぶもの）も、選んでいない provider の agent を自動では選ばない。利用者が agent を名前で指定したときは使える。
- `doctor` は、選んでいない provider の CLI が無くても警告しない。
- `orchestrator brief` は、`init` の直後に agent の実行の設定が無いという注意を出さない。
- 後から provider を選ぶ手順が 1 つのコマンドでできる。`init --exec --provider <name>`・`config scaffold --provider <name>` のどれを使うかは executor が決める。利用者が直した名簿・割り当てを消さずに足す。今は 2 つ目の provider を足しても、既存の 2 ファイルに何も足されない。
- `init` の時点で利用者のリポジトリに検査の npm script が無いと、親の検証（`parent_validations`）が空のままになる。後から script を足したときに反映する方法があるかを確かめ、無ければ小さく直すか、残課題に書く。
- 既存のリポジトリは、設定を変えずに今の形のまま動く。`update` が、使っていない provider のファイルを勝手に足さない。
- 使っていない provider のファイルを置くことで、ほかの道具の動きが変わらないか（例: リポジトリの根の `opencode.json`、`.github/agents/`）を確かめ、結果を対応結果に書く。
- onboarding の skill とオーケストレーター本文に変更が要るときは、文案を個票の対応結果と報告の `handoff` に書く。保護された設定（agent の定義・skill・名簿・npm の設定など）は変えない。
- `init`・`doctor`・設定のガイドとリファレンスを、日本語版と英語版の両方で直す。
- 足した動きの単体テストと、必要な結合テストがある。全件のテストは親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。
- 迷った点は executor が決め、内容と理由を個票の対応結果に書く。`CHANGELOG.md` は変えず、個票の対応結果に区分と文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
