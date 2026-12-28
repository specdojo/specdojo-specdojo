---
specdojo:
  id: prj-0001:pjr-b1wj-kata-pre-confirm-fixes-2
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T01:05:00Z"
  due_on: null
  derived_from:
    - PJR-V9RD
    - PJR-WVDE
    - PJR-3FMY
  commit_type: fix
  commit_scope: kata
---

# PJR-B1WJ 業務・データ・連携・移行の型の、確定の前の直しをする

## 1. 概要

Fable のレビューで見つかった、動かないコマンド・矛盾・抜けのうち、選ぶことの無いものを直す。

## 2. 入力

- 由来: PJR-V9RD・PJR-WVDE・PJR-3FMY（Fable のレビュー）の対応結果。番号は、それぞれの「直すことの一覧」のもの
- 進め方: indie が承認した「Fable が読み、opus が直し、直した所を Fable が見直し、indie が確定する」の、直しの段である。indie が選ぶことは、別の項目で行う
- indie の方針（2026-12-28）: recipe の要否は PJR-SQNJ で決める。template は、rulebook と sample が確定した後に、無い型へ足す
- 対象: `cli:docs/ja/specdojo/` の `gl`・`dmd-index`・`dss`・`ifx-cmd`・`cdsd`・`bes-index`・`bps`・`mip-index`・`imp-operations`・`imp-interface` の型と、対応する英語版
- 入れる版: 0.23.0

## 3. 完了条件

- `gl`（V9RD の F1）: 構造の検査と参照の検査のコマンドを、利用者のリポジトリで動く形に直し、使い捨てのリポジトリで実際に動かして確かめてある。
- `dmd-index`（V9RD の F2）: 本文の `_UNDECIDED_` の行と、同梱の型に残る登録簿の ID を外してある。Frontmatter は、`template` の項目を省き（要るが、まだ無い）、`recipe` を `undecided` にする。
- `dss`（V9RD の F3）: プロダクト成果物とプロジェクト限定の場合で、配置と ID の文を分けてある。
- `ifx-cmd`（WVDE の F-1）: schema の列挙値を rulebook に書き、rulebook を `ready` にしたと仮定した検査が通ることを確かめてある。`status` は戻しておく。
- `cdsd`（WVDE の F-2）: 旧い略号を直してある。
- `mip-index`・`imp-operations`（3FMY の F1・F2）: `based_on` の範囲の注意を足してある。同じ検査の決まりを知らずに間違える型がほかに無いかを調べ、`cop-index`・`otp-index` も含めて対応結果に挙げてある。
- `imp-interface` の F3、`mip-index` の F4、`bes-index` の 2 件、`bps` と `dmd-index` の禁止事項の理由、`sf-index` の A-1 も直してある。
- 英語版をそろえ、翻訳元のハッシュを更新してある。
- 上のほかの言い回しや構成は変えない。文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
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
