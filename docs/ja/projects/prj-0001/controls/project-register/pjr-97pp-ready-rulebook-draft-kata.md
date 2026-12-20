---
specdojo:
  id: prj-0001:pjr-97pp-ready-rulebook-draft-kata
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: BA
  registered_at: "2026-12-20T01:14:08Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T06:13:02Z"
  conclusion: ready の rulebook が引く draft の型 5 件は grade で pass。ready への昇格は indie が行う。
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

| No  | 作業                                              | 担当 | 状態 | メモ                                                        |
| --- | ------------------------------------------------- | ---- | ---- | ----------------------------------------------------------- |
| 1   | 5 件の最新 grade の指摘を確認し、直す指摘を決める | BA   | done | blocker・major は 5 件とも 0 件。minor から誤りを選んだ     |
| 2   | pm-members-sample と ifx-file-sample の表記を直す | BA   | done | pm-members F001、ifx-file F005 を修正                       |
| 3   | `lint:md`・`lint:fm`・`validate:schema` の実行    | BA   | open | 親 runner の担当。executor は実行しない                     |
| 4   | 統合後の grade し直し                             | BA   | open | オーケストレーターが統合の後に実施し、5.5 に追記する        |

## 5. 対応結果

### 5.1. grade の verdict 一覧

status は変えていない。5 件とも pass で、indie が ready に上げられる状態である。

| 型                | verdict | score | graded_at  | blocker・major |
| ----------------- | ------- | ----- | ---------- | -------------- |
| ifx-file-sample   | pass    | 92    | 2026-11-27 | 0              |
| pm-members-sample | pass    | 99    | 2026-12-19 | 0              |
| tsd-recipe        | pass    | 99    | 2026-12-20 | 0              |
| tsd-sample        | pass    | 98    | 2026-12-20 | 0              |
| tsd-index-sample  | pass    | 100   | 2026-12-20 | 0              |

ifx-file-sample の grade は古い。統合後の grade し直しで最新にする。

### 5.2. 直した指摘

- pm-members-sample F001: display_name と本文の「同行レビュー担当」を「第三者レビュー担当」にした。
- ifx-file-sample F005: 冒頭コメントの「店主代表と DEV」を「店主代表（PO）と開発担当（DEV）」にそろえた。

### 5.3. 直さなかった指摘

- ifx-file-sample F001: 異常時コメントの言い直し。構造の組み替えを伴い、サイズ上限に響くため範囲外とした。
- ifx-file-sample F002・F003・F004: 停止か継続かと終了コード、rejected の表示、控え削除の writer。いずれも仕様の決定を伴うため範囲外とし、判断を残す。
- tsd-sample F001・F002・F004: `tsd-hosting.md`・`tsd-ci.md` の作成担当と時期の追跡。サンプルに課題 ID を持ち込めないため範囲外とした。
- tsd-sample F003: 本番 DB・バックアップ環境の構築手順。サンプルの範囲外とした。
- tsd-recipe F001: conciseness の minor。pass のため直さなかった。

### 5.4. 大きさ

| 文書              | 修正前（byte） | 修正後（byte） | 上限（byte） |
| ----------------- | -------------- | -------------- | ------------ |
| pm-members-sample | 3082           | 3088           | 3390         |
| ifx-file-sample   | 13569          | 13593          | 14925        |
| tsd-recipe        | 14040          | 14040          | 15444        |
| tsd-sample        | 33694          | 33694          | 37063        |
| tsd-index-sample  | 9011           | 9011           | 9912         |

### 5.5. 検査

- cli の `npm run check:kata-column`: 通った。
- `lint:md`・`lint:fm`・`validate:schema`: 親 runner が実行する。
- 統合後の grade し直しの結果: オーケストレーターが追記する。

### 5.6. CHANGELOG に書く事項

なし。サンプルの表記修正のみで、利用者への影響は無い。

オーケストレーターの確かめ（2026-12-20）: 直しを cli の develop に取り込み、grade し直した。ifx-file-sample（92）・pm-members-sample（100）が pass。tsd-recipe（99）・tsd-sample（98）・tsd-index-sample（100）は 12/20 の grade で pass のまま。5 件とも ready に上げられる状態で、上げるのは indie が行う。PJR-7W4A の check:kata-column の警告で、この 5 件が ready の rulebook から draft として引かれていることが出ている。

ready への昇格（2026-12-20、indie の決定）: 5 件（ifx-file-sample・pm-members-sample・tsd-index-sample・tsd-recipe・tsd-sample）の status を ready にし、cli の feature/prj-0001/ready-97pp-kata で commit して develop へ --no-ff で取り込んだ。lint:fm・validate:schema が通り、check:kata-column の成熟度の警告が 0 件になった。

## 6. 関連ドキュメント

- `specdojo:pm-members-sample`
- `specdojo:ifx-file-sample`
- `specdojo:tsd-recipe`
- `specdojo:tsd-sample`
- `specdojo:tsd-index-sample`
