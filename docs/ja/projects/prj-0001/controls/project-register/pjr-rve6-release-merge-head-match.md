---
specdojo:
  id: prj-0001:pjr-rve6-release-merge-head-match
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-27T14:07:27Z"
  due_on: null
  completed_at: "2026-12-27T16:26:37Z"
  conclusion: リリースの PR は、ci・Onboarding と PR の CI を確かめた同じ commit だけをマージするようにした
  derived_from:
    - PJR-D0KX
  commit_type: fix
  commit_scope: release
---

# PJR-RVE6 リリースのマージを、検査した commit に固定する

## 1. 概要

公開の道具が commit を指定せずに PR をマージするため、検査の後に進んだ commit が入りうる。検査した commit だけをマージするようにする。

## 2. 入力

- 由来: indie が 2026-12-27 に共有した、ChatGPT による v0.22.0 のレビュー。オーケストレーターが指摘を実物で確かめ、indie が起票を承認した
- 確認（2026-12-27）: `cli:tools/release/publish.mjs` は `gh pr merge <番号> --merge` を、commit を指定せずに流す。検査の成功を確かめた後に PR の先頭が進むと、確かめていない commit がマージされうる
- マージの後に `main` の検査を待ってからタグを打つため、`ci` の失敗はそこで止まる。Windows と macOS を含む `Onboarding` は `main` では動かないので、すり抜けうる
- 0.22.0 では起きていない。検査した commit `fc8e7c07` と公開した commit `8a291cc0` の木は一致する

## 3. 完了条件

- 検査の成功を確かめた commit を、マージのコマンドに `--match-head-commit` で渡す。
- 渡す commit は、`ci` と `Onboarding` の成功を確かめた commit と、PR の検査を待った commit の両方と同じである。食い違うときは、マージせずに理由と直し方を示して止まる。
- 途中から再開したときも、マージの直前に同じ確認をする。
- 確かめた後に PR の先頭が進んだ場合に、マージされずに止まることをテストで確かめてある。
- `--dry-run` の表示に、渡す commit の指定が出る。
- 実際の公開は行わない。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定と文書の `status` は変えない。変更が要るときは、案を対応結果と報告の `handoff` に書く。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                     | 担当 | 状態 | メモ                                            |
| --- | ---------------------------------------- | ---- | ---- | ----------------------------------------------- |
| 1   | 公開の道具の確認の流れを読む             | DEV  | done | -                                               |
| 2   | マージする commit を固定し、テストを足す | DEV  | done | -                                               |
| 3   | 検証し、対応結果にまとめる               | DEV  | done | 型検査と全件のテスト・lint は親の検証で確かめる |

## 5. 対応結果

### 5.1. 実施内容

- `cli:tools/release/publish.mjs`: `gh pr merge` に `--match-head-commit` を足し、`ci` と `Onboarding` の成功を確かめた commit を渡すようにした。PR の CI の通過を確かめた時点の PR の先頭（`headRefOid`）がこの commit と違うときは、マージせずに理由と直し方を示して止まる。その後に先頭が進んだときは GitHub がマージを拒み、道具は直し方を示して止まる。
- 再開したときも、未マージなら 2 つの確認を流し直してからマージする。`--dry-run` と `--help` の表示にも指定が出る。
- `cli:tests/tools/release-publish.test.ts`: 食い違いで止まる場合と、確かめた後に先頭が進んで止まり、再開でマージする場合のテストを足した。
- `cli:CONTRIBUTING.md`: リリース手順の説明に 1 項目を足した。

### 5.2. 判断

- PR の CI の結果が空のまま終わる場合は、以前は「対象チェックがありません」として続行した。確かめた commit が分からないため、取得の失敗として止めるようにした。
- 型検査は pipeline の親の検証（`cli:typecheck`）に設定されているため、executor は流していない。

### 5.3. 検証

- `release-publish.test.ts` の 87 件が成功した。変更した 3 ファイルは Prettier で整形した。
- 実際の公開は行っていない。保護された設定と文書の `status` は変えていない。

### 5.4. CHANGELOG に書く事項

なし（リポジトリのリリースの道具だけの変更で、配る package の動きは変わらない）。

## 6. 関連ドキュメント

- なし（変更先は `cli:tools/release/publish.mjs`）
