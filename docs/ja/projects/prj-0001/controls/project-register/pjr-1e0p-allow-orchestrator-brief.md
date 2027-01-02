---
specdojo:
  id: prj-0001:pjr-1e0p-allow-orchestrator-brief
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2027-01-02T06:45:24Z"
  derived_from:
    - PJR-9X1J
---

# PJR-1E0P 許可の雛形に、読むだけの orchestrator brief を足す

## 1. 概要

オーケストレーターが起動時に必ず読む orchestrator brief が配る許可の雛形に無く、画面の無い起動では断られる

## 2. 入力

- indie の承認（2027-01-02）: 伝言の仕組みを、3 点の直し、Codex との試し、画面への知らせの順に進める。許可の雛形に読むだけの `orchestrator brief` を足すことも含む
- 0.24.0 に入れる（cli の develop へ）。伝言のブランチとは分ける

## 3. 完了条件

- Claude と Codex の、個別のオーケストレーターと統括の許可の雛形で、`specdojo orchestrator brief` と `npx specdojo orchestrator brief` を確認なしで実行できる。ほかの provider の雛形は、許可の仕組みを読み、要るものだけを直し、直さない理由も対応結果に書いてある。
- 許すのは `orchestrator brief` だけで、`orchestrator handoff` などの書き込むコマンドは今までどおり確認が出る。`brief` が何も書き込まないことをコードで確かめてある。
- 既存の project に入っている設定を自動では変えない。届き方（`update` の案内）が対応結果と `CHANGELOG.md` に書いてある。
- このリポジトリで使っている設定（`.claude/`・`.codex/`・`.specdojo/`）は変えない。
- 雛形のテストがあり、全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ |
| --- | ---------------------------------- | ---- | ---- | ---- |
| 1   | 雛形を直し、テストと変更履歴を足す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
