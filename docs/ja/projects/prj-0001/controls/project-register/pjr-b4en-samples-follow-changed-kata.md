---
specdojo:
  id: prj-0001:pjr-b4en-samples-follow-changed-kata
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-17T20:36:29Z"
  due_on: null
  completed_at: "2026-12-17T20:54:45Z"
  conclusion: 手本 2 件を変えた型に合わせ、cli の develop へ取り込んだ（a73979d）。
  derived_from:
    - PJR-B8JN
    - PJR-1WZS
---

# PJR-B4EN 影響調査（I/F）と非機能の索引の手本を、変えた型に合わせる

## 1. 概要

PJR-B8JN と PJR-1WZS の後に残った、手本 2 件の記述の差をそろえる

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- `cli:docs/ja/specdojo/samples/imp-interface-sample.md` の尺度の表が、`imp-interface-rulebook` の 3 観点の条件と食い違わない（契約互換性の低に値や行数だけが変わる場合、障害波及の中に正しい値で続けられる場合、連携先調整の中に改修を切替日の後に回せる場合を含む）。案件の業務名は残し、4 件の I/F の判定と件数は変えない。
- `cli:docs/ja/specdojo/samples/nfr-index-sample.md` の「関連ドキュメント導線」が、契約一覧の手本（`cbt-contracts-sample`）に行がある要件（性能の 2 件に加え、`nfr-sec-007`・`nfr-avl-004`・`nfr-usb-001`・`nfr-usb-004`）と、まだ行がない要件を区別している。
- 上の 2 文書のほかは変えない。文書 ID・`status`・見出しの名前・`CHANGELOG.md`・依存・`package.json` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。
- 文書の検査とテストは親の検証で確かめる。型の grade は、run の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                                                  | 担当         | 状態 | メモ                                                              |
| --- | --------------------------------------------------------------------- | ------------ | ---- | ----------------------------------------------------------------- |
| 1   | 影響調査（I/F）の手本の尺度の表を、rulebook の 3 観点の条件に合わせる | DEV          | done | 4 件の I/F の判定と件数は変えていない                             |
| 2   | 非機能の索引の手本の導線で、契約一覧に行がある要件とない要件を分ける  | DEV          | done | 可用性・機密性・性能・操作性の 4 行を直した                       |
| 3   | 変えた型を grade する                                                 | orchestrator | open | run の後にオーケストレーターが行うため、executor は実行していない |

## 5. 対応結果

### 5.1. 実施内容

対象は cli の `docs/ja/specdojo/samples/` の 2 ファイル。

- `imp-interface-sample.md`: 「影響分析サマリ」の尺度の表を、rulebook の条件に合わせた。契約互換性の低に値や行数だけが変わる場合、障害波及の中に値の欠落・誤りがあっても正しい値で続けられる場合、連携先調整の中に改修を切替日の後に回せる場合を足した。高・中・低の順に見ることと、障害波及を停止と値の誤りの重い方で判定することも書いた。業務名（会計・日次締め）は残した。
- 4 件の I/F の判定根拠を新しい条件に当て直し、どの判定も変わらないことを確かめた（高 2・中 1・低 1）。
- `nfr-index-sample.md`: 「関連ドキュメント導線」で、検証先を、行がある販売管理 CLI 契約一覧と、未作成の `cbt-contracts` に分けた。行があるのは `SAC-PERF-01`（`nfr-perf-001`）・`SAC-PERF-02`（`nfr-perf-003`）・`nfr-sec-007`・`nfr-avl-004`・`nfr-usb-001`・`nfr-usb-004` で、契約一覧の手本の「サービスの品質」の 6 行と一致する。

### 5.2. 残ること

- 型の grade は、オーケストレーターが行う。文書の検査とテストは、親の検証で確かめる。

### 5.3. CHANGELOG に書く事項

- 区分: 変更
- 文案: 影響調査（I/F）の手本の影響度の条件を rulebook に合わせ、非機能要件の索引の手本で、契約一覧に行がある要件とまだない要件を分けました（PJR-B4EN）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-b8jn-imp-interface-impact-levels|PJR-B8JN]]、[[prj-0001:pjr-1wzs-cbt-samples-follow-quality-rows|PJR-1WZS]]（起票のもと）
- [[specdojo:imp-interface-rulebook|影響調査（I/F）作成ルール]]、[[specdojo:imp-interface-sample|影響調査（I/F）の手本]]
- [[specdojo:nfr-index-sample|非機能の索引の手本]]、[[specdojo:cbt-contracts-sample|契約一覧の手本]]
