---
specdojo:
  id: prj-0001:pjr-1y83-lp-check-before-0-19-0
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  owner: DEV
  registered_at: "2026-12-18T13:24:23Z"
  due_on: "2026-12-24"
  block_reason: "executor reported incomplete: LP 全11ファイルとリンク定義を照合し、5ファイルに必要な修正文案を個票へ記録した。LP は変更していない。prj-0002 への起票と公開リンク確認が未完了。"
  derived_from:
    - prj-0002:PJR-C3PG
---

# PJR-1Y83 0.19.0 のリリース前に specdojo.org の内容と照らし合わせ、直しが要れば prj-0002 へ起票する

## 1. 概要

0.19.0 をリリースする前に、specdojo-lp（specdojo.org）の記述とリンクを 0.19.0 の CLI と文書に照らし、食い違いがあれば prj-0002 へ直しの todo を起票する

## 2. 入力

- 利用者の依頼（indie、2026-12-18、prj-0002 のセッション）: 0.19.0 をリリースする前に LP の内容と合っているかを最終確認し、直しが要れば prj-0002 へ todo を起票する。LP（specdojo-lp）は prj-0001 では直さない
- 担当と期限は prj-0001 の側で決める（indie、2026-12-18）
- 前回の照合: prj-0002 の PJR-C3PG で始め方を 0.18.0 に合わせ、2026-12-18 に公開した（specdojo-lp の main 4b2543c）
- 照合する範囲: specdojo-lp の src/components/sections/ の全節と src/lib/links.ts。始め方の要件・導入と init の質問・起動の script・コマンドとオプション・agent の名前・実行記録の置き場、登録簿の種類と状態、よくある質問、「これから」の「いま使える／準備中」、文書へのリンク先
- 0.19.0 で変わる点の例: 互換の名前の削除（PJR-0FSB。`register_sync`・exec scaffold など）、登録簿の変化の通知の既定（PJR-B9YG）
- 完了条件の案（prj-0001 のオーケストレーターが確かめて完了条件の章へ書く）: 照合はリリースする 0.19.0 の CLI と文書（CHANGELOG を含む）を基準にする。LP の節ごとに食い違いの有無を対応結果に書き、無い節は「なし」と書く。文書へのリンクが 0.19.0 の公開後の docs.specdojo.org で 200 を返すことを確かめる。食い違いがあれば prj-0002 へ todo を 1 件起票し、直す箇所・正しい内容・根拠（0.19.0 の CHANGELOG や文書）を入力に書く。無ければ起票せず、その旨を書いて close する。specdojo-lp は変えない
- 仕分け（2026-12-18、sonnet-review-executor）: 優先度の案は medium（今は high）。理由: 0.19.0 リリース前の LP 照合依頼。リリースの前提にあたる確認なので優先度は高めだが、LP 自体は prj-0001 で直さず、食い違いがあれば prj-0002 へ起票するだけの範囲に収まる。個票の優先度が high のため、medium への引き下げを案として出す。変更の要否は人が決める。完了条件・作業内容の章は未記入で、オーケストレーターが記入する前提。担当と期限が未定なので、受け手への問いにした。。起票: PJR-9BPA（question）、PJR-EXZS（question）

## 3. 完了条件

- 照合の基準は、リリースする 0.19.0 の CLI（cli の develop の先端で、リリースの版の更新の直前のもの）と文書（CHANGELOG を含む）とする。
- specdojo-lp の `src/components/sections/` の全節と `src/lib/links.ts` について、始め方の要件・導入と `init` の質問・起動の script・コマンドとオプション・agent の名前・実行記録の置き場・登録簿の種類と状態・よくある質問・「これから」の「いま使える／準備中」・文書へのリンク先を照らす。
- 節ごとに食い違いの有無を個票の対応結果に書き、無い節は「なし」と書く。とくに 0.19.0 で変わる点（`register_sync` などの互換の名前の削除、登録簿の変化の通知の既定、オンボーディングの改善で `init` の問いが変わること）を確かめる。
- 文書へのリンクは、公開前は site/next（`/next/`）の同じページがあることで確かめる。公開後に docs.specdojo.org で 200 を返すことは、リリースの手順の公開後の確かめで行う（PJR-EXZS の決定に従う）。
- 食い違いがあれば prj-0002 へ todo を 1 件起票し、直す箇所・正しい内容・根拠（0.19.0 の CHANGELOG や文書）を入力に書く。無ければ起票せず、その旨を書いて close する。specdojo-lp は変えない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
