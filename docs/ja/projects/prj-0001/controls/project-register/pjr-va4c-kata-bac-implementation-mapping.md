---
specdojo:
  id: prj-0001:pjr-va4c-kata-bac-implementation-mapping
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: PM
  registered_at: "2027-01-01T10:15:52Z"
  derived_from:
    - PJR-1HKX
---

# PJR-VA4C 受入条件の型に、実装との対応と確認者の書き方が無い

## 1. 概要

作り終えた製品から受入条件を起こすとき、実装・テストとの対応を書く場所が定まらず書き手ごとに分かれる。確認者・合意対象の表も、採点の観点と食い違う

## 2. 入力

- 2026-12-31〜2027-01-01 の full の文書作り（PJR-1HKX）で、実行者と採点が書き残した気づきをまとめたもの。案は実行者の提案で、決まりではない
- `specdojo:bac-rulebook` の「本文要件」と `specdojo:bac-template`。実装済みの製品から受入条件を復元するとき、シナリオと実装・テストの対応を書く場所が定まっていない（`bac-task-completion` は独自の表を持つ）。直し方の案: 実装がある場合の任意の表（シナリオ ID・実装・テスト・照合日）を、置き場と列を決めて rulebook と template に加える。（実行 `T-FULL-DOCS-046K`）
- 文書 `specdojo:bac-rulebook`（本文要件の「概要」）と `specdojo:bac-template`（役割の表）。本文に確認者と合意対象を求めるが、exec plan の BA の観点は承認役割の割り当てを本文に求めないとしており、どちらに従うか迷う。直し方の案は、rulebook に「シナリオの確認者と合意対象は書き、文書の承認役割の割り当ては書かない」と区別を明記すること。今回は rulebook に従った。（実行 `T-FULL-DOCS-5G3M`）
- `specdojo:bac-template` には、受入条件と実装・設計の対応を書く場所が無い。下流の ARC 向けの完了条件をどこで満たすかが書き手ごとに分かれ、先行の `bac-task-completion` は独自の表を置いている。直し方の案は、`specdojo:bac-rulebook` の「本文要件」と template に任意の「実装と設計の対応」を定め、確認結果を書くかどうかも決めること。（実行 `T-FULL-DOCS-CF2R`）
- `specdojo:bac-rulebook` の「本文要件」は業務側の確認者と合意対象を示すよう求めるが、レビュー観点は文書を確かめる・承認する役割の割り当てを本文に求めないとしており、書く範囲の境目が分かりにくい。直し方の案: rulebook に「受入の合否を確かめる業務上の役割は書き、文書レビューの担当は書かない」と区別を明記する。（実行 `T-FULL-DOCS-MQWN`）
- `specdojo:bac-rulebook` の「本文要件」と `specdojo:bac-template`。カタログの `done_criteria` は「システム実装が受入条件を満たせる設計になっていること」を求めるが、型には実装との対応を書く場所と書き方が無い。先行の `bac-task-completion` に倣って「実装との対応」の小節を足した。直し方の案は、任意の章として対応表（シナリオ ID、主な実装、照合の結果、照合日）を rulebook と template に定めるか、この観点を設計の review に移すこと。（実行 `T-FULL-DOCS-NJCN`）
- template の `_CONFIRMER_ROLE_`・`_APPROVER_ROLE_` が文書自体のレビュー・承認担当の割り当てと紛らわしく、`specdojo:pm-review-viewpoints` の `vp-ba-stakeholder-clarity`・`vp-po-decision-readiness`（「文書を確かめる・承認する役割の割り当ては本文に求めない」）と誤読を招きやすい。template と rulebook で、文書の承認割り当てではなく業務受入における当事者・業務ロールごとの確認・合意対象を書く欄であることを明記する案を提案する。（実行 `T-FULL-DOCS-PRZ7`）
- 成果物カタログの `done_criteria` に `[ARC]` の設計充足（`vp-arc-technical-constraints`）が含まれる場合、業務条件に物理実装を混ぜずに設計文書・実装の参照を示す定型位置が template と rulebook に定まっておらず、既存の BAC 成果物間で小節の位置が分かれている。設計・実装との対応を添える場合の任意小節の位置と書き方を rulebook または template に示す案を提案する。（実行 `T-FULL-DOCS-PRZ7`）
- `specdojo:bac-rulebook` の「本文要件」は、実装の適合状況（充足の照合結果）を BAC に置くかどうかを定めていない。このため大きな対応表が入り、分量と単一責務の指摘になった。直し方の案: 適合状況は設計側か登録項目に置き、BAC には不足と受入への影響、参照だけを書く、と明記する。（実行 `T-FULL-DOCS-RNQ3`）
- specdojo:bac-rulebook の「本文要件」と「確認完了の条件」。実装・設計の充足状況を本書に置けるかの定めがなく、また合否を左右する未確定事項が残る文書を ready にしたときの扱いが読み取れず、F008 と F014 の指摘につながった。直し方の案: 充足状況は BAC の本文に置かず登録項目か対応表に置くと定め、ready が示す範囲 (受入条件の内容の確認であり、合格や未決の解消ではない) を 1 文で示す。（実行 `T-FULL-DOCS-TZF7`）
- `specdojo:bac-template` の判定方法の表にはケース表と別に停止・再開の行を書く欄の案内がない程度で、下書きに支障はなかった。`specdojo:bac-rulebook` には実装との対応を書く場所の定めがなく、下流の ARC の狙いに応えるため共通前提に短い対応表を置いた。直し方の案: rulebook の「本文要件」に、任意の実装対応表の扱いを一文足す。（実行 `T-FULL-DOCS-YJKV`）
- `specdojo:bac-rulebook` の本文要件「概要」と `specdojo:bac-template` の役割表は、確認者と合意対象の記載を必須にしている。一方、本タスクの plan の BA のレビュー観点は「確認・承認する役割の割り当ては本文に求めない」としており食い違う。今回は rulebook を優先して表を置いた。直し方の案は、rulebook の要件を「合意対象」だけにして役割は適用先のメンバー定義へ委ねるか、plan 側の観点の文に BAC の例外を書くこと。（実行 `T-FULL-DOCS-bac-init-020`）
- `specdojo:bac-rulebook` の「全体方針」は役割の割り当てをメンバー定義に任せて成果物で言い直さないとするが、「本文要件」と template は業務側の確認者と合意対象の表を求める。どこまで本文に書くかが読み取りにくい。「本文要件」に、受入の合否を確認・合意する役割は書き、文書の承認者の割り当ては書かない、のように区別を示す案がある。（実行 `T-FULL-DOCS-bac-routine-020`）

## 3. 完了条件

- 実装との対応を BAC に置くか、置かないならどこに書くかが rulebook に書いてあり、template と一致している。
- シナリオの合否を確認する人は書き、文書の承認の割り当ては書かない、という区別が rulebook・template・採点の観点でそろっている。
- 型を変えたときは、対応する sample・template・recipe と英訳の要否をそろえて確かめている。全体のテストと検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                       | 担当 | 状態 | メモ |
| --- | -------------------------- | ---- | ---- | ---- |
| 1   | 直す範囲と直し方を決める   | PM   | open | -    |
| 2   | 型と、要るなら道具を直す   | DEV  | open | -    |
| 3   | 今回の文書に当てて確かめる | QE   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
