---
specdojo:
  id: prj-0001:pjr-pwqj-update-delegates-to-updater
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-19T00:54:45Z"
  due_on: "2026-12-24"
  block_reason: "integrate failed: cli: cli: commit failed: test: FAIL  /unit/ tests/src/shared/provider-scaffold.test.ts > buildProviderScaffoldPlan > maps OpenCode agents to .opencode/agents and opencode.json to rep…"
  derived_from:
    - PJR-14Z3
  depends_on:
    - PJR-370Y
---

# PJR-PWQJ specdojo update を、更新の道具 @specdojo/update を呼ぶだけにする

## 1. 概要

PJR-14Z3 の決定による。本体の update は道具を npx で呼び、配った写しの確かめ（--files-only）だけを本体に残す。文書とリリースノートの文案を道具を使う形に直す。

## 2. 入力

- 版の計画（indie、2026-12-19）: 0.19.0 に含める。期限は 12/24。PJR-370Y（道具の実装）が cli develop に入ってから流す。

## 3. 完了条件

- PJR-14Z3 の決定に従い、本体の `specdojo update` を、更新の道具 `@specdojo/update` を呼ぶだけにする（`npx --yes @specdojo/update@latest` に引数をそのまま渡す。`--to`・`--dry-run`・`--yes` など）。道具を取れないとき（ネットワークが無いなど）は、その旨と手で流すコマンドを示して終了コード 1 で止まる。
- `specdojo update --files-only`（配った写しの確かめ）は本体に残す（道具の最後の段がこれを呼ぶため）。そのほかの今の `update` の処理（入れる前の確かめ、CHANGELOG の表示、導入）のうち道具へ移ったものは本体から外し、残すものとの境目を対応結果に書く。
- `notice` の文の段（今の `steps` の文字列）と新しい形の段（`run`・`edit_config`・`manual`）を、`notice list`・`notice apply`・`doctor` が今までどおり示せることを確かめる（PJR-370Y で `noticeStepText` を足した）。
- コマンドリファレンスの `update` の章、クイックスタートの更新の節、スキーマ版管理標準の移行の書き方を、道具を使う形に直す。リリースノートと CHANGELOG の冒頭に置く「0.18.x から上げるときは `npx @specdojo/update` を流す」の文案を対応結果に書く。
- 単体テスト（引数を渡すこと、道具が取れないときの表示、`--files-only` が本体で動くこと）を足す。`CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。型検査・テスト・lint は親の検証で通す。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
