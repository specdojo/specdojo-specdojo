---
specdojo:
  id: prj-0001:pjr-hwrm-cross-project-ref-build-warning
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: review
  priority: high
  owner: DEV
  registered_at: "2026-12-18T11:26:38Z"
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

| No  | 作業                                                            | 担当                  | 状態 | メモ                                                                                                                                                     |
| --- | --------------------------------------------------------------- | --------------------- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 別の project の項目を同期ブランチも含めて探す                   | executor              | done | -                                                                                                                                                        |
| 2   | 一覧の作成で、別の project の項目が見つからないときは警告にする | executor              | done | `validateDerivedFromDocs`・`validateRegisterDependencyDocs` で `WARN:` を出して続ける。add / update は拒否のまま。設定に無い project は build でもエラー |
| 3   | 単体テスト・リファレンス・ガイド・CHANGELOG を更新する          | executor              | done | テストの実行は親の検証で行う                                                                                                                             |
| 4   | cli develop へ取り込み、文書サイトのビルドが通ることを確かめる  | specdojo-orchestrator | open | executor の範囲外。取り込みと workflow の再実行はオーケストレーターが行う                                                                                |

## 5. 対応結果

- 実施内容（cli リポジトリ）:
  - `src/register/derivation.ts`: 同じリポジトリの別の project の `derived_from` を、統合ブランチだけでなく `existingRegisterRefs` の候補（統合ブランチと、`sync` を有効にした project の登録簿の同期ブランチのローカルと remote-tracking）の和から探す。検査に `strict`（`register add` / `update` の `--from`）と `build`（`validateDerivedFromDocs`）の 2 つの扱いを設けた。`build` では別の project の項目が見つからない・読めないときに `WARN:` を 1 件ずつ出して続け、同じ project の項目が無いときはエラーのまま。`strict` では見つからない項目と、同じリポジトリの project で読む ref が 1 つも無い場合を拒否する（`external_projects` が確かめられない場合の警告は従来どおり）。
  - `src/register/dependency.ts`: `integrationBranchItemsLoader` を `registerRefsItemsLoader` に改め、同じ ref の和を読む（同じ項目は統合ブランチを優先し、同期ブランチにだけある項目を足す）。`validateRegisterDependencyDocs`（一覧の作成）は、別の project の項目が見つからない・読めないときに `WARN: cannot verify depends_on ...` を出してその先行項目を飛ばす。`validateRegisterDependencies`（add / update）と循環・同じ project の項目の欠落はエラーのまま。`src/coordinator/collect.ts` の呼び出しを新しい名前に合わせた。
  - テスト: `tests/src/register/derivation.test.ts` を新設し、同期ブランチにだけある項目が通る、どこにも無い場合に一覧の作成は警告で続き `--from` の検査はエラー、ref が無い場合も同様、同じ project の項目が無い場合はエラーのまま、を確かめる。`tests/src/register/dependency.test.ts` に `depends_on` の同じ 3 つの場合を足し、`tests/src/register/derivation-external.integration.test.ts` の一覧の作成の期待を警告に改めた。
  - 文書: `docs/ja/specdojo/references/command-reference.md`（`--from`・`--depends-on` の説明）、`docs/ja/specdojo/guides/register-operation-guide.md`（先行項目を設定する）、`CHANGELOG.md` の Unreleased の不具合修正に 1 行。
- 再開（2026-12-18、親の検証で `dependency.test.ts` の「rejects invalid dependencies: unknown project unknown」が落ちた件）:
  - `src/register/dependency.ts`: `RegisterProjectConfigError` を設けた。設定に無い project と `project_register_path` の無い project はこのエラーで投げ、`register build` でも警告に下げずエラーにする。警告に下げるのは、設定にある別の project の項目が見つからない・読めない場合だけ。
  - `derived_from` は、設定に無い project（`external_projects` にも無いもの）を `configuredItemIds` が従来どおり投げ、一覧の作成でもエラーになることを確かめた。
  - テスト: `dependency.test.ts` と `derivation.test.ts` に、設定に無い project はエラー・設定にある project の欠落は `WARN:` という区別のテストを 1 件ずつ足した。既存のテストの期待は変えていない。
  - 文書: リファレンス・登録簿運用ガイド・CHANGELOG に、設定に無い project は一覧の作成でもエラーであることを足した。
- 検証: typecheck・単体テスト・結合テスト・lint は親の検証で通す。再開時に `dependency.test.ts`・`derivation.test.ts`・`collect.test.ts` を vitest で直接動かし、36 件が通った。
- 残課題: 作業内容の 4（cli develop への取り込みと文書サイトのビルドの確認）。文書サイトの workflow が同期ブランチを読むには、その ref が fetch されている必要がある。fetch していない場合でも、一覧の作成は `WARN:` で続くため止まらない。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLIコマンドリファレンス]]（`register add --from`・`--depends-on` の説明を更新）
- [[specdojo:register-operation-guide|登録簿運用ガイド]]（先行項目を設定する）
