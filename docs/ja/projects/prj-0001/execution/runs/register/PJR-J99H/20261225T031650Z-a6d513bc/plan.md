---
specdojo:
  id: prj-0001:xep-pjr-j99h-20261225t031650z-a6d513bc
  type: exec-plan
  rulebook: none
  task_id: PJR-J99H
  name: "ガイドとリファレンスの、実装と合わない説明を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-J99H ガイドとリファレンスの、実装と合わない説明を直す

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-J99H「ガイドとリファレンスの、実装と合わない説明を直す」に対応する。

前回の指摘を見せない採点で、8 文書に出た 40 件の指摘を照らし、当たるものを直す

## 2. 対象項目

- `id`: PJR-J99H
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2027-01-05
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-j99h-regrade-fresh-guides.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-J99H/20261225T031650Z-a6d513bc/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者は不在の間も自律的に進めることを指示している。方針の判断が要らない直しは、オーケストレーターの判断で起票して進める。変更は `cli` の feature ブランチに入れる。
- 前回の指摘を見せない採点（run は `regrade-1225-nd`）で出た重い指摘。行の番号は採点した版のもの。
- `command-reference-setup.md`（89 点）
  - F002（118 行の近く）: `.markdownlint.yaml` の置き換えと既存設定の保持を、`config init` の節、Slidev の説明、lefthook の説明、移行手順の後の4か所で言い直しているため、1か所にまとめて他は参照にしてください。
  - F008（271 行の近く）: `doctor` の説明が一つの長い段落で、確認項目ごとの必須・警告・終了コードへの影響を読み取りにくいため、確認項目・判定・終了コードを列にした表と、警告の箇条書きに分けてください。
- `coordinator-orchestrator-guide.md`（82 点）
  - F003（25 行の近く）: `prj-0000` の配置を残作業としていますが、`.specdojo/specdojo.config.json` には `prj-0000` の `coordinator` と `prj-0001` の `coordinated_by` があり、`project/prj-0000/develop` の commit 125de9e46・ee7430a24（PJR-NMVA）で epic・sch-milestones・routine も置き終わっています。
  - F008（274 行の近く）: `orchestrator attach`（通知・版の更新・上限後の再開・PTY）は、統括を置かない project の利用者も使う独立した主題のため、別の guide に分けてください。分割時は `command-reference-orchestrator` の「register の変化の通知」への参照と `based_on` の更新が必要です。
  - F011（1 行の近く）: 残作業が現状と食い違い、移行手順に欠落があり、正本との重複も残るため、完了条件を満たしていません。
  - F012（224 行の近く）: 移行先の設定には `prj-0001` の別名だけでなく `prj-0002` の別名の宣言も必要で、無いと `manages` の `prj-0002` が解決できず `collect` が設定の誤りで止まるため、手順に足してください。
- `exec-config-guide.md`（76 点）
  - F001（662 行の近く）: `docs/specdojo/schemas/v1/agent-members.schema.yaml` は `capabilities` を必須にしていますが、6.1 の member 例（`opencode-executor`・`opencode-reporter`）は持たないため、そのまま使うと名簿の検証に失敗します。
  - F002（863 行の近く）: 配る skill を 5 つと列挙していますが、配布原本 `templates/agent-skills/` には `specdojo-joining` を含む 6 つがあり、`src/shared/provider-scaffold.ts` はそのすべてを配ります。
  - F009（770 行の近く）: 検証結果の判定・未完了の停止・再開は、block の調査時に参照する実行時の規則で、設定の設計とは利用時点が異なります。`exec-operation-guide` か専用の参照文書へ分け、権限とガードの仕組みも分割を検討してください（カタログと本章への参照の更新が要ります）。
  - F010（662 行の近く）: 6.1 の member 例には `model` がなく、`command_params.by_mode` も `agent` しか与えないため、同じ節の `—model {model}` が解決できず起動前にエラーになります。`model` と `capabilities` を加えてください。
  - F011（723 行の近く）: 6.2 は member に `stage_role` を足すだけと述べますが、例の codex member には `model` がなく、ガイドと雛形の codex の `command_template` にある `{model}` が解決できません。
  - F012（662 行の近く）: 実装と schema に食い違わないという完了条件を、pipeline の構成例が満たしていません。
  - F013（727 行の近く）: `codex-expert-executor` は「エージェントの定義」では `sol-executor` の別名ですが、ここでは `model` を持たない実体の member として定義しており、命名と 2 段構成の説明に矛盾します。
  - F014（863 行の近く）: 配る skill の列挙から `specdojo-joining` が漏れています。
- `exec-operation-guide.md`（80 点）
  - F004（676 行の近く）: 統合段だけの再開の動作が「blockedタスクの復帰」「executor / reporter pipelineの実行と復旧」「register実行の再開」の3章以上で言い直されているため、1か所にまとめて他は参照にすべきです。
  - F008（786 行の近く）: approach と kata を使う作成手順は、実行経路・中断復旧とは対象読者の目的と利用時点が異なる独立した主題なので、別のガイドへ分けて参照にすべきです。
  - F010（1030 行の近く）: 実装との食い違い、参照先の誤り、説明の重複が残り、完了条件を満たしていません。特に queue で段階実行を続ける説明は、そのままでは作業を終えられません。
  - F011（1030 行の近く）: `depends_on` は先行項目が `done` か `decided` になるまで後続を止めるため、統合の成功（`review` 状態）だけでは queue の後続は実行されません。close か `—post-review` が必要なことと、人が行う finalize は queue に入れないことを明記すべきです。
  - F012（337 行の近く）: 中断・訂正の扱いが「reopen を除き register 実行にも共通」とされていますが、register 実行は exec events を持たないため、`release`・`unblock`・`cancel` や `exec resume` はそのまま使えません。
  - F016（365 行の近く）: `—resume-from executor` の対象条件、取り込みの動作、記録、拒否条件が1段落に詰め込まれているため、条件を表や箇条書きに分けるべきです。
  - F017（668 行の近く）: target coverage の下限、除外、再読の扱いが長い1段落に混在し、利用者が何をすべきかを読み取れないため、利用者の操作と runner の内部動作を分けるべきです。
- `multi-repository-guide.md`（86 点）
  - F006（114 行の近く）: 「プロジェクト側を統合する前に記録と確認を行う」という手順は、runner がプロダクトとプロジェクトを続けて統合する自動の流れでは利用者が実行できず、今の実装と食い違います。
  - F007（139 行の近く）: 「対象 commit が表示されなければプロジェクト側を統合しない」という指示は、`merge`・`ff` を runner が自動で続けて統合する場合には実行できません。どの方式・どの操作で適用するのかが書かれていません。
- `plan-result-lifecycle-guide.md`（81 点）
  - F003（33 行の近く）: 本ガイドは `targets` を常に doc id で doc-index 解決できるとしますが、`specdojo:command-reference-exec`（および `src/exec/register.ts`）は `repos` の成果物の `targets` を `<repo>:<path>` としており、記述が相反します。
  - F004（264 行の近く）: 入口では移すものがないと段の表で述べた `item-named-runs` 段を、専用の小節で時刻・識別子・参照の書き換えまで説明しており、読み替えに要る一文を残して削れます。
  - F006（210 行の近く）: 版の更新時にだけ参照する記録の移行（専用ブランチ、旧配置、導入確認、リポジトリ分割を含む）は plan/result の生成・再実行と独立した主題なので、移行ガイドへの分割を検討すべきです。
  - F007（33 行の近く）: 完了条件「記述が今の実装・正本と食い違わない」を、`repos` の成果物の `targets` が `<repo>:<path>` になる扱いの欠落により満たしていません。
  - F008（33 行の近く）: `targets` の説明が `repos` で宣言したリポジトリの成果物（`<repo>:<path>`）を欠き、読み手が doc id だと誤って処理するおそれがあります。
  - F012（210 行の近く）: 移行や導入確認の手順が「命名規則」の章に置かれ、目次の章名からたどれず、生成の説明の前に長い移行手順を読むことになります。
- `quick-start-guide.md`（83 点）
  - F007（980 行の近く）: `routine run —dry-run` は対象の todo を抽出しないため、確認できる内容（予定のコマンドの表示）に直し、抽出対象の確かめ方は別に示してください。
  - F008（647 行の近く）: 実装と異なる `register close` の説明などがあり、記述が今の実装と食い違わないという完了条件（DC-002）を満たしていません。
  - F011（647 行の近く）: `register close` が止まるのは「作業内容」の表の未記入や理由のない未完了だけで、ほかの章の `_TODO_` は警告のうえ close されるため、説明を直してください。
  - F012（447 行の近く）: issue の個票に「問題」の章はなく、`—input` の内容は「入力」の章に入るため、章名を直してください。
  - F013（165 行の近く）: この章の `init` と `config init` の流れでは `agent-members.yaml` と `exec-defaults.yaml` は作られないため、初期構成の図から外すか `—exec` の後の構成と明記してください。
  - F019（957 行の近く）: Job がない読者は routine の登録へ進めないため、ジョブシーケンスガイドやルーチン運用ガイドへの参照と、最小の Job を用意する手順を示してください。
- `specdojo-overview-guide.md`（83 点）
  - F001（207 行の近く）: `command-reference-deliverables.md` は `dashboard build` を内部の互換入口とし利用者には `build —only dashboard` を使うよう定めているのに、本書は `dashboard build` を案内している。
  - F002（208 行の近く）: `command-reference-deliverables.md` は `schedule build` を内部の互換入口とし利用者には `build —only schedule —track` を使うよう定めているのに、本書は `schedule build —track` を案内している。
  - F004（77 行の近く）: 「流は型をどこまで基準にするかを表す」という説明と導出の詳細が、`型の役割` と `成果物から実行管理への展開` を含む 3 か所で言い直されているため、ここは一文と流ガイドへの参照にまとめる必要がある。
  - F008（267 行の近く）: 完了条件のうち正本との一致、目的別一覧からの到達、同じ説明を 2 か所に持たないことが未充足である。
  - F009（267 行の近く）: 唯一の目的別一覧とされるのに、`coordinator-orchestrator-guide`、`job-sequence-guide`、`orchestrator-skill-guide`、`skill-reference`、`specdojo-config-reference` が載っておらず、読み手が到達できない。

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

## 再開の指示（2026-12-25T03:36:25.397Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 直しと検証は前回で終わっているため、成果物は変えない。agent を起動する 2 つの例（routine からの Job の例と `exec queue` の例）を実際に流す確認は、この項目の担当の範囲から外し、close の前にオーケストレーターが行う。個票の対応結果に「オーケストレーターが close の前に確かめる」と書き、報告の検証の一覧には、自分が行った検証だけを載せる。個票の完了条件は変えない。

`共通規約 sha256:e3bc58d86de8179ab115965f844b628c2076d4fb7bb0085f15137f779386e01b` `docs/ja/projects/prj-0001/execution/conventions/e3bc58d86de8179ab115965f844b628c2076d4fb7bb0085f15137f779386e01b.txt`
