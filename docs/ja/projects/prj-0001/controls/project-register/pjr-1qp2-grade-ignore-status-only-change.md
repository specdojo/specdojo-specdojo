---
specdojo:
  id: prj-0001:pjr-1qp2-grade-ignore-status-only-change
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
  registered_at: "2026-12-28T01:51:31Z"
  due_on: null
  derived_from:
    - PJR-J54E
  commit_type: fix
  commit_scope: grade
---

# PJR-1QP2 状態だけが変わった文書を、採点し直しの対象にしない

## 1. 概要

型や成果物を確定すると、中身が同じでも採点し直しに選ばれる無駄を無くす。

## 2. 入力

- 由来: PJR-J54E（型の確定のコマンド）の申し送り。確定すると `status` の 1 行が変わり、内容のハッシュが変わるため、`grade` の「変わったものだけ」が、中身の変わっていない型を選び直す
- いま確定待ちの型は 61 種（ファイルは 200 件ほど）あり、そのたびに採点し直すと無駄が大きい
- 入れる版: 0.23.0

## 3. 完了条件

- `status` だけが変わった文書を、`grade` が「変わった」と数えず、前の採点の結果をそのまま使う。中身が変わった文書は、今までどおり選ぶ。
- すでにある採点の記録を書き換えずに動く。記録の形を変える場合は、古い記録も読める。
- 人の確定（`kata confirm`・成果物の確定）と、手で `status` を変えた場合の両方で確かめてある。
- 採点の結果の一覧と集計が、確定の前後で変わらないことをテストで確かめてある。
- コマンドリファレンス（日本語と英語）を合わせ、英語版の翻訳元のハッシュを更新してある。
- 文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。採点そのものも流さない。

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
