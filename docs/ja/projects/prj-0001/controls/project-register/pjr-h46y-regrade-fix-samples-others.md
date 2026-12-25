---
specdojo:
  id: prj-0001:pjr-h46y-regrade-fix-samples-others
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-24T22:10:37Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T01:37:58Z"
  conclusion: 計画・設計・きぬやの完成例を、直しの一覧と問い 7 件のお勧めの案どおりに直した
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: docs
---

# PJR-H46Y 採点の指摘の直し: 計画・設計・きぬやの完成例

## 1. 概要

非推奨の記録先への参照、契約とスキーマの食い違いなど、照合で当たっていた完成例の誤りを直す

## 2. 入力

- 2026-12-25 に indie が、直しの一覧を見た上で、型・仕様とガイド・完成例の順に直すことと、PJR-GVMG の Q-08・Q-09・Q-15 を除く問いをお勧めの案で進めることを承認した
- cli の変更は feature/regrade-1225-fixes に入れる

## 3. 完了条件

- [[prj-0001:pjr-4zz7-tza8-triage-samples]] の「直しの一覧」の R-14・R-15・R-16・R-17・R-18・R-19・R-20・R-21・R-22・R-25・R-26・R-27・R-28・R-29・R-30・R-36・R-37・R-38・R-39・R-40・R-41・R-42・R-43 を、書いてあるとおりに直してある。
- [[prj-0001:pjr-4zz7-tza8-triage-samples]] の「判断が要るもの」の Q-04・Q-05・Q-06・Q-07・Q-08・Q-09・Q-10 を、「お勧めと理由」の案で直してある。
- PJR-GVMG・PJR-F5CM の直しで変わった型があれば、直した後の型に合わせる。
- R-30 の残課題に挙がった 3 文書（`cop-index-sample`・`mtp-sample`・`bds-sample`）は直さず、対応結果に挙げる。
- 直す前に、指摘の箇所を今の本文・参照先・実装ともう一度照らしてある。もう直っているもの、前提が変わったものは直さず、理由を対応結果に書く。
- 一覧にない直しをしない。事実を新しく決めない。一覧の案どおりに直せないときは、直さずに理由と案を対応結果に書く。
- `ready` の文書を直すことは、一覧の範囲に限り indie が承認している。`status` は変えない。
- 実装は変えない。文書や型の内容を固定したテストが直しで落ちるときだけ、そのテストを合わせてある。
- 英語版がある日本語の文書を変えたら、同じ箇所の英語版も訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。訳を直さずにハッシュだけを合わせない。
- 1 件ごとに、番号・直した文書と章・結果（直した・一部・見送り）を対応結果の表に書いてある。「CHANGELOG に書く事項」の小節に、利用者に配る型やガイドの変更の行の文案を書く。
- 保護された設定（`package.json`・`lefthook.yml`・`.specdojo/`・`pm-members.yaml` など）と `CHANGELOG.md` は変えない。
- 変えた範囲の整形・lint と、関係する単体テストが通る。全件のテストは親の検証で、`docs:build` と採点は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                             | 担当 | 状態 | メモ                                               |
| --- | ------------------------------------------------ | ---- | ---- | -------------------------------------------------- |
| 1   | 直す箇所を今の本文・参照先と照らし直す           | DEV  | done | もう直っていた指摘と、前提が変わった指摘は無かった |
| 2   | 番号ごとに直し、英語版と関係するテストをそろえる | DEV  | done | 28 文書の日英を直した。テストの変更は要らなかった  |
| 3   | 検証し、対応結果の表にまとめる                   | DEV  | done | 全件のテストと lint は親の検証で確かめる           |

## 5. 対応結果

### 5.1. まとめ

R の 23 件と Q-04〜Q-10 の 7 件（すべて案 (a)）を、28 文書の日英で直した。見送りはない。実装・テスト・保護された設定・`CHANGELOG.md`・`status` は変えていない。

一覧の案に細部がなく、ここで選んだものは次のとおり。

- R-37: 参照目的の「印刷失敗時の再印刷」は、替えた先の 2 つの手順に無いため外した。再印刷の振る舞いは `sf-sample` の本文に残る。
- Q-07: 同行レビュー担当の所属は出どころが無いため、「-（本書では定めない）」とした。
- Q-08: M-11 の取り出し方の仮の値は、後の文書にも無いため、台帳の F-17・F-28 を根拠に「締めの一覧から読み取りだけで取り出せる」と置いた。
- Q-10: 発注点を正とし、補充基準を別名に寄せた。比べる数量は販売可能数にそろえた。`tm-inventory-replenishment-criteria` は、ほかから参照されていないことを確かめて削除した。

### 5.2. 番号ごとの結果

文書の名前は日本語版（`cli:docs/ja/specdojo/samples/`）で書く。英語版の同じ箇所も直した。

| 番号 | 直した文書と箇所                                                                                                                                                                                                                | 結果                                                                                      |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| R-14 | `sysd-critical-flows-sample`「scf-001: 会計確定と受付結果の照合」                                                                                                                                                               | 直した。400・401・403・429 を未受付とし、応答ごとの次の操作を書いた。図に拒否の線を足した |
| R-15 | `dss-sample`「部品の使い方」「アクセシビリティ」                                                                                                                                                                                | 直した。`dss-comp-04` と `dss-a11y-02`                                                    |
| R-16 | `ifx-msg-sample` のスキーマ 2 か所                                                                                                                                                                                              | 直した。`additionalProperties: false` を外した                                            |
| R-17 | `pm-orchestrator-playbook-sample` の起動例                                                                                                                                                                                      | 直した。`--if-busy wait` で順に流す                                                       |
| R-18 | `pm-orchestrator-playbook-sample` の close の前の照合                                                                                                                                                                           | 直した。売上金額と商品ごとの在庫数を足し、つけ残高は顧客ごとに比べる                      |
| R-19 | `pm-plan-sample` の試用開始のゲート                                                                                                                                                                                             | 直した                                                                                    |
| R-20 | `pr-sample`「完了事項」                                                                                                                                                                                                         | 直した                                                                                    |
| R-21 | `kinuya-accounting-bes-advisor-report-sent-sample` の発生しない条件                                                                                                                                                             | 直した                                                                                    |
| R-22 | `kinuya-accounting-br-receivable-check-sample` の Z-02 の次の手                                                                                                                                                                 | 直した。1〜11 月と 12 月に分けた                                                          |
| R-25 | `stsd-sample` の状態・遷移の図と表                                                                                                                                                                                              | 直した。`disposed` と T-09・T-10 を足し、導入文と判定の文も合わせた                       |
| R-26 | `cdfd-uc-sample` の 5.2 の図 2 本と導入文                                                                                                                                                                                       | 直した                                                                                    |
| R-27 | `dct-sample` の規模のコメント                                                                                                                                                                                                   | 直した                                                                                    |
| R-28 | `pm-plan-sample` の M-02                                                                                                                                                                                                        | 直した                                                                                    |
| R-29 | `cbt-test-code-sample` の代役・契約の記録・ケースの選び方・止め方の章                                                                                                                                                           | 直した。良い例と悪い例のコードを足した                                                    |
| R-30 | `prj-success-criteria-and-acceptance-criteria-sample`、`prj-assumptions-constraints-dependencies-sample`、`prj-comparison-of-alternatives-sample`、`pm-communication-plan-sample`、`pm-quality-management-plan-sample` の記録先 | 直した。残課題の 3 文書は指示どおり変えていない                                           |
| R-36 | `uis-sample` の商品コードの桁数 3 か所                                                                                                                                                                                          | 直した                                                                                    |
| R-37 | `sf-sample` の運用手順の参照と応答時間                                                                                                                                                                                          | 直した。応答時間は `SAC-PERF-01` を参照する                                               |
| R-38 | `bdd-sample` の本部売上 ID の説明                                                                                                                                                                                               | 直した                                                                                    |
| R-39 | `bes-sample`「発生条件」と未決事項の行                                                                                                                                                                                          | 直した                                                                                    |
| R-40 | `pm-orchestrator-playbook-sample` の `kinuya-test-data`                                                                                                                                                                         | 直した                                                                                    |
| R-41 | `gl-sample` の商品                                                                                                                                                                                                              | 直した。`tm-sales-product` を定義した                                                     |
| R-42 | `gl-sample` の `tm-actor`                                                                                                                                                                                                       | 直した                                                                                    |
| R-43 | `gl-sample` の `tm-sales-credit-sale`                                                                                                                                                                                           | 直した                                                                                    |
| Q-04 | `prj-charter-sample` の本格実行開始の品質の条件と、ゲートの段落                                                                                                                                                                 | (a) で直した                                                                              |
| Q-05 | `prj-success-criteria-and-acceptance-criteria-sample` の AC-05                                                                                                                                                                  | (a) で直した                                                                              |
| Q-06 | `cpd-sample` の図・関係の表・検証の対象                                                                                                                                                                                         | (a) で直した。`REL-10` を足した                                                           |
| Q-07 | `prj-stakeholder-register-sample` の各章、`prj-charter-sample` の Role code                                                                                                                                                     | (a) で直した                                                                              |
| Q-08 | `kinuya-accounting-prj-fact-ledger-sample`「足りない事実」                                                                                                                                                                      | (a) で直した。M-10〜M-12 を足し、F-12・F-14・F-20 から参照した                            |
| Q-09 | `bps-sample` の T-02・出力・分岐・例外・検証                                                                                                                                                                                    | (a) で直した                                                                              |
| Q-10 | `gl-sample`、`bes-index-sample`、`bps-sample`、`cdfd-uc-sample`                                                                                                                                                                 | (a) で直した。`br-sample` は変えていない                                                  |

型の変更（[[prj-0001:pjr-wdh0-regrade-fix-kata]]）のうち、この範囲に関わるのは事実の台帳の「足りない事実」の分け方である。残課題の 1 つ目に書く。

### 5.3. 検証

- `prettier` を、変えた 28 文書の日英とこの個票に流した。
- cli の `index stale-translations` は、翻訳 466 件のうち古いもの 0 件だった。
- 日英の構造を比べるテスト（`cli:tests/docs/specdojo/translations.test.ts`）と、完成例の実物を読む単体テスト 2 件（`yaml-pages.test.ts`・`yaml-tables.test.ts`）は通った。
- YAML の schema と用語集の参照の検査は通った。`ifx-msg-sample` は schema の対象外である。
- Markdown の lint と、全件のテストは executor では流していない。親の検証で確かめる。

### 5.4. 残課題

- Q-08 の M-10・M-11 は、承認された案 (a) のとおり仮の値で置いた。直した後の `prj-fact-ledger-rulebook` は、範囲や業務の流れが変わる事実を `question`（待つ）とする。左右する文書に業務フローとスコープがあるため、仮置きのままでよいか確かめてほしい。
- M-10〜M-12 に左右される後の文書には、`_ASSUMPTION_` の印がまだ無い。追跡先も「未起票」である。直すなら、きぬやの会計の橋渡しの文書をまとめて直す。
- `cop-index-sample`・`mtp-sample`・`bds-sample` に、非推奨の課題ログ・決定記録への参照が残る（R-30 の残課題）。`sysd-cross-cutting-policy-sample` にも `kinuya-decision-log` への参照が残る。
- `bps-rulebook`・`bps-recipe` に「現在庫が補充基準」とする例が残る。Q-10 で完成例を販売可能数にそろえたため、合わせる候補になる。
- `cdfd-uc-sample` の図に、Q-09 で足した取り消しの返事は載せていない。
- 再印刷の手順は、`sf-sample` が参照する 2 つの運用手順のどちらにも無い。
- `docs:build` と採点は、統合の後にオーケストレーターが確かめる。

### 5.5. CHANGELOG に書く事項

- 完成例（計画）: 課題・リスク・変更・決定の記録先を、非推奨の個別のログからプロジェクト登録簿の項目に改めた。憲章の本格実行開始の品質条件を、実装の前に確かめられる条件にした。ステークホルダー登録簿に同行レビュー担当を加えた。
- 完成例（重要フロー・コンポーネント図）: 本部が会計要求を拒否したときの扱いと、保存済みの結果を読む経路を加えた。
- 完成例（メッセージ連携）: 知らない項目を無視する決まりに合わせ、スキーマの `additionalProperties: false` を外した。
- 完成例（用語集・業務プロセス・業務イベント）: 補充基準を発注点の別名とし、比べる数量を販売可能数にそろえた。補充の依頼の差し戻しには、渡し直しか取り消しを必ず返すとした。
- 完成例（状態遷移・データフロー）: 廃棄済みの状態と、受注不可・数量の再検討からの再提示の流れを加えた。
- 完成例（テストコード規約）: 良い例と悪い例のコードを加えた。
- 完成例（運用メモ）: 起動例を順に流す形にし、close の前に照合する項目を増やした。
- 完成例（画面・機能・データ・デザイン・カタログ）: 商品コードの桁数、運用手順の参照、照合の手掛かり、ダイアログの初期フォーカス、規模の説明を、正本に合わせた。
- 完成例（きぬやの会計の橋渡し）: 足りない事実 3 件と、12 月分の差の直し方、税理士へ渡した後の再照合の扱いを加えた。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
