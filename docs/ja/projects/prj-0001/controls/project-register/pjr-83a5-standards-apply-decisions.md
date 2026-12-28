---
specdojo:
  id: prj-0001:pjr-83a5-standards-apply-decisions
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-28T06:26:11Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-28T10:20:31Z"
  conclusion: 単独運用での main への昇格の条件、章の名前を問わないこと、表の前に 1 文を置く表を 2 種類に絞ることを、標準・ガイド・記述例に反映した。0.23.0 に入る。
  derived_from:
    - PJR-4S1A
  depends_on:
    - PJR-VXVM
    - PJR-XZMX
---

# PJR-83A5 標準に、昇格の承認・章の名前・表の前の文の決定を反映する

## 1. 概要

標準の見直しで決めた 5 点のうち、ロールの追加を除く 4 点を、標準と、同じことを書いたガイドへ反映する。

## 2. 入力

- 決定は PJR-4S1A の D-1・D-3・S-1・Sa-1。D-2 は別の項目で行う。入れる版は 0.23.0
- 対象の標準は PJR-VXVM と PJR-XZMX でも直しているため、その後に行う

## 3. 完了条件

- D-1 は、Git ブランチ運用標準とブランチワークフローガイドの両方で、同じ条件（merge commit・必須の検査の合格・本人の確認・承認者が加わったら戻す）になっている
- S-1 は、Standard 記述標準の章構成の表が、章の役割を示すものだと読める。既存の標準の章の名前は変えない
- Sa-1 は、対象の 2 種類の表が、初めて読む人にも見分けられる。既存の sample のうち、対象なのに 1 文が無いものは直してある
- D-3 は、`test-document-scope-standard` の `status` を変えず、確定の対象に入れないことを対応結果に書いてある
- 英語版を同じ内容に直し、翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                                   | 担当 | 状態 | メモ                                         |
| --- | ---------------------------------------------------------------------- | ---- | ---- | -------------------------------------------- |
| 1   | 単独運用での `main` への昇格の条件を標準とガイドへ書く（D-1）          | ARC  | done | 登録簿運用ガイドの承認の項目にも例外を足した |
| 2   | Standard 記述標準の章構成の表を、章の役割の表に直す（S-1）             | ARC  | done | 既存の標準の章の名前は変えていない           |
| 3   | Sample 記述標準で、1 文を置く表を 2 種類に絞り、見分け方を書く（Sa-1） | ARC  | done | -                                            |
| 4   | 対象なのに 1 文が無い sample を直す（Sa-1）                            | ARC  | done | 日本語版 22 件、英語版 21 件                 |
| 5   | 英語版を同じ内容に直し、翻訳元のハッシュを更新する                     | ARC  | done | 26 件。`atc-index-sample` は英語版が無い     |
| 6   | `test-document-scope-standard` の扱いを記録する（D-3）                 | ARC  | done | 文書は変えていない                           |

## 5. 対応結果

### 5.1. 実施内容

- D-1: Git ブランチ運用標準に「単独運用でのmainへの昇格」を新設した。条件は、merge commit で統合する、必須の検査が合格している、本人が差分を確認して記録する、独立した承認者が加わったら承認の必須へ戻す、の 4 つ。ブランチワークフローガイドも同じ 4 条件に直し、登録簿運用ガイドの承認の項目に例外を 1 文足した。
- S-1: Standard 記述標準の章構成の表を、章の名前ではなく章の役割を示す表に直した。章の名前は問わないと明記した。
- Sa-1: Sample 記述標準で、表の前に 1 文を置く対象を 2 種類の表に絞り、見分け方と当たらない表の例を書いた。既存の sample のうち、対象なのに 1 文が無かった日本語版 22 件と英語版 21 件に 1 文を足した。
- D-3: `test-document-scope-standard` は `status` を変えず、確定の対象に入れない。
- 英語版 26 件を同じ内容に直し、翻訳元のハッシュと日付を更新した。`atc-index-sample` には英語版が無い。

### 5.2. 判断したこと

- 本人の確認は人が行い、agent の確認で代えない。承認とは区別して記録する。`release/<版>` と `hotfix/<topic>` からの昇格にも使える。
- PR を強制する残りの 2 ケース（`change-request` と、不可逆・高リスクの変更）は、単独運用でも承認を待つ。
- `specdojo` が生成する文書の sample は、生成した形の見本なので、1 文を置く対象から外した。
- 同じ種類の表が小節に続くときは、親の章の冒頭に 1 回書けばよいことにした。

### 5.3. CHANGELOG に書く事項

- Git ブランチ運用標準とブランチワークフローガイド: 独立した承認者がいない単独運用では、merge commit・必須の検査の合格・本人の確認を条件に、承認なしで `main` へ昇格できる。承認者が加わったら承認の必須へ戻す。
- Standard 記述標準: 章構成の表は章の役割を示すもので、章の名前は問わない。
- Sample 記述標準: 表の前に 1 文を置く対象を 2 種類の表に限り、見分け方を加えた。対象の sample に 1 文を足した。

### 5.4. 残課題

- `sld-rulebook` は、すべての表の前に 1 文を求めたままで、今回の決定より広い。標準とガイドではないため変えていない。絞るかどうかは別に判断する。
- GitHub の実際の保護の設定は変えていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-4s1a-standards-open-decisions]]: 反映した決定
- [[specdojo:git-branching-standard]]: D-1 の反映先
- [[specdojo:branch-workflow-guide]]: D-1 の反映先
- [[specdojo:register-operation-guide]]: D-1 の例外を足したガイド
- [[specdojo:standard-authoring-standard]]: S-1 の反映先
- [[specdojo:sample-authoring-standard]]: Sa-1 の反映先
- [[specdojo:test-document-scope-standard]]: D-3 の対象（変更なし）
