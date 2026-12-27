---
specdojo:
  id: prj-0001:pjr-z2fk-validation-product-path-forms
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T18:04:19Z"
  due_on: null
  derived_from:
    - PJR-MAJ5
  commit_type: fix
  commit_scope: exec
---

# PJR-Z2FK 検証の照合が、対象を示さないプロダクトのコマンドを取り違えないようにする

## 1. 概要

本体の checkout の絶対パスや環境変数で指した検証を、プロジェクトの検証と読み違えて run が止まることがある。

## 2. 入力

- 由来: 0.22.1 の監査（PJR-MAJ5、2026-12-28）の指摘 6 と、PJR-78KN の対応結果の残課題
- 根拠の場所は、PJR-MAJ5 と PJR-78KN の対応結果にある
- 入れる版: 0.23.0

## 3. 完了条件

- 照合が、本体の checkout の絶対パス（設定の `path` を解決した先）を指す `npm run <script> --prefix <path>` を、そのプロダクトの検証として読む。
- `--prefix "$SPECDOJO_REPO_<NAME>"` の形も、そのプロダクトの検証として読む。
- 対象を示さないプロダクトのコマンド（作業フォルダを移した後の `npm run build` など）を、プロジェクトのものと決めつけない。扱いの案を比べ、選んだ理由を対応結果に書く。実際に失敗した検証を成功と読むことが無い。
- テストで、上の 3 つの形と、プロジェクトの検証が今までどおり読まれることを確かめてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 対応結果にまとめる                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
