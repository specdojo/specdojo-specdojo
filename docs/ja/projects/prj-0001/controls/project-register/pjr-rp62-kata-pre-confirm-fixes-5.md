---
specdojo:
  id: prj-0001:pjr-rp62-kata-pre-confirm-fixes-5
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-28T11:04:55Z"
  due_on: "2026-12-29"
  derived_from:
    - PJR-Y7TN
  depends_on:
    - PJR-YTRC
---

# PJR-RP62 型の見直し 2 組の指摘を直し、索引と見出しの決定を反映する

## 1. 概要

bps・dmd・cdsd・影響調査 4 種・mip-index・mtp の指摘を直し、dmd-index の見出しと、画面・コマンドの索引の ID を決定に合わせる。

## 2. 入力

- 直すことの一覧は PJR-Y7TN の対応結果の F1〜F6 と、PJR-Q6ET の対応結果の F1〜F7。優先が「低」のもの（PJR-Q6ET の F4・F7）も直す。PJR-Y7TN の F2 は PJR-YTRC で直した分を確かめ、残りだけを直す
- 決定は PJR-8JE9。`dmd-index` の見出しは「関連ドキュメント」に改める。`uis` と `clis` の命名の章に、索引の ID（`uis-index`・`clis-index`）を予約として書く。索引の型は作らない
- PJR-Q6ET の D1（`ifx-msg` の sample）は利用者の返事を待つため、触らない
- 入れる版は 0.23.0

## 3. 完了条件

- 指摘が案に沿って直っている。案と違う直し方にしたものは、理由を対応結果に書いてある
- `cdsd` の禁止事項の表で、理由の欄が `-` の 3 行に理由を書いてある
- 決定が反映され、索引の ID を予約した文が `uis` と `clis` で同じ書き方になっている。索引を指す sample があれば ID を合わせてある
- 直しで、rulebook・recipe・sample・template の間に新しい食い違いが出ていない
- 確定済み（`ready`）の型は、参照の整合に要る行だけを直す
- 英語版を同じ内容に直し、翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
