---
specdojo:
  id: prj-0001:pjr-cr0d-agent-planning-commands-allowed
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
  registered_at: "2026-12-26T15:25:33Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-27T00:23:16Z"
  conclusion: 計画の todo が使う 5 つのコマンドを、agent の環境で通すようにした
  derived_from:
    - PJR-E0ZP
---

# PJR-CR0D 計画の todo が使うコマンドを、agent の環境で通す

## 1. 概要

agent の環境でコマンドを拒む変更で、catalog と strategy の計画の todo が進められない（再現済み）。通すコマンドの判断を待つ。

## 2. 入力

- indie の承認（2026-12-27）: 計画の todo で agent が使う 5 つのコマンド（catalog plan prompt・catalog plan scaffold・catalog scaffold・schedule strategy generate・schedule build）を通す。commit の付いた形は拒む。ほかのコマンドへは広げない

## 3. 完了条件

- 始める前に、利用者（indie）が agent に通すコマンドを決めてある。
- `catalog plan prompt`・`catalog plan scaffold`・`catalog scaffold`・`schedule strategy generate`・`schedule build` を、`catalog-planning`・`strategy-planning` の todo を受けた agent が完了条件の手順どおりに流せるか、runner が生成する形に変えてある。通すときは、commit などの付いた形を拒む。
- plan の文に出る SpecDojo のコマンドが、すべて agent の環境で通ることをテストで固定してある。リファレンスの一覧も合う。
- 変更履歴のファイル（この項目で明示した場合を除く）・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                             |
| --- | ------------------------------------ | ---- | ---- | ------------------------------------------------ |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | done | 許可一覧に 5 つのコマンドが無いことを確かめた    |
| 2   | 直してテストを足す                   | DEV  | done | 許可一覧・plan の文・日英のリファレンスを直した  |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 変えた範囲のテストは成功。全件は親の検証に任せる |

## 5. 対応結果

### 5.1. 実施内容

- `cli:src/shared/agent-role.ts`: 承認された 5 つのコマンドだけを許可一覧に足した。どれにも今は `--commit` が無いが、後から足されても拒むよう `forbid` を付けた。
- `cli:src/shared/messages/ja.ts`・`en.ts`: review の plan に出る「採点し直すコマンド」（`grade run`）に、人かオーケストレーターが流すことを書いた。
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md` と英語版: 通すコマンドの一覧と説明に 5 つを足し、英語版の翻訳元のハッシュを更新した。
- `cli:tests/src/commands/agent-role-guard.test.ts`: 次の 3 点を固定した。
  - 5 つのコマンドが通り、`--commit` の付いた形は拒まれる。
  - 日英の plan の雛形と差し込む文にある `specdojo` のコマンドが、人が流すものを除いてすべて通る。
  - 日英のリファレンスの一覧が、許可一覧と一致する。

### 5.2. 判断

- plan の文には、agent の環境で拒まれるコマンドが 4 つ残る。context の担当者（人）が流す `exec claim`・`exec complete`・`deliverable scaffold` と、採点し直しの `grade run` である。承認の範囲は 5 つのコマンドなので許可は広げず、テストに例外として文の ID ごとに並べた。例外に無いコマンドが plan の文に増えると、テストが失敗する。

### 5.3. 検証

- 変えた範囲のテスト（4 ファイル、141 件）が成功した。型検査・lint・全件のテストは親の検証で確かめる。
- 計画の todo を実際の agent に流す確認と、実物の CLI に agent の目印を付けて 5 つを起動する確認はしていない（executor の環境では、CLI のソースからの起動に承認が要るため）。

### 5.4. CHANGELOG に書く事項

- 区分: 変更（`[Unreleased]` の PJR-0ETK の項に足す）
- 文案: 計画の todo（`catalog-planning`・`strategy-planning`）の plan が使う `catalog plan prompt`・`catalog plan scaffold`・`catalog scaffold`・`schedule strategy generate`・`schedule build` は、agent の環境でも通します（PJR-CR0D）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-e0zp-unreleased-docs-review]]: 指摘の元
- [[specdojo:command-reference-orchestrator]]: 通すコマンドの一覧
