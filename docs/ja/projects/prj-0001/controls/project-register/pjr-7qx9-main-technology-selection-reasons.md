---
specdojo:
  id: prj-0001:pjr-7qx9-main-technology-selection-reasons
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: decided
  priority: medium
  owner: PO
  registered_at: "2026-12-25T11:34:46Z"
  due_on: null
  completed_at: "2026-12-25T11:35:22Z"
  conclusion: TypeScript と Node.js・AJV・VitePress・GitHub・複数の agent CLI への対応の選定理由を記録し、今の採用を続ける
  derived_from:
    - PJR-GVMG
---

# PJR-7QX9 主な採用技術の選定理由を記録する

## 1. 背景

`tsd-index` の主な採用技術には、選定時の記録が無いものがあった。[[prj-0001:pjr-gvmg-tza8-triage-docs|PJR-GVMG]] の Q-15 で、主な技術だけ選定の理由を後から残すと決まったため、5 つの理由を記録する。

## 2. 検討した選択肢

選定した時に比べた他の技術の記録は無い。この項目は、今の採用の理由を後から残すもので、比較をやり直していない。

## 3. 決定内容

次の技術を、今の採用のまま続ける。版や適用範囲は [[tsd-index]] を正とする。

1. TypeScript と Node.js
2. AJV（JSON Schema）
3. VitePress
4. GitHub
5. 1 つに絞らない、複数の agent CLI への対応

## 4. 採択理由

| 採用技術                  | 選んだ理由                                                                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript と Node.js     | 型安全性、クロスプラットフォーム対応、npm による容易な配布、豊富なエコシステムを重視したため                                          |
| AJV（JSON Schema）        | 特定のプログラミング言語に依存しない標準仕様でデータ構造を定義し、実行時に効率的に検証できるため                                      |
| VitePress                 | Markdown を正本とする Docs-as-Code との親和性が高く、ドキュメントサイトの構築・公開・多言語対応が容易なため                           |
| GitHub                    | Git によるバージョン管理を基盤とし、共同開発・CI/CD・ドキュメント公開の環境を容易に整備できる、広く普及したプラットフォームであるため |
| 複数の agent CLI への対応 | 特定の AI ベンダーへのロックインを避け、利用者の契約状況や用途、AI 技術の進化に応じて柔軟にエージェントを選択できるようにするため     |

## 5. 承認

| 項目     | 内容                                                            |
| -------- | --------------------------------------------------------------- |
| 決定者   | indie（PO）                                                     |
| 決定日   | 2026-12-25                                                      |
| 承認方式 | commit                                                          |
| 証跡     | オーケストレーターとの会話で、indie が 5 つの理由を文で回答した |

## 6. 影響範囲とフォローアップ

| 項目       | 内容                                                                   |
| ---------- | ---------------------------------------------------------------------- |
| 影響範囲   | `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-index.md` |
| 必要な対応 | `tsd-index` の選定理由の説明から、この項目を参照する                   |
| 追跡先     | [[prj-0001:pjr-zkhb-release-rule-ifx-ledger-decisions\|PJR-ZKHB]]      |

## 7. 関連ドキュメント

- 問いの元: [[prj-0001:pjr-gvmg-tza8-triage-docs]]
- ローカル LLM の基盤の選定: [[prj-0001:pjr-0zas-local-llm-consolidation]]
