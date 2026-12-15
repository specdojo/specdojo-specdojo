---
specdojo:
  id: prj-0001:pjr-p0gt-size-metric-nfr-measurement
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: medium
  owner: PO
  registered_at: "2026-12-15T15:08:09Z"
  derived_from:
    - PJR-592Z
---

# PJR-P0GT 大きさの指標で nfr の必須の章「測定・検証方法」を文書の運用・検証の章に数えるか

## 1. 確認事項

grade の大きさの指標は見出しに「検証」を含む章を文書の運用の章に数える。nfr の rulebook は「測定・検証方法」を必須の章にしているため、sample が 30% 超の major を受け続けている

## 2. 入力

- 数え方の設定は cli の既定のレビュー観点（pm-review-viewpoints）の `operations_headings` にある「検証」

## 3. 背景

- 大きさの指標は、見出しの文言に「検証」などの語を含む章の文字数を「文書の運用・検証の章」として数え、20% 超を minor、30% 超を major にする。狙いは、共通の正本にある運用の記述の再掲と、文書の品質の検査を業務の検証に混ぜた記述を減らすことである（[[prj-0001:pjr-2q0g-grade-conciseness-metrics|PJR-2Q0G]]）。
- nfr の rulebook は「測定・検証方法」を必須の章とし、要件 ID ごとの測定方法と判定を書かせる。この章は業務の検証そのもので、指標が減らしたい記述ではない。
- [[prj-0001:pjr-592z-nfr-kata-rubric-v3|PJR-592Z]] で 2 回削った後も、availability 31%・integrity 31%・performance 36%・security-safety 32% で major が残った（2026-12-15）。これ以上削ると、測定方法の指摘（合否が一意に決まらない）を新しく生む。

## 4. 回答候補

| 案  | 内容                                                                   | 利点                                 | 欠点                                                          |
| --- | ---------------------------------------------------------------------- | ------------------------------------ | ------------------------------------------------------------- |
| A   | rulebook が必須とする業務の検証の章を、数える対象から外せるようにする  | 指標の狙いと一致し、ほかの型にも効く | CLI の実装と設定の変更が要り、nfr を grade し直す             |
| B   | nfr の章の名前を、数える語を含まない名前に変える                       | CLI を変えずに済む                   | 指標を避けるための改名になり、利用者の文書にも影響する        |
| C   | 今のまま受け入れ、比率だけが理由の major は nfr の合否の判断に使わない | 変更が要らない                       | grade の verdict が needs-work のまま残り、毎回人が読み分ける |

オーケストレーターの推奨は A。決まるまでは、比率の数字を下げるためだけの手直しをしない。

## 5. 回答・結論

_TODO_: 回答または採択した方針を記載する。未回答の場合は `-` とする。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 回答者   | _TODO_ |
| 回答日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は既定で `commit`（`register close` により `decided` へ遷移）を用いる。
- 回答が不可逆・高リスク・framework schema 破壊的変更を伴う場合は `PR` 方式で承認し、証跡に PR URL と merge SHA を記載する。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
