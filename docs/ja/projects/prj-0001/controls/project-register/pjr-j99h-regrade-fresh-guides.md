---
specdojo:
  id: prj-0001:pjr-j99h-regrade-fresh-guides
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
  registered_at: "2026-12-25T03:14:16Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T03:46:47Z"
  conclusion: ガイドとリファレンス 8 文書の、実装と合わない説明と、そのままでは使えない設定の例を直した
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

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                |
| --- | -------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 40 件を実装・schema・配布の原本・正本の文書と照らした                               |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 8 文書の日英を直した。文書だけの変更で、テストの追加はない                          |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 全件のテストは親の検証、`docs:build` と採点は統合の後にオーケストレーターが確かめる |

## 5. 対応結果

8 文書の日英 16 ファイル（`cli` の `docs/ja/specdojo/`・`docs/en/specdojo/`）を直した。文書の `status`・実装・テスト・保護された設定・`CHANGELOG.md` は変えていない。

### 5.1. 指摘ごとの判定

| 文書                                | 指摘 | 判定           | 対応                                                                                                                                                             |
| ----------------------------------- | ---- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `command-reference-setup.md`        | F002 | 外れる         | 直さない。4 か所の内容は一致し、食い違いも操作を誤るおそれもない                                                                                                 |
| `command-reference-setup.md`        | F008 | 当たる         | `doctor` の説明を、確認項目・条件・判定の表と箇条書きに分けた。実装にあって漏れていた `config`・`agent settings`・`node-pty` を足した                            |
| `coordinator-orchestrator-guide.md` | F003 | 当たる         | `prj-0000` の配置を残作業から外した                                                                                                                              |
| `coordinator-orchestrator-guide.md` | F008 | 一部だけ当たる | 分割の提案のため直さない（「判断が要るもの」）                                                                                                                   |
| `coordinator-orchestrator-guide.md` | F011 | 一部だけ当たる | 残作業と移行手順を直した。正本との重複は食い違いがなく直さない                                                                                                   |
| `coordinator-orchestrator-guide.md` | F012 | 当たる         | 移行先の設定に、`manages` の全 project の別名の宣言を足した                                                                                                      |
| `exec-config-guide.md`              | F001 | 当たる         | 例の member に `capabilities` を足した                                                                                                                           |
| `exec-config-guide.md`              | F002 | 当たる         | 配る skill を 6 つにし、`specdojo-joining` を足した                                                                                                              |
| `exec-config-guide.md`              | F009 | 一部だけ当たる | 分割の提案のため直さない（「判断が要るもの」）                                                                                                                   |
| `exec-config-guide.md`              | F010 | 当たる         | 例の member に `model` を足した                                                                                                                                  |
| `exec-config-guide.md`              | F011 | 当たる         | codex の例に `model` を足し、説明を合わせた                                                                                                                      |
| `exec-config-guide.md`              | F012 | 当たる         | F001・F010・F011 の直しで満たした                                                                                                                                |
| `exec-config-guide.md`              | F013 | 当たる         | 例を実体の `sol-executor` と、別名の `codex-expert-executor` にした                                                                                              |
| `exec-config-guide.md`              | F014 | 当たる         | F002 と同じ                                                                                                                                                      |
| `exec-operation-guide.md`           | F004 | 外れる         | 直さない。言い直しに食い違いがなく、参照もある                                                                                                                   |
| `exec-operation-guide.md`           | F008 | 一部だけ当たる | 分割の提案のため直さない（「判断が要るもの」）                                                                                                                   |
| `exec-operation-guide.md`           | F010 | 当たる         | F011・F012 のほか、`--target` の件数の例外（`cross-deliverable-check`）と、個票の「完了条件」の章への参照を直した。食い違いが 1 件残る（「判断が要るもの」の 6） |
| `exec-operation-guide.md`           | F011 | 当たる         | 先行の close か `--post-review` が要ること、finalize は列に入れないことを書き、列の例を足した                                                                    |
| `exec-operation-guide.md`           | F012 | 当たる         | schedule のタスクと register の項目で使うコマンドを分けて書いた                                                                                                  |
| `exec-operation-guide.md`           | F016 | 当たる         | 使える条件・停止する場合・動作に分けた。未完了として止めた run も対象になることを実装に合わせた                                                                  |
| `exec-operation-guide.md`           | F017 | 当たる         | 利用者がすることと runner の検査に分けた。条件は落としていない                                                                                                   |
| `multi-repository-guide.md`         | F006 | 当たる         | 記録と確認の時期を、runner が統合する場合と手で統合する場合に分けた                                                                                              |
| `multi-repository-guide.md`         | F007 | 当たる         | commit が表示されないときの扱いを、統合の方法ごとに分けた                                                                                                        |
| `plan-result-lifecycle-guide.md`    | F003 | 当たる         | `repos` の成果物の `targets` は `<repo>:<path>` と書いた                                                                                                         |
| `plan-result-lifecycle-guide.md`    | F004 | 外れる         | 直さない。表と小節に食い違いがなく、小節は移すときの読み替えに要る                                                                                               |
| `plan-result-lifecycle-guide.md`    | F006 | 一部だけ当たる | 分割の提案のため直さない（「判断が要るもの」）                                                                                                                   |
| `plan-result-lifecycle-guide.md`    | F007 | 当たる         | F003 と同じ                                                                                                                                                      |
| `plan-result-lifecycle-guide.md`    | F008 | 当たる         | F003 と同じ                                                                                                                                                      |
| `plan-result-lifecycle-guide.md`    | F012 | 一部だけ当たる | 章を移す提案のため直さない（「判断が要るもの」）                                                                                                                 |
| `quick-start-guide.md`              | F007 | 当たる         | dry-run で確かめられるのは予定のコマンドと直し、抽出される todo の確かめ方を足した                                                                               |
| `quick-start-guide.md`              | F008 | 当たる         | F007・F011・F012・F013 の直しで満たした                                                                                                                          |
| `quick-start-guide.md`              | F011 | 当たる         | `register close` が止まる条件を「作業内容」の表に限り、ほかの章は警告だけと直した                                                                                |
| `quick-start-guide.md`              | F012 | 当たる         | issue の個票の章名を型に合わせた                                                                                                                                 |
| `quick-start-guide.md`              | F013 | 当たる         | 2 つのファイルを初期構成の図から外し、`init --exec` で加わると書いた                                                                                             |
| `quick-start-guide.md`              | F019 | 当たる         | 最小の Job と検証の手順、2 つのガイドへの参照を足した                                                                                                            |
| `specdojo-overview-guide.md`        | F001 | 当たる         | `build --only dashboard` に直した                                                                                                                                |
| `specdojo-overview-guide.md`        | F002 | 当たる         | `build --only schedule --track <track>` に直した                                                                                                                 |
| `specdojo-overview-guide.md`        | F004 | 外れる         | 直さない。3 か所の説明に食い違いがない                                                                                                                           |
| `specdojo-overview-guide.md`        | F008 | 一部だけ当たる | 正本との一致と一覧からの到達は F001・F002・F009 で直した。同じ説明の重複は F004 と同じ理由で直さない                                                             |
| `specdojo-overview-guide.md`        | F009 | 当たる         | 5 文書を目的別の一覧に足した                                                                                                                                     |

### 5.2. 判断が要るもの

1. `coordinator-orchestrator-guide.md` の F008（`orchestrator attach` の分割）
   - 案 A: 別のガイドへ分け、参照と `based_on` を直す。案 B: 今のまま置く。
   - お勧めは A。統括を置かない project の利用者も使うため。
2. `exec-config-guide.md` の F009（検証結果の判定・未完了の停止・再開、権限とガードの分割）
   - 案 A: 判定・停止・再開だけを専用の参照文書へ分ける。案 B: 権限とガードも分ける。案 C: 今のまま置く。
   - お勧めは A。block の調査で参照する規則だけを先に分け、影響する参照を抑えるため。
3. `exec-operation-guide.md` の F008（approach と kata を使う手順の分割）
   - 案 A: 別のガイドへ分ける。案 B: 今のまま置く。
   - お勧めは A。実行と復旧とは読む時点が違うため。
4. `plan-result-lifecycle-guide.md` の F006（記録の移行の分割）
   - 案 A: 移行のガイドへ分ける。案 B: 今のまま置く。
   - お勧めは A。版を上げるときにだけ読む内容のため。
5. `plan-result-lifecycle-guide.md` の F012（移行の手順の章の位置）
   - 案 A: 4 の分割で合わせて解く。案 B: 同じ文書の末尾の章へ移す。
   - お勧めは A。4 を見送るなら B。
6. `exec-operation-guide.md` の「register実行の再開」で見つけた、指摘にない食い違い
   - hook が変更を戻して統合段で止まった register の run を、本文は `--resume-note` で executor から再開するとしている。実装は register の統合段から executor へ戻す指定を拒否し（`src/exec/register-resume.ts`）、同じ章にもそう書いてある。この手順は PJR-6HDC で書かれた。
   - 案 A: 実装を変え、どのリポジトリも統合していない register の run は、schedule と同じく executor へ戻せるようにする。案 B: 本文を、今の実装でできる戻し方に直す。
   - お勧めは A。PJR-6HDC の意図に合い、schedule と動きがそろうため。決まるまで本文は変えていない。

### 5.3. CHANGELOG に書く事項

- 区分: Fixed（ドキュメント）
- 文案: ガイドとリファレンスの、実装と合わない説明を直しました（PJR-J99H）。executor / reporter の名簿の例は、そのまま schema の検証に通ります。`exec queue` で `depends_on` のある項目を続けて流す条件、register の項目に使えるコマンド、`register close` が止まる条件、`routine run --dry-run` で確かめられる内容、`repos` の成果物の `targets` の書き方を、今の動きに合わせました。クイックスタートに最小の Job の例を、概要ガイドの一覧に 5 文書を足しました。

### 5.4. 検証

- `prettier` と `markdownlint`: 変えた 16 ファイルで通った。
- `index stale-translations --strict`（開発版）: 467 件のうち古い翻訳は 0 件。
- 例の検証: executor / reporter の名簿の 2 例は `agent-members.schema.yaml`、Job の例は `job.schema.yaml` の検証に通った。
- 抽出の確かめ方の例（`exec run --register-filter ... --dry-run`）は、この project で動いた。
- Job の例を routine から実際に流すことと、`exec queue` の例を流すことは、オーケストレーターが close の前に確かめる。どちらも agent を起動するため、executor は実装・schema・コマンドの help との照合だけにした。

### 5.5. 申し送り

- `quick-start-guide.md` の schedule の章に、内部の互換入口の `schedule build` が 3 か所残る。指摘の範囲外のため変えていない。
- 統括の設定のうち、`prj-0002` 側の設定（PJR-RVZQ）が済んだかは確かめていない。PJR-T9N4 の個票は `open` のまま。

## 6. 関連ドキュメント

- 元の採点の項目: [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
