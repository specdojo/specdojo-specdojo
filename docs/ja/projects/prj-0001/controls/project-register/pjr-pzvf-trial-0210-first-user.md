---
specdojo:
  id: prj-0001:pjr-pzvf-trial-0210-first-user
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
  registered_at: "2026-12-25T15:18:57Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T15:57:32Z"
  conclusion: 0.21.0 の通しで食い違い 17 件（重さ中 5 件）を挙げた。進めなくなるものは無い。直すかは indie が決める
  derived_from:
    - PJR-NGHM
  commit_type: docs
  commit_scope: trial
---

# PJR-PZVF 0.21.0 を、初めての利用者として公開の文書だけで通す

## 1. 概要

npm から入れ、Quick Start どおりに日本語と英語で進めて、食い違いを挙げる。直しはしない

## 2. 入力

- indie が 2026-12-26 の就寝前に、朝までの自律的な作業と claude の枠の活用を依頼した
- 見つけたものを直すかは、朝に indie が決める
- オーケストレーターの用意した資料（2026-12-26）: 作業ツリーの `project/tmp/materials/` にある。`diff-src.patch`・`diff-tests.patch`・`diff-packages-tools-ci.patch`（0.20.0 から 0.21.0 の差分）、`changed-files.txt`、`commits.txt`、`changelog.md`、`release-facts.md`（GitHub Actions・npm・日英のファイル数）、`trial-ja.log`・`trial-en.log`（npm の 0.21.0 を空のリポジトリに入れて通した記録）。git 管理外なので、参照先として本文に書くときはファイル名だけを書く
- executor の権限では、別のリポジトリの Git の履歴・`npm install`・`gh`・作業ツリーの外の一時の場所は使えない。資料と現在のコードで調べ、足りないものを理由に途中で止めない
- 再現が要るものは、手順と期待する結果を書いて「再現は未実施」とする。オーケストレーターが後で確かめる

## 3. 完了条件

- 公開した README・Quick Start・環境の準備ガイド（`cli` の `v0.21.0` と同じ内容の文書）を、初めての利用者として日本語と英語のそれぞれで頭から読み、`trial-ja.log`・`trial-en.log` の実際のコマンドと表示に照らしてある。
- 案内と実際の表示・コマンド・ファイル名の食い違い、詰まる所、順番が分からない所、説明の無い用語、英語の設定で日本語が出る所を挙げてある。
- 前の通しの確かめ（PJR-AW40）で見つかって直したものが、直っているかを確かめてある。
- 記録に無くて確かめられない段（対話での `init`、agent の起動など）は「未確認」と書く。
- 調べるだけで、コード・文書・設定・`CHANGELOG.md` は変えない。書くのは本書の対応結果だけとする。見つけたものは、場所・起きること・重さ・直し方の案を表にし、実際に確かめたものと推測を分ける。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                          |
| --- | -------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 日英の公開文書を通しの記録とコードに照らし、直し方の案を表にした              |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | 完了条件が直しを禁じている。直すかは indie が決めるため、この項目では行わない |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 食い違い 17 件、PJR-AW40 の直りの確かめ、未確認の段を対応結果に書いた         |

## 5. 対応結果

README（日英）・Quick Start ガイド（日英）・環境の準備ガイド（日英）を頭から読み、`trial-ja.log`・`trial-en.log` のコマンドと表示に照らした。コード・文書・設定・`CHANGELOG.md` は変えていない。変えたのは本書だけである。

記録の範囲では、導入から起票・計画書・`exec run --dry-run`・`build` まで止まる所は無く、英語の設定の画面に日本語は出なかった。見つけた食い違いは 17 件で、進めなくなるものは無い。重さ「中」は 4 件（ニックネームが保存されない、統合ブランチの名前、案内の順番、英語の設定でも `docs/ja/` に置く）である。

### 5.1. 照らした材料と限界

- 文書は `cli` の作業ツリーのもので、`package.json` の版は 0.21.0 である。`v0.21.0` のタグとの差分は、executor の権限で Git を流せず確かめていない。
- 記録は README の手順と次の点で違う。このため、README の道そのもの（対話の `init` の後に `init --exec`）は記録で確かめられない。
  - `git init -b main` で始めている（README と Quick Start は `-b develop`）。
  - `npm init -y` が記録に無い。`package.json` の中身（`"main": "index.js"` など）から、流したと推測する。
  - `init` は一括の形（`init --yes --provider claude --exec --kata-locale <locale> --nickname taro --no-tmux`）だけである。
  - commit を 1 回もしていない。`register add` に `--commit` を付けていない。
- 「確かめ方」の列は、「記録」が通しの記録の表示で確かめたもの、「コード」が `cli` の今のコードや文書で確かめたもの、「推測」が再現していないものである。

### 5.2. 見つけた食い違い

| No  | 場所                                                                                                   | 起きること                                                                                                                                                                                                                                                                                             | 重さ | 直し方の案                                                                                                                                 | 確かめ方                             |
| --- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------ |
| 1   | `init --yes --nickname`、Quick Start の「ワークスペースの準備と導入」の一括の設定                      | `--nickname taro` を付けても、直後の `orchestrator brief` が `[missing-nickname]` を出す。`cli:src/init/init.ts` は、オーケストレーターだけを置く対話の経路でしか `user.nickname` を保存しない。読むのは brief だけで、ほかのコマンドは止まらない                                                      | 中   | 一括の経路でも、名簿に書いた名前を `.specdojo/specdojo.local.config.json` に保存する。直さないなら Quick Start に `config set-user` を書く | 記録（日英）とコード                 |
| 2   | `orchestrator brief` の段階 1、README の手順 1、Quick Start の「管理対象リポジトリと Git flow の設定」 | brief は `project/prj-0001/develop` を作るよう案内する。README と Quick Start は `git init -b develop` で始め、「プロジェクトの `develop` に commit」と書き、この名前を出さない。`init` は `integration_branch` を設定に書かない。起動したオーケストレーターに従うと、`develop` と別のブランチが増える | 中   | `init` が今のブランチを `integration_branch` に書く、または Quick Start にこのブランチの説明と作る手順を足す                               | 記録（日英）とコード                 |
| 3   | `init` の最後の「次の手順」                                                                            | 1 が起動、3 が commit の順である。README と Quick Start は commit してから起動する。commit が無いまま起動すると、No 2 の `git branch project/prj-0001/develop` は失敗するはずである                                                                                                                    | 中   | 「次の手順」の順を commit、起動にする                                                                                                      | 順は記録、失敗は推測（再現は未実施） |
| 4   | 英語の `init` の最後の文                                                                               | `When deliverables are ready, configure catalog_path …` と出る。日本語は「成果物を作る段になったら」で、英語は成果物ができた後と読める                                                                                                                                                                 | 低   | `When you start creating deliverables, …` にする（`cli:src/init/messages/en.ts` の `next.catalog`）                                        | 記録（英）                           |
| 5   | 英語の設定の置き場、英語の README の手順 6 と英語の Quick Start の全体                                 | `kata_locale` と `output_locale` が `en` でも、project は `docs/ja/projects/prj-0001` に作られる（`base_path` が固定）。英語の文書は理由を書かずに `docs/ja/` を示す。0.21.0 は `docs/en/projects/` を扱えるが、`init` では選べない                                                                    | 中   | 英語の README と Quick Start に、置き場が `docs/ja/` である理由と変え方を 1 文足す。または `init` で選べるようにする                       | 記録（英）とコード                   |
| 6   | 英語の `kata list --kind rulebook`、英語の README の「What you can do」                                | 121 件のうち 21 件が `ja (fallback)` で、日本語の型が並ぶ。README と Quick Start は、英語版の無い型があることを書いていない                                                                                                                                                                            | 低   | 英語の README か型のガイドに、英訳の無い型は日本語版を使うと 1 文足す                                                                      | 記録（英）と `release-facts.md`      |
| 7   | `exec plan` の後の `exec validate`                                                                     | 計画書だけの run に `evidence.json` と `result.md` が無いという `WARN` が 2 行出る。schedule と `exec/events` が無いという警告も 2 行出る。PJR-AW40 で気づいたまま残っている。README と Quick Start は `exec plan` だけを流す手順を書いていない                                                        | 低   | 計画書だけの run を警告から外す。登録簿だけの project では schedule の警告を出さない                                                       | 記録（日英）                         |
| 8   | 英語の Quick Start の「Creating the strategy」                                                         | 止まるときの文として `some deliverables have no main owner role that can be determined` を引くが、実際の英語の文は `cannot determine the owner role of these deliverables: …` である。画面の文で検索しても当たらない                                                                                   | 低   | 引用を実際の文に合わせる                                                                                                                   | コード（記録に無い段）               |
| 9   | 日本語の Quick Start のリンクの表示名                                                                  | 「常時稼働ホストでの開発ガイド」は実際の題「常時稼働ホスト運用ガイド」と違う。「ジョブシーケンスガイド」は実際の題「順次実行 Job の例」と違う（同じ文書の routine の章は正しい）                                                                                                                       | 低   | 表示名を題に合わせる                                                                                                                       | コード（文書）                       |
| 10  | Quick Start の「得られる結果と確認先」（導入）                                                         | 「`orch:<provider>` スクリプト」と書くが、claude で足されるのは `orch:opus` と `orch:sonnet` で、provider の名前ではない                                                                                                                                                                               | 低   | 「`orch:opus` などの起動スクリプト」と書く                                                                                                 | 記録（日英）                         |
| 11  | Quick Start の導入のコマンドのコメント、README の手順 2                                                | コメントは「exec 用設定を追加・commit する」と言うが、ブロックに `init --exec` が無い。README は起動の前に `init --exec` を流し、Quick Start は起動後の会話で流す。どちらが先かが分からない                                                                                                            | 低   | Quick Start のブロックに `init --exec` と commit を足すか、コメントを「exec の設定は後の会話で足す」に直す                                 | コード（文書）                       |
| 12  | Quick Start の初期のディレクトリ構成                                                                   | 図に `events/` があるが、`init` の作成の一覧には無い。最初の `register add` で作られる                                                                                                                                                                                                                 | 低   | 図から外すか、起票の後にできると注を付ける                                                                                                 | 記録（日英）                         |
| 13  | `init` の「次の手順」の 2 と `exec run --dry-run`                                                      | 案内は `--executor-by claude-executor` で、dry-run の表示は `sonnet-executor` である。`claude-executor` は別名で動きは正しいが、Quick Start に別名の説明が無い                                                                                                                                         | 低   | dry-run の表示か Quick Start に、別名と実際の agent の対応を 1 行足す                                                                      | 記録（日英）とコード                 |
| 14  | `doctor` の表示、Quick Start の「段階 0」                                                              | 環境の準備ガイドは `[NG]` と `[!!]` だけを説明し、1 行目の `[--]` の意味が無い。Quick Start は「`orchestrator brief` の段階 0」を説明なしに使う                                                                                                                                                        | 低   | 環境の準備ガイドに `[--]` は参考の行と足す。Quick Start は「project がまだ無い状態」と言い換える                                           | 記録（日英）とコード（文書）         |
| 15  | 日本語の設定の画面                                                                                     | 日本語になるのは `init` だけで、`doctor`・`orchestrator brief`・`register add`・`exec plan`・`exec status`・`exec validate`・`build`・`--help` は英語である。`register close` の止まる文は、英語の中に「作業内容」「メモ」が混じる                                                                     | 低   | 方針を決める。英語のままにするなら、README か Quick Start に `init` のほかは英語と書く                                                     | 記録（日）                           |
| 16  | `init`・`register add`・`exec plan`・`build` の表示                                                    | `init` の作成の一覧は相対パスだが、`.gitignore` と `.gitattributes` だけ絶対パスである。ほかのコマンドは絶対パスで、Quick Start の書き方（相対パス）と照らしにくい                                                                                                                                     | 低   | リポジトリからの相対パスにそろえる                                                                                                         | 記録（日英）                         |
| 17  | `init --yes` の「既定値を使います」                                                                    | `project`・`name`・`display-name` は項目の名前だけで、使った値（`prj-0001` など）が出ない                                                                                                                                                                                                              | 低   | `project=prj-0001` のように値を出す                                                                                                        | 記録（日英）                         |

英語の設定で日本語が出る所は、No 5（パスの `docs/ja/`）と No 6（型の fallback）の 2 つである。`trial-en.log` のコマンドの表示と、作られた個票の本文には日本語が無かった。

### 5.3. 記録と文書が合っていた所

- `npx specdojo --version` は 0.21.0 である。
- `doctor` は `init` の前に流せて、最後の行は環境の準備ガイド（日英）の `All required prerequisites are in place.` と同じである。
- `init --exec` で `.specdojo/agent-members.yaml` と `.specdojo/exec-defaults.yaml` ができ、`package.json` に起動スクリプトが足される。`.gitattributes` の中身も Quick Start の説明と同じである。
- `init` の最後の案内は、日本語では日本語版、英語では英語版の Quick Start の URL を示す。
- 個票は `docs/ja/projects/prj-0001/controls/project-register/` にでき、章の題は設定の言語になる。
- `register close` は、作業内容の表に `_TODO_` が残ると止まり、その行を示す。README の手順 7 と Quick Start の説明のとおりである。

### 5.4. PJR-AW40 で直したものの確かめ

[[prj-0001:pjr-aw40-i18n-english-walkthrough|PJR-AW40]] の対応結果に挙がるものを、0.21.0 の記録で確かめた。

| PJR-AW40 で直したもの                                      | 0.21.0 での結果                                                                                                                |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| 英語の設定の画面に日本語が出ない                           | 直っている。`trial-en.log` のコマンドの表示に日本語は 0 行                                                                     |
| `init` の最後の案内が英語版の Quick Start を示す           | 直っている                                                                                                                     |
| 英語の個票の雛形                                           | 直っている。章の題と `_TODO_` の文が英語                                                                                       |
| `register close` が `_TODO_` で止まることを手順に書く      | 直っている。README と Quick Start（日英）にあり、記録の止まり方と合う                                                          |
| `kata list` が設定の言語の版を並べる                       | rulebook は直っている（英語 100 件、無いものは fallback）。exec の雛形は記録に無く未確認                                       |
| 英語の Quick Start を日本語版に合わせる                    | 直っている。見出しとコードブロックの数が日本語版と同じ（146）で、通読でも手順の差は無く、`translated_from` の日付は 2026-12-25 |
| 対話の `init` が最初に言語を聞く                           | 文書（日英）には書いてある。動きは未確認                                                                                       |
| `package.json` が無いときの起動の案内                      | 文書（日英）には書いてある。動きは未確認                                                                                       |
| 計画書の最後の「共通規約」                                 | 未確認。記録は計画書の本文を出していない。コードには英語の `Common conventions` がある                                         |
| 採点の指示・`catalog plan prompt`・schedule の段の説明     | 未確認。記録に無い                                                                                                             |
| カタログの置き場が無いときの ENOENT                        | 未確認。記録に無い                                                                                                             |
| `exec plan` だけの run の `WARN`（気づいたが直していない） | 残っている（No 7）                                                                                                             |
| `npm run lint:fm`・`lint:md` が利用者のリポジトリに無い    | 残っている。`init` は「script がありません」と示し、親の検証から省く                                                           |

### 5.5. 未確認の段

記録に無く、executor の権限でも流せないため、次は確かめていない。

- 対話の `init`（3 つの質問、言語の既定、provider の既定が `codex` であること）と、続く `init --exec --provider claude --project prj-0001`。
- `npm run orch:opus` の起動と、オーケストレーターとの会話のすべて。
- `register add --commit`、`repos` の接続、agent を起動する `exec run --worktree`、`review` への遷移、`register close` の成功。
- Quick Start の issue・decision の起票、VS Code のワークスペースの生成、epic から schedule まで、routine。
- 環境の準備ガイドの OS ごとの導入の手順、`doctor --tmux`、`doctor --devcontainer`、`[NG]` のときのガイドの URL の案内（0.21.0 の変更）。
- 配った agent と skill の本文の言語、`npx @specdojo/update`。

### 5.6. オーケストレーターへの申し送り

1. No 3 を再現する。空のリポジトリで `git init -b develop`、`npm init -y`、`npm install --save-dev specdojo`、`npx specdojo init --yes --provider claude --exec` の後、commit せずに `git branch project/prj-0001/develop` を流す。期待する結果は、commit が無いためブランチを作れずに失敗することである。再現は未実施。
2. No 2 を README の道で確かめる。README の手順 1〜2 の後に `npx specdojo orchestrator brief` を流す。期待する結果は、`develop` があっても段階 1 のまま `project/prj-0001/develop` を作るよう案内することである。再現は未実施。
3. `cli` の作業ツリーが `v0.21.0` と同じ内容かを、`git diff --stat v0.21.0 HEAD` で確かめる。
4. 直すかを indie が決める。重さ「中」の No 1・2・3・5 は、初めての利用者が最初の 10 分で当たる。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-nghm-release-0-21-0]]
