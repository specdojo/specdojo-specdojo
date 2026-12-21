---
specdojo:
  id: prj-0001:pjr-1kts-attach-test-windows-ebusy
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  owner: DEV
  registered_at: "2026-12-19T14:12:09Z"
  due_on: "2026-12-26"
  block_reason: "parent validation failed: cli:lint-ts"
  derived_from:
    - PJR-556R
---

# PJR-1KTS Windows で attach のテストの片付けが EBUSY で揺れて失敗するのを直す

## 1. 概要

tests/src/orchestrator/attach.test.ts の「runOrchestratorAttach with the watch in another process」の afterEach の rmSync が、Windows の CI で一時フォルダを消せず EBUSY で失敗することがある。子のプロセスの終わりを待つなどで揺れをなくす。

## 2. 入力

- 2026-12-19 の PR #6 の Onboarding の windows-git-bash で失敗し、job のやり直しで通った。maxRetries 20・retryDelay 100 でも足りなかった。12/18 の Onboarding の失敗も同じ揺れの可能性がある。

## 3. 完了条件

- `cli:tests/src/orchestrator/attach.test.ts` の「runOrchestratorAttach with the watch in another process」で、後片付けの前に、テストが起動した子のプロセスがすべて終わったことを待つ。`rmSync` の再試行の回数や待ち時間を増やすだけの直し方はしない。
- 子のプロセスを止める処理（`createWatchProcess` の `close()` など）が、終わりを待てる形をすでに持つか確かめる。製品のコードを変える場合は、終わりを待てるようにするだけに留め、利用者から見える動きを変えない。変えたら対応結果に理由を書く。
- 待つ処理に上限の時間を設け、上限を超えたら、どの子が残ったかが分かる失敗にする。テストが黙って長く止まらないようにする。
- 同じテストファイルのほかの describe や、ほかの attach のテストに同じ片付けの書き方があれば、同じ直し方にそろえる。
- Linux で、対象のテストを続けて 20 回流して通ることを確かめる（`--repeat` などを使ってよい）。Windows の CI では流せないので、Windows で揺れが消える理由を対応結果に書く。
- `CHANGELOG.md` は変えない（テストだけの直しなら書く事項は無いと対応結果に書く）。一時ファイルを残さない。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
