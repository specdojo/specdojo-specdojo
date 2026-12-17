---
specdojo:
  id: prj-0001:pjr-1wzs-cbt-samples-follow-quality-rows
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-17T17:10:06Z"
  due_on: null
  completed_at: "2026-12-17T20:54:16Z"
  conclusion: 整合性と非機能の手本を契約一覧の行に合わせ、cli の develop へ取り込んだ（fbc666d）。
  derived_from:
    - PJR-7SKF
---

# PJR-1WZS 契約の整合性と非機能の手本を、足した契約一覧の行に合わせる

## 1. 概要

PJR-7SKF で契約一覧の手本に 4 つの要件を足したため、参照する手本の記述をそろえる

## 2. 入力

- 見つけた経緯は PJR-7SKF の result の申し送り

## 3. 完了条件

- `cli:docs/ja/specdojo/samples/cbt-consistency-sample.md` の詳細化の行と結果が、`cbt-contracts-sample` の「検査の母集団」に足した `nfr-sec-007`・`nfr-avl-004`・`nfr-usb-001`・`nfr-usb-004` を含み、件数と結果の記述が食い違わない。
- `nfr-security-safety-sample`・`nfr-availability-sample`・`nfr-usability-sample` の、`cbt-contracts` を未作成の例とする記述が、`cbt-contracts-sample`（販売管理 CLI の契約一覧）に行がある要件と、まだ行がない要件を区別している。要件・基準・測定方法・ID は変えない。
- 参照する ID は、どちらの文書にも実在する。rulebook・recipe・template・ほかの sample は変えない。`CHANGELOG.md`・依存・`package.json` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。
- 文書の検査とテストは親の検証で確かめる。型の grade は、run の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                                            | 担当         | 状態 | メモ                                                              |
| --- | --------------------------------------------------------------- | ------------ | ---- | ----------------------------------------------------------------- |
| 1   | 契約の整合性の手本の詳細化の行に、足した 4 要件を加える         | DEV          | done | `based_on` に非機能要件の 3 文書も足した                          |
| 2   | 非機能の 3 つの手本で、契約一覧に行がある要件とない要件を分ける | DEV          | done | 要件・基準・測定方法・ID は変えていない                           |
| 3   | 変えた型を grade する                                           | orchestrator | open | run の後にオーケストレーターが行うため、executor は実行していない |

## 5. 対応結果

### 5.1. 実施内容

対象は cli の `docs/ja/specdojo/samples/` の 4 ファイル。

- `cbt-consistency-sample.md`: 「確かめ方の一覧」の詳細化の行に `nfr-sec-007`・`nfr-avl-004`・`nfr-usb-001`・`nfr-usb-004` を足し、契約一覧の「検査の母集団」とそろえた。運用中に測る `nfr-avl-004` の関門での扱いは、テスト方針の「段と関門」に従うと書いた。
- `nfr-security-safety-sample.md`・`nfr-availability-sample.md`・`nfr-usability-sample.md`: 「関連ドキュメント導線」で、契約一覧の手本に行がある要件と、まだ行がなく未作成の契約一覧を例とする要件を分けた。`nfr-sec-007` の検証先も契約一覧の手本へのリンクにした。
- `nfr-usability-sample.md` のテスト方針の行は、`nfr-usb-002` 以外のすべてがテスト方針の手本にあると書いていた。実際にある `nfr-usb-001`・`nfr-usb-004` だけに直した。

### 5.2. 残ること

- 型の grade は、オーケストレーターが行う。文書の検査とテストは、親の検証で確かめる。
- `nfr-index-sample` の「関連ドキュメント導線」は、契約一覧の手本に既にある行を性能の 2 行だけとし、可用性・機密性・操作性の全要件を未作成の契約一覧に置いている。今回の対象外のため変えていない。次の行動は、同じ区別を足す項目の起票を判断すること。
- 操作性要件の対象は販売登録画面で、契約一覧の手本は同じ基準を CLI の会計に当てている（契約一覧の手本に _ASSUMPTION_ がある）。画面での `nfr-usb-001`・`nfr-usb-004` の行を別に置くかは決まっていない。

### 5.3. CHANGELOG に書く事項

- 区分: 変更
- 文案: 契約の整合性と非機能要件（機密性・安全性、可用性、操作性）の手本を、契約一覧の手本に足したサービスの品質の行に合わせました（PJR-1WZS）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-7skf-cbt-quality-of-service-examples|PJR-7SKF]]（契約一覧の手本に 4 要件を足した項目）
- [[specdojo:cbt-contracts-sample|契約一覧の手本]]、[[specdojo:cbt-consistency-sample|契約の整合性の手本]]
- [[specdojo:nfr-security-safety-sample|機密性・安全性要件の手本]]、[[specdojo:nfr-availability-sample|可用性要件の手本]]、[[specdojo:nfr-usability-sample|操作性要件の手本]]
