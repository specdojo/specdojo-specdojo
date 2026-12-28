---
specdojo:
  id: prj-0001:pjr-z80b-based-on-catalog-template-gaps
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  owner: DEV
  registered_at: "2026-12-28T05:02:46Z"
  block_reason: "executor rate limit reached; rate limit fallback: opus-executor -> sonnet-executor at 2026-12-28T13:37:58.362Z"
  derived_from:
    - PJR-QZ03
  depends_on:
    - PJR-BDKR
---

# PJR-Z80B based_on と同梱のカタログ・雛形の食い違いを直す

## 1. 概要

同梱のカタログと template をそのまま展開すると、pm-organization・pm-communication-plan で catalog validate が止まる（大きい構成）。ほかにも、ステークホルダー登録簿の rulebook が、足すと循環する憲章を根拠の例に挙げているなど、型と雛形の食い違いが残る。確定済みの型を含むため、直し方は利用者の承認を得てから流す。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

- 2026-12-28、indie が案 A（同梱カタログの順を正とし、型の側の例から食い違うものを外す）を承認した。案が 1 つの行は、その案で直す
- 入れる版は 0.23.0。型の多くを 0.23.0 で直して確定しており、パッチで同じ行を直すと取り込みで衝突するため
- `issue-*` の例は PJR-FCGR で、検査のコマンドは PJR-YTRC で直してある。残りが無いことだけを確かめる
- PJR-Y7TN・PJR-Q6ET・PJR-P6D6・PJR-FCGR の後に確定した型が多い。確定済みの型は、該当する行だけを直す

## 3. 完了条件

- 由来の PJR-QZ03 の対応結果「型ごとに違う注意が要る場合の扱いの案」の各行を、案 A（推奨）か、案が 1 つの行はその案で直してある。利用者が別の案を選んだ行は、その案に従う
- 同梱のカタログと template を展開した使い捨てのリポジトリで、`catalog validate` が `based_on` の範囲のエラーを出さない（小・中・大の大きさで確かめる）
- `dmd`・`opd`・`opr` の `issue-*` の例を、登録項目の個票の ID に直してある
- PJR-QZ03 の残課題にある、`pm-roles`・`mtp`・`cop`・`cop-index`・`bps` の検査のコマンドが、利用者のリポジトリで動く形になっている
- 確定済みの型は、該当する行だけを直す。英語版と翻訳元のハッシュをそろえる
- 文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」を書く。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
