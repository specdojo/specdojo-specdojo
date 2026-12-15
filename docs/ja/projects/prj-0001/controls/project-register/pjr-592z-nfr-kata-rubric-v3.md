---
specdojo:
  id: prj-0001:pjr-592z-nfr-kata-rubric-v3
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-15T09:10:17Z"
  completed_at: "2026-12-15T16:27:34Z"
  conclusion: nfr の型を 5 回の手直しで直し、rulebook 2 件と sample 8 件がすべて grade で pass になった（89〜100 点）。関連する opr-backup-restore・opr-incident の sample も pass。cli の develop へ取り込んだ（未リリース）。opr-index・opr の以前からの食い違いは PJR-4JYK、大きさの指標の数え方は PJR-P0GT に分けた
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

3 回目（2026-12-15 の再 grade、run `kata-cbt-k-and-592z-grade` の指摘）:

- 指摘の正本は、prj-0001 の grade の結果（`specdojo.nfr-availability-sample`・`specdojo.nfr-integrity-sample`・`specdojo.nfr-performance-sample`・`specdojo.nfr-security-safety-sample`・`specdojo.opr-backup-restore-sample`・`specdojo.opr-incident-sample` の各 YAML、`execution/grade/results/cli/` の下）とする。直すのは cli の `docs/ja/specdojo/samples/` のこの 6 文書と、`opd-index-sample.md` の復元後の転記の文だけとする。
- 紙の控えの開始: 店番担当は、記録できないと気付いた直後から全販売を紙の販売控えに書く。30 分後の切替の判断は、紙を正式な記録にしてシステムへの記録を止める判断とし、転記と照合の対象は気付いた直後からの控えとする（`_ASSUMPTION_` を付ける）。`nfr-availability-sample` の概要・要件・未決事項と、`opr-incident-sample`・`opr-backup-restore-sample` の手順で、この開始条件と転記の対象が一致している（availability の F001・F006・F010、incident の F007・F013）。
- 復旧時点の判定: 「最新の販売記録の時刻が日次締め以降」をやめ、復元した日次締めの記録（対象日と完了の状態）と、締めまでの販売件数・つけ残高の照合で決める。最後の販売が締めより前の日と、販売が 0 件の日でも正しく合否が決まる。`nfr-availability-sample` と `opr-backup-restore-sample` の演習の合格条件・不合格の扱いが同じ基準になっている（availability の F005、backup-restore の F004）。
- RTO・RPO の起点・終点・証跡が、`nfr-availability-sample` と `opr-backup-restore-sample` で一致している。演習で測る範囲が本番の障害と違うときは、何を測り何を測らないかを書いている（availability の F008）。
- 障害前の当日分: 復元で失う障害前の当日の取引は戻さず許容する損失とする。`opd-index-sample` の復元後の転記の文をこれに揃え、ほかの箇所は変えない（availability の F007・F009）。
- 復元の手順: 復元で権限が戻ることへの対処（`opr-access-control-sample` の手順への参照と、`OPS` の確認の完了）を記録の再開の条件に入れている。1 つ前の世代へ戻すときの照合の基準と、前日の締めまで戻せないときに `PO` の判断へ戻す分岐がある（backup-restore の F006・F007）。
- 簡潔さ: 結果の `vp-arc-conciseness` の minor が行を挙げて示した重複（availability の F002・F003、integrity の F001、performance の F001、security-safety の F004・F005）だけを参照に置き換える。運用・検証の章の比率の数字を下げる目的で、要件の測定方法・判定の記述を削ったり、見出しの名前を変えたり、ほかの章へ移したりしない。比率の指標が残ることは、この回の未達にしない。
- `nfr-performance-sample` の F005（欠落と重複の相殺）と `nfr-security-safety-sample` の F009（期限後に停止した退任者の見逃し）は、合否を誤らせるため合わせて直す。それ以外の minor は直さず、対応結果に書かなくてよい。
- 要件の基準の値、`_UNDECIDED_` の値は変えない。新しい業務の判断には `_ASSUMPTION_` を付け、対応結果に書く。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。型の grade の再実行は、run の後にオーケストレーターが行う。

4 回目（2026-12-16 の再 grade、run `kata-rework-1216` の指摘。手直しはこの回で終える）:

- 直すのは cli の `docs/ja/specdojo/samples/` の `opr-backup-restore-sample.md`・`opr-index-sample.md`・`opr-sample.md`・`nfr-availability-sample.md`・`nfr-integrity-sample.md`・`nfr-performance-sample.md` の 6 文書だけとする。
- `opr-backup-restore-sample` の F004: 本番の復元の照合と演習の合格条件の両方に、商品ごとの在庫数の照合（比較元と合格条件）がある。在庫の比較元が日次締めの記録にないときは、何と比べるかを `_ASSUMPTION_` で決め、対応結果に書く。`nfr-availability-sample` の復旧時点の判定が同じ照合を指している。
- `opr-backup-restore-sample` の F006: 復元のどの分岐（古い世代へ戻す場合を含む）でも、システムへの新しい記録を止めてから復元を始める。
- `opr-index-sample` と `opr-sample` の復元の手順の転記の文を、`opd-index-sample` の方針（障害前の当日の取引は戻さず、気付いた直後から紙の控えに書いた分だけを転記する）に揃えている。ほかの箇所は変えない。
- `nfr-availability-sample` の F001、`nfr-integrity-sample` の F001、`nfr-performance-sample` の F001 が行を挙げた重複を、参照に置き換えるか削っている。要件の測定方法・判定の情報は失わない。
- 上のほかの指摘（比率の指標を含む）は直さない。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。型の grade の再実行は、run の後にオーケストレーターが行う。

5 回目（2026-12-16 の再 grade、run `kata-rework-1216-2` の指摘。4 回目の条件で入れた在庫の照合の誤りを正すための回）:

- 直すのは cli の `docs/ja/specdojo/samples/` の `opr-backup-restore-sample.md`・`nfr-availability-sample.md` の 2 文書だけとする。
- `opr-backup-restore-sample` の F005: 在庫の照合の比較元を、棚との在庫差の調整を終えた後の商品ごとの在庫数にしている。日次締め・在庫の調整・バックアップの取得の順序を `opr-index-sample` と矛盾しない形で書き、調整後の在庫数がどの記録に残るかを `_ASSUMPTION_` で決めている。本番の復元・演習・`nfr-availability-sample` の判定が同じ比較元を使い、正常なバックアップが不合格にならない。
- `nfr-availability-sample` の F001・F002 が行を挙げた重複だけを、「適用範囲・除外条件」への参照に置き換えている。算出式・停止時間の集計・前提条件との対応は残す。
- ほかの指摘は直さない。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。型の grade の再実行は、run の後にオーケストレーターが行う。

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

3 回目（run `kata-cbt-k-and-592z-grade` の指摘）の対応。cli の `docs/ja/specdojo/samples/` の 6 文書と `opd-index-sample` の 1 か所を直した（prettier で整形済み）。要件の基準の値と `_UNDECIDED_` の値は変えていない。

| 文書                         | 指摘             | 直した箇所                                                                                                                                                                                                                                             |
| ---------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `nfr-availability-sample`    | F001・F006・F010 | 概要、`nfr-avl-004` の対象範囲と測定、未決事項（代替端末・通信断）を、記録できないと気付いた直後から書いた控えの全件に揃えた（`_ASSUMPTION_`）                                                                                                         |
| `nfr-availability-sample`    | F002・F003       | 単一構成の再掲を `nfr-avl-001` の技術前提への参照に、切替の数値と代行の条件を `opr-incident-sample` への参照に置き換えた                                                                                                                               |
| `nfr-availability-sample`    | F005             | `nfr-avl-003` の暫定の判定を、復元した日次締めの記録（対象日と完了の状態）と、締めまでの販売件数・つけ残高の照合に変え、最新の販売の時刻は使わないと書いた                                                                                             |
| `nfr-availability-sample`    | F007             | `nfr-avl-003` の根拠欄を、戻せるのは紙の控えに書いた取引だけと限定した                                                                                                                                                                                 |
| `nfr-availability-sample`    | F008             | RTO・RPO の起点・終点・証跡を書き、演習が測らない範囲（検知・判断・権限の確認・転記・再開）を明記した。`opr-backup-restore-sample` の未決事項の表・演習の表・証跡の表も同じ定義に揃えた                                                                |
| `opd-index-sample`           | 可用性の F009    | 復元後の転記の文を、気付いた直後からの紙の控えがある分だけ戻し、障害前の当日の取引は許容する損失とする形に変えた（`_ASSUMPTION_`）                                                                                                                     |
| `nfr-integrity-sample`       | F001             | 監査ログの保管期間の数値を `nfr-security-safety` への参照に置き換えた                                                                                                                                                                                  |
| `nfr-performance-sample`     | F001             | 導線の本文から、表と重複する契約の行の割り当てを削除した                                                                                                                                                                                               |
| `nfr-performance-sample`     | F005             | `nfr-perf-003` を取引番号でも照合し、欠落と重複がどちらも 0 件を合格条件に加えた                                                                                                                                                                       |
| `nfr-security-safety-sample` | F004・F005       | 脅威の表と主体の表の導入文を削除した。権限外の操作の定義は残した                                                                                                                                                                                       |
| `nfr-security-safety-sample` | F009             | `nfr-sec-004` を、対象月にやめた全員のやめた日と監査ログの停止の日を比べる方法に変えた                                                                                                                                                                 |
| `opr-backup-restore-sample`  | F004             | 演習の RPO の行と不合格の扱いを、復元した日次締めの対象日と完了の状態、締めまでの照合に変えた                                                                                                                                                          |
| `opr-backup-restore-sample`  | F006             | 復元に `OPS` のアカウントと権限区分の照合（`opr-access-control-sample` の手順）を加え、記録の再開の条件に入れた                                                                                                                                        |
| `opr-backup-restore-sample`  | F007             | 前日の締めまで戻せないときに `PO` の判断へ戻す分岐を加え、古い世代はその世代の日次締めの記録と照合し、失う営業日は紙の控えがある分だけ転記するとした                                                                                                   |
| `opr-incident-sample`        | F007・F013       | 気付いた直後から全販売を紙の控えに書き、30 分後の切替はシステムへの記録を止める判断とした（`_ASSUMPTION_`）。優先度の表の切替は判断の表への参照にした。切替の前に再開した場合の転記と、システムに残っていた販売を二重に転記しない扱いも手順 4 に加えた |

3 回目で加えた業務の判断（すべて `_ASSUMPTION_` の範囲。`PO` の確認が要る）:

- 紙の控えの開始、転記の対象、切替の意味（上の表のとおり）。切替の前に再開したときは、`PO` の決定を待たず `OPS` の確認でシステムの記録へ戻す。
- 復元で失う障害前の当日の取引は戻さず、許容する損失とする。
- 前日の締めまで戻せないときは、失う営業日の範囲を受け入れて古い世代へ戻すか、戻さずに紙で営業を続けるかを `PO` がその都度決める。古い世代へ戻した場合の RPO は未達と記録する。
- 日次締めを翌朝へ持ち越し、完了した締めの記録がない世代も同じ分岐で扱う。月次の演習は、その日は行わず翌週の休業日に回す。

4 回目（run `kata-rework-1216` の指摘。手直しはこの回で終える）の対応。cli の `docs/ja/specdojo/samples/` の 6 文書を直した（prettier で整形済み）。要件の基準の値と `_UNDECIDED_` の値は変えていない。

| 文書                        | 指摘              | 直した箇所                                                                                                                                                                                    |
| --------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `opr-backup-restore-sample` | F004              | 復元の手順 4 の照合に商品ごとの在庫数を加えた。演習の判定基準に「在庫数が戻る」の行を足し、RPO・RTO の行の参照行数と 6.4 の不合格の種類を更新した。古い世代へ戻す分岐の照合にも在庫数を含めた |
| `opr-backup-restore-sample` | F006              | 古い世代へ戻す分岐を「手順 2 の記録停止を済ませてから手順 3」にし、どちらの分岐でも記録を止めてから復元を始めると明記した                                                                     |
| `nfr-availability-sample`   | F004 と揃えた判定 | `nfr-avl-003` の暫定の判定に商品ごとの在庫数を加え、在庫数の照合先は復元・演習とも日次締めの記録の在庫数とした                                                                                |
| `nfr-availability-sample`   | F001              | 未決事項の「代替端末」「通信断」の行から、紙の控えの開始条件の再掲を削り、`nfr-avl-004` への参照にした                                                                                        |
| `nfr-integrity-sample`      | F001              | 測定手段の `nfr-int-003` の行から、照合範囲の再掲を削り、上の対象期間の段落への参照にした。月またぎの二重送信の試験は残した                                                                   |
| `nfr-performance-sample`    | F001              | 測定表の直後の「pass／fail とする」の段落を削除した。合格条件は測定表に残る                                                                                                                   |
| `opr-index-sample`          | 復元の転記の文    | 復元の行の操作を、障害前の当日の取引は戻さず、気付いた直後から紙の控えに書いた分だけを転記する、に揃えた。ほかは変えていない                                                                  |
| `opr-sample`                | 復元の転記の文    | 復元の手順の文を同じ方針に揃えた。ほかは変えていない                                                                                                                                          |

4 回目で加えた業務の判断（`PO` の確認が要る）:

- `_ASSUMPTION_`: 日次締めの記録に、締め時点の商品ごとの在庫数が残る。在庫数の比較元はこの記録とし、本番ではなく締めの記録と比べる（本番は演習の時点で在庫が動いているため）。

残課題:

- 型の grade の再実行（オーケストレーター）。比率の指標など、4 回目で対象外とした指摘は直していない。

5 回目（run `kata-rework-1216-2` の指摘）の対応。cli の `docs/ja/specdojo/samples/` の 2 文書を直した（prettier で整形済み）。要件の基準の値と `_UNDECIDED_` の値は変えていない。

| 文書                        | 指摘        | 直した箇所                                                                                                                                                                                                                 |
| --------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `opr-backup-restore-sample` | F005        | 夜間バックアップは日次締めと在庫の調整（`opr-index` の日次点検）を終えた後に取ると書いた。在庫の比較元を、日次締めの記録に残る調整後の商品ごとの在庫数にした（復元の手順 4・古い世代への分岐・演習の「在庫数が戻る」の行） |
| `nfr-availability-sample`   | F005 と同じ | `nfr-avl-003` の在庫数の照合先を、調整を終えた後の商品ごとの在庫数にして、本番の復元・演習と同じ比較元にした                                                                                                               |
| `nfr-availability-sample`   | F001・F002  | `nfr-avl-001` の対象時間と未決事項の通信断の行の停止の算入を、「適用範囲・除外条件」への参照に置き換えた。算出式・停止時間の集計・ACD-A02・ACD-D03 への対応は残した                                                        |

5 回目で加えた業務の判断（`PO` の確認が要る）:

- `_ASSUMPTION_`: 調整を終えた時点で、調整後の商品ごとの在庫数が日次締めの記録に残り、夜間バックアップは調整を終えた後に取る。調整前の世代は在庫数が合わず、手順 4 の不一致として「前日の締めまで戻せないとき」の分岐に入る。

## 6. 関連ドキュメント

- `specdojo:nfr-integrity-rulebook`
- `specdojo:nfr-security-safety-rulebook`
- `specdojo:nfr-index-rulebook`
