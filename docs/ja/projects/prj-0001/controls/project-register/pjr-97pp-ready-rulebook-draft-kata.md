---
specdojo:
  id: prj-0001:pjr-97pp-ready-rulebook-draft-kata
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: BA
  registered_at: "2026-12-20T01:14:08Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-MDBW
---

# PJR-97PP ready の rulebook が引く draft の sample・recipe を確定する

## 1. 概要

ready の rulebook のうち 4 件が draft の型を引いている（ifx-file の sample、pm-members の sample、tsd の recipe と sample、tsd-index の sample）。grade で pass にし、indie が ready に上げられる状態にする。

## 2. 入力

- 入力元: indie が ChatGPT に文書サイト（<https://docs.specdojo.org/ja/specdojo>）を見せて得たレビュー（specdojo-kata-review-2026-12-20.md、cli develop 1b8c55b 時点）。オーケストレーターが実物と照らして対応要否を決めた（2026-12-20）。
- PJR-GRWW の案の tsd-index・tsd の揃え方（sample を採点して ready に上げる）は、この項目で扱う。
- ready への昇格は人（indie）が行う。

## 3. 完了条件

- 対象: ready の rulebook が引く draft の型 5 件（ifx-file-sample、pm-members-sample、tsd-recipe、tsd-sample、tsd-index-sample）。
- 各型の最新の grade（無ければオーケストレーターが流した結果）の指摘のうち major と明らかな誤りを直す。minor は言い換え・統合を優先する。範囲外の指摘は直さずに指摘 ID と理由を個票の対応結果に記録する。
- 大きさ: 文書ごとに `wc -c` を修正の前後で測り、上限は修正前の 110% とする。
- status を ready に上げるのは indie が行う。この項目では status を変えず、上げられる状態か（grade の verdict）を対応結果に一覧で書く。
- 検査: cli で `npm run lint:md`、`npm run lint:fm`、`npm run validate:schema`、`npm run check:kata-column` を通す。統合の後にオーケストレーターが grade し直し、結果を対応結果に書く。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
