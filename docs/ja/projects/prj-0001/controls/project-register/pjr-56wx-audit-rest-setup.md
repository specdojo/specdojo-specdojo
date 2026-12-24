---
specdojo:
  id: prj-0001:pjr-56wx-audit-rest-setup
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-23T22:20:55Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-24T02:00:32Z"
  conclusion: 監査の指摘 F07・F08・F10・F13・F14・F15・F17・F18・F20 を直し、F19 は知らせる所までを直した。F19 の構成への対応は indie の判断を待つ（お勧めは対応せず警告）
  derived_from:
    - PJR-B2GB
---

# PJR-56WX 監査の残りの指摘を直す（導入・更新・診断）

## 1. 概要

3 つの監査の指摘のうち、0.20.0 の前に直さないものを、年末年始のうちに仕分けて直す

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

- 指摘の内容・起きる条件・場所は、[[prj-0001:pjr-b2gb-audit-0200-onboarding]] の表を使う。

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする（0.20.0 に入れる）。直す範囲が大きい、または既存の利用者の動きを変えるおそれがあるものは、直さずに理由を書き、0.20.0 の後に回す候補とする。指摘の詳しい内容は、登録簿の監査の個票の表にある。

- 次の指摘を 1 件ずつ、直す・直さない（理由）に分け、直すものを直してある。仕分けと結果を対応結果の表に書く。方針が要ると分かったものは直さず、選択肢とお勧めを書く。
  - PJR-B2GB の F07・F08・F10・F13・F14・F15・F17・F18・F19・F20。
- 直したものごとに、起きることを再現するテストを先に足し（小さな一時リポジトリでよい）、直した後に通る。再現できない指摘は直さず、理由を対応結果に書く。
- 画面の文は、`output_locale` の日本語と英語の両方を言語ごとの表に足す。動きや設定が変わる所は、日本語と英語のリファレンスとガイドの両方を合わせ、英語版の `translated_from` を更新する。
- 監査の個票にない問題を見つけたら、直さずに申し送りに書く。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・型検査・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                                         | 担当 | 状態 | メモ                                                       |
| --- | ------------------------------------------------------------ | ---- | ---- | ---------------------------------------------------------- |
| 1   | 10 件を仕分け、再現するテストを先に足す                      | DEV  | done | 10 件とも再現した（直す前は 42 件が失敗）                  |
| 2   | 配布スクリプトの扱いと更新の比較を直す（F07・F10・F17）      | DEV  | done | 原本と書き出しを `src/shared/host-scripts.ts` にまとめた   |
| 3   | 設定・検査・除外の案内を直す（F08・F14・F15・F18・F20）      | DEV  | done | -                                                          |
| 4   | agent CLI の検査と入れ方の案内を直す（F13）                  | DEV  | done | `doctor` と `orchestrator launch` で同じ案内を使う         |
| 5   | 設定と `package.json` の場所が違うことを知らせる（F19）      | DEV  | done | この構成への対応は方針が要るため、対応結果に選択肢を書いた |
| 6   | 日本語と英語のリファレンスと、更新の道具の README を合わせる | DEV  | done | 英語版の `translated_from` も更新した                      |

## 5. 対応結果

10 件のうち 9 件を直し、F19 は知らせる所までを直しました。再現するテストは 10 件すべてで先に足し、直した後に通ることを確かめました。

| ID  | 仕分け       | 結果                                                                                                                                                                                                                                                           |
| --- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F07 | 直した       | `init` は既にある `.specdojo/host/` のスクリプトを書き換えず、`--dry-run` も飛ばすことを示す。`devcontainer host-script` は書き出すためのコマンドなので、今までどおり上書きする（リファレンスに明記）                                                          |
| F08 | 直した       | `config init` と `project list` の誤りを 1 行で示し、終了コード 1 で終わる。設定の JSON が壊れているときは、ファイルのパスと理由を示す                                                                                                                         |
| F10 | 直した       | provider でないディレクトリを provider として扱わない。`.specdojo/host/` のスクリプトは専用の組として `update --files-only` と `doctor` が比べ、配布の記録にも載せる                                                                                           |
| F13 | 直した       | `doctor` は `package.json` の `orchestrator launch` の script が使う provider の CLI を求める。すべて無ければ不足、一部なら警告とする。入れ方は OS ごとに案内する。Windows では `agy.cmd` も見つける。`orchestrator launch` は `ENOENT` の代わりに入れ方を示す |
| F14 | 直した       | markdownlint の設定が `init` の作ったままの `.markdownlint.yaml` だけなら、同じ規則の `.markdownlintrc` と CLI2 の設定へ置き換える。手を加えたものと、ほかの設定と並ぶものは残す                                                                               |
| F15 | 直した       | 追跡から外す前に対象の一覧を確かめ、残すファイルを `!<path>` で除外から外す手順を案内する。`.gitignore` に足す行は変えない                                                                                                                                     |
| F17 | 直した       | `local-tmux.sh` はセッション名を完全一致で探す                                                                                                                                                                                                                 |
| F18 | 直した       | 注釈と末尾のカンマがある `.vscode/extensions.json` には、足りない id だけを挿し込む。読めないファイルは書き換えず、手で足す id を示して続ける                                                                                                                  |
| F19 | 一部を直した | `@specdojo/update` は、お知らせと配った写しを確かめていないことを両方の場所とともに `WARN` で示す。`update --files-only` の誤りの文は、2 つの場所の違いを説明する。この構成への対応は、下の方針の後に回す                                                      |
| F20 | 直した       | 設定を読めないとき、`register-build`・`catalog-validate`・`register-branch-guard` は、直すファイルと理由を 1 行で示して commit を止める                                                                                                                        |

### 5.1. F19 の残りの方針

設定（`.specdojo/`）と `package.json` を別のディレクトリに置く構成をどう扱うかは、方針が要ります。

| 案  | 内容                                                                  | 良い点と困る点                                                       |
| --- | --------------------------------------------------------------------- | -------------------------------------------------------------------- |
| A   | 対応しない構成とし、警告で知らせる（今回の状態）                      | 動きは変わらない。この構成ではお知らせと配った写しを手で確かめる     |
| B   | 更新の道具と `update --files-only` が、2 つの場所を別々に見つけて使う | この構成でも更新できる。設定が複数あるときの選び方を決める必要がある |
| C   | 設定に `package.json` の場所を書けるようにする                        | 場所が明らかになる。設定のキーが増え、書き忘れると今と変わらない     |

お勧めは A です。使う人が出たら、0.20.0 の後に B を検討します。

### 5.2. CHANGELOG に書く事項

- 変更: `init` は、既にある `.specdojo/host/` のスクリプトを上書きしない。
- 変更: `doctor` は、`orchestrator launch` の script が使う provider の CLI がすべて無いと、別の CLI があっても終了コード 1 で終わる（`--devcontainer` をホストで流すときは警告）。
- 変更: 設定の JSON が壊れていると、`register-branch-guard` は飛ばさずに commit を止める。hook のファイルを更新した後に効く。
- 変更: `config scaffold --lefthook`・`--slidev` は、`init` が作ったままの `.markdownlint.yaml` を `.markdownlintrc` へ置き換える。
- 追加: `update --files-only` と `doctor` が、`.specdojo/host/` のスクリプトを比べる。
- 修正: `config init`・`project list`・`orchestrator launch` の誤りの文、OS ごとの入れ方の案内、`.gitignore` の案内、注釈つきの `.vscode/extensions.json`、tmux のセッション名の前方一致。
- `@specdojo/update`: 設定が `package.json` の隣に無いときに `WARN` を示す（この道具の版を上げて公開すると効く）。

### 5.3. 残課題と申し送り

- eslint と文書のテスト（`test:docs`）は流していない。親の検証に任せる。
- Windows での動きは、差し替えた環境の単体テストだけで確かめた。Windows で CLI が無いときの `orchestrator launch` は `cmd.exe` の文が出るため、今回の案内は出ない。
- このリポジトリに配ってある `tools/specdojo-pre-commit.mjs` と `.specdojo/host/` のスクリプトは変えていない。0.20.0 を入れた後に `npx specdojo update --files-only` で更新する。
- 以前の版が作った `.specdojo/host/` のスクリプトは配布の記録に無いため、最初の比較では「由来の分からない」と出る。
- `@specdojo/update` の画面は英語だけで、言語ごとの表を持たない。`WARN` も英語だけにした。
- `doctor` には、英語だけの既存の文が残る（agent CLI が 1 つも無く script も無いときの案内、Docker の案内など）。監査の指摘の外なので変えていない。
- 日本語のリファレンスを統合のときに直した場合は、英語版の `source_hash` を取り直す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-b2gb-audit-0200-onboarding]]: 指摘の元の監査。
- [[specdojo:command-reference-setup]]: `init`・`config`・`doctor`・`update`・`devcontainer` の説明を直した。
- [[specdojo:command-reference-orchestrator]]: CLI が無いときの `orchestrator launch` の説明を足した。
- [[specdojo:quick-start-guide]]: F07 と F14 の手順の根拠。変更なし。
