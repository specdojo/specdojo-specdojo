---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-gqzv-20261217t043956z-a97d87fb
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-GQZV
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/remote-host-development-guide.md
---

# Review Plan: T-DOC-GRADE-1216-GQZV

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: 常時稼働ホスト運用ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 動き続けるホストで実行する構成と手順を示す
- `path`: `cli:docs/ja/specdojo/guides/remote-host-development-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-GQZV/20261217T043956Z-a97d87fb/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/remote-host-development-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.remote-host-development-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 3 回試して失敗した（最後の run id: `review-prj-0001-T-DOC-GRADE-1216-GQZV-95fcf19a86-20261217T043945Z-a3`; cli:docs/ja/specdojo/guides/remote-host-development-guide.md: exit 75: grade run remaining: ../specdojo-cli/docs/ja/specdojo/guides/remote-host-development-guide.md）。runner はこの review タスクを完了にせず blocked にする
- 鮮度: 最新でない（評価対象の `content_hash` が評価結果の `content_hash` と一致しない）。以下は変更前の内容に対する評価結果であり、現在の内容の評価ではない
- `verdict`: `needs-work`
- `score`: 80
- `graded_at`: 2026-12-17T01:44:17.271Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 5 / minor 11 / note 1

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 2 | 50 |
| `vp-arc-cross-document-consistency` | 3 | 75 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 3 | 75 |
| `vp-arc-technical-constraints` | 3 | 75 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 4 | 100 |
| `vp-ba-stakeholder-clarity` | 3 | 75 |
| `vp-dev-change-impact` | 4 | 100 |
| `vp-dev-implementation-readiness` | 2 | 50 |
| `vp-dev-testability` | 3 | 75 |
| `vp-ops-agent-boundary` | 4 | 100 |
| `vp-ops-operability` | 2 | 50 |
| `vp-ops-release-readiness` | 4 | 100 |
| `vp-pm-control-reporting` | 4 | 100 |
| `vp-pm-dependency-risk` | 4 | 100 |
| `vp-pm-plan-feasibility` | 4 | 100 |
| `vp-po-decision-readiness` | 4 | 100 |
| `vp-po-publication-accountability` | 4 | 100 |
| `vp-po-purpose-alignment` | 4 | 100 |
| `vp-qe-config-validity` | 4 | 100 |
| `vp-qe-done-criteria` | 2 | 50 |
| `vp-qe-omissions-consistency` | 2 | 50 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 3 | 75 |
| `vp-ux-readability` | 3 | 75 |
| `vp-ux-user-flow` | 3 | 75 |

finding:

- `F001` [minor/`vp-ba-stakeholder-clarity`; line=102]: この節は SpecDojo 本体の開発者向けと明記されているが、冒頭の「対象読者」は routine・exec run を継続したい開発者だけを挙げており、誰のための文書かが途中で変わる。対象読者に加えるか、本体開発者向けの文書へ移す必要がある。
- `F002` [minor/`vp-arc-cross-document-consistency`; line=185]: cron の例は実行ユーザー欄のない行で `npx` を直接呼び、`/var/log/specdojo-routine.log` へ出力する。一方、specdojo:routine-operation-guide の「devcontainerでのcron設定」は `/etc/cron.d` 形式でユーザー `node` を指定し、`/usr/local/bin/node` の絶対パスとワークスペース内の `logs/` を使う。登録先と前提の違いが説明されておらず、どちらに従うか判断できない。
- `F003` [minor/`vp-arc-cross-document-consistency`; line=30]: 参照先 specdojo:register-operation-guide の H1 は「登録簿運用ガイド」だが、本文は表示名を「register運用ガイド」としており、文書名が一致しない。
- `F004` [minor/`vp-arc-technical-constraints`; line=52]: 例で `—provider claude,codex` を勧めているが、codex を含めると `runArgs` に `—security-opt=seccomp=unconfined` が入りコンテナ全体の隔離が弱まることに触れていない（src/devcontainer/scaffold.ts と command-reference の devcontainer 章に記載）。外部から到達できるホストで使う構成なので、制約として一言示し正本へ参照させる必要がある。
- `F005` [major/`vp-arc-conciseness`; line=58]: preset 表（58〜62行）、拡張と整形設定の列挙（64行）、親ディレクトリの mount（68行）、親名の制約（77行）、Emacs 設定の配置（85行）、本体スクリプトの動作（94行）は、command-reference の devcontainer 章とほぼ同じ説明の再掲である。この構成で選ぶべき preset と注意点だけを残し、仕様は参照に置き換えても判断情報は失われない。
- `F006` [minor/`vp-arc-conciseness`; line=208]: 稼働中・停止中のコンテナへの接続にホスト側の Node.js が不要で、未作成時だけ `devcontainer up` を動かす説明が92行・94行・208行の3か所にある。`SPECDOJO_NODE_BIN` と mise の shims の説明も94行と239行で重複しており、1か所にまとめられる。
- `F007` [minor/`vp-arc-single-responsibility`; line=100]: 「生成した Dev Container をホストで実地確認する」は `tools/e2e/` を持つ本体リポジトリだけの検証手順で、読者も利用時点も常時稼働ホストの運用と異なる。境界候補はこの節全体で、本体の開発者向け文書へ移しても独立して成立する。本書には影響する参照がほぼなく、移動先への案内だけで足りる。
- `F008` [major/`vp-dev-implementation-readiness`; line=185]: cron の例には登録先（利用者の crontab か `/etc/cron.d` か）、実行ユーザー、PATH の前提がない。本書が生成するコンテナの一般利用者 `node` で登録すると、通常は `/var/log` に書けずリダイレクトの失敗で `routine run` が起動しない。cron の既定 PATH に `/usr/local/bin` がなければ `npx` も見つからない。登録手順、絶対パス、書き込めるログの置き場を示す必要がある。
- `F009` [minor/`vp-dev-testability`; line=182]: 定期実行の章に、cron プロセスの稼働、登録内容、`routine run —due —dry-run` の結果を確かめる手順がなく、設定後に動いているかを判定できない。routine運用ガイドの確認コマンドへ、確認の手順として明示的に案内する必要がある。
- `F010` [major/`vp-qe-done-criteria`; line=129]: 完了条件のうち、正本・実装との一致（構成図の tmux の位置）、本文と参照先だけで作業を終えられること（cron の設定）、同じ説明を2か所に持たないこと（devcontainer の仕様の再掲）が満たされていない。手順を番号付きリストで示す記述標準にも沿っていない。
- `F011` [major/`vp-qe-omissions-consistency`; line=129]: 構成図は tmux をホスト側に置いて devcontainer を包むが、89〜94行の配布スクリプトはコンテナ内の tmux へ入り（templates/devcontainer/remote-host/devcontainer-tmux.sh の `docker exec ... tmux new-session`）、176行の「コンテナの再起動・再作成で消える」もコンテナ内の tmux を前提とする。137行以降のコマンドをホストとコンテナのどちらで打つかも書かれておらず、読者が二重の tmux やホスト側での実行に陥る。推奨する配置を1つに決め、図・コマンド・表をそろえる必要がある。
- `F012` [minor/`vp-qe-omissions-consistency`; line=162]: `exec run —worktree` の再開方法が登録簿の項目用の `—register ＜id＞ —resume` だけで、schedule のタスクを再開する `exec resume —task ＜task-id＞` がない。exec運用ガイドは両者を別のコマンドとして分けており、schedule を流す読者は表から再開方法を得られない。
- `F013` [minor/`vp-ux-readability`; line=66]: 1つの段落に、上書きの扱い、認証情報の保存、GitHub ログイン、agent の `gh` 権限、Codex の例外、追加オプション、tmux の置き場の選択が続く。構成を左右する「ホスト側の tmux なら minimal も選べる」が末尾に埋もれるため、論点ごとに箇条書きか小見出しへ分ける必要がある。
- `F014` [minor/`vp-ux-user-flow`; line=89]: 初回接続に要る「scaffold、host-script の書き出し、ラッパーのコピーと実行権限、SSH 設定の追加、接続」が、生成物の説明の箇条書きに分散している。「切断と再接続」の章には配布エイリアスで接続する手順がなく、別の `tmux new-session` だけが示される。最初から接続までを番号付きの手順にまとめる必要がある。
- `F015` [minor/`vp-ux-language-consistency`; line=208]: 「新方式では」と書かれているが、旧方式が何かは本文のどこにも説明がなく、初見の読者には比較対象が分からない。現在の動作だけを書けば足りる。
- `F016` [note/`vp-ux-language-consistency`; line=66]: 同じ段落の中で「名前付きボリューム」と「名前付き volume」が混在しているため、どちらかに統一するとよい。
- `F017` [major/`vp-ops-operability`; line=182]: コンテナ停止時に定期実行も止まるとは書かれているが、再起動後に cron を戻す方法がない。scaffold の cron は `postAttachCommand` の `sudo service cron start` で始まるため、94行の本体スクリプトが `docker start` で起こした場合は実行されず、tmux に入れても routine が止まったままになる。再起動後の cron の起動と稼働確認、再作成時の crontab の再登録を示す必要がある。

## 4. 完了条件

成果物カタログの `done_criteria` を、このタスクの完了条件として照合する。観点ごとに成果物を評価し直すための表ではない。

<!-- markdownlint-disable MD055 MD056 -->

<!-- prettier-ignore-start -->
| ID | ロール | `viewpoint_id` | 完了条件 |
| --- | --- | --- | --- |
| DC-001 | QE | vp-qe-kata-conformance | 種類ごとの記述標準が定める構成・責務・書き方に沿っていること |
| DC-002 | QE | vp-qe-omissions-consistency | 記述が今の実装・schema・ほかの正本と食い違わないこと |
| DC-003 | BA | vp-ux-readability | 読み手が、目的の作業や判断を本文と参照先だけで終えられること |
| DC-004 | ARC | vp-arc-conciseness | 同じ説明を 2 か所に持たず、正本への参照にしていること |
<!-- prettier-ignore-end -->

<!-- markdownlint-enable MD055 MD056 -->

## 5. 進め方

fully-guided のタスクは、宣言された文書だけを参照し、rulebook / recipe / sample に沿って既存成果物を磨き込むことを求めた。下書きや調査による新しい値の選定は draft の役割である。磨き込みでは template を読み込まない。rulebook の必須要素・禁止事項、recipe の問い、sample の形式との整合は grade が評価済みである。review はこれらを照合し直さず、評価結果の finding として扱う。

参照ファイル（rulebook frontmatter から解決。`_MISSING_` の項目は未宣言・未整備）:

- rulebook: `_MISSING_`
- recipe: `_MISSING_`
- sample: `_MISSING_`
- 併せて適用する rulebook（記法など）: _MISSING_

1. フェーズ説明と完了条件が求めた磨き込みが、対象成果物に行われたかを確認する。
2. 型の欠落（`_MISSING_`）や内容の薄さがある場合は、実行記録にその扱いが残っているかを確認する。型そのものの整備が必要な場合は、改善指示に残す。
3. finding が残っている場合は、このタスクの完了を妨げるかを判断する。rulebook の必須要素の欠落や禁止事項への抵触など、完了条件に直結する finding は完了を妨げる。

確認に用いてよい文書は、宣言された文書だけに限る。具体的には、評価結果、対象成果物、本セクションの参照ファイル、`depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief`、実行記録である。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書や外部の情報を独自に探索・参照しない。

本タスクの実行に必要な fully-guided の確認方針は、このセクションで完結する。approach 全体の定義（他 approach との対比や edit への適用）を確認したい場合のみ、参考として [[specdojo:ryu-guide]] を参照する。

## 6. 完了手順

1. 共通規約の `review の判断手順` に従い、評価結果の鮮度を確認してから完了可否を判断する。
2. result の各セクションを埋める。`評価結果の確認` には鮮度確認のコマンドと出力、grade の `verdict` / `score` / finding 件数を書く。`判断根拠` には照合した内容を、`未充足事項・改善指示` には未充足事項と改善指示を書く。`approach に応じた確認` には前章で確認した内容を、`decision` には `verdict` を書く。review result の記入はタスク完了に必須であり、未記入のまま終了しない（詳細は共通規約を参照）。
3. 文書の参照は `[[id]]` 形式（Obsidian wikilink）で記載する。行番号アンカー（`#L12-L18` など）や絶対パスは使わない。位置の補足が必要な場合は本文で述べる。
4. verdict が `complete` 以外でも、review result を記録できた場合は正常終了する（終了コード 0）。

## 7. 異常終了の条件

- 対象ファイル不明・依存未解決・result 更新不能など、review 自体を完了できない場合は異常終了する（終了コード 1）。評価結果が最新でない・評価不能であることは異常終了の理由にせず、verdict として記録する。
- 標準エラー出力に理由を出力する（例: `review-blocked: <reason>; ref=<path>`）。
- agent 自身は claim / complete / reopen / block を記録せず、終了コードと標準エラー出力で runner に結果を返す。

`共通規約 sha256:bfde9fdb1289f54e49e87764711c0be0c84107e870377e813fe04e958a21553f` `docs/ja/projects/prj-0001/execution/conventions/bfde9fdb1289f54e49e87764711c0be0c84107e870377e813fe04e958a21553f.txt`
