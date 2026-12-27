---
specdojo:
  id: prj-0001:pjr-qmyp-guard-tool-config-aliases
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
  registered_at: "2026-12-27T16:56:24Z"
  due_on: null
  block_reason: "parent validation failed: cli:test-unit"
  derived_from:
    - PJR-W3MW
  commit_type: fix
  commit_scope: exec
---

# PJR-QMYP 検査の道具の設定の別名と、保護の記録に出る値の扱いを直す

## 1. 概要

remark などの設定の別名が守る名前に無く、止めたときの記録に認証情報の値が入りうる。守る範囲と、値の伏せ方を決めて直す。

## 2. 入力

- 由来: Fable の監査（PJR-W3MW、2026-12-28）の S-06・S-10・P-05（重さ 中・低）
- 根拠と再現の手順は、PJR-W3MW の対応結果にある

## 3. 完了条件

- `.remarkrc.mjs`・`.markdownlint-cli2.cjs`・`.prettierrc.cjs`・入れ子の `.gitattributes`・`.husky/`・`.github/actions/` などのうち、守る名前の範囲を決めて加え、理由を書く。
- コードとテストを親の検証が実行する作りでは防げないことを、設計書に書く。
- 保護で止めたときの記録に、`.npmrc` などの認証情報の値が入らない。伏せたことが記録から分かる。
- `_TODO_` を含む申し送りが、記録で消えない。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。保護された設定の変更が要るときは、差分の案を対応結果と報告の `handoff` に書く。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- agent に許す範囲を広げない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | PJR-W3MW の対応結果を読み、再現を試す  | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 文書を日英で合わせ、対応結果にまとめる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
