---
specdojo:
  id: prj-0001:pjr-7skf-cbt-quality-of-service-examples
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-12-17T10:22:20Z"
  due_on: null
  derived_from:
    - PJR-ZQB8
  commit_type: docs
  commit_scope: kata
---

# PJR-7SKF CBT の型に、性能以外の品質の例・運用中に測る契約の分け方・性能テストの手順を足す

## 1. 概要

サービスの品質の契約の例が性能だけのため、セキュリティ・可用性・操作性の例、運用中に測る契約とリリースの関門の分け方、性能テストを書く手順を cbt-policy・cbt-contracts・cbt-test-code に足す

## 2. 入力

- 利用者の承認（indie、2026-12-17）: 3 点を補う。0.19.0 には含めない。PJR-ZQB8 はこの項目が終わってから close する
- 今の sample の「サービスの品質」の行は、会計確定の応答時間（SAC-PERF-01）と取りこぼし（SAC-PERF-02）の 2 件だけ

- 版の計画の変更（indie、2026-12-17）: 0.19.0 に含める。「0.19.0 には含めない」とした先の承認を置き換える

## 3. 完了条件

- 対象は cli の `docs/ja/specdojo/` の `cbt-policy`・`cbt-contracts`・`cbt-test-code` の rulebook・recipe・sample・template のうち、次を満たすのに要るものだけとする。型の種類は増やさない。
- `cbt-contracts` の sample の「サービスの品質」の節に、性能のほかにセキュリティ・可用性・操作性の行が 1 つ以上ずつある。正本は既存の完成例（`nfr-security-safety-sample`・`nfr-availability-sample`・`nfr-usability-sample`）の実在する要件 ID を指し、基準値を転記しない。自動で確かめる行と、人が確かめる行の両方を含む。
- 足した行に合わせて、`cbt-policy` の sample の契約の表・段・「人が確かめるもの」と、`cbt-test-code` の sample の書き方が食い違わない。
- 運用中に測る契約（月ごとの稼働率、監査ログの点検など）について、リリース前の関門で確かめることと、運用中に測って判定することの分け方が rulebook に決まっている。未達のときの扱いと記録先は `nfr-*` と `opr-*` の今の決まりに合わせ、同じ決まりを 2 か所に書かない。判断の例を 1 つ以上、良い例と悪い例で示す。
- `cbt-test-code` の recipe に、性能のテストを書く手順がある。負荷の条件・データの量・ウォームアップ・測定の回数とばらつきの扱い・合否の決め方・測定した環境と結果の残し方を、正本（`nfr-performance` と受入条件）のどこから取るかを含めて示す。特定の道具の使い方は書かない。
- 既存の決まり（非機能はサービスの品質の契約、段は変えずに頻度だけを分ける、合否を付けない測定は契約にしない）を変えない。変えないと解けない点があれば直さず、2 つの案を対応結果に書く。
- nfr と opr の文書は変えない。直すべき点が見つかれば対応結果に一覧で書く。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に区分と文案を書く。見出しの名前・文書 ID・`status` は変えない。
- `lint:md`・`lint:fm` と文書のテストは親の検証で通す。executor は、流していないコマンドを検証の欄に書かない。型の grade は、run の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                                         | 担当         | 状態 | メモ |
| --- | ------------------------------------------------------------ | ------------ | ---- | ---- |
| 1   | 契約一覧・テスト方針の sample に、性能以外の品質の例を足す   | BA           | open | -    |
| 2   | 運用中に測る契約とリリースの関門の分け方を rulebook に決める | BA           | open | -    |
| 3   | 性能のテストを書く手順を recipe に足す                       | BA           | open | -    |
| 4   | 変えた型を grade し、差分を確かめて develop へ取り込む       | orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- [[prj-0001:pjr-878a-contract-based-testing-kata|PJR-878A]]（非機能はサービスの品質の契約とする決定）
- [[prj-0001:pjr-7mzc-nfr-verify-cbt|PJR-7MZC]]（nfr の検証先の切り替え）
- [[specdojo:nfr-index-rulebook|非機能要件インデックス 作成ルール]]、[[specdojo:cbt-contracts-rulebook|契約一覧 作成ルール]]
