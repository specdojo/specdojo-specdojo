---
specdojo:
  id: prj-0001:pjr-592z-nfr-kata-rubric-v3
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-15T09:10:17Z"
  derived_from:
    - PJR-7MZC
---

# PJR-592Z nfr の型を grade（rubric v3）の major の指摘で手直しする

## 1. 概要

PJR-7MZC の後の grade で needs-work になった nfr の rulebook 2 件と sample 8 件の major の指摘（判断の繰り返し、運用の記述の比率、測定方法と判定のずれ）を直す

## 2. 入力

- 2026-12-15、indie が推奨（別の todo で手直し）を承認。前回の grade（2026-12-08、rubric v2）は全 pass

## 3. 完了条件

- 型の grade（run `cbt-7mzc-grade`、rubric v3）で needs-work になった nfr の 11 文書の major の指摘を直している。指摘は prj-0001 の `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.nfr-*.yaml` にある。対象は `nfr-integrity`・`nfr-security-safety` の rulebook と、`nfr-availability`・`nfr-integrity`・`nfr-maintainability`・`nfr-operations`・`nfr-performance`・`nfr-reliability`・`nfr-security-safety`・`nfr-usability` の sample（cli の `docs/ja/specdojo/rulebooks/`・`docs/ja/specdojo/samples/`）。
- rulebook の判断の繰り返しは、正本の箇所に 1 回だけ書き、ほかは参照にする。
- sample の運用・検証の章の比率の指摘は、共通の正本にある運用の記述の再掲を参照に置き換えて減らす。業務の検証（要件の測定方法）は残す。
- sample の測定方法・判定の指摘（照合の時点・期間、期限の判定、母数、復元後の照合項目など）は、要件の基準と測定方法が一意に合否を決められるように直す。要件の基準の値そのものは変えない。直し方に業務の判断が要るものは `_ASSUMPTION_` を付けて対応結果に書く。
- PJR-7MZC で切り替えた検証先（cbt-contracts の「サービスの品質」の行）は変えない。
- minor の指摘は、major を直す箇所に関わるものだけ直す。
- 対応結果に、指摘ごとの直した箇所を表で書く。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。
- 型の grade の再実行は、run の後にオーケストレーターが行う。

2 回目（2026-12-15 の再 grade、run `kata-592z-pj44-grade` の指摘）:

- `nfr-availability` の sample の major 4 件を直している: 紙の控えと転記結果を通し番号などで一対一に照合し未転記・重複が無いことを判定に入れる。障害直後に紙へ記録を始める時期を、関連する `opr-incident-sample` の手順と揃える。RTO・RPO の起点と終点・復旧時点の証跡を `opr-backup-restore-sample` と揃える。前日の閉店時点へ戻すことで失う障害前の当日取引を、別の証跡で戻すのか許容する損失とするのかを明示する。関連する sample を直す必要があれば、その sample も直す（どちらに揃えたかを対応結果に書く）。
- `nfr-integrity` の sample: 月をまたぐ同じ取引番号の重複を検知できるように、過去分との照合と、月をまたぐ重複の試験を足す。
- `nfr-performance`・`nfr-security-safety` の sample: 運用・検証の章の比率（30% 超）を、共通の正本にある運用の記述の再掲を参照に置き換えて下げる。業務の検証（要件の測定方法）は残す。
- 1 回目に pass した文書は変えない（関連する sample を揃える場合を除く）。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。

## 4. 作業内容

| No  | 作業                                                       | 担当               | 状態 | メモ                                                    |
| --- | ---------------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------- |
| 1   | rulebook 2 件の判断の繰り返しを正本 1 か所に集約           | DEV                | done | `nfr-integrity`・`nfr-security-safety`                  |
| 2   | sample 8 件の運用・検証の章の再掲を参照に置き換え          | DEV                | done | 業務の検証は残した                                      |
| 3   | sample の測定方法・判定の major を一意に判定できる形へ修正 | DEV                | done | 基準の値は変えていない                                  |
| 4   | 型の grade の再実行                                        | オーケストレーター | open | run の後にオーケストレーターが行う。executor は流さない |
| 5   | 親の検証（lint・schema など）                              | runner             | open | executor の後に runner が流す                           |

## 5. 対応結果

cli の `docs/ja/specdojo/rulebooks/` と `docs/ja/specdojo/samples/` の 10 文書を直した（prettier で表を整形済み）。`cbt-contracts` の「サービスの品質」の行は変えていない。minor は major を直す箇所に関わるものだけ直した。

| 文書                           | 指摘                                                   | 直した箇所                                                                                                                                                                                                                                                |
| ------------------------------ | ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `nfr-integrity-rulebook`       | 判断の繰り返し（アクセス監査の置き場、実装手段の扱い） | 冒頭の責務の重複文と全体方針の実装手順の言い直しを削除。禁止事項は「位置づけ」の表・6.3 の悪い例への参照にした。あわせて `_UNDECIDED_` を、sample が 5 章に揃った現状に更新（minor）                                                                      |
| `nfr-security-safety-rulebook` | 例外運用の集約規則が 3 か所                            | 正本を「本文要件」に置き、記述ガイドは期限切れの判別だけ、禁止事項の該当行は削除。あわせて良い例に母数（判定月に修正期限を迎えた本番環境の対象脆弱性）を補い、`opr-*` の役割を点検記録と明記し、`recipe`・`template` 未決の `_UNDECIDED_` を追加（minor） |
| `nfr-availability-sample`      | 運用の比率                                             | 表の導入文・再掲の文・未決事項の導入文を削除し、関連導線の導入を 1 文に統合                                                                                                                                                                               |
| `nfr-availability-sample`      | 復旧時点の測定と件数照合                               | RPO は復元に使ったバックアップの取得完了時刻と障害時刻の差とし、件数照合は取得完了時刻までの本番と比べる                                                                                                                                                  |
| `nfr-availability-sample`      | 紙への切替と記録開始の食い違い（2 件）                 | 障害直後に店番担当が PO を待たず紙へ記録を始め、30 分で再開できなければ PO が営業継続を決めると統一（`_ASSUMPTION_`）                                                                                                                                     |
| `nfr-integrity-sample`         | 照合の対象期間                                         | 日次の要件は当日分、月次の要件（`nfr-int-003`・`nfr-int-005`）は当月全体と明記。`nfr-int-003` の測定手段に当月全体の重複調べを追加                                                                                                                        |
| `nfr-maintainability-sample`   | `nfr-mnt-004` の期限判定（2 件）                       | 変更ごとに要求日の翌営業日 10:00 と反映日時を比べ、月内に 1 件でも超過か閉店後以外の反映なら fail。変更記録は反映日時を持つ                                                                                                                               |
| `nfr-operations-sample`        | 復元後の照合項目                                       | 販売件数・販売金額の合計・商品ごとの在庫数・顧客ごとのつけ残高をバックアップ取得完了時刻までの本番と比べ、すべて一致で合格                                                                                                                                |
| `nfr-operations-sample`        | 休業日のバックアップ失敗                               | `nfr-ops-004` の対象を「失敗を確認した営業日」とし、休業日の失敗は翌営業日の閉店までを期限とした                                                                                                                                                          |
| `nfr-performance-sample`       | 運用の比率                                             | 表の導入文と判定の段落の再掲を削減し、関連導線の導入を統合                                                                                                                                                                                                |
| `nfr-reliability-sample`       | `nfr-rel-001` の対象範囲                               | 内容・指標を適用範囲の対象処理（会計・つけ・在庫更新）に揃えた                                                                                                                                                                                            |
| `nfr-reliability-sample`       | 分子の数え方                                           | 取引番号で識別し再試行で成功したものは数えず、申告とは名寄せして 1 件と数える。導入文も削減                                                                                                                                                               |
| `nfr-security-safety-sample`   | 運用の比率                                             | 表の導入文と関連導線の説明を削減                                                                                                                                                                                                                          |
| `nfr-security-safety-sample`   | `nfr-sec-009` の測定方法・母数（2 件）                 | 操作種別ごとの照合元の表を追加し、備考の母数を全対象操作にした（ログイン履歴をアプリが保持する `_ASSUMPTION_`）                                                                                                                                           |
| `nfr-usability-sample`         | `nfr-usb-002` の受入試験                               | 受入試験は新任・熟練各 1 名以上、50 会計以上の試行で同じ誤操作率を求め、満たなければ判定しない（`_ASSUMPTION_`）。運用後は暦月の実績                                                                                                                      |

2 回目（run `kata-592z-pj44-grade` の指摘）の対応。cli の `docs/ja/specdojo/samples/` の 6 文書を直した（prettier で整形済み）。

| 文書                         | 指摘                           | 直した箇所                                                                                                                                                                                                 |
| ---------------------------- | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `nfr-availability-sample`    | 紙の控えと転記の一対一の照合   | `nfr-avl-004` の測定を、控えの通し番号と転記した記録の一対一の照合（未転記・重複 0 件、件数・金額も一致）に変更。`opr-incident-sample` の手順 5 も同じ照合に揃えた                                         |
| `nfr-availability-sample`    | 紙への記録開始の時期           | `opr-incident-sample` に揃えた。P1 で 30 分再開できなければ `PO` が切替、`PO` に 15 分以内に連絡がつかなければ店番担当が切替（`_ASSUMPTION_`）。紙の控えの対象は切替時刻以降                               |
| `nfr-availability-sample`    | RTO・RPO の起点・終点と証跡    | RTO は復元を伴うとき `opr-backup-restore-sample` の復元と照合の後の記録再開を終点にした。RPO の証跡はバックアップの実行記録と、復元したデータの最新の販売記録の時刻（前日の日次締め以降）                  |
| `nfr-availability-sample`    | 障害前の当日取引の扱い         | `nfr-avl-003` に、別の証跡では戻さず許容する損失と明示（`_ASSUMPTION_`）。`opr-backup-restore-sample` の RPO の行と復元手順 5 を、障害前の当日分は戻さず、切替後の当日分だけ紙の控えから転記する形に揃えた |
| `nfr-integrity-sample`       | 月をまたぐ重複                 | `nfr-int-003` の備考を過去の月の分を含む重複に変更。測定の導入文と測定手段に過去の月の全販売記録との照合を追加。契約のテストに、前月と同じ取引番号を当月に送る月またぎの試験を追加                         |
| `nfr-performance-sample`     | 運用・検証の章の比率（30% 超） | 測定の結論文、導線の導入文、契約・テスト行の説明、根拠・未決事項の言い回しを削減し、正本にある内容の再掲を参照に置き換えた。業務の測定方法は変えていない                                                   |
| `nfr-security-safety-sample` | 運用・検証の章の比率（30% 超） | 測定の章の fail の扱いの再掲を削除し、導線の導入文・契約とテスト行・運用手順行の説明を削減。測定方法は変えていない                                                                                         |

残課題: 型の grade の再実行（オーケストレーター）。運用の比率は文字数の再計測が必要で、grade で確かめる。

## 6. 関連ドキュメント

- `specdojo:nfr-integrity-rulebook`
- `specdojo:nfr-security-safety-rulebook`
- `specdojo:nfr-index-rulebook`
