---
specdojo:
  id: prj-0001:pjr-8vwe-cbt-revise-after-terms
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: BA
  registered_at: "2026-12-14T15:30:06Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-ZQB8
---

# PJR-8VWE Contract-Based Testing の型を言い換えの後の grade の major の指摘で手直しする

## 1. 概要

用語の言い換えと節の分け方の後の型の grade で出た major（cbt-policy の recipe・sample、cbt-smoke の sample、cbt-test-code の recipe・rulebook）を直す

## 2. 入力

- 2026-12-15 の型の grade（run cbt-terms-regrade）: 22 文書のうち needs-work 6。CBT の 5 文書の major は言い換えが原因ではなく、grade が新しく見つけた中身の指摘（オーケストレーター）
- 利用者は 2026-12-14 夜、朝まで自律で進めるよう指示した（indie）

## 3. 完了条件

2026-12-15 の型の grade（run cbt-terms-regrade、用語の言い換え PJR-5MNY と節の分け方 PJR-DXJK の後）の major の指摘への手直し:

- 次の grade の結果にある major の finding を 1 件ずつ直している。直さないものは、finding の ID と理由を対応結果に書いている。minor は、同じ箇所を直すときに合わせて直してよい。
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-policy-recipe.yaml`（F001: 代役と実物の照合・空いた升の扱いの判断の繰り返し）
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-policy-sample.yaml`（F001: 印字に失敗しても会計を失わないことを確かめる段と合格条件）
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-smoke-sample.yaml`（F001〜F003: 印字の完了状態を観測点と合格条件にし、未完了・結果不明を失敗にする）
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-test-code-recipe.yaml`（F002: 本文の rulebook への参照をやめ、必要な書式は recipe の中の具体例で示す）
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-test-code-rulebook.yaml`（F003: 導通テストの名前と置き場の照合先を cbt-smoke の道筋の表とするなど、契約一覧との対応の規則の適用範囲と CI の分岐を本文要件に書く）
- 直すのは cli の `docs/ja/specdojo/{rulebooks,samples,recipes,templates}/cbt-*.md` に限る。PJR-5MNY の用語（自分の契約・相手の契約、代役、導通テスト）と PJR-DXJK の節の分け方を崩さない。
- rulebook と sample が grade の数え方で 5,000 字以内に収まっている。`status` は `draft` のまま。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）が通る。親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない（executor が流したものだけを書く）。
- 型の grade の再実行は、run の後にオーケストレーターが行う（executor は行わない）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
