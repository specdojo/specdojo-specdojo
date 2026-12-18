---
specdojo:
  id: prj-0001:pjr-hwrm-cross-project-ref-build-warning
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  owner: DEV
  registered_at: "2026-12-18T11:26:38Z"
  block_reason: "parent validation failed: cli:test-unit"
---

# PJR-HWRM 登録簿の一覧の作成が、他の project の項目が見つからないだけで止まらないようにする

## 1. 概要

register build が derived_from・depends_on の他の project の項目を、その project の統合ブランチだけで探し、見つからないとエラーで止まる。同期ブランチも読み、一覧の作成では警告にとどめる。0.19.0 に入れる。

## 2. 入力

- 2026-12-18 の朝、specdojo-specdojo の Publish project documents site（run 50172098418）が register build --project prj-0002 で止まった。prj-0002 の PJR-C3PG の `derived_from` prj-0001:PJR-W2F6 が見つからないというエラー。
- W2F6 は 12/17 20:20 に起票され、GitHub では project/prj-0001/sync/register にあるが、workflow が読む project/prj-0001/develop には未 push。
- 調べた事実: src/register/derivation.ts の configuredItemIds は、同じリポジトリの別の project を統合ブランチ（refs/heads）だけで探し、見つからないとエラーにする。`external_projects` は existingRegisterRefs で統合ブランチと同期ブランチ（ローカルと remote-tracking）の和を読み、読めないときは警告にする。`depends_on`（src/register/dependency.ts）も同じ形。
- 利用者（indie）の依頼: どちらで直すかを調べ、直す作業を todo として起票する。

## 3. 完了条件

- 同じリポジトリの別の project の項目を探すとき（`derived_from` と `depends_on`）、`external_projects` と同じく `existingRegisterRefs` の候補（統合ブランチと、`sync` を有効にした project の登録簿の同期ブランチ。ローカルと remote-tracking）の和を読む。
- `register build`（一覧の作成。`validateDerivedFromDocs` と depends_on の同等の検査）では、他の project の項目が見つからない・読めないときに、エラーにせず `WARN:` を 1 件ずつ出して一覧の作成を続ける。同じ project の中の項目が見つからないときは、これまでどおりエラーにする。
- `register add` / `register update` の `--from` と `--depends-on` は、これまでどおり、見つからない項目をエラーにする（起票の時点で打ち間違いを止める）。
- 単体テストを足す: 別の project の項目が同期ブランチにだけある場合に通る、どこにも無い場合に一覧の作成は警告で続く、同じ場合に `register add --from` はエラー、同じ project の中の項目が無い場合はエラーのまま。
- `docs/ja/specdojo/references/command-reference.md` と登録簿運用ガイドの該当の説明を直し、CHANGELOG の Unreleased に 1 行足す。
- typecheck・単体テスト・結合テスト・lint は親の検証で通す。

## 4. 作業内容

| No  | 作業                                                            | 担当                  | 状態 | メモ |
| --- | --------------------------------------------------------------- | --------------------- | ---- | ---- |
| 1   | 別の project の項目を同期ブランチも含めて探す                   | executor              | open | -    |
| 2   | 一覧の作成で、別の project の項目が見つからないときは警告にする | executor              | open | -    |
| 3   | 単体テスト・リファレンス・ガイド・CHANGELOG を更新する          | executor              | open | -    |
| 4   | cli develop へ取り込み、文書サイトのビルドが通ることを確かめる  | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
