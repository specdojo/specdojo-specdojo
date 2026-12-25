---
specdojo:
  id: prj-0001:pjr-j99h-regrade-fresh-guides
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-25T03:14:16Z"
  due_on: "2027-01-05"
  block_reason: "executor validation failed or not run: routine からの Job の例の実行と exec queue の例の実行"
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: guides
---

# PJR-J99H ガイドとリファレンスの、実装と合わない説明を直す

## 1. 概要

前回の指摘を見せない採点で、8 文書に出た 40 件の指摘を照らし、当たるものを直す

## 2. 入力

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

## 3. 完了条件

- 「入力」の指摘を 1 件ずつ、本文・実装・正本の文書と照らし、当たる・一部だけ当たる・外れるのどれかを対応結果の表に書く。当たるものだけを直す。前回までの直しと逆向きの変更はしない。
- 直した所の説明・例・コマンドが、今の実装（`cli` の `src/`・schema・配布の原本）と正本の文書に合う。例は、書いたとおりに使って検証に通るかを、手元でできる範囲で確かめる。
- 次のものは直さず、選択肢とお勧めの案を付けて対応結果の「判断が要るもの」に書く: 事実や方針を新しく決めないと直せないもの、型の決まりを変えるもの、文書を分ける・移す提案、保護された設定や実装の変更が要るもの、既存の decision と食い違うもの。
- 言い直しや長い段落の指摘は、同じ決まりが食い違う・読み手が操作を誤るおそれがあるものだけを直す。直すときに条件や既定値を落とさない。
- 確定済み（`status: ready`）の文書は、意味を変えない直しだけにする。文書の `status`・実装・テスト・保護された設定・`CHANGELOG.md` は変えない。
- `docs/en` に対応する文書があるものは同じ内容に直し、`index stale-translations` で古い翻訳が 0 件になる。
- 対応結果の「CHANGELOG に書く事項」の小節に、利用者に見える変更の区分と文案を書く。
- 変えた範囲の整形・lint が通る。全件のテストは親の検証で、`docs:build` と採点は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の採点の項目: [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
