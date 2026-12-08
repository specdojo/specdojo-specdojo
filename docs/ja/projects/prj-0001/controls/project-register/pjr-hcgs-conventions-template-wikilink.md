---
specdojo:
  id: prj-0001:pjr-hcgs-conventions-template-wikilink
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: decided
  priority: medium
  owner: PO
  registered_at: "2026-12-08T14:51:30Z"
  completed_at: "2026-12-08T15:05:09Z"
  conclusion: 変えない。規約の写しのテンプレートへの参照はパスのままとする（agent に渡す参照はパスにそろえる方針のため）
  derived_from:
    - PJR-A9S4
---

# PJR-HCGS plan の規約の写しのテンプレートへの参照を wikilink にするか

## 1. 確認事項

規約の写し（execution/conventions/`<sha256>.txt`）は、テンプレートの置き場を cli:docs/... のパスで書く。exec のテンプレートに文書の ID を持たせ、[[specdojo:xp-common-conventions-template]] で参照する形に変えるかを決める。

## 2. 入力

- 2026-12-08 の対話で利用者が「xp-common-conventions-template であれば [[specdojo:xp-common-conventions-template]] で参照できるべきでは」と指摘した
- 現状: exec のテンプレートは plan に貼る断片で frontmatter と ID が無い。写しの参照は cli:src/shared/plan-templates.ts の conventionsResourceReference が、prj-0001 では working kata repo の cli:docs/... の形で書く。npm から導入した利用リポジトリではパッケージの中のパスになる
- オーケストレーターの推奨: 別の todo として起票する。wikilink にすると写しがリポジトリの名前と置き場に依存しなくなる。ただし executor へ渡す前に expandPromptRefs がパスへ展開するため、PJR-A9S4 の判定の直しは別に要る（済み）。テンプレートに frontmatter を足すと、貼るときに取り除く処理が要る

## 3. 背景

_TODO_: この確認が必要になった背景、前提、制約を記載する。

## 4. 回答候補

| 候補 | 内容                                                                | 利点                                                       | 懸念                                                                                                                                          |
| ---- | ------------------------------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| A    | 変えない。規約の写しのテンプレートへの参照はパスのままとする        | 変更が要らない。agent が読む参照の形（パス）と一致している | 写しの文字列が、テンプレートの置き場とリポジトリの名前に依存する                                                                              |
| B    | テンプレートに ID を持たせ、写しから `[[specdojo:<id>]]` で参照する | 写しの文字列が置き場に依存しなくなる                       | agent に渡す前に `expandPromptRefs` がパスへ展開するため、agent が読む文面は A と同じになる。frontmatter を足し、貼るときに取り除く処理が要る |

## 5. 回答・結論

A を採る。規約の写し（`execution/conventions/<SHA-256>.txt`）のテンプレートへの参照はパスのままとし、wikilink にしない。

- 理由: agent に渡す plan の参照はパスにそろえる方針（`cli:src/exec/run/agent.ts` の `expandPromptRefs`）があり、wikilink に変えても agent が読む文面は同じ `cli:docs/...` になる。写しの文字列が置き場に依存しなくなる利点は、テンプレートに ID と frontmatter を足す手間に見合わない。
- PJR-A9S4 の発端（写しの `cli:docs/...` を対象と数えた判定）は、判定を写しを取り込む前の plan で行う直しで解決済み。

## 6. 承認

| 項目     | 内容                                                               |
| -------- | ------------------------------------------------------------------ |
| 回答者   | indie                                                              |
| 回答日   | 2026-12-09                                                         |
| 承認方式 | commit                                                             |
| 証跡     | 対話のオーケストレーターのセッションでの利用者の指示（2026-12-09） |

- 承認方式は既定で `commit`（`register close` により `decided` へ遷移）を用いる。
- 回答が不可逆・高リスク・framework schema 破壊的変更を伴う場合は `PR` 方式で承認し、証跡に PR URL と merge SHA を記載する。

## 7. 関連ドキュメント

- [[prj-0001:pjr-a9s4-plan-convention-refs-not-product-targets|PJR-A9S4]]（発端の不具合と直し）
- [[specdojo:plan-result-lifecycle-guide|plan・result ライフサイクルガイド]]（保存する plan の共通規約の記録の形）
