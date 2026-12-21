---
specdojo:
  id: prj-0001:pjr-f5yd-product-docs-from-trial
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
  registered_at: "2026-12-21T23:29:30Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-9NRN
---

# PJR-F5YD 試行で見つかった製品の文書の誤りを直す（handoff・note・受信箱・名簿）

## 1. 概要

SpecDojo 自身の試行で既存の製品の文書の誤りと分かった 4 件（handoff の種類、note の完了、受信箱と仕分け、名簿の読み取り）を実装に合わせて直す

## 2. 入力

- SpecDojo 自身を題材にした試行（PJR-9NRN、2026-12-22）の比較の結果から

## 3. 完了条件

- PJR-9NRN の比較の結果（`cli:docs/ja/trials/specdojo-itself/trial-comparison.md`、ブランチ `feature/prj-0001/doc-trial-specdojo-itself`）の「既存の側の誤り」のうち、`B-01`・`B-02`・`B-04`・`B-05` を、`cli:docs/ja/product/` の製品の文書で直す。根拠の実装（`cli:src/register/` など）を読み、直した点と根拠を対応結果に表で書く。
  - `B-01`: 登録簿の種類に handoff を足す（分類一覧・辞書・STSD・用語集・BPS の該当箇所）。
  - `B-02`: 用語集の note の扱いを、結論を付けて完了にできる今の実装にそろえる。
  - `B-04`: 受信箱と仕分けを、CDFD と BPS で扱う。`sf-index` の `Q-05` の該当行も直す。
  - `B-05`: register の CDFD で、名簿を読んで記録者を確かめることを書く。
- `B-03`（完了を確定するのは人だけか）は、`bps-register-response` の `U-01` の決定を待つため、変えない。
- 試行の一式（`cli:docs/ja/trials/`）は読むだけで、取り込まない。
- 範囲の外の文書と、保護された設定は変えない。`status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- 整形・lint を流す。全件のテストと `docs:build` は親の検証が流す。報告の validations では、全件のテストを `not_applicable` とし、理由に「親の検証が流す」と書く（`not_run` は runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
