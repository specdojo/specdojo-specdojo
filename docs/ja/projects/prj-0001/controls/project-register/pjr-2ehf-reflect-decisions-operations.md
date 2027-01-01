---
specdojo:
  id: prj-0001:pjr-2ehf-reflect-decisions-operations
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: PM
  registered_at: "2027-01-01T11:35:59Z"
  completed_at: "2027-01-01T12:10:19Z"
  conclusion: 決定 1〜4 と 11 を運用・非機能・システム受入条件の文書へ反映し、利用枠の自動再開を実装に合わせた。決まっていない点の印は残した
  derived_from:
    - PJR-Q4KD
---

# PJR-2EHF 決まった運用と非機能の方針を、関係する文書へ反映する

## 1. 概要

PJR-Q4KD の 1〜4 と 11 を、運用設計・運用手順・非機能・システム受入条件の文書へ反映し、決まった点の未決の印を消す

## 2. 入力

- PJR-Q4KD の「入力」の表の 1・2・3・4・11。indie が 2027-01-01 にお勧めどおりと決めた
- 対象: `opd-*`・`opr-*`・`nfr-*`・`sac-*`・`sysd-critical-flows`・`sysd-execution-security`（プロダクト文書）。決定に触れていない文書は変えない

## 3. 完了条件

- PJR-Q4KD の 1・2・3・4・11 に当たる未決の印（`_UNDECIDED_`・`_ASSUMPTION_`・`_TODO_`）が、対象の文書から消え、決めた内容と PJR-Q4KD への参照に置き換わっている。
- 決まっていない点の印は残し、値を作っていない。残した印の一覧（文書と論点）を対応結果に書いてある。
- 同じ決定について、対象の文書どうしが食い違わない。
- quota の方針の正本（実行受入の `scp-RET-002`・`scp-RET-003`）と exec運用ガイドの「自動再開しない」を、再開の時刻が分かるときは自動で再開する今の実装に合わせてある。英訳の突き合わせも更新してある。
- `sysd-critical-flows` の `main` への昇格に、単独で運用するときの例外（`specdojo:git-branching-standard`）が、図・失敗時の扱い・受入条件にそろって書いてある。
- 対象の文書の `status` は変えていない。
- `catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                       |
| --- | -------------------------------------- | ---- | ---- | -------------------------- |
| 1   | 対象の文書の印を洗い出し、決定に当てる | DEV  | done | 決定に当たる印だけを外した |
| 2   | 反映し、文書どうしの食い違いを確かめる | DEV  | done | lint は親の検証で確かめる  |

## 5. 対応結果

### 5.1. 反映した内容

変更は specdojo-cli リポジトリの文書で、`status` は変えていない。

| 決定 | 反映した内容                                                                                                                                                   | 文書                                                                                                                                                                                         |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | 当番と決まった時間帯を置かず、作業する日の始めに 1 回確かめる。通知を送らない。問い合わせの期限を約束しない                                                    | `opd-index`・`opd-monitoring`・`opd-incident-response`・`opr-index`・`opr-routine-monitoring`・`opr-incident-response`・`nfr-operations`・`sysd-cross-cutting-policy`・`sysd-critical-flows` |
| 2    | 復旧は 48 時間以内、送信済みの commit は失わない、未送信の commit は月 1 回点検、月間の稼働率は使わない（`nfr-avl-001` は ID だけを残し、`SAC-AVL-01` は欠番） | `opd-index`・`nfr-availability`・`nfr-maintainability`・`sac-availability`・`sac-maintainability`                                                                                            |
| 3    | 提案の値を暫定の基準とし、代表試行か次の版の実測で見直す。時間は経過時間で測る。性能は受入条件 `SAC-PERF-03`・`SAC-PERF-04` を足した                           | `opd-index` と、`nfr-security-safety` を除く `nfr-*`・対応する `sac-*`                                                                                                                       |
| 4    | 機密性・安全性と完全性の合格だけを初期公開の必須とし、ほかは `PO` が版ごとに判断する                                                                           | `nfr-index`・`nfr-reliability`・`sac-*` の 8 件                                                                                                                                              |
| 11   | 利用枠の超過でも、provider が再開の時刻を示せば自動で再開する                                                                                                  | `sysd-cross-cutting-policy`（`scp-RET-002`・`scp-RET-003`）・`sysd-critical-flows`・`opd-monitoring`・`opd-incident-response`・`opr-incident-response`・exec運用ガイド（日本語・英語）       |

- `main` への昇格の単独運用の例外は、`sysd-critical-flows` の `scf-001` の図・失敗時の扱い・受入条件にそろえた。
- 英訳の突き合わせは、英語の exec運用ガイドの `source_hash` と日付を更新した。
- `sysd-execution-security`・`nfr-security-safety`・`opd-access-management`・`opr-agent-cli-update`・`opr-docs-site-publishing` は、決定に当たる印がないため変えていない。

### 5.2. 読み方を決めた点

- 運用要件の値（P1 の連絡の 1 時間など）も、決定 3 の「提案の値」に含めた。
- `nfr-rel-005` の違反で公開を止める案は、決定 4 に合わせ、`PO` が版ごとに判断する材料に改めた。

### 5.3. 残した印の一覧

| 文書                                             | 残した論点                                                                                                                                                                                                                      |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `opd-index`                                      | 対象・対象外と外部依存、体制と承認者、外部との合意、P2 の応答期限、公開の監視の閾値、変更の適用時間帯、未 commit の差分の RPO、保管期間、運用後の復元演習の頻度、権限の期限と棚卸し、月次点検の周期、問い合わせの窓口と受付手段 |
| `opd-monitoring`                                 | 期限の一覧に出ない項目の期限超過の扱い                                                                                                                                                                                          |
| `opd-incident-response`・`opr-incident-response` | 優先度の条件と P2 の応答期限、`PO` への連絡手段と応答がないときの連絡先、周知の条件と記録の置き場、retry・fallback の受入の条件、登録簿の run の引き取り、設定変更の承認者、記録の保管期間、手順の模擬（未実施）                |
| `opr-index`                                      | 月次点検の項目と周期、優先度の条件と P2 の期限、応答がないときの連絡先、復元演習の頻度と未 commit のデータ、手動の再実行の上限、版の取り下げの条件、権限の承認者・期限・棚卸し、保管期間                                        |
| `opr-routine-monitoring`                         | P2 の期限、誤検知の扱い、副作用のある再実行、記録の保管期間と保存先                                                                                                                                                             |
| `opd-access-management`                          | 権限の剥奪の期限、棚卸しの頻度、記録の写し、連絡がつかないときの停止者、管理権限の代わりの人、agent の環境の認証、失効の周期、3 リポジトリの設定の確認                                                                          |
| `nfr-availability`・`sac-availability`           | 未 commit の差分と未転記の受付情報の RPO、外部サービスの SLA と切替方針、冗長化・バックアップの構成、再開判断の担当、測定の定義、外部受付の時期と回収規則、契約一覧の行                                                         |
| `nfr-operations`・`sac-operations`               | 確認しない日数の上限、直接の連絡手段、誤検知・作業時間・支出の上限、運用後の復元演習の頻度、一次対応の人数、記録の保持と書き足し、判定者、訓練を受ける人、見張りが記録しない停止の扱い、契約一覧の行                            |
| `nfr-reliability`・`sac-reliability`             | 異常終了率の基準、agent を指名した run の停止の数え方、設計の Q1・Q2、判定の記録と試験の設定、利用制限の検出の誤り、契約一覧の行、運用側の追記                                                                                  |
| `nfr-maintainability`・`sac-maintainability`     | MTTR の上限、P1・P2 の区分、job の停止を含めるか、時刻と版を書く手順、時刻が欠けた障害の数え方                                                                                                                                  |
| `nfr-performance`・`sac-performance`             | P99 と CLI のメモリの基準、小規模な環境の資源、VS Code 拡張の操作時間、試験の自動化、規模の仮定                                                                                                                                 |
| `nfr-integrity`・`sac-integrity`                 | 終了後の保持期間、タスクの状態の変更を拾う元、書き換えの検知の方法、参照切れを全件数える手段、契約一覧の行                                                                                                                      |
| `nfr-security-safety`・`sac-security-safety`     | 例外 `nfr-sec-ex-001` の失効日、リリース後の件数の数え方、承認された例外が残るときに初期公開の必須の条件を満たすとみなすか（今回足した論点）                                                                                    |
| `nfr-usability`・`sac-usability`                 | 慣れた担当の利用頻度、端末や Git が未経験の人への基準、誤操作率の上限、SC-03 の作業時間の上限、破壊的操作の確認、契約一覧の行                                                                                                   |
| `nfr-index`                                      | 整備・判断の時期、カテゴリ一覧の暫定案、契約一覧の行、設計の Q1〜Q3 との接続と追跡先                                                                                                                                            |
| `sysd-critical-flows`                            | `flow_id` の保存先と既存 ID での代替                                                                                                                                                                                            |

### 5.4. 残課題

- 完全性は `SAC-INT-05`・`SAC-INT-07` が未確認、`SAC-INT-08` が不合格の見込みで、安全性は `SAC-SEC-04` が例外のまま不合格である。解消するか扱いを決めるまで、初期公開の必須の条件を満たさない。
- [[prj-0001:prj-success-criteria-and-acceptance-criteria|成功基準と受入条件]] は、安全性と完全性の受入条件を GO の条件に挙げていない。[[cbt-policy|テスト方針]] には `nfr-avl-001` を月の終了後に測る記述が残る。どちらも対象外のため変えていない。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-q4kd-full-docs-open-decisions|PJR-Q4KD]]、[[specdojo:git-branching-standard|Gitブランチ標準]]
- 影響先: [[opd-index|運用方針]]、[[opr-index|運用手順]]、[[nfr-index|非機能要件インデックス]]、[[sac-security-safety|機密性・安全性の受入条件]]、[[sac-integrity|完全性の受入条件]]、[[sysd-critical-flows|重要フロー]]、[[sysd-cross-cutting-policy|システム設計横断ルール]]、[[specdojo:exec-operation-guide|exec運用ガイド]]
