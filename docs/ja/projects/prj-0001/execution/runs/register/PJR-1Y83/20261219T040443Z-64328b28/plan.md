---
specdojo:
  id: prj-0001:xep-pjr-1y83-20261219t040443z-64328b28
  type: exec-plan
  rulebook: none
  task_id: PJR-1Y83
  name: "0.19.0 のリリース前に specdojo.org の内容と照らし合わせ、直しが要れば prj-0002 へ起票する"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-1Y83 0.19.0 のリリース前に specdojo.org の内容と照らし合わせ、直しが要れば prj-0002 へ起票する

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-1Y83「0.19.0 のリリース前に specdojo.org の内容と照らし合わせ、直しが要れば prj-0002 へ起票する」に対応する。

0.19.0 をリリースする前に、specdojo-lp（specdojo.org）の記述とリンクを 0.19.0 の CLI と文書に照らし、食い違いがあれば prj-0002 へ直しの todo を起票する

## 2. 対象項目

- `id`: PJR-1Y83
- `type`: todo
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-24
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-1y83-lp-check-before-0-19-0.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-1Y83/20261219T040443Z-64328b28/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の依頼（indie、2026-12-18、prj-0002 のセッション）: 0.19.0 をリリースする前に LP の内容と合っているかを最終確認し、直しが要れば prj-0002 へ todo を起票する。LP（specdojo-lp）は prj-0001 では直さない
- 担当と期限は prj-0001 の側で決める（indie、2026-12-18）
- 前回の照合: prj-0002 の PJR-C3PG で始め方を 0.18.0 に合わせ、2026-12-18 に公開した（specdojo-lp の main 4b2543c）
- 照合する範囲: specdojo-lp の src/components/sections/ の全節と src/lib/links.ts。始め方の要件・導入と init の質問・起動の script・コマンドとオプション・agent の名前・実行記録の置き場、登録簿の種類と状態、よくある質問、「これから」の「いま使える／準備中」、文書へのリンク先
- 0.19.0 で変わる点の例: 互換の名前の削除（PJR-0FSB。`register_sync`・exec scaffold など）、登録簿の変化の通知の既定（PJR-B9YG）
- 完了条件の案（prj-0001 のオーケストレーターが確かめて完了条件の章へ書く）: 照合はリリースする 0.19.0 の CLI と文書（CHANGELOG を含む）を基準にする。LP の節ごとに食い違いの有無を対応結果に書き、無い節は「なし」と書く。文書へのリンクが 0.19.0 の公開後の docs.specdojo.org で 200 を返すことを確かめる。食い違いがあれば prj-0002 へ todo を 1 件起票し、直す箇所・正しい内容・根拠（0.19.0 の CHANGELOG や文書）を入力に書く。無ければ起票せず、その旨を書いて close する。specdojo-lp は変えない
- 仕分け（2026-12-18、sonnet-review-executor）: 優先度の案は medium（今は high）。理由: 0.19.0 リリース前の LP 照合依頼。リリースの前提にあたる確認なので優先度は高めだが、LP 自体は prj-0001 で直さず、食い違いがあれば prj-0002 へ起票するだけの範囲に収まる。個票の優先度が high のため、medium への引き下げを案として出す。変更の要否は人が決める。完了条件・作業内容の章は未記入で、オーケストレーターが記入する前提。担当と期限が未定なので、受け手への問いにした。。起票: PJR-9BPA（question）、PJR-EXZS（question）

## 3. 進め方

1. 個票（存在する場合）を読み、目的・完了条件・制約を把握する。登録簿の一覧は大きいため読まない。
2. 個票に完了条件がある場合はそれを作業の基準にする。無い場合はタイトルと説明から完了条件の仮説を立て、記録する。pipeline では個票の対応結果と executor の報告の `handoff` に書き、result を直接書ける実行形式では result に明記する。
3. 関連する成果物・設計書・実装を確認し、対象ファイルを特定して変更する。
4. 個票が存在する場合は、個票の作業内容・対応結果セクションを実施内容で更新する。作業内容の表は、各行の状態とメモを実績に合わせる。終えた行は状態を `done` にし、`_TODO_` を残さない。executor が実行できない行（grade の起動など）は状態を `open` のまま残し、その理由をメモに書く。理由のない `done` 以外の行や `_TODO_` の残る行があると、post-review と `register close` は完了にしない。
5. 個票の完了条件が result への記載を求める場合、pipeline の executor は個票の対応結果と報告の `handoff` の両方に書く。reporter と runner が result の申し送りへ反映する。executor は result を直接編集しない。
6. 判断に迷う箇所は _TODO_ / _ASSUMPTION_ で残し、根拠と次のアクションを記録する。pipeline では個票の対応結果と報告の `handoff` に書き、result を直接書ける実行形式では result に書く。

### grade result から展開された finding

- なし

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを記録する。pipeline では個票の対応結果と報告の `handoff` に書き、result を直接書ける実行形式では result に書く。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

## 4. 完了手順

1. 「進め方」に従って対応を完了する。
2. 共通規約に従って、必要な整形・静的検査を実行する。
3. result に実施内容・変更ファイル・申し送りを記入する。pipeline では executor は実施内容・変更ファイル・検証結果を報告し、申し送りを `handoff` に記載する。reporter と runner が result を記入する。これはタスク完了に必須であり、_TODO_ を残したまま終了しない（詳細は共通規約を参照）。
4. 登録簿（`pjr-index.md`）の行と個票のステータス項目は変更しない。状態遷移（review / close など）は runner と人間が行う。

## 5. 異常終了の条件

- 前提不足・対象ファイル不明・静的検査未解消の場合は異常終了する（終了コード 1）。
- 標準エラー出力に理由を出力する（例: `blocked: <reason>; need=<next action>; ref=<path>`）。
- agent 自身は登録簿の状態を変更せず、終了コードと標準エラー出力で runner に結果を返す。

## 再開の指示（2026-12-19T04:13:40.419Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 残りの 2 つはオーケストレーターが済ませた。(1) 5.3 の todo は prj-0002 に PJR-KF5F として起票した（`--from prj-0001:PJR-1Y83`、入力 A〜D と完了条件案を入力に記録）。(2) 5.4 の 6 件の文書は、公開前の `https://docs.specdojo.org/next/ja/` の下で 6 件とも HTTP 200 を返すことを curl で確かめた（2026-12-19）。個票の 5.3 と 5.4 をこの事実に合わせて書き直し（起票は未完了・接続不能の記述を直す）、作業内容の表を済みにして、完了として報告する。LP と prj-0002 の文書は変えない。

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0001/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
