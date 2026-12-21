---
specdojo:
  id: prj-0001:pjr-pnj3-grade-size-metric-counts-required-chapters
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-21T15:38:10Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T21:33:45Z"
  conclusion: 採点の大きさの指標で、rulebook が宣言する template の見出しと一致する本体の章を、運用・検証の割合から外した。
---

# PJR-PNJ3 採点の大きさの指標が、型が必須とする本体の章まで運用の章として数える

## 1. 課題内容

「受入条件」のように見出しが似た本体の章を運用・検証の章として数え、短くまとまった文書でも割合が 3 割に近づいて指摘が付く

## 2. 入力

- PJR-R2SE の 6 回目の G-28。きぬやの会計の成功基準と受入条件の sample で、7 条件の表だけで 3 割に近づいた
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

## 3. 影響範囲

| 観点         | 影響                                                   |
| ------------ | ------------------------------------------------------ |
| スコープ     | CLI の大きさの指標、回帰テスト、grade の説明、当個票   |
| スケジュール | 期限の変更なし                                         |
| コスト       | 追加の外部サービス利用なし                             |
| 品質         | 本体の章の誤集計を除き、文書運用の集計としきい値を維持 |
| 関係者       | 採点利用者と型の保守担当                               |

## 4. 対応方針

| 項目     | 内容                                                             |
| -------- | ---------------------------------------------------------------- |
| 原因     | 入力のとおり                                                     |
| 対応策   | 完了条件の範囲で executor が案を比べて決め、理由を対応結果に書く |
| 依存事項 | なし                                                             |
| 完了条件 | 下の一覧                                                         |

完了条件:

- 成果物の大きさの指標「文書の運用・検証の章の割合」で、成果物の本体に当たる章を数えない。たとえば成功基準と受入条件の「受入条件」の章は、型が必須とする本体である。
- 数えない章の決め方を、案を比べて決める（rulebook の本文要件で必須の章から引く、型ごとの例外を設定に持つ、など）。型を増やしても手で例外を足し続けなくてよい案を優先し、理由を対応結果に書く。
- 文書の運用と検証の章（見直しの時期、文書の品質の検査、承認の手順など）は、これまでどおり数える。しきい値は変えない。
- いまの kata の sample と成果物を数え直し、判定が変わる文書の一覧と、変わってよい理由を対応結果に書く。採点の記録は書き換えない。
- テストで、本体の「受入条件」の章、本体でない運用の章、rulebook の無い文書の 3 つを確かめる。関係する説明の文書を直す。
- 範囲の外の文書は変えない。`status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。一時ファイルを残さない。
- 整形・lint・関係する単体テストを流す。全件のテストと `docs:build` は親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 5. 対応結果

### 作業内容

| 作業                    | 状態 | 実績                                                                                                                        |
| ----------------------- | ---- | --------------------------------------------------------------------------------------------------------------------------- |
| 除外方式の比較と実装    | done | rulebook が宣言する template の本体見出しを利用                                                                             |
| 回帰テストと説明の更新  | done | 本体の受入条件、文書の運用節、rulebook なし・解決不能時、追加小節をテストに追加。テストの実行は親 runner の単体テストに委託 |
| sample と成果物の再集計 | done | 現在の本文を旧方式・新方式で比較。下表に指標の判定が変わる文書を記録                                                        |
| 整形と適用検査          | done | Prettier と catalog validate を実施。lint・型検査・単体テストは親 runner が実行                                             |

### 方式の比較と採用理由

- rulebook の本文要件から必須章を抽出する案は、表・箇条書き・意味要件群などの表現が混在し、見出しと一致しない要件名もあるため採用しない。
- 型別の除外設定は型追加時の二重管理になるため採用しない。
- rulebook が宣言する template の見出しを本体の骨組みとして採用した。本文要件でも章立ての正本として委譲されており、型を増やしたときに例外を追加する必要がない。章番号と空白だけを除いて完全一致させ、似た名前の追加節まで除外しない。

template にあっても、見直し・改訂・廃止・変更管理・変更影響・確認事項・未決事項・承認・公開、または文書の検証・検査・品質を表す節は文書運用として集計する。各行は最も深い見出しで判定し、本体の下に追加した運用節も数える。rulebook または template が無い・解決不能・不正な場合は従来の集計に戻す。見出しを独自に言い換えた場合も自動除外しない。語から推定する指標としての限界は残るため、減点には従来どおり削れる箇所の指摘を必要とする。しきい値は変更しない。

### 再集計

CLI の `docs/` と project の `docs/` から、`trash/`・`generated/`・`execution/` を除き、rulebook を宣言する現行 Markdown を比較した。sample 126 件、CLI の成果物 87 件、project の成果物・個票 1,832 件が対象。指標の文字数が変わるのは 56 件、既定の割合と最低文字数による指標の重大度が変わるのは次の 21 件。残る 35 件は運用文字数が減るが指標の重大度は同じ。ここでの判定は大きさの指標の finding 相当であり、agent の判定と組み合わせた採点結果・点数の再評価ではない。採点記録は書き換えていない。

| 文書                                                                                                                                                      | 割合（旧 → 新） | 運用文字数（旧 → 新） | 指標の判定（旧 → 新） | 変わってよい理由（除外する本体）               |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | --------------------- | --------------------- | ---------------------------------------------- |
| [[bac-task-completion\|bac-task-completion]]                                                                                                              | 24% → 0%        | 1701 → 0              | minor → なし          | 受入条件                                       |
| [[specdojo:bps-sample\|bps-sample]]                                                                                                                       | 20% → 4%        | 777 → 153             | minor → なし          | 検証・受入観点                                 |
| [[specdojo:cdr-sample\|cdr-sample]]                                                                                                                       | 26% → 0%        | 1011 → 0              | minor → なし          | テストと検証                                   |
| [[specdojo:ifd-sample\|ifd-sample]]                                                                                                                       | 20% → 0%        | 1004 → 0              | minor → なし          | 技術前提・制約と検証観点・境界・障害の検証対象 |
| [[specdojo:kinuya-accounting-bps-import-reconciliation-sample\|kinuya-accounting-bps-import-reconciliation-sample]]                                       | 21% → 0%        | 855 → 0               | minor → なし          | 検証・受入観点                                 |
| [[specdojo:kinuya-accounting-bps-monthly-journal-file-sample\|kinuya-accounting-bps-monthly-journal-file-sample]]                                         | 24% → 0%        | 1105 → 0              | minor → なし          | 検証・受入観点                                 |
| [[specdojo:kinuya-accounting-prj-success-criteria-and-acceptance-criteria-sample\|kinuya-accounting-prj-success-criteria-and-acceptance-criteria-sample]] | 27% → 0%        | 721 → 0               | minor → なし          | 受入条件                                       |
| [[specdojo:sysd-critical-flows-sample\|sysd-critical-flows-sample]]                                                                                       | 38% → 22%       | 2665 → 1501           | major → minor         | 検証への引渡し                                 |
| [[bps-config-change-apply-verify\|bps-config-change-apply-verify]]                                                                                        | 21% → 12%       | 1117 → 627            | minor → なし          | 検証・受入観点                                 |
| [[bps-config-change-proposal-approval\|bps-config-change-proposal-approval]]                                                                              | 22% → 12%       | 899 → 494             | minor → なし          | 検証・受入観点                                 |
| [[bps-deprecation-process\|bps-deprecation-process]]                                                                                                      | 23% → 12%       | 1318 → 664            | minor → なし          | 検証・受入観点                                 |
| [[bps-deprecation-storage\|bps-deprecation-storage]]                                                                                                      | 25% → 10%       | 1250 → 510            | minor → なし          | 検証・受入観点                                 |
| [[bps-derived-document-wide\|bps-derived-document-wide]]                                                                                                  | 26% → 11%       | 1266 → 521            | minor → なし          | 検証・受入観点                                 |
| [[bps-derived-project-scoped\|bps-derived-project-scoped]]                                                                                                | 23% → 13%       | 1109 → 642            | minor → なし          | 検証・受入観点                                 |
| [[bps-derived-standalone\|bps-derived-standalone]]                                                                                                        | 26% → 13%       | 1239 → 627            | minor → なし          | 検証・受入観点                                 |
| [[bps-parallel-isolation-work\|bps-parallel-isolation-work]]                                                                                              | 22% → 4%        | 1418 → 267            | minor → なし          | 検証・受入観点                                 |
| [[bps-parallel-required\|bps-parallel-required]]                                                                                                          | 23% → 6%        | 1920 → 508            | minor → なし          | 検証・受入観点                                 |
| [[bps-parallel-sync-integration\|bps-parallel-sync-integration]]                                                                                          | 21% → 8%        | 1865 → 680            | minor → なし          | 検証・受入観点                                 |
| [[bps-register-response\|bps-register-response]]                                                                                                          | 27% → 17%       | 1332 → 854            | minor → なし          | 検証・受入観点                                 |
| [[bps-register-resume-audit\|bps-register-resume-audit]]                                                                                                  | 20% → 9%        | 979 → 463             | minor → なし          | 検証・受入観点                                 |
| [[bps-routine-required\|bps-routine-required]]                                                                                                            | 20% → 7%        | 770 → 256             | minor → なし          | 検証・受入観点                                 |

きぬや会計の成功基準と受入条件は、7 条件の受入表を含む本体の「受入条件」を除外し、27%（721 字）から 0% になった。見直し等の独立した運用節は除外していない。sample 比・前回比の指標は変更しない。

### 検証と申し送り

- 変更した TypeScript 2 ファイル、grade コマンドの説明、当個票を Prettier で整形。
- `npx specdojo catalog validate --project prj-0001` は終了コード 0。成果物参照の未検出と追加 sample の未宣言について警告あり。
- lint・型検査・単体テスト・統合テスト・schema は親 runner の検証に委託。executor 内では重複実行していない。実 agent を呼ぶ grade と `docs:build` は実行していない。
- CHANGELOG に書く事項: 大きさの指標の運用・検証割合で、rulebook が宣言する template の本体見出し（例: 受入条件）を除外し、文書運用節と解決不能時の従来動作は維持する。

## 6. 関連ドキュメント

- [[specdojo:prj-success-criteria-and-acceptance-criteria-rulebook|成功基準と受入条件 作成ルール]]
- [[specdojo:prj-success-criteria-and-acceptance-criteria-template|成功基準と受入条件 テンプレート]]
