---
specdojo:
  id: prj-0001:pjr-15ae-i18n-docs-trial-strength-check
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T04:29:25Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-22T04:40:11Z"
  conclusion: 試しの訳の rulebook 3 件と recipe 1 件を、訳した opus と別の sol が全文 1 文ずつ原文と突き合わせ、強さや条件の食い違い 5 か所を直した。
  derived_from:
    - PJR-BZSG
---

# PJR-15AE 試しの訳の規則の強さを、訳した agent と別の agent が突き合わせる

## 1. 概要

試しの訳の rulebook 3 件と recipe 1 件を原文と 1 文ずつ突き合わせ、必須・禁止・推奨の強さと条件の抜けを確かめて英語版を直す

## 2. 入力

- PJR-BZSG の完了条件のうち、訳した agent（opus）と別の agent による強さの突き合わせが行われていなかったため

## 3. 完了条件

- PJR-BZSG で訳した英語版のうち、規則を定める 4 件（`cli:docs/en/specdojo/rulebooks/cdfd-rulebook.md`・`sch-rulebook.md`・`sld-rulebook.md` と `cli:docs/en/specdojo/recipes/cdfd-recipe.md`）を、原文（`cli:docs/ja/specdojo/` の同じパス）と 1 文ずつ突き合わせる。
- 確かめるのは、必須・禁止・推奨・任意の強さが原文と同じか（`translation-standard` の規則の強さの訳し方に従っているか）、条件・例外・数値・対象の範囲が抜けたり足されたりしていないか。
- 食い違いは英語版を直す。原文は変えない。直した箇所と、直さなかった判断を、文書ごとの表で対応結果に書く（原文の文、訳、判定、直した訳）。
- 構造の検査（`translation-structure`）が直した後も error 0 件で通ることを、`cli:tests/docs/specdojo/translations.test.ts` で確かめる。
- 範囲の外の文書と、保護された設定は変えない。`CHANGELOG.md` は変えない。
- 整形・lint を流す。全件のテストは報告の validations に載せない（`not_run` も、決まった理由のない `not_applicable` も、runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業                                    | 担当         | 状態 | メモ                                                                                                                                    |
| --- | --------------------------------------- | ------------ | ---- | --------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 翻訳標準と 4 件の全文を文単位で照合する | DEV（Codex） | done | 前回の翻訳者 opus とは別の agent。見出し・表のセル・例・図のラベルも確認                                                                |
| 2   | 強さ・条件・確認対象の差を英語版で直す  | DEV（Codex） | done | 4 件、計 5 箇所。文書別の表に全修正と維持判断を記載                                                                                     |
| 3   | 構造検査と整形・lint                    | DEV（Codex） | done | 構造は 4 件とも error 0 件。用語 warning 2 件の判断は 5.6 に記載                                                                        |
| 4   | 指定の翻訳テストを親検証で実行する      | 親 runner    | open | `cli:test-docs` に含まれる `cli:tests/docs/specdojo/translations.test.ts` を executor 終了後に実行。pipeline の指示により二重実行しない |

## 5. 対応結果

### 5.1. 照合方法と範囲

PJR-BZSG の翻訳者 opus に対し、本 run の Codex が別の agent として日本語と英語を文単位で照合した。判定基準は [[specdojo:translation-standard|翻訳標準]] の 5 章。規則は命令形または `must`、禁止は `Do not` または `must not`、許可は `may`、能力は `can` と区別した。必須表の説明句、受入条件、定義、問い、良い例・悪い例はそれぞれの文脈で判定し、一律に `must` に置き換えていない。

対象は次の 4 件の全文。原文は `cli:docs/ja/specdojo/`、英語版は `cli:docs/en/specdojo/` の同じ相対パスである。表は全修正と、条件・例外・数値・範囲を保持するための維持判断を示す。修正なしの行の最終列は「変更なし」とした。

| 文書                         | 照合した範囲                                                         | 修正数 |
| ---------------------------- | -------------------------------------------------------------------- | ------ |
| `rulebooks/cdfd-rulebook.md` | 導入、1〜7 章、6.1〜6.9、全 6 表のセルと例                           | 2      |
| `rulebooks/sch-rulebook.md`  | 導入、1〜7 章、3.1〜3.3、6.1〜6.5、全 4 表のセルと例                 | 1      |
| `rulebooks/sld-rulebook.md`  | 導入、1〜7 章、5.1〜5.4、6.1〜6.5、全 4 表のセル、図、コード例       | 1      |
| `recipes/cdfd-recipe.md`     | 導入、1〜8 章、4.1〜4.6、全 3 表、全手順・問い・コツ・仕上げチェック | 1      |

### 5.2. `rulebooks/cdfd-rulebook.md`

| 原文の文                                                                                                                                  | 訳（修正前）                                                                                                                                                                                                                                                        | 判定                                                             | 直した訳                                                                                                                                                                                                                                                             |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 次の文書が変わったときは、本書の該当箇所を `BA` が更新し、`ARC` が表・図・ID の整合を確かめます。                                         | When one of the following documents changes, `BA` updates the corresponding places in this document and `ARC` checks the consistency of tables, diagrams, and IDs.                                                                                                  | 修正。変更時の両ロールの義務を `must` で明示                     | When one of the following documents changes, `BA` must update the corresponding places in this document and `ARC` must check the consistency of tables, diagrams, and IDs.                                                                                           |
| 各プロセスの起動から主要出力・正本確定までを追い、完了条件と条件付き・選択の非起動時と、必須プロセスが 0 件のときの正常完了を確認します。 | Trace each process from its start to its main output or the settling of the authoritative source, and check the completion condition, the case where a conditional or selectable process is not started, and normal completion when a required process has 0 items. | 修正。主要出力と正本確定のどちらか一方に確認対象を狭めない       | Trace each process from its start to its main output and the settling of the authoritative source, and check the completion condition, the case where a conditional or selectable process is not started, and normal completion when a required process has 0 items. |
| 一文書で一つのプロセスグループの全所属領域を詳細化し、各領域はちょうど一文書に所属させます。                                              | Detail all areas belonging to one process group in one document, and make each area belong to exactly one document.                                                                                                                                                 | 維持。全領域・ちょうど一文書の範囲を命令形で保持                 | 変更なし                                                                                                                                                                                                                                                             |
| 一プロセスだけでも表を省略しません。                                                                                                      | Do not omit the table even when there is only one process.                                                                                                                                                                                                          | 維持。一件の場合の例外なき禁止を保持                             | 変更なし                                                                                                                                                                                                                                                             |
| 該当プロセスがない場合は、事実と確認根拠を一文で記載して表を省略します。                                                                  | When no process applies, write the fact and the basis for confirming it in one sentence, and omit the table.                                                                                                                                                        | 維持。該当なしの条件、記載義務、一文、表の省略を保持             | 変更なし                                                                                                                                                                                                                                                             |
| STSD が未作成でも表は省かず、作る予定の `stsd-<term>` をインラインコードで書きます。                                                      | Do not omit the table even when the STSD has not been created; write the planned `stsd-<term>` in inline code.                                                                                                                                                      | 維持。未作成の場合も表が必須。該当プロセスなしの場合と混同しない | 変更なし                                                                                                                                                                                                                                                             |
| 条件付き要件が非該当なら、その根拠を確認します。                                                                                          | When a conditional requirement does not apply, check the basis for that.                                                                                                                                                                                            | 維持。非該当の根拠確認は命令形で必須                             | 変更なし                                                                                                                                                                                                                                                             |

### 5.3. `rulebooks/sch-rulebook.md`

| 原文の文                                                                                                                                 | 訳（修正前）                                                                                                                                                                                      | 判定                                                     | 直した訳                                                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `depends_on` には同一ファイル内の ID だけでなく、`sch-milestones.yaml` や他の `sch-track-<track>.yaml` の ID も参照できる。              | `depends_on` can refer not only to IDs in the same file but also to IDs in `sch-milestones.yaml` and other `sch-track-<track>.yaml` files.                                                        | 修正。能力ではなく参照先の許可なので `may`               | `depends_on` may refer not only to IDs in the same file but also to IDs in `sch-milestones.yaml` and other `sch-track-<track>.yaml` files. |
| レビュー・承認・外部待ちなど実行管理上の理由がある場合のみ分割できる。                                                                   | It may be split only when there is a reason in execution management, such as review, approval, or waiting for an external party.                                                                  | 維持。許可の `may` と「場合のみ」の `only when` を保持   | 変更なし                                                                                                                                   |
| 再生成では既存の ID を長さによらず引き継ぐ。                                                                                             | On regeneration, carry over existing IDs regardless of their length.                                                                                                                              | 維持。新規生成の 28 文字条件を既存 ID に持ち込まない     | 変更なし                                                                                                                                   |
| `duration_days` は稼働日ベースで小数可、ゼロ不可（ゼロ期間は Milestone を使う）。                                                        | `duration_days` is in working days, may have decimals, and must not be zero (use a Milestone for a zero duration).                                                                                | 維持。小数の許可、ゼロの禁止、Milestone の代替義務を保持 | 変更なし                                                                                                                                   |
| 同じ成果物を複数 track が選択してよい。                                                                                                  | Multiple tracks may select the same deliverable.                                                                                                                                                  | 維持。複数 track の許可を必須・推奨に変えていない        | 変更なし                                                                                                                                   |
| `deduplicate-across-deliverables` は 2 件以上の成果物に宣言し、磨き込みの前に作成・整備の段を持つ成果物が同じ track にある場合だけ使う。 | Declare `deduplicate-across-deliverables` for two or more deliverables, and use it only when the same track contains a deliverable that has a phase for creation or preparation before polishing. | 維持。2 件以上・同一 track・段の前後・使用制限を保持     | 変更なし                                                                                                                                   |

### 5.4. `rulebooks/sld-rulebook.md`

| 原文の文                                                                                                                       | 訳（修正前）                                                                                                                                                                                                                   | 判定                                                           | 直した訳                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SLD はそれらを場所ごとの保管物・共有範囲・寿命・削除可否の観点で整理し、正本の詳細を再掲しません。                             | SLD organizes them by location from the viewpoints of what is stored, sharing range, lifetime, and whether deletion is allowed, and does not restate the details of the authoritative sources.                                 | 修正。整理の義務と再掲禁止を命令形で明示                       | Organize them in SLD by location from the viewpoints of what is stored, sharing range, lifetime, and whether deletion is allowed; do not restate the details of the authoritative sources. |
| 場所ごとの削除前の条件は「保管場所一覧」の表を正とし、ほかの章では表を参照して言い直しません。                                 | The table of “Storage location list” is authoritative for the conditions before deletion of each location; in other sections, refer to the table and do not rephrase them.                                                     | 維持。正本宣言と、参照義務・言い直し禁止を保持                 | 変更なし                                                                                                                                                                                   |
| 「確認事項と変更影響」を条件付きとするのは、未決事項も変更予定もない領域で空の章を作らせないためです。                         | “Matters to confirm and impact of changes” is conditional so that domains with neither unresolved matters nor planned changes do not have to create an empty section.                                                          | 維持。章の条件付き指定の理由。新しい免除条件を足していない     | 変更なし                                                                                                                                                                                   |
| 関数本体や schema 全文は転記しません。                                                                                         | Do not copy function bodies or the full text of schemas.                                                                                                                                                                       | 維持。対象二種と全文の範囲を保った禁止                         | 変更なし                                                                                                                                                                                   |
| 検証には保管場所の結論を確かめる手順だけを書き、隣接仕様の動作の試験（CLI の終了コードなど）は隣接仕様の側に任せて書きません。 | In the verification, write only the steps that confirm the conclusions about storage locations; leave tests of the behavior of adjacent specifications (such as CLI exit codes) to those specifications and do not write them. | 維持。「だけ」の限定、例示、隣接仕様の試験を書かない義務を保持 | 変更なし                                                                                                                                                                                   |

### 5.5. `recipes/cdfd-recipe.md`

| 原文の文                                                                                                           | 訳（修正前）                                                                                                                                                                        | 判定                                                                                 | 直した訳                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| グループ内の各出力が、上位の目的と利用場面のどちらを支えるか説明できるか                                           | Whether it can be explained if each output in the group supports the upstream purpose or the situation of use                                                                       | 修正。単に支えるかではなく、二つのどちらを支えるかの確認に戻す                       | Whether it can be explained which of the upstream purpose and the situation of use each output in the group supports |
| 起点のイベントは縦の線にせず、イベントを起こした側から起動するプロセスへの ⚡ 付きの点線の名前にする。             | Do not make a starting event a vertical line; make it the name of a dotted line with ⚡ from the party that caused the event to the process it starts.                              | 維持。禁止と必須の表記、向き、起点と到達先を保持                                     | 変更なし                                                                                                             |
| 日付の到来など、起こした相手が思い当たらない起点では、相手を作らず、採用したシーケンス図記法ルールの書き方を使う。 | For a start with no identifiable party that caused it, such as the arrival of a date, do not invent a party; use the way of writing in the adopted sequence diagram notation rules. | 維持。主体不明時の条件と架空主体の禁止、例示を保持                                   | 変更なし                                                                                                             |
| ストアの参照・更新と起点のイベントの点線も数える。                                                                 | Also count reads and updates of stores and the dotted lines of starting events.                                                                                                     | 維持。番号の対象を通常の受け渡しだけに狭めない                                       | 変更なし                                                                                                             |
| STSD や委譲先がまだなくても、安定した文書 ID をバッククォートで示す。                                              | Even when the STSD or the delegation target does not exist yet, show a stable document ID in backticks.                                                                             | 維持。未作成時も必須。作成済みリンクへの置換や本文での補完はしない                   | 変更なし                                                                                                             |
| 条件付き・選択のプロセスを起動しなくても、必須のプロセスの対象が 0 件でも、領域を正常に終えられる。                | The area can end normally even when conditional and selectable processes are not started, and even when required processes have 0 targets.                                          | 維持。ここは正常終了できる能力の受入条件なので `can` を保つ。許可の `may` に変えない | 変更なし                                                                                                             |

### 5.6. 検証と申し送り

- `translation-structure` を対象 4 件に実行し、error 0 件、warning 2 件、終了コード 0。`source_hash` は今の原文と一致し、構造の差はない。
- warning は CDFD の rulebook と recipe の「完了条件」に対する `done criteria` の不在。ここは業務プロセスの終了を判定する条件であり、成果物の完了条件ではないため、PJR-BZSG と同じく `completion condition` を維持した。
- 変更した Markdown の Prettier・markdownlint と、プロジェクトの catalog validate を実行。詳細は executor evidence を参照する。
- `cli:tests/docs/specdojo/translations.test.ts` は構造検査を呼び、現在の原文と版が一致する英訳の構造 error がないことを検証する。親 runner の `cli:test-docs` がこのテストを含むため、executor では対象限定版も実行していない。親検証後に結果へ反映する。
- 原文、対象外の文書、設定、`CHANGELOG.md`、登録簿の状態項目は変更していない。result の記入は reporter / runner へ引き継ぐ。

## 6. 関連ドキュメント

- [[prj-0001:pjr-bzsg-i18n-docs-trial-translation|試しの訳 10 件]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:cdfd-rulebook|CDFD 作成ルール]]
- [[specdojo:sch-rulebook|スケジュール作成ルール]]
- [[specdojo:sld-rulebook|保管場所一覧作成ルール]]
- [[specdojo:cdfd-recipe|CDFD 作成レシピ]]
