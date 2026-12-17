---
specdojo:
  id: prj-0001:pjr-7skf-cbt-quality-of-service-examples
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-12-17T10:22:20Z"
  due_on: null
  completed_at: "2026-12-17T20:30:11Z"
  conclusion: CBT の 3 つの型に、性能以外の品質の例・運用中に測る契約の分け方・性能のテストの手順を足し、cli の develop へ取り込んだ（529ac02）。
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

| No  | 作業                                                         | 担当         | 状態 | メモ                                                              |
| --- | ------------------------------------------------------------ | ------------ | ---- | ----------------------------------------------------------------- |
| 1   | 契約一覧・テスト方針の sample に、性能以外の品質の例を足す   | BA           | done | 4 行を足し、テストの実装の sample もそろえた                      |
| 2   | 運用中に測る契約とリリースの関門の分け方を rulebook に決める | BA           | done | `cbt-policy` の「段と関門」に 1 か所だけ決めた                    |
| 3   | 性能のテストを書く手順を recipe に足す                       | BA           | done | `cbt-test-code` の recipe の「性能のテストを書く手順」            |
| 4   | 変えた型を grade し、差分を確かめて develop へ取り込む       | orchestrator | open | run の後にオーケストレーターが行うため、executor は実行していない |

## 5. 対応結果

### 5.1. 実施内容

対象は cli の `docs/ja/specdojo/` の `cbt-policy`・`cbt-contracts`・`cbt-test-code` の rulebook・recipe・sample・template（12 ファイル）。

- 性能以外の品質の例: [[specdojo:cbt-contracts-sample|契約一覧の sample]] の「サービスの品質」に 4 行を足した。テスト方針とテストの実装の sample も合わせた。

| 契約                   | 正本の要件 ID | 確かめ方                         | 頻度        |
| ---------------------- | ------------- | -------------------------------- | ----------- |
| 認証値の秘匿           | `nfr-sec-007` | 自動                             | commit ごと |
| 停止中の取引の転記     | `nfr-avl-004` | 人。運用中に測る契約の例を兼ねる | 停止ごと    |
| 新任利用者の会計の完了 | `nfr-usb-001` | 人                               | リリース前  |
| 会計の習熟時間         | `nfr-usb-004` | 人                               | リリース前  |

- 検査の母集団: 3 つの非機能要件の文書の全項目を、母集団か外すかに分けた。外した項目は、理由と担保先を書いた。
- 運用中に測る契約の分け方: [[specdojo:cbt-policy-rulebook|テスト方針 作成ルール]] の「段と関門」に決めた。リリース前の関門では合格に数えず、`opr-*` の手順が「運用作業の受入確認」に合格した記録を見る。運用中は正本の判定時期に判定し、未達の扱いと記録先は `nfr-*` と `opr-*` に従う。月ごとの稼働率を例に、良い例と悪い例を置いた。
- 性能のテストの手順: [[specdojo:cbt-test-code-recipe|テストの実装の recipe]] の「全体の作成手順」に足した。決めることごとの正本の箇所の表と、7 段の手順からなる。
- テスト: 足した行に合わせて、sample を読む cli の `tests/src/test-docs/cbt/samples.test.ts` の期待値を直した。

### 5.2. 判断したこと

- 既存の決まりは変えていない。変えないと解けない点はなかったため、2 つの案は書いていない。
- `cbt-policy` の「人が確かめるもの」の、合格の記録があるときだけ関門を通す決まりには、運用中に測る契約は「段と関門」に従う、という参照を足した。停止が起きるまで合格の記録を作れないため。
- 稼働率（`nfr-avl-001`）は sample の行にしていない。基準が未決で値を記録するだけの測定は契約にしない、という決まりに従い、「対象外と担保先」に置いた。監査ログの点検（`nfr-sec-009` など）は、販売管理 CLI にその操作がないため外した。
- _ASSUMPTION_: 操作性要件の対象は販売登録画面だが、現金会計の基準を CLI の会計にも当てた。契約一覧の sample の「メモ / 将来課題」にも書いた。

### 5.3. nfr・opr などで直すべき点

変更はしていない。

| 対象                                                                                  | 直すべき点                                                                                                                                                                                  |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `nfr-usability-sample`                                                                | 対象が販売登録画面だけで、参照先のテスト方針の sample が扱う CLI を含まない。CLI の会計に基準を当てるかを決める                                                                             |
| `nfr-security-safety-sample`・`nfr-availability-sample`・`nfr-usability-sample`       | `cbt-contracts` を未作成と書いている。今回足した 4 つの要件 ID は、`nfr-performance-sample` と同じように契約一覧の sample を指せる                                                          |
| `nfr-performance-rulebook`・`nfr-performance-sample`                                  | rulebook に、ウォームアップの除き方、複数回の結果のまとめ方、分位値の求め方を書く決まりがない。sample にも、ウォームアップと分位値の求め方がない。recipe は「正本になければ書き足す」とした |
| `nfr-availability-rulebook`・`nfr-security-safety-rulebook`・`nfr-usability-rulebook` | 未達の扱いを書く決まりがない。`nfr-operations`・`nfr-integrity`・`nfr-reliability`・`nfr-maintainability` にはある                                                                          |
| `cbt-consistency-sample`（対象外の型）                                                | 「確かめ方の一覧」の詳細化の行が BAC と SAC だけを挙げる。母集団に足した `nfr-sec-007`・`nfr-avl-004`・`nfr-usb-001`・`nfr-usb-004` を加える                                                |

`opr-*` に直すべき点は見つからなかった。

### 5.4. CHANGELOG に書く事項

- 区分: 変更
- 文案: テストの型（`cbt-policy`・`cbt-contracts`・`cbt-test-code`）に、セキュリティ・可用性・操作性の契約の例、稼働率のように運用中に測る契約とリリース前の関門の分け方、性能のテストを書く手順を足しました（PJR-7SKF）。

### 5.5. 残ること

- 型の grade と develop への取り込みは、オーケストレーターが行う。
- `lint:md`・`lint:fm` と文書のテストは、親の検証で確かめる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-878a-contract-based-testing-kata|PJR-878A]]（非機能はサービスの品質の契約とする決定）
- [[prj-0001:pjr-7mzc-nfr-verify-cbt|PJR-7MZC]]（nfr の検証先の切り替え）
- [[specdojo:nfr-index-rulebook|非機能要件インデックス 作成ルール]]、[[specdojo:cbt-contracts-rulebook|契約一覧 作成ルール]]
