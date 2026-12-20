---
specdojo:
  id: prj-0001:pjr-mdbw-chatgpt-kata-review-1220
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: note
  item_status: open
  priority: medium
  registered_at: "2026-12-20T01:13:26Z"
---

# PJR-MDBW ChatGPT による kata 文書レビュー（2026-12-20）の対応要否

## 1. メモ

ChatGPT の kata 文書レビュー（重要指摘 7 件・推奨の進め方 P0〜P3・rulebook 99 件ごとの改善候補・421 ファイルの台帳）を実物と照らし、対応する・しないを決めた記録。

## 2. 入力

- 入力元: indie が ChatGPT に文書サイト（<https://docs.specdojo.org/ja/specdojo>）を見せて得たレビュー（specdojo-kata-review-2026-12-20.md、cli develop 1b8c55b 時点）。オーケストレーターが実物と照らして対応要否を決めた（2026-12-20）。
- 対応する（todo を起票）: STSD の章名の不一致（rulebook の表は「未決事項」、章と template は「今後の検討メモ」）、ready の rulebook が draft の型を引く組（実物で確かめたのは ifx-file・pm-members・tsd・tsd-index。指摘の pm-roles・ifx-index は ready で誤り）、型の組の成熟度の機械検査、文書サイトでの status の表示、deprecated の rulebook のうち後継の案内が無い 2 件（pm-change-request-log・pm-risk-register、ほか 19 件は案内あり）。
- 既存の項目で扱う: undecided の recipe・template の判断は PJR-GRWW。sample の改善は PJR-0BGE（5 段のレビュー）の入力として参照する。
- 対応しない: rulebook 99 件ごとの「例を増やす」改善候補は一括では採らない（PJR-0T83 の、grade の手直しで文書が膨らむ問題と同じ向きで、根拠が自動抽出の推測のため）。個々の型の品質は grade の指摘で扱う。sysd-critical-flows の 5 件の上限は、超えたときに統合・置換・対象外を先に判断する基準が rulebook に既にあるため変えない。
- 判断を仰ぐ（question を起票）: 実案件の変更シナリオと生成回帰による主要な型の検証、追加のプロファイル（既存システム改修・個人アプリ・公共業務）の sample。規模が大きく方針の判断が要る。
- 数の確認: rulebook は ready 39・draft 63・deprecated 21（指摘は非 deprecated 99 件のうち draft 60 件）。

## 3. 背景・文脈

_TODO_: このメモを残す理由、関連する経緯、参照時の注意点を記載する。

## 4. フォローアップ

_TODO_: 対応が必要な場合は内容を記載する。参照のみの場合は `-` とする。

## 5. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
