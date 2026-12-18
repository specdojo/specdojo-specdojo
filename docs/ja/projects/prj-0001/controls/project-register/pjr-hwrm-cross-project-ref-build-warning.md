---
specdojo:
  id: prj-0001:pjr-hwrm-cross-project-ref-build-warning
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-18T11:26:38Z"
  completed_at: "2026-12-18T11:57:57Z"
  conclusion: 他の project の項目は同期ブランチも探し、一覧の作成では見つからなくても警告で続けるようにして cli develop へ取り込んだ（c547aa4）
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

| No  | 作業                                                            | 担当                  | 状態 | メモ                                                                   |
| --- | --------------------------------------------------------------- | --------------------- | ---- | ---------------------------------------------------------------------- |
| 1   | 別の project の項目を同期ブランチも含めて探す                   | executor              | done | -                                                                      |
| 2   | 一覧の作成で、別の project の項目が見つからないときは警告にする | executor              | done | -                                                                      |
| 3   | 単体テスト・リファレンス・ガイド・CHANGELOG を更新する          | executor              | done | -                                                                      |
| 4   | cli develop へ取り込み、文書サイトのビルドが通ることを確かめる  | specdojo-orchestrator | done | 取り込みは c547aa4。GitHub のビルドでの確認は cli develop の push の後 |

## 5. 対応結果

- `register build` は、`derived_from`・`depends_on` の同じリポジトリの別の project の項目を、`existingRegisterRefs` の候補（統合ブランチと登録簿の同期ブランチ、ローカルと remote-tracking）から探す。一覧の作成では、設定にある別の project の項目が見つからない・読めないときに `WARN:` を出して続ける。同じ project の中の項目と、設定に無い project への参照はエラーのまま。`register add` / `update` の `--from`・`--depends-on` も、これまでどおりエラーで止める。
- 実装は executor（`58cd648`・`44cdd45`）。1 回目は、設定に無い project まで警告に下げて既存の単体テストが落ちたため、エラーのままにする指示を足して再開した。
- cli develop へ `c547aa4` で取り込み、dist を作り直した。親の検証（単体・結合テスト、lint、typecheck）と merge の hook が通った。
- 確かめたこと: 今朝の失敗と同じ状態（GitHub の push 前の develop `acd0f0c` に prj-0002 を重ねた複製）で、新しい dist の `register build --project prj-0002` がエラーなく終わった（PJR-W2F6 を同期ブランチから見つけた）。単体テストは、同期ブランチにだけある場合・どこにも無い場合の警告・`--from` のエラー・同じ project の中の項目のエラーを含む。コマンドリファレンス・登録簿運用ガイド・CHANGELOG を更新済み。
- 残り: GitHub の文書サイトのビルドは cli の develop を取り出して使うため、cli develop の push の後に効く。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLIコマンドリファレンス]]（`register add --from`・`--depends-on` の説明を更新）
- [[specdojo:register-operation-guide|登録簿運用ガイド]]（先行項目を設定する）
