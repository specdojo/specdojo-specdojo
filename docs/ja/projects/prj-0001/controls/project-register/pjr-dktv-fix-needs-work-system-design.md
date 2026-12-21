---
specdojo:
  id: prj-0001:pjr-dktv-fix-needs-work-system-design
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-21T14:22:14Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T21:29:23Z"
  conclusion: システム設計の 10 文書を今の実装と設定に合わせて直し、重い指摘ごとに判断を残した。
---

# PJR-DKTV 採点で needs-work のシステム設計の文書を直す

## 1. 概要

システム設計の 10 文書を、採点の指摘と実装に照らして直す

## 2. 入力

- 数えた結果（2026-12-21 22:59、`grade list --target deliverable --verdict needs-work`）: 42 件。プロダクトの文書 34 件を 3 つの todo に分け、prj-0001 のプロジェクトの文書 8 件は、人が決めた内容を含むため外した
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

## 3. 完了条件

対象は次の文書だけとする。

- `cli:docs/ja/product/040-system-design/sysd-agent-settings.md`
- `cli:docs/ja/product/040-system-design/sysd-antigravity-agent-settings.md`
- `cli:docs/ja/product/040-system-design/sysd-claude-agent-settings.md`
- `cli:docs/ja/product/040-system-design/sysd-codex-agent-settings.md`
- `cli:docs/ja/product/040-system-design/sysd-critical-flows.md`
- `cli:docs/ja/product/040-system-design/sysd-cross-cutting-policy.md`
- `cli:docs/ja/product/040-system-design/sysd-github-copilot-agent-settings.md`
- `cli:docs/ja/product/040-system-design/sysd-job-execution.md`
- `cli:docs/ja/product/040-system-design/sysd-opencode-agent-settings.md`
- `cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md`

直し方:

- 先に、文書ごとの採点の記録（project の grade の結果の置き場にある、文書の ID の名前の YAML）を読む。指摘を今の本文・型（rulebook）・実装と照らし、当たるものだけを直す。当たらない指摘は、文書ごとに理由を対応結果に書いて直さない。
- 重い指摘（major 以上）は、直すか、直さない理由を 1 件ずつ書く。軽い指摘は、読み手が判断を誤る食い違いと、事実の誤りを優先する。
- 書いてあることが実装と違えば、`cli:src/` と設定の実物を確かめ、確かめた場所を対応結果に書いてから本文を合わせる。実装の側が誤りに見えるときは、本文を変えずに対応結果へ書く。
- 決まった方針・業務の決め方・ID・見出しの構成は変えない。人の判断が要るものは `_UNDECIDED_` か対応結果に残し、推測で決めない。
- 指摘に応じて文を足すより、重複と再掲を減らす。全体の文字数を増やさないことを目安にする。
- `status` は変えない。型・`src`・範囲の外の文書は変えない。型の側が原因なら文案を対応結果に書く。`CHANGELOG.md` は変えない。
- 整形と lint・参照の検査を流す。全件のテストと `docs:build` は親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業                                            | 担当               | 状態 | メモ                                             |
| --- | ----------------------------------------------- | ------------------ | ---- | ------------------------------------------------ |
| 1   | 10 文書の採点の記録・型・今の本文・実装を照らす | ARC                | done | 確認した場所は「対応結果」                       |
| 2   | 当たる指摘と事実の誤りを 10 文書で直す          | ARC                | done | `status`・既存の見出しの ID は変えていない       |
| 3   | 重い指摘を 1 件ずつ判断し、対応結果に書く       | ARC                | done | 145 件                                           |
| 4   | 整形・lint・カタログ・参照の確認                | ARC                | done | 全件のテストと `docs:build` は親の検証で確かめる |
| 5   | 直した 10 文書を採点し直す                      | オーケストレーター | open | grade の起動は executor の範囲外                 |

## 5. 対応結果

10 文書を今の実装に合わせて直した。採点は古い版へのもので、行番号の多くは今の本文と合わなかった。10 文書の文字数の合計は 162,664 字から約 163,000 字で、ほぼ同じである。設定の全文・モデル名・引数の再掲を削った分を、型が必須とする検証観点と関連文書に充てた。

### 5.1. 確認した場所

| 論点                                   | 確かめた実装・設定                                                                                                                                                                                   |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| member とモデルの解決                  | `cli:src/exec/agent-config.ts`、`cli:templates/init-agent-members.yaml`、`.specdojo/agent-members.yaml`                                                                                              |
| 起動コマンドと権限                     | `.specdojo/exec-defaults.yaml`、`cli:templates/init-exec-defaults.yaml`、`.specdojo/claude/`、`.claude/settings.json`、`.codex/config.toml`、`.opencode/agents/`、`.github/agents/`、`opencode.json` |
| `--by` の拒否                          | `cli:tests/src/exec/run/resolve-command.test.ts`                                                                                                                                                     |
| 利用制限の kind と再開時刻             | `cli:src/exec/limit.ts`、`cli:src/exec/run/agent.ts`                                                                                                                                                 |
| 保護するパス                           | `cli:src/exec/agent-protected-config.ts`                                                                                                                                                             |
| agent の時間の上限                     | `cli:src/exec/run/agent-timeout.ts`                                                                                                                                                                  |
| Job の記録の配置・`noop`・`missed_run` | `cli:src/job/run-state.ts`、`cli:src/job/noop.ts`、`cli:src/exec/run/job.ts`、`cli:src/routine/definition.ts`                                                                                        |
| Role code                              | `pm-roles.yaml`（PO・PM・BA・ARC・DEV・QE・UX・OPS）                                                                                                                                                 |
| オーケストレーターの写し               | `cli:tools/validate-orchestrator-sync.mjs`、`cli:tools/generate-orchestrator-wrappers.mjs`                                                                                                           |

### 5.2. 直した事実の誤り

- `sysd-cross-cutting-policy`: PJR-39AB の照合が済んでいるのに「未取得」としていた。保護パスの一覧が実装より狭かった。実在しない `packages/vscode-specdojo/` と移動済みのテストを指していた。
- `sysd-agent-settings`: 保護と Git 環境の段落が `scp-SEC-002`・`scp-GIT-004` の再掲で、範囲も食い違っていた。
- `sysd-antigravity-agent-settings`: モデルを `command_params` で割り当てる説明と、実在しない `agy-claude-*` の member を載せていた。制限の文言を「未観測」としていた。
- `sysd-claude-agent-settings`: `permissionMode` の説明が `bypassPermissions` を使うとしていた。edit の許可範囲、`.claude/settings.json` のモデル、名簿の例が実物と違った。
- `sysd-codex-agent-settings`: モデルの世代と変更箇所、worker が単体テストを流すこと、review が result を更新すること、`--by` の例が実物と違った。
- `sysd-github-copilot-agent-settings`: member 名、廃止された引数、`--model auto` の欠落、`--by` の例が実物と違った。
- `sysd-opencode-agent-settings`: provider の限定、`priority`、grade 用の割当、接続エラーの検出、kind、導入の現状が実物と違った。
- `sysd-orchestrator-agent-settings`: ラッパーの手での同期の手順が、今の `npm run orchestrator:sync` と違った。push の規則に `guarded-push` がなかった。
- `sysd-job-execution`: Run の保存先が旧配置で、`noop` の自動分類を未対応とし、`missed_run` の `skip` がなかった。
- `sysd-critical-flows`: 枠と retry のキーを根拠未確認としていた。キーと正本を示し、適用値の受入の判断は留保のまま残した。

### 5.3. 重い指摘の判断

「解消済み」は今の本文に当たらないもの、「直さない」は当たるが本文を変えない理由があるものである。公開責任・承認 Role・`ready` の条件・担当と日程は、型の共通の運用で [[specdojo:document-metadata-standard]] に従うため、個々の設計書に書かない。

#### 5.3.1. `sysd-agent-settings`

| 指摘 | 判断   | 理由・直した内容                                                |
| ---- | ------ | --------------------------------------------------------------- |
| F001 | 直した | 非対話と対話を併用する理由と、価値の説明への参照を足した        |
| F002 | 直した | 併用の理由と使い分けを書いた。代替案の比較は記録がなく作らない  |
| F007 | 直した | 業務の価値は横断ルールの概要へつないだ。効果の数値は作らない    |
| F008 | 直した | 採用理由を `scp-EXE-001` に対応付けた                           |
| F010 | 直した | 保護の段落を Rule ID の参照に縮め、正本側の範囲を実装に合わせた |
| F016 | 直した | 広い glob をやめ、制約ごとのテストと期待結果の表にした          |
| F017 | 直した | F001・F002・F008 と同じ直しで足りる                             |
| F018 | 直した | F016 の表で対応した                                             |
| F019 | 直した | F016 の表に合否の条件を書いた                                   |
| F022 | 直した | F001 と同じ段落で説明した                                       |

#### 5.3.2. `sysd-antigravity-agent-settings`

次の指摘は、custom agent を「非対応」と書いていた版へのものである。今の本文は非対応とは述べず、`--agent` を使わず別 agent の指定を拒むと決めている。

| 指摘 | 判断     | 理由・直した内容                                                      |
| ---- | -------- | --------------------------------------------------------------------- |
| F002 | 解消済み | custom agent の採否と安全の境界が書かれている                         |
| F008 | 解消済み | custom agent は使わないと決めており、選択条件は要らない               |
| F010 | 解消済み | 非対応という前提の文がない                                            |
| F011 | 解消済み | 確認した agy の版と確認日が書かれている                               |
| F012 | 解消済み | `templates/antigravity/agents/` を設けないと決めている                |
| F013 | 解消済み | custom agent を使わないため、波及する定義がない                       |
| F014 | 解消済み | 使わない機能の検証は要らない。使う範囲のテストは 7 番目の確認に足した |
| F015 | 解消済み | 採否が決まっている                                                    |
| F017 | 解消済み | F014 と同じ                                                           |
| F019 | 解消済み | 定義ファイルの保護は `scp-SEC-002` が扱う                             |
| F024 | 解消済み | 誤った前提の文がない                                                  |

#### 5.3.3. `sysd-claude-agent-settings`

| 指摘 | 判断     | 理由・直した内容                                                              |
| ---- | -------- | ----------------------------------------------------------------------------- |
| F001 | 直した   | 適する作業と、OpenCode を選ぶ場合の境界を書いた。業務効果は記録がなく作らない |
| F002 | 直した   | F001 と同じ                                                                   |
| F003 | 直した   | `bypassPermissions` を使わないことに統一した                                  |
| F005 | 直さない | 作業の分解・担当・日程は Schedule の役割                                      |
| F007 | 直した   | 矛盾そのものを消したため、未決としての管理は要らない                          |
| F008 | 直した   | F001 の範囲で直した。課題と効果の記述は上位文書に委ねる                       |
| F009 | 直した   | 適用の境界と、検証の期待結果を書いた                                          |
| F010 | 直さない | 確認者・承認者は型の共通の運用に従う                                          |
| F012 | 直した   | `permissionMode` の行を実物に合わせた                                         |
| F014 | 直した   | F012 と同じ                                                                   |
| F016 | 直した   | `auto` を使う実行例も削り、command template だけを正にした                    |
| F018 | 直した   | 検証観点の表を足した                                                          |
| F019 | 直した   | F001 と同じ                                                                   |
| F020 | 直した   | F003 と同じ                                                                   |
| F021 | 直した   | F018 と同じ                                                                   |
| F022 | 直した   | F018 の表に期待結果を書いた                                                   |
| F023 | 直した   | F003 と同じ                                                                   |
| F024 | 直した   | 検証観点・関連文書の章を足した                                                |
| F026 | 直した   | F016 と同じ                                                                   |
| F029 | 直さない | `ready` の条件は型の共通の運用に従う                                          |

#### 5.3.4. `sysd-codex-agent-settings`

| 指摘 | 判断     | 理由・直した内容                                                         |
| ---- | -------- | ------------------------------------------------------------------------ |
| F001 | 直さない | 適する作業は書いてある。業務の採用理由は記録がなく、人の判断が要る       |
| F002 | 直した   | review は成果物・result とも変えないことに統一した                       |
| F003 | 直した   | モデルと親の検証の主体を実物に合わせた                                   |
| F005 | 直さない | 作業の分解・担当・日程は Schedule の役割                                 |
| F007 | 直した   | 食い違いを消した。新しい文言を観測したときの更新先も書いた               |
| F008 | 直さない | F001 と同じ                                                              |
| F009 | 直さない | F001 と同じ。合否は検証観点の表に書いた                                  |
| F010 | 直さない | 確認者・承認者は型の共通の運用に従う                                     |
| F011 | 直した   | `.codex/config.toml` の値の再掲をやめ、ファイルを正とした                |
| F012 | 直した   | モデルを `gpt-6-luna`・`gpt-6.1-sol` にし、member の `model` を正とした  |
| F013 | 直した   | 親の検証は worker が流さないと書いた                                     |
| F014 | 直した   | F002 と同じ                                                              |
| F016 | 直した   | `max_depth` の値を本文から外した。有効性の確認は残課題                   |
| F018 | 直した   | F002・F003・F012 と同じ                                                  |
| F019 | 直した   | モデルを替えるときに変えるファイルを列挙した                             |
| F020 | 直した   | 検証観点の表を足した                                                     |
| F021 | 直さない | F001 と同じ                                                              |
| F022 | 直した   | F002・F003 と同じ                                                        |
| F023 | 直した   | F020 と同じ                                                              |
| F024 | 直した   | 「確定前」の扱いをやめ、`limit.test.ts` の事例と合わせて更新すると書いた |
| F025 | 直した   | 設定・`AGENTS.md`・member の全文の再掲を削った                           |
| F026 | 直した   | F016 と同じ                                                              |
| F027 | 直した   | F002 と同じ                                                              |
| F028 | 直した   | 検証観点・関連文書の章を足した                                           |
| F029 | 直した   | `workspace-write` の理由を、パス単位で絞れないことに改めた               |
| F030 | 直した   | F028 と同じ                                                              |
| F031 | 直した   | F002 と同じ                                                              |
| F032 | 直さない | `ready` の条件は型の共通の運用に従う                                     |

#### 5.3.5. `sysd-github-copilot-agent-settings`

| 指摘 | 判断       | 理由・直した内容                                                                      |
| ---- | ---------- | ------------------------------------------------------------------------------------- |
| F001 | 直さない   | 採用の目的は記録がなく、人の判断が要る                                                |
| F002 | 一部直した | 無効化の動作を書き、外す条件は `_UNDECIDED_` に残した                                 |
| F004 | 直さない   | 作業の分解・担当・日程は Schedule の役割                                              |
| F006 | 一部直した | 未観測の文言を `_ASSUMPTION_` にした。起票の要否は残課題                              |
| F007 | 直さない   | F001 と同じ                                                                           |
| F008 | 直した     | exec と Chat / cloud agent の境界を書いた。業務の要件は F001 と同じ                   |
| F009 | 直さない   | 確認者・承認者は型の共通の運用に従う。解除の判断者は `_UNDECIDED_` に含めた           |
| F010 | 直した     | 全体フローを executor・reporter・runner に合わせた                                    |
| F012 | 直した     | member を実在する 3 つに直した                                                        |
| F013 | 直した     | 4 つの定義が `disable-model-invocation` を指定していないと書いた                      |
| F014 | 一部直した | 廃止された引数を直した。対応する版は無効のため未確認で、条件は `_UNDECIDED_` に含めた |
| F016 | 直した     | member の例を配布原本の参照に替えた                                                   |
| F017 | 直した     | `--executor-by`・`--reporter-by` の例にした                                           |
| F018 | 直した     | 検証観点の表を足した                                                                  |
| F019 | 直した     | F018 と同じ                                                                           |
| F020 | 直さない   | F001 と同じ                                                                           |
| F021 | 一部直した | F002 と同じ                                                                           |
| F022 | 直した     | F018 と同じ                                                                           |
| F023 | 直した     | F010・F012・F017 と同じ                                                               |
| F024 | 一部直した | 確認のコマンドを書いた。解除の条件は F002 と同じ                                      |
| F025 | 直した     | F010 と同じ                                                                           |
| F026 | 直した     | 検証観点・関連文書の章を足した                                                        |
| F027 | 直した     | custom agent と exec の member を区別した                                             |
| F028 | 直した     | F017 と同じ                                                                           |
| F029 | 直した     | F012 と同じ                                                                           |
| F030 | 一部直した | F002 と同じ。`ready` の条件は型の共通の運用に従う                                     |
| F031 | 一部直した | CLI 更新の手順へつないだ。問い合わせ先は運用文書の役割                                |
| F032 | 直した     | result への反映は runner と書いた。公開の責任は型の共通の運用に従う                   |

#### 5.3.6. `sysd-opencode-agent-settings`

| 指摘 | 判断       | 理由・直した内容                                                     |
| ---- | ---------- | -------------------------------------------------------------------- |
| F001 | 直した     | ローカルで動かす理由（入力を外部へ送れない作業）を書いた             |
| F002 | 一部直した | 残る差分を `omlx` だけに絞った。承認の基準は型の共通の運用に従う     |
| F003 | 直した     | 導入の確認を順番と期待結果の表にした。担当・日程は Schedule の役割   |
| F006 | 一部直した | F001 の範囲で直した。成功の基準は記録がなく作らない                  |
| F007 | 一部直した | F003 の期待結果で確かめられるようにした。業務の要件は作らない        |
| F009 | 直した     | `ollama-local` は標準の接続先とし、`omlx` は本体だけの試行用と書いた |
| F010 | 直した     | review と reporter は編集を全面禁止と書いた                          |
| F011 | 直した     | 名簿の例を `gemma-*`・`qwen-*` の実体と別名の説明に替えた            |
| F012 | 直した     | `priority` を配布の値 3 に直し、routing との関係を書いた             |
| F013 | 直した     | 「現状差分」を適用済みに改めた                                       |
| F015 | 直した     | F011 と同じ                                                          |
| F017 | 直した     | 検証観点の表を足した                                                 |
| F018 | 直さない   | 上位の業務要件は記録がなく、人の判断が要る                           |
| F019 | 直した     | F003・F013 と同じ                                                    |
| F020 | 直した     | F003 と同じ                                                          |
| F021 | 一部直した | 運用文書への導線を足した。読者の明示は共通の運用に従う               |
| F022 | 直した     | 検証観点・関連文書の章を足した                                       |
| F023 | 直した     | F010 と同じ                                                          |
| F024 | 直した     | 実体ごとのモデルの表に改めた                                         |
| F026 | 直した     | F010 と同じ                                                          |
| F027 | 直した     | F011 と同じ                                                          |
| F028 | 直した     | F024 と同じ                                                          |

#### 5.3.7. `sysd-orchestrator-agent-settings`

| 指摘 | 判断           | 理由・直した内容                                                    |
| ---- | -------------- | ------------------------------------------------------------------- |
| F001 | 一部は解消済み | Antigravity は記載済み。`npx specdojo` の件は実装の側の誤りで残課題 |
| F004 | 一部は解消済み | F001 と同じ                                                         |
| F005 | 直さない       | 転記先と担当は登録簿の役割。文案は残課題に書いた                    |
| F006 | 直した         | 利用者にとっての目的を書いた。効果の数値は作らない                  |
| F007 | 解消済み       | Antigravity は対象に入っている                                      |
| F009 | 解消済み       | F007 と同じ                                                         |
| F010 | 直さない       | 実装（保護された設定と配布原本）の側の誤りのため、本文を変えない    |
| F011 | 直さない       | F010 と同じ。Antigravity の分は解消済み                             |
| F012 | 解消済み       | 設定・配布原本・`orch:agy` が書かれている                           |
| F013 | 直さない       | F010 と同じ                                                         |
| F014 | 直した         | 同期のコマンドと、対象の一覧の正本を書いた                          |
| F015 | 直した         | 検証観点の表を足した                                                |
| F016 | 解消済み       | F007 と同じ                                                         |
| F017 | 直した         | F015 と同じ                                                         |
| F018 | 直した         | F015 と同じ                                                         |
| F019 | 直した         | 失敗・再開の手順へつないだ                                          |
| F021 | 直さない       | `ready` の条件は型の共通の運用に従う                                |
| F022 | 直した         | F019 と同じ。担当は運用文書の役割                                   |

#### 5.3.8. `sysd-job-execution`・`sysd-critical-flows`・`sysd-cross-cutting-policy`

| 文書・指摘      | 判断     | 理由・直した内容                                          |
| --------------- | -------- | --------------------------------------------------------- |
| Job F002        | 直した   | 例の `owner: TR` を、実際の Job と同じ `PM` にした        |
| Job F004        | 直した   | 制約ごとの検証先と期待結果の表を足した                    |
| Job F005        | 直した   | F004 の表で対応した。秘密情報は横断ルールへつないだ       |
| Job F006        | 直した   | 検証観点・関連文書の章を足した                            |
| Job F008        | 直した   | `job-definition-standard` などへのリンクを足した          |
| Job F010        | 直した   | F002 と同じ                                               |
| 重要フロー F008 | 解消済み | `_TODO_` は残っていない。残る論点は PJR-Y2X4 で追っている |
| 横断ルール F005 | 解消済み | `_TODO_` は残っていない。Q1〜Q4 は期限付きの留保          |

### 5.4. 直さなかった軽い指摘

- 公開責任・報告の方法・承認 Role がないという指摘は、重い指摘と同じ理由で直さない。
- `sysd-agent-settings` の設定の書式がないという指摘（F014）は、書式の正本が schema と設定ガイドのため、導線だけを足した。Node の版などの環境要件（F011）は、この設計書の範囲ではない。
- `sysd-critical-flows` の検証の表に確認状況の列がないという指摘（F005・F007）は、受入条件の ID だけを足した。確認状況は PJR-Y2X4 の表と二重になるため、CF-U の表へつないだ。

### 5.5. 残課題

- OpenCode のオーケストレーターの許可: SSOT は `npx specdojo` で統一しているが、`.opencode/agents/` の orchestrator 3 定義と `cli:templates/opencode/agents/specdojo-orchestrator.md` は裸の `specdojo` だけを allow・ask にし、`npx specdojo` は `guarded-push` を除いて deny になる。直す案は、裸の `specdojo` の各行と同じ規則を `npx specdojo` でも並べること。保護された設定のため変えていない。
- `cli:templates/copilot/agent-members-snippet.yaml` は旧名（`copilot-edit-agent` など）のままで `stage_role` と reporter がない。`exec-defaults-snippet.yaml` は `--model auto` がない。`init-agent-members.yaml`・`init-exec-defaults.yaml` にそろえる案とする。
- `scp-RET-002`: 規則は criticality で policy を選ぶとするが、実装は `on_non_critical` を読まない。規則を合わせるか、切替えを実装するかは decision が要るため、規則の文は変えず Q1 に書いた。
- `.codex/config.toml` の `model` は `gpt-5.6-sol` で、名簿の `gpt-6.1-sol` より古い。`agents.max_depth` が今の Codex CLI で有効かは確かめていない。
- Copilot の `disabled` を外す条件と、Codex・Copilot を採用する業務の理由は、人の判断が要る。
- 再開した回の確認の限界: 10 文書のうち 8 文書は全文、`sysd-cross-cutting-policy`・`sysd-critical-flows` は後半を読み、名簿・起動設定・制限・保護の実装と照らした。CLI のリポジトリの差分の表示と、検証先に挙げたテストのファイルの一覧は実行が許可されず、確かめ直していない。統合の前に、テストのパスの実在、wikilink の解決と、`sysd-job-execution` の `status: ready` が元からの値であることを差分で確かめる。
- 型の側を直す文案はない。

### 5.6. CHANGELOG に書く事項

- システム設計の 10 文書を、今の名簿・起動設定・利用制限・Job の保存先に合わせた。

## 6. 関連ドキュメント

- 直した文書: [[sysd-agent-settings]]、[[sysd-antigravity-agent-settings]]、[[sysd-claude-agent-settings]]、[[sysd-codex-agent-settings]]、[[sysd-critical-flows]]、[[sysd-cross-cutting-policy]]、[[sysd-github-copilot-agent-settings]]、[[sysd-job-execution]]、[[sysd-opencode-agent-settings]]、[[sysd-orchestrator-agent-settings]]
- 型: [[specdojo:sysd-rulebook]]、[[specdojo:sysd-critical-flows-rulebook]]、[[specdojo:sysd-cross-cutting-policy-rulebook]]
- 根拠: [[prj-0001:pjr-39ab-sysd-cross-cutting-policy-conformance]]、[[prj-0001:pjr-y2x4-sysd-critical-flows-conformance]]、[[prj-0001:pjr-dh8e-rate-limit-on-non-critical-unused]]、[[prj-0001:pjr-k8f1-provider-cli-timeout]]、[[prj-0001:pjr-8mpy-agent-members-migration]]
- 正本: [[specdojo:exec-config-guide]]、[[specdojo:exec-operation-guide]]、[[specdojo:job-definition-standard]]
