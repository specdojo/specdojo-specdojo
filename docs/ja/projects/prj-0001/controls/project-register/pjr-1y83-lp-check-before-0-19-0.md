---
specdojo:
  id: prj-0001:pjr-1y83-lp-check-before-0-19-0
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-18T13:24:23Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-19T04:15:31Z"
  conclusion: LP の 11 節と links.ts を 0.19.0 向けの cli develop（0bb4722）に照らし、5 ファイル 4 点の食い違いを見つけて prj-0002 に PJR-KF5F として起票した。register_sync の削除と通知の既定は LP に影響しない。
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

| No  | 作業                                  | 担当               | 状態 | メモ                                                                                             |
| --- | ------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------------------------ |
| 1   | CLI・文書・CHANGELOG と LP 全節の照合 | DEV                | done | 5.1〜5.3 に基準、節別の結果、修正文案を記録した                                                  |
| 2   | 文書リンク 6 件の公開前確認           | オーケストレーター | done | 公開前の `/next/ja/` の下で 6 件とも HTTP 200 を curl で確認した（2026-12-19）。5.4 に記載       |
| 3   | prj-0002 へ修正 todo を 1 件起票      | オーケストレーター | done | prj-0002 に PJR-KF5F として起票した（`--from prj-0001:PJR-1Y83`）。5.3 に記載                    |
| 4   | 文書の整形・静的検査                  | DEV・親 runner     | done | executor は Prettier・markdownlint・catalog validate。その他の設定済み検査は親 runner が実行する |

## 5. 対応結果

### 5.1. 照合の基準と範囲

2026-12-19 に照合した。CLI は `cli:develop` と HEAD が一致する `0bb472281939843ac403b1a7431ae1b32b12dd69`。`package.json` の版は更新前の `0.18.0` であり、0.19.0 向け実装と文書を基準にした。`cli:CHANGELOG.md` の `[Unreleased]` も読んだが、オンボーディング・互換廃止・通知の既定の変更はまだ収録されていないため、各項目の対応結果と現行実装・ガイドで補った。リリース候補がこの commit から変わる場合は差分を再照合する。

LP は HEAD `ac5aab46cc10090cd4c6fcfa25539db3e9f9b1f1` の `src/components/sections/` 全 11 ファイルと `src/lib/links.ts` を読んだ。この範囲は前回公開済みとされた `4b2543c` と差分がない（ローカルの main はそれより古いため基準にしなかった）。LP の変更はない。

### 5.2. 節ごとの食い違い

対象はすべて `lp:src/components/sections/` 配下（最後の行を除く）。

| 対象                  | 食い違い                        | 照合の根拠・修正依頼との対応                                                                       |
| --------------------- | ------------------------------- | -------------------------------------------------------------------------------------------------- |
| `Hero.astro`          | なし                            | CSpE・理解の負債・入口の説明は全体概要ガイドと一致                                                 |
| `Problems.astro`      | なし                            | 理解の負債と「記して、形にして、磨き続ける」は全体概要ガイド §1.1 と一致。3 節すべて確認           |
| `RegisterTypes.astro` | あり                            | note を終わらせないと断定。修正案 C                                                                |
| `Collaboration.astro` | なし                            | 人の判断と AI の実行の分担は全体概要ガイド §1.2 と一致                                             |
| `GetStarted.astro`    | あり                            | 対話式 init の問い・生成物と後続手順が旧方式。修正案 A                                             |
| `Faq.astro`           | なし                            | 9 種類、CLI 単独利用、別リポジトリ導入、SDD との併用は各ガイドと一致                               |
| `Roadmap.astro`       | あり                            | register・schedule・routine + job の「いま使える」は一致。型・評定・流の「準備中」の範囲は修正案 D |
| `Supplement.astro`    | なし                            | 9 種類、8 状態、plan・result と commit のつながりは登録簿運用ガイドと一致                          |
| `ToolFit.astro`       | あり                            | 型と品質評価を一括して「準備中」。修正案 D。比較ツールの外部仕様の再調査は今回の CLI 照合の範囲外  |
| `NextSteps.astro`     | あり                            | Quick Start の体験内容が現行ガイドと不一致。修正案 B                                               |
| `Closing.astro`       | なし                            | 理解と記録の継続、Quick Start・GitHub の案内に相違なし                                             |
| `lp:src/lib/links.ts` | なし（公開前の 200 を確認済み） | 文書 6 件の相対パスは現行文書と一致し、`/next/ja/` で 200。5.4 参照                                |

重点項目の照合結果:

- 要件は Node.js 22.17 以上・Git・利用する provider の CLI。`orch:opus` / `orch:sonnet` / `orch:opencode` / `orch:sol` / `orch:luna` / `orch:agy` / `orch:agy-neon` / `orch:copilot` と `claude-executor`・`claude-reporter` の名前は現行ガイドに存在する。ただし agent の名簿と exec 設定を作る段が必要（修正案 A）。
- `register add`・`build --only register`・`exec run --register --worktree --executor-by --reporter-by`・`register close --conclusion --commit`・`--depends-on` と `repos` の指定は現行リファレンスに存在する。先行項目の `done` / `decided`、成功後の `review` と `execution/runs/register/` の記録先も一致する。
- PJR-0FSB: LP に `register_sync`・`exec scaffold`・旧 agent 設定の置き場の案内はない。`cli:src/exec/commands.ts` と `cli:src/shared/register-sync-removal.ts` の廃止に伴う LP の置換は不要。
- PJR-B9YG: LP は通知の既定を説明していないため訂正は不要。`cli:src/commands/orchestrator.ts` とオーケストレーター運用ガイドでは、attach の既定は通常 project で `requests`、coordinator で `all`。LP の起動 script は launch を経由しており、自動通知があるという案内もない。

### 5.3. prj-0002 に起票する 1 件の内容

起票済み。executor は外部 project への `register add` が `--commit` 必須で止まったため、オーケストレーターが 2026-12-19 に prj-0002 へ PJR-KF5F として 1 件起票した（`--from prj-0001:PJR-1Y83`）。入力 A〜D と完了条件案は次のとおり PJR-KF5F の入力に記録した。

- project: `prj-0002`、type: `todo`、priority: `high`、owner: `DEV`（受け手で仕分け）、topic: `lp-align-0-19-0`、起票元: `--from prj-0001:PJR-1Y83`。
- タイトル: 「0.19.0 に合わせて LP の導入手順と機能案内を更新する」。
- 概要: 公開済み LP `4b2543c` と 0.19.0 向け CLI develop `0bb4722` の照合で見つけた A〜D を直す。LP の修正と公開は prj-0002 が担当する。
- 入力 A（`GetStarted.astro` の `initStep`、会話とコマンド両方の後続手順）: 対話式 `npx specdojo init` は provider とニックネームの 2 問だけ。オーケストレーター本文・skill・起動 script と空の `projects` を作り、ニックネームは Git 管理外の手元設定へ保存する。起動後の会話で `config init --project prj-0001 --name "LP サイト改善プロジェクト"` により project・登録簿・人の名簿を作り、exec・Dev Container・Git hook は必要時に追加する。旧説明の「exec に はい」「Dev Container の質問」「Git hook の質問」はこの対話式 init の案内から外す。コマンドだけで進める例は `npx specdojo init --yes --project prj-0001 --name "LP サイト改善プロジェクト" --provider claude --exec` にして project と agent の実行設定を先に作る。根拠: `cli:src/init/init.ts` の `collectInitAnswers` / `runInit`、[[specdojo:quick-start-guide|Quick Startガイド]] §1.1、[[prj-0001:pjr-evnr-onboarding-stages-decision|段階的オンボーディングの決定]]。起票・exec の前に必要な設定ができている順序に直す。
- 入力 B（`NextSteps.astro` の `nextLinks` と節の導入文）: 現行 Quick Start の最初の 10 分は「最初の todo を起票し、agent に 1 件流す」。question → decision → 仕様書 → change-request を 10 分で体験するガイドという紹介は置き換える。根拠: [[specdojo:quick-start-guide|Quick Startガイド]] §1.2、§3 の todo・issue・decision の例。
- 入力 C（`RegisterTypes.astro` の note の本文）: 「観測や分析を open のまま追記でき、使い終わったら結論を記して閉じられる」とする。`register close --conclusion <text>` で `done` にでき、`reopen` も可能。根拠: [[specdojo:register-operation-guide|登録簿運用ガイド]] §2.1。「終わらせず」と断定しない。
- 入力 D（`Roadmap.astro` の「作り方も、磨いていく」と `ToolFit.astro` の型と品質評価の行）: 既存の型・評定・流全体を未提供と読める「準備中」を直す。現在提供する kata の参照・作成、grade、`approach` による実行と、今後の型の整備を分けて表現する。すべての型が完成しているとは案内しない。根拠: [[specdojo:specdojo-overview-guide|全体概要ガイド]] §1.5・成果物から実行管理への展開、[[specdojo:kata-guide|型の活用ガイド]]、[[specdojo:ryu-guide|流（進め方）ガイド]]、CLI の `register add --approach`。
- 完了条件案: A〜D を反映し、会話・コマンドどちらの手順でも起票と exec に必要な設定が先に作られることを確認する。手順数を変える場合は Hero の CTA も揃える。LP の既定の検査を通し、0.19.0 の公開文書と再照合して公開する。

### 5.4. 文書リンクの確認と残作業

次のパスはすべて `https://docs.specdojo.org/` に続く。公開前の接頭辞は `next/ja/`、公開後は `ja/`。

| パス（`ja/` または `next/ja/` の後）                  | develop の原本 | ローカル `origin/site/next` の原本 | 公開 `/next/ja/` |
| ----------------------------------------------------- | -------------- | ---------------------------------- | ---------------- |
| `specdojo/guides/quick-start-guide.html`              | あり           | あり                               | HTTP 200         |
| `specdojo/guides/register-operation-guide.html`       | あり           | あり                               | HTTP 200         |
| `specdojo/references/command-reference.html`          | あり           | あり                               | HTTP 200         |
| `specdojo/guides/specdojo-overview-guide.html`        | あり           | あり                               | HTTP 200         |
| `specdojo/references/directory-layout-reference.html` | あり           | あり                               | HTTP 200         |
| `specdojo/guides/orchestrator-operation-guide.html`   | あり           | あり                               | HTTP 200         |

executor の環境はネットワークに接続できなかったため、オーケストレーターが 2026-12-19 に curl で `/next/ja/` の下の 6 件が HTTP 200 を返すことを確かめた。LP 内の固定アンカーは全件解決した（会話タブ内で動的に付く `run` も確認）。

公開後の `ja/` の 200 確認は [[prj-0001:pjr-exzs-triage-pjr-1y83-question-2|PJR-EXZS]] の決定どおりリリース手順の公開後の確かめで行う。リリース候補が照合の基準 commit から変わる場合は、差分と最終 CHANGELOG を再照合する。LP と prj-0002 の文書は変えていない。

### 5.5. 検証

Prettier・markdownlint は本個票だけを対象に実行し、いずれも終了コード 0。`npx --no-install specdojo catalog validate --project prj-0001` も終了コード 0。既存のプロダクト文書の参照先が設定上のパスに無い旨の警告は残る。Markdown・frontmatter など親 runner の設定済み検査は executor から重ねて実行しない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-0fsb-remove-config-command-compat|PJR-0FSB: 互換名の廃止]]
- [[prj-0001:pjr-b9yg-notify-inbox-only|PJR-B9YG: 通知の既定]]
- [[prj-0001:pjr-exzs-triage-pjr-1y83-question-2|PJR-EXZS: 公開前後のリンク確認]]
- [[specdojo:command-reference|CLIコマンドリファレンス]]
- [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]]
