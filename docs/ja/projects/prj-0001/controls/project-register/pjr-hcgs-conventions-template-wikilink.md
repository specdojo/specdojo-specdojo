---
specdojo:
  id: prj-0001:pjr-hcgs-conventions-template-wikilink
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: medium
  owner: PO
  registered_at: "2026-12-08T14:51:30Z"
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

| 候補 | 内容   | 利点   | 懸念   |
| ---- | ------ | ------ | ------ |
| A    | _TODO_ | _TODO_ | _TODO_ |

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
