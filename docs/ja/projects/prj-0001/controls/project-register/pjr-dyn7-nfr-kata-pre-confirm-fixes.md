---
specdojo:
  id: prj-0001:pjr-dyn7-nfr-kata-pre-confirm-fixes
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T00:27:05Z"
  due_on: null
  block_reason: "executor reported incomplete: D1〜D4 と F1〜F4 を非機能要件の型 9 種の rulebook・sample・英語版に反映した。「確定の後でよいこと」の 3 点は、内容が読める記録に無いため未着手で、完了条件を満たしていない。"
  derived_from:
    - PJR-5WRB
  commit_type: fix
  commit_scope: kata
---

# PJR-DYN7 非機能要件の型 9 種の、確定の前の食い違いを直す

## 1. 概要

要件 ID の欠番の決まり・ID の列の名前・必須の見出しなどを、Fable のレビューと indie の決定に沿ってそろえる。

## 2. 入力

- 由来: PJR-5WRB（Fable による非機能要件の型 9 種のレビュー）の対応結果。場所と直し方の案は、そこの「indie が決めること」「直すことの一覧」「確定の後でよいこと」にある
- indie の決定（2026-12-28）
  - D1: recipe の要否は PJR-SQNJ で全体を確かめて決める。template は、rulebook と sample が確定した後に足す
  - D2: 8 分冊とも、廃止・統合した要件 ID は欠番のまま残し、再利用しない
  - D3: 要件一覧と測定の表の ID の列の名前を `要件ID` にそろえる
  - D4: `nfr-index` の必須の見出しを、分冊と同じ「関連ドキュメント導線」にし、表の列の名前を「判断記録」にする
- 対象: `cli:docs/ja/specdojo/rulebooks/` と `cli:docs/ja/specdojo/samples/` の `nfr-*`、対応する英語版
- 入れる版: 0.23.0

## 3. 完了条件

- D2・D3・D4 の決定を、9 種の rulebook と sample に反映してある。
- PJR-5WRB の F1〜F4 を直してある。`nfr-usability` のプロジェクト文書の扱いは、ほかの 8 種と同じプロダクト文書だけにする。
- D1 に合わせ、template は「要るが、まだ無い」を表す形（Frontmatter の `template` の項目を省く）にし、本文の `_UNDECIDED_` の行を外す。recipe は、PJR-SQNJ で決まるまで「未判断」（`undecided`）にする。9 種でそろえる。
- 「確定の後でよいこと」の 3 点も直してある。
- 見出しと列の名前の変更で、ほかの型・ガイド・実装・テストの参照がずれないことを検索で確かめ、ずれるものは直してある。
- 英語版をそろえ、翻訳元のハッシュを更新してある。
- 上のほかの言い回しや構成は変えない。文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。すでに型を使っている利用者への影響（見出しと列の名前）も書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。型の採点も流さない。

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
