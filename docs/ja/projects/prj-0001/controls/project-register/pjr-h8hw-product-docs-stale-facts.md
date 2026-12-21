---
specdojo:
  id: prj-0001:pjr-h8hw-product-docs-stale-facts
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-21T21:04:12Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T22:57:07Z"
  conclusion: 2 回目で、git の連携仕様の出力の上限と再試行を起動の経路ごとに分け、文書サイトの運用手順に手動公開・戻し方・停止・公開後の確かめを足した。CDFD の全体概要の保管先も改めた。
---

# PJR-H8HW 実装と食い違っている製品の文書 9 件を直す

## 1. 概要

git の push・fetch、公開済みのサイト、データの置き場など、実装や設定と合わない記述を直す

## 2. 入力

- PJR-32DA と PJR-PJHR が、範囲の外で見つけた食い違いの申し送り
- オーケストレーターが、統合の確認と push で見つけた事実から起票した（2026-12-22）

## 3. 完了条件

対象は次のファイルだけとする。

- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml`
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-github-cli.yaml`
- `cli:docs/ja/product/030-architecture/010-c4/cnd-specdojo.md`
- `cli:docs/ja/product/030-architecture/020-infrastructure/ifd-specdojo.md`
- `cli:docs/ja/product/090-operations/opr-docs-site-publishing.md`
- `cli:docs/ja/product/040-system-design/sysd-opencode-agent-settings.md`
- `cli:docs/ja/product/010-business-specs/020-data-model/sld-specdojo.md`
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-job-run.yaml`
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-task-execution.md`

直すこと（それぞれ、実装と設定を読んで確かめてから直す。申し送りの記述が当たらなければ、直さず理由を書く）:

- git と GitHub の連携仕様: 「SpecDojo は push・fetch を呼ばない」とするが、`cli:src/register/branch-push.ts`・`cli:src/routine/sync.ts`・`cli:src/git/guarded-push.ts` は呼ぶ。呼ぶ操作・相手・条件を書く。
- コンテナ図とインフラ図: 作成済みの `ifx-cmd-git-cli` を未作成と書いている。
- インフラ図と文書サイトの公開手順: projects.specdojo.org の公開前の記述が残る。
- OpenCode の設定の文書: モデルの表に、`project:opencode.json` にある Gemma 4 26B と oMLX のモデルが無い。
- データストア一覧: job run の置き場が旧配置で、足し終えたデータストアを追加の候補として扱っている。
- 業務データ辞書（job run）: 識別子の例が旧形式である。
- 状態遷移（タスク実行）: 作成済みの `bdd-exec-state`・`bdd-exec-event` を未作成と書いている。
- 直した点ごとに、確かめた実装や設定の場所を対応結果に表で書く。人の判断が要る点は決めず、残課題に書く。
- 範囲の外の文書は変えない。`status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。一時ファイルを残さない。
- 整形・lint・関係する単体テストを流す。全件のテストと `docs:build` は親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

2 回目（2026-12-22、採点 run-id `deliv-r4-1222` の重い指摘。外部 I/F の索引との食い違い F001・F009 は PJR-TFJE で解消済み）:

- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml`: 出力の上限（256 MiB）と超過時の扱いを、出力を受け取る共通の起動にだけ当て、stdio を引き継ぐ経路（`guarded-push` の push、`specdojo git`、attach の fetch など）とは分けて書く。再試行（`index.lock`・所有権）も、共通の起動と個別の起動とで区別して書く。`cli:src/git/` の実装で確かめる。
- `cli:docs/ja/product/090-operations/opr-docs-site-publishing.md`: 手動公開の手順に、許された ref（`v*` のタグ・`site/next`）を `--ref` で指定する例と、workflow が組み立てる stable・next の ref の違いを書く。不具合のある stable・next を直前の正常な版へ戻す手順と確かめ方、公開を止めた後に再配備を抑える操作、公開してはいけないページが無いことの確かめ方を足し、障害の優先度の分け方を第 4 章とそろえる。workflow の実物で確かめる。
- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-overview.md`: 実行計画・実行記録の保管先に残る `execution/exec/plans/`・`results/`・`evidence/` を、今の `execution/runs/` の下の置き場に直す（PJR-TFJE の申し送り）。
- 2 回目で変えるのは、この 3 つのファイルだけとする。

## 4. 作業内容

| No  | 作業                                                       | 担当 | 状態 | メモ                                             |
| --- | ---------------------------------------------------------- | ---- | ---- | ------------------------------------------------ |
| 1   | 申し送りを実装・設定と突き合わせる                         | ARC  | done | 根拠は対応結果の表                               |
| 2   | 対象の 9 件を直す                                          | ARC  | done | `status` は変えていない                          |
| 3   | 整形・lint・schema の検査・関係するテストを流す            | ARC  | done | 全件のテストと `docs:build` は親の検証で確かめる |
| 4   | 2 回目の 3 件（重い指摘と `cdfd-overview` の置き場）を直す | ARC  | done | 根拠は対応結果の「2 回目に直した点と根拠」       |

## 5. 対応結果

対象の 9 件を、実装と設定に合わせて直した。

### 5.1. 直した点と根拠

| 文書                           | 直した点                                                                                                                                                                                | 確かめた場所                                                                                                                                                                                                                                                             |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ifx-cmd-git-cli`              | 専用ブランチの同期、routine の実行機会と報告、取り込み、attach の監視、guarded-push の 5 つについて、操作・相手・条件・失敗後に残るものを書いた。認証・ログ・ネットワーク要否も合わせた | `cli:src/shared/register-branch.ts`、`cli:src/shared/register-merge.ts`、`cli:src/register/branch-push.ts`、`cli:src/register/branch-refresh.ts`、`cli:src/routine/sync.ts`、`cli:src/git/guarded-push.ts`、`cli:src/orchestrator/attach-fetch.ts`、`cli:src/git/git.ts` |
| `ifx-cmd-github-cli`           | リモートとの転送は git が受け持ち、gh は読み取りに使うと書いた。git 側の契約は `ifx-cmd-git-cli` を正とした                                                                             | 上と同じ。`cli:src` に gh を起動する実装が無いこと、`project:.specdojo/claude/settings.orchestrator.json`                                                                                                                                                                |
| `cnd-specdojo`                 | `ifx-cmd-git-cli`・`ifx-cmd-github-cli` を wikilink にし、`REL-10` を仮定から実装済みの経路に改めた。認証の留保は残した                                                                 | 両文書の実体、上の git の実装                                                                                                                                                                                                                                            |
| `ifd-specdojo`                 | `PATH-03`・`PATH-04`・`PATH-07` を同様に改め、2 つのサイトを公開済みにした                                                                                                              | 同上、`project:.github/workflows/publish-project-docs.yml`、PJR-56GF の対応結果                                                                                                                                                                                          |
| `opr-docs-site-publishing`     | 公開前の断りと案 B の記述を外し、公開済みの状態と、公開版の docs-site の版を上げる手順に改めた                                                                                          | `project:.github/workflows/publish-project-docs.yml`、`project:package.json`、PJR-56GF・PJR-KCVA・PJR-2TQS の対応結果                                                                                                                                                    |
| `sysd-opencode-agent-settings` | モデルの表に provider と配布の有無を足し、`opencode.json` の 7 つのモデルをすべて載せた。現状差分も合わせた                                                                             | `project:opencode.json`、`project:.specdojo/agent-members.yaml`、`cli:templates/opencode/opencode.json`、`cli:templates/init-agent-members.yaml`                                                                                                                         |
| `sld-specdojo`                 | job run の置き場を `execution/runs/job/` に改め、Git で共有しない領域として分けた。端末側の処理不要の記録と旧配置の扱いを足し、「追加候補」を CDSD の正式な管理単位の名前に替えた       | `cli:src/shared/run-records.ts`、`cli:src/job/run-state.ts`、`cli:src/job/noop.ts`、`cli:src/job/checkpoint-seed.ts`、`cli:src/shared/specdojo-gitignore.ts`、`cdsd-planning`・`cdsd-execution`・`cdsd-sharing`                                                          |
| `bdd-job-run`                  | 識別子を新形式に改め、旧形式の `JBR-` の記録を続きに使うことを書いた                                                                                                                    | `cli:src/shared/run-records.ts`（`jobRunId`）、`cli:src/job/job.ts`（`runIdFor`）                                                                                                                                                                                        |
| `stsd-task-execution`          | 辞書が未作成という未決事項を外し、照合して食い違いがないことを書いた                                                                                                                    | `bdd-exec-state`、`bdd-exec-event`、`cli:src/exec/types.ts`、`cli:src/exec/events.ts`                                                                                                                                                                                    |

申し送りのうち、「モデルの表に Gemma 4 26B が無い」は一部だけ当たった。`gemma4:26b-mlx-work-64k` は直す前から表にあり、無かったのは `gemma4:26b-mlx-work-128k`・`gemma4:e4b-mlx` と oMLX の 2 つである。

### 5.2. 2 回目に直した点と根拠

| 文書                                            | 直した点                                                                                                                                                                                                                                                                                | 確かめた場所                                                                                                                                                                                                                                                    |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ifx-cmd-git-cli`                               | 起動を「共通の起動」と「個別の起動」に分けた。出力の上限 256 MiB と、`index.lock`・所有権の再試行は共通の起動だけに当てた。`guarded-push` の照合（既定の 1 MiB）、`guarded-push` の push と `specdojo git`（端末へ引き継ぐ）、attach の fetch（上限なし）の扱いと、失敗後の処置を書いた | `cli:src/shared/git.ts`（`gitResult`・`gitResultAsync`・`gitTransientRetryPolicy`）、`cli:src/git/guarded-push.ts`（`git`・`runGuardedPush`）、`cli:src/git/git.ts`（`runGitChild`・`runSerializedGit`）、`cli:src/orchestrator/attach-fetch.ts`（`GitRunner`） |
| `opr-docs-site-publishing` の手動公開           | `--ref` を付ける例と、`--ref` が決めるもの・workflow が組み立てる ref の違いを書いた                                                                                                                                                                                                    | `cli:.github/workflows/deploy.yml`（`Resolve the refs to publish`）、`project:.github/workflows/publish-project-docs.yml`、`tsd-docs-site-hosting` の採用設定、`gh workflow run` の公式の説明                                                                   |
| `opr-docs-site-publishing` の戻し方             | 流し直しでは戻らないことと、stable・`/next/`・projects.specdojo.org を戻す手順、戻ったことの確かめを書いた                                                                                                                                                                              | 上の 2 つの workflow、`cli:.github/workflows/publish-specdojo.yml`（同じ `v*` のタグで npm に公開する）、`cli:src/git/guarded-push.ts`（fast-forward だけ）                                                                                                     |
| `opr-docs-site-publishing` の公開を止める       | workflow の無効化、実行中と待ちの実行の取り消し、停止の確かめ、再開を足した                                                                                                                                                                                                             | 上の 2 つの workflow のきっかけと `concurrency`、GitHub の「Unpublish」と workflow の無効化の説明、`gh run list` の `--all` の説明                                                                                                                              |
| `opr-docs-site-publishing` の公開した後の確かめ | 成果物の中身で、実行記録・範囲外の文書・認証情報の形・private のリポジトリへのリンクが無いことを確かめる手順を足した                                                                                                                                                                    | `cli:packages/docs-site/.vitepress/exec-record-paths.ts`、`ifd-specdojo` の公開の対象外、`actions/upload-pages-artifact` v5 の既定（名前 `github-pages`、保管 1 日）                                                                                            |
| `opr-docs-site-publishing` の優先度             | サイトが全く開けないときも P1 とし、第 4 章とそろえた                                                                                                                                                                                                                                   | 同じ文書の「障害対応手順」                                                                                                                                                                                                                                      |
| `cdfd-overview`                                 | plan・result・evidence・agent 実行ログの保管先を `execution/runs/` の下に改めた。`exec/events/`・`exec/trials/` は今の置き場なので残した                                                                                                                                                | `cli:src/shared/run-records.ts`、`cli:src/exec/event-paths.ts`、`cli:src/exec/trial-layout.ts`、`sld-specdojo`                                                                                                                                                  |

公開手順に足したコマンドは、workflow の起動・停止や成果物の取得を伴うため、実物では流していない。

### 5.3. CHANGELOG に書く事項

- 製品の文書 9 件を実装に合わせた。git によるリモートとの同期（専用ブランチ・guarded-push など）の契約、job run の置き場と識別子、projects.specdojo.org の公開後の運用手順、OpenCode のモデルの一覧を改めた。
- 文書サイトの運用手順に、手動公開の `--ref`、前の版への戻し方、再配備を抑える停止の手順、公開してはいけないページの確かめを足した。git の連携仕様の出力の上限と再試行を、起動の経路ごとに分けた。

### 5.4. 残課題

人の判断が要る点:

- stable の戻し方を「公開済みのタグは消さず、打ち消したパッチ版を出す」とした。npm にも公開されるため、この方針でよいかを利用者が確かめる。
- 公開を止める手順と、成果物による公開後の確かめを、実物で 1 回流して確かめる（次の公開のとき。停止は利用者が時期を決める）。
- `github-pages` の environment が許す ref について、運用メモは `main` も挙げ、`tsd-docs-site-hosting` は `v*` と `site/next` だけを挙げる。実際の設定を確かめてそろえる。
- リモートの認証方式・権限範囲の標準、gh の書き込みを SpecDojo が担うか、git の実行時間の上限と並列数は未決のまま残した（PJR-CJMN）。
- `opr-docs-site-publishing` はオーケストレーターが `gh workflow run` を流すとするが、`project:.specdojo/claude/settings.orchestrator.json` は拒む。担い手を利用者にするか、許可を足すかを決める。
- `cnd-specdojo` に、公開範囲・到達先が未確定という記述（PJR-PST5 の留保）が残る。公開済みの今の扱いを決める。
- 品質評価結果と実践の型を CDSD の管理単位に加えるか、`sld-specdojo` に `execution/` のほかの手元だけの記録（`watch/` など）の行を足すかを決める。
- `stsd-task-execution` の担当アクターの権限規則の業務上の確定（PJR-TN43）。

範囲の外で古い記述:

- `cdsd-execution`: `sld-specdojo` の追加候補の扱いを申し送っているが、本項目で解消した。
- `cli:package.json` の `validate:schema:job-run`: 旧配置の `execution/jobs/runs/*.json` だけを検査する。

## 6. 関連ドキュメント

- 直した文書: [[ifx-cmd-git-cli]]、[[ifx-cmd-github-cli]]、[[cnd-specdojo]]、[[ifd-specdojo]]、[[opr-docs-site-publishing]]、[[sysd-opencode-agent-settings]]、[[sld-specdojo]]、[[bdd-job-run]]、[[stsd-task-execution]]、[[cdfd-overview]]（2 回目）
- 申し送りの元: [[prj-0001:pjr-32da-fix-needs-work-business-specs]]、[[prj-0001:pjr-pjhr-fix-needs-work-architecture-docs]]
- 公開の根拠: [[prj-0001:pjr-56gf-project-docs-site]]、[[prj-0001:pjr-kcva-project-docs-site-published-docs-site]]
- 残課題の追跡先: [[prj-0001:pjr-cjmn-ifx-cmd-git-github]]、[[prj-0001:pjr-pst5-docs-site-auth-and-delivery]]、[[prj-0001:pjr-tn43-user-decisions-pending]]
