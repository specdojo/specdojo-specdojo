---
specdojo:
  id: prj-0001:pjr-4jyk-opr-index-sample-consistency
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
  registered_at: "2026-12-15T16:11:04Z"
  completed_at: "2026-12-15T22:32:38Z"
  conclusion: 運用手順の共通の見本を opr-index-sample に一本化し、分冊 7 つの参照を付け替え、opr-sample を非推奨にした。cli の develop に取り込み済み
  derived_from:
    - PJR-592Z
---

# PJR-4JYK 運用手順の sample（opr-index・opr）の正本と担当の食い違いを直す

## 1. 概要

opr-index と opr の sample がどちらも共通の手順の正本を宣言し、アカウント管理の担当・権限・再実行の上限が食い違っている。12/16 の grade の major 8 件を直す

## 2. 入力

- 2026-12-16 の grade（run kata-rework-1216-2）: opr-index 79 点・opr 94 点で needs-work。指摘は PJR-592Z の手直しの前からあった食い違いで、転記の文の手直しの確かめで見つかった

## 3. 完了条件

- 指摘の正本は、prj-0001 の grade の結果（`specdojo.opr-index-sample`・`specdojo.opr-sample` の各 YAML、run `kata-rework-1216-2`）とする。`opr-index-sample` の major 7 件（F001・F002・F004・F006・F008・F010・F011）と `opr-sample` の major 1 件（F002）を直している。
- 共通の手順の正本を `opr-sample` と `opr-index-sample` のどちらか 1 つに決め、もう一方は参照にしている。どちらにしたかと理由を対応結果に書く。
- アカウントの付与・剥奪の実施者、`DEV`・`OPS` の権限の区分が、`opd-access-control-sample` の方針と一致している。`DEV` のアカウントの申請・期限・照合の扱いがある。
- 夜間バックアップの再実行の上限と、上限に達した後の扱いが一意に読める。
- 復元の完了条件で、前日分の復元の確認と、紙の控えから転記した分の確認が分かれている。
- 直すのは cli の `docs/ja/specdojo/samples/` の `opr-index-sample.md`・`opr-sample.md` だけとする。ほかの文書を直す必要が出たら、対応結果に書いて止める。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。型の grade の再実行は、run の後にオーケストレーターが行う。

2 回目（2026-12-16、[[prj-0001:pjr-15bb-opr-index-sample-canonical|PJR-15BB]] の決定）。上の「正本をどちらか 1 つに決める」「直すのは 2 ファイルだけ」の 2 つの条件は、次の条件で置き換える。

- 共通の手順と、証跡・優先度・承認の規約の正本を `opr-index-sample` にしている。`opr-sample` だけにあった手順・規約・未決事項のうち要るものを移し、同じ事実を 2 か所に書いていない。`opr-index` の rulebook の「本文要件」と「記述ガイド」を満たす。rulebook の定めは変えない。
- 復元の完了条件が、`opr-backup-restore-sample` の本番の復元の完了条件（販売件数・つけ残高・在庫数の照合、`OPS` による復元後の権限の確認、記録の確認、紙の控えからの転記の照合）と食い違わない。全条件を写さず、分冊への参照で満たしてよい。
- 分冊 7 つの sample（`opr-access-control`・`opr-backup-restore`・`opr-batch`・`opr-change`・`opr-incident`・`opr-monitoring`・`opr-support`）の `based_on`・本文・関連文書の表の参照が、`opr-sample` から `opr-index-sample` へ替わっている。参照した先に、分冊が頼る規約が実際にある。
- `opr-sample` は、前例の `opd-sample` と同じ形で非推奨にしている。`docs/ja/specdojo/trash/opr-sample.md` に `status: deprecated` の短い案内を置き、`docs/ja/specdojo/samples/opr-sample.md` は無くす。案内は `opr-index-sample` と分冊 7 つを指す。`opr-rulebook` の Frontmatter の `sample` の宣言から `specdojo:opr-sample` を外している。
- `git grep "opr-sample"` に残るのが、trash の案内と、架空のデータとして名前を使うテスト（`tests/packages/docs-site/sidebar-kata.test.ts`・`tests/src/grade/kata-documents.test.ts`・`tests/src/kata/kata.test.ts`）だけである。trash のパスを列挙するテストがあれば合わせて直す。
- 夜間バックアップの上限に達した後の扱いが、取得日を入れた日付の例 1 つで読み取れる（grade の run `kata-opr-index-sol-1216` の F002・F003・F005・F006）。日次点検と重なるバックアップの確認の行は、参照 1 つにまとめている（同 F001）。
- `opr-batch-sample` の再実行の上限の数え方が「同じ取得日につき」に揃っている。`opr-incident-sample`・`opr-change-sample`・`opr-monitoring-sample` の `DEV` の権限が、ホスティング環境の管理者の権限と、販売管理システムの保守の区分とを区別して読め、`opd-access-control-sample` の方針と食い違わない。
- 直すのは上に挙げた sample・`opr-rulebook` の Frontmatter・trash の案内・trash のパスのテストだけとする。`CHANGELOG.md` は変えず、入れるとよい文の案を対応結果に書く。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。grade の再実行はオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                                                                   | 担当               | 状態 | メモ                                                                          |
| --- | -------------------------------------------------------------------------------------- | ------------------ | ---- | ----------------------------------------------------------------------------- |
| 1   | 共通の手順の正本を決め、もう一方を参照にする                                           | DEV                | done | 1 回目は `opr-sample`。2 回目に PJR-15BB の決定で `opr-index-sample` へ替えた |
| 2   | アカウント・再実行の上限・復元の完了条件の食い違いを直す                               | DEV                | done | 2 回目に日付の例と、復元の完了条件の分冊への参照を加えた                      |
| 3   | 分冊 7 つの参照を `opr-index-sample` へ替え、`DEV` の権限と上限の数え方を揃える        | DEV                | done | `opr-monitoring-sample` には `based_on` を足した                              |
| 4   | `opr-sample` の案内を trash に置き、`opr-rulebook` の宣言と trash のパスのテストを直す | DEV                | done | 案内の `status` は `deprecated`                                               |
| 5   | `docs/ja/specdojo/samples/opr-sample.md` を削除する                                    | オーケストレーター | done | 利用者の承認のもとで削除した。executor がファイルのないことを確かめた         |
| 6   | 型の grade を再実行して major の解消を確かめる                                         | オーケストレーター | done | run `kata-opr-canon-1216`。opr-index は major 0 件                            |

## 5. 対応結果

### 5.1. 2 回目（PJR-15BB の決定による直し）

共通の手順と、証跡・優先度・承認の規約の正本を `opr-index-sample` に替えた。理由は [[prj-0001:pjr-15bb-opr-index-sample-canonical|PJR-15BB]] の結論のとおり、`opr-index-rulebook` の定めと一致させ、利用者が写す見本を 1 つにするためである。1 回目の正本の決定は、この節で置き換える。

旧ファイル `docs/ja/specdojo/samples/opr-sample.md`（cli）は、executor の `rm` が許可されなかったため、利用者の承認のもとオーケストレーターが削除した。削除の後に cli を検索し、`opr-sample` の残りが trash の案内と、完了条件に挙げた 3 つのテスト、`trash-paths.test.ts` だけであることを確かめた。これで 2 回目の完了条件をすべて満たした。

| 完了条件             | 直した内容                                                                                                                                                                                          |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 正本の一本化         | `opr-index-sample` に、未決事項の表、連絡先、通知の条件、月次の実施漏れ、証跡種別ごとの識別子、手順の模擬を移した。変更種別ごとの条件は `opr-change-sample` への参照にした                          |
| 復元の完了条件       | `opr-backup-restore-sample` の「復元」「演習」の条件への参照にした。前日分の照合と転記した分の照合は、別々に合否を付ける                                                                            |
| 分冊 7 つの参照      | `based_on`・本文・関連文書の表を `opr-index-sample` へ替えた。`opr-monitoring-sample` の `based_on` には元の宣言がなかったため足した                                                                |
| 非推奨               | trash に `status: deprecated` の案内を置き、`opr-rulebook` の `sample` から外した。`trash-paths.test.ts` の例にパスを足した                                                                         |
| 上限に達した後の扱い | 11/24 分の取得を例にした表 1 つにまとめた。バックアップの確認の行は日次点検への参照にした                                                                                                           |
| 上限の数え方         | `opr-batch-sample` と `opr-backup-restore-sample` を「同じ取得日につき」に揃えた                                                                                                                    |
| `DEV` の権限         | 分冊で、ホスティング環境の管理者権限と保守の区分を分けて書いた。`opr-change-sample` の本番で記録する確認は、保守の区分では記録を変更できないため、店番担当が操作して `DEV` が結果を確かめる形にした |

`opr-index-sample` では、未決事項のうち、証跡の保管期間と変更の凍結期間も `PO` が決めると仮定し、`_ASSUMPTION_` と書いた。運用方針に決定者の定めがないためである。

次の食い違いは範囲外の文書に関わるため、直していない。紙の控えの転記の照合は、`opd-index-sample` では `DEV`、`opr-incident-sample` では `OPS` が行う。どちらに揃えるかはオーケストレーターが決める。

[[prj-0001:pjr-15bb-opr-index-sample-canonical|PJR-15BB]] の個票の関連ドキュメントには、非推奨にした `opr-sample` への wikilink が残る。別の項目の個票のため直していない。索引を作り直した後にリンクが切れる場合は、オーケストレーターが本書と同じくインラインコードの表記へ替える。

`CHANGELOG.md` の「非推奨」に入れるとよい文の案は次のとおり。

```text
- `opr-sample` を非推奨にし、`docs/ja/specdojo/samples/` から外しました。運用手順の共通の手順と規約の sample は `opr-index-sample`、作業領域ごとの手順は分冊の `opr-incident-sample` などを参照してください（PJR-4JYK）。
```

### 5.2. 1 回目（正本の決定は 2 回目で置き換え）

共通の手順と、証跡・優先度・承認の規約の正本は `opr-sample` に決めた。`opr-index-sample` は、作業ごとの開始条件・実施者・完了条件の要点と参照先を示す入口とし、要点が食い違う場合は `opr-sample` に従うと書いた。理由は次の 2 つである。

- 7 つの分冊の sample は、どれも `opr-sample` を `opr-index` の共通規約として参照している。反対にすると、今回の対象外の分冊をすべて直すことになる。
- アカウントの実施者と復元演習の実施者は、`opr-sample` が方針と分冊に合っていて、`opr-index-sample` だけが食い違っていた。

`opr-index-sample` は、`opr-index-rulebook` が全章を必須とし、章ごとに期限・上限などの受入条件を置くため、章と手順の表を残した。未決事項の表、証跡の識別子の全項目、変更種別ごとの条件は再掲をやめて参照にした。

次の表は、major の指摘ごとの直した箇所を示す。

| 指摘                          | 直した箇所                                                                                                                                                                                                                                        |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `opr-index-sample` F001・F011 | バッチ再実行の章。上限を「同じ取得日につき自動 1 回と手動 1 回の計 2 回」とした。上限に達したらその取得日の取得をやめ、当日の閉店後の自動取得は次の取得日の 1 回目と数える。その成功記録が翌朝もなければ P1 へ上げる。`opr-sample` も同じ文にした |
| `opr-index-sample` F002       | アカウントの章。申請の契機に `DEV` の保守作業の開始・終了を加え、付与は開始の前日まで、剥奪は終了を確かめた当日とした。`opr-sample` にも加えた                                                                                                    |
| `opr-index-sample` F004       | アカウントの章。付与の操作を申請した区分の設定とし、権限検証で区分ごとの「できる操作」「できない操作」を試す条件にした                                                                                                                            |
| `opr-index-sample` F006       | バックアップの章。復元（前日の日次締め記録との照合）と、復元後の転記（紙の控えとの照合）を別の行に分けた。`opr-sample` も 2 つの項目に分けた                                                                                                      |
| `opr-index-sample` F008       | アカウントの章。棚卸しで、店番担当は店番の予定表、`DEV` は保守作業中の権限変更記録と照合する。`opr-sample` も同じにした                                                                                                                           |
| `opr-index-sample` F010       | 前提の章で `OPS` は運用、`DEV` は保守の区分とし、付与・剥奪の実施者を `OPS` にした。緊急権限の承認・失効と参照先を加えた                                                                                                                          |
| `opr-sample` F002             | 概要で入口・正本・分冊の関係を 1 つに決めた。入口に分冊 7 つをすべて載せ、証跡の名前も揃えた                                                                                                                                                      |

major を直した箇所に関わる minor も直した。`opr-index-sample` の F003・F007（復元演習の実施者と比べる範囲）、F005（変更の確認の記録の取り消し）、F009（権限変更記録の実施者と参照権限）、F012（日次締めだけ失敗した場合の分岐）である。P1 の一次対応は、`opr-incident-sample` に合わせて、紙の控えを気付いた直後から書くと明記した。

`opr-sample` の minor の F001・F003（未決事項の決定者・期限、ready にする前の確認者）は、決定者と期限の根拠が文書にないため直していない。

次の 2 点は 1 回目の対象外の文書にあり、2 回目に直した。

- `opr-batch-sample` は上限を「1 日 2 回」と書いている。回数は同じだが、数え方の単位を「同じ取得日につき」に揃えると読み違えがなくなる。
- `opr-incident-sample`・`opr-change-sample`・`opr-monitoring-sample` は `DEV` の権限を「管理者の権限」とだけ書いている。ホスティング環境の管理者権限であり、販売管理システムの保守の区分とは別であることを書くとよい。特に `opr-change-sample` では、`DEV` が適用後の確認で販売・在庫・つけを記録する。`opd-access-control-sample` は、緊急権限を除き `DEV` に記録の変更を許していない。

オーケストレーターの確かめ（2026-12-16）:

- 親の検証（型検査・単体・統合・文書のテスト・schema・lint）がすべて通った。
- grade の run `kata-opr-canon-1216`（評価者は `sol-review-executor`）で、`opr-index-sample` は 96 点で pass し、major は 0 件になった。`opr-change-sample` 94 点・`opr-monitoring-sample` 88 点・`opr-incident-sample` 86 点も pass した。
- `opr-batch-sample` は 86 点で needs-work（major 5 件）だった。指摘された箇所の問題は今回の変更の前からあり、本項目の完了条件の外のため、別の todo に分けた。
- `opr-access-control-sample`・`opr-backup-restore-sample`・`opr-support-sample` は grade していない。

## 6. 関連ドキュメント

- 直した文書: [[specdojo:opr-index-sample|運用手順（全体構成）]]、`opr-sample`（非推奨。案内は cli の `docs/ja/specdojo/trash/opr-sample.md`）
- 合わせた方針: [[specdojo:opd-access-control-sample|運用方針・設計（権限・アカウント）]]、[[specdojo:opd-index-sample|運用方針・設計（全体構成）]]
- 起票元: [[prj-0001:pjr-592z-nfr-kata-rubric-v3|PJR-592Z]]
