---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-ve49-20261217t045303z-7db02f12
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-VE49
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/exec-config-guide.md
---

# Review Plan: T-DOC-GRADE-1216-VE49

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: exec設定ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: タスクの実行の設定と agent の構成を示す
- `path`: `cli:docs/ja/specdojo/guides/exec-config-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-VE49/20261217T045303Z-7db02f12/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/exec-config-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.exec-config-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 3 回試して失敗した（最後の run id: `review-prj-0001-T-DOC-GRADE-1216-VE49-122d624a15-20261217T045251Z-a3`; cli:docs/ja/specdojo/guides/exec-config-guide.md: exit 75: grade run remaining: ../specdojo-cli/docs/ja/specdojo/guides/exec-config-guide.md）。runner はこの review タスクを完了にせず blocked にする
- 鮮度: 最新でない（評価対象の `content_hash` が評価結果の `content_hash` と一致しない）。以下は変更前の内容に対する評価結果であり、現在の内容の評価ではない
- `verdict`: `needs-work`
- `score`: 79
- `graded_at`: 2026-12-17T01:18:34.386Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 6 / minor 14 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
| `vp-arc-cross-document-consistency` | 2 | 50 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 3 | 75 |
| `vp-arc-technical-constraints` | 4 | 100 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 4 | 100 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 4 | 100 |
| `vp-dev-implementation-readiness` | 3 | 75 |
| `vp-dev-testability` | 2 | 50 |
| `vp-ops-agent-boundary` | 4 | 100 |
| `vp-ops-operability` | 4 | 100 |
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
| `vp-ux-readability` | 2 | 50 |
| `vp-ux-user-flow` | 2 | 50 |

finding:

- `F001` [major/`vp-arc-cross-document-consistency`; line=960]: 保護対象から除外する既知の生成物を `.specdojo/doc-index.json` だけとして説明しているが、`src/exec/agent-protected-config.ts` の `GENERATED_PATHS` は、ignore 済みの `.claude/settings.local.json` と `.opencode/` の 4 件（`.gitignore`・`package.json`・`package-lock.json`・`bun.lock`）も除外する。`.claude/**` を例外なく保護すると読めるため権限境界を誤認する。除外リストを実装に合わせるか、正本への参照にする必要がある。
- `F002` [minor/`vp-arc-cross-document-consistency`; line=720]: skill を配る provider を「4 つ」とし Codex・OpenCode・Copilot・Claude Code だけを挙げているが、`src/shared/provider-scaffold.ts` の `SKILL_PROVIDERS` は `antigravity` を含む 5 つである。
- `F003` [minor/`vp-arc-cross-document-consistency`; line=750]: scaffold 完了後の案内を「コミット」と「`providers.claude.command_template` への `—settings` 指定」の 2 点としているが、`src/shared/provider-scaffold.ts` は「コミット」「選んだ provider の `command_template` の定義」「`.specdojo/agent-members.yaml` への member の定義」の 3 点を出力する。
- `F004` [minor/`vp-arc-cross-document-consistency`; line=711]: 配置規則と配布内容の表に、Copilot の `.github/agents/specdojo-orchestrator.md` と Codex の `.specdojo/codex/orchestrator.md` がない。`src/shared/provider-scaffold.ts` と `templates/codex/orchestrator.md` から、どちらも配布されることが分かる。
- `F005` [minor/`vp-arc-conciseness`; line=866]: codex の `command_template` と `command_params` を、「exec-defaults」の provider 設定例とほぼ同じ内容で再掲している。権限に関わるフラグの説明だけを残し、設定例は参照にできる。
- `F006` [minor/`vp-arc-conciseness`; line=859]: `bypassPermissions` を使わず `disableBypassPermissionsMode` で拒否する説明と、`settings.orchestrator.json` の権限の説明が、「provider 設定の配布と scaffold」の説明の言い直しになっている。どちらか一方へまとめられる。
- `F007` [minor/`vp-arc-conciseness`; line=667]: evidence ファイルの一覧表が、[[specdojo:exec-operation-guide]] の「executor / reporter pipelineの実行と復旧」にある表と大部分で重複している。一方を正本にして参照にできる。
- `F008` [minor/`vp-arc-single-responsibility`; line=962]: Vitest の共通 setup、AST 検査、テスト fixture の identity など、SpecDojo 本体の開発者向けの規約が運用者向けの設定ガイドに入っている。境界候補は「本体開発者向けの Git 環境隔離・テスト規約」で、開発者向け文書へ移して参照にできる。分けた場合は文書一覧への登録が要る。
- `F009` [minor/`vp-arc-single-responsibility`; line=696]: 検証結果の機械判定（適用外・充足・申し送り）の仕様は、設定値の選択とは独立して更新・参照される。境界候補は「evidence と検証判定の仕様」で、分ける場合は [[specdojo:exec-operation-guide]] と [[specdojo:plan-result-lifecycle-guide]] からの参照も更新する。
- `F010` [minor/`vp-dev-implementation-readiness`; line=897]: 「有効化する際も次の構成を維持します」とする copilot の `command_template` に `—model auto` がない。「agent の名簿の 2 段構成と移行」の表は model の書き場所を `—model auto` とし、`templates/init-exec-defaults.yaml` にも入っているため、例をそのまま写すと model の自動選択の指定が落ちる。
- `F011` [major/`vp-dev-testability`; line=993]: 「変更手順」に、phase・`.specdojo/agent-members.yaml`・`.specdojo/exec-defaults.yaml` を変えた後の検証コマンド、期待結果、失敗時の対応が一つもない。確認方法は名簿移行の手順 5 の `—dry-run` だけにあり、通常の設定変更をした読み手は、何を実行して正しさを確かめるかを判断できない。
- `F012` [major/`vp-qe-done-criteria`; line=993]: 完了条件 DC-001〜DC-004 がいずれも未充足である。章番号のない章（DC-001）、保護対象の除外などの実装との食い違い（DC-002）、検証まで終えられない「変更手順」（DC-003）、codex の設定例や evidence 表の重複（DC-004）を直す必要がある。
- `F013` [major/`vp-qe-omissions-consistency`; line=163]: phase の `agent` で指名した場合は「別 agent へは切り替えません」と断定しているが、「エージェントの定義」では、同じ by-name agent の rate limit に `—on-rate-limit fallback` を選ぶと指定した agent へ 1 回切り替わると説明している。指名時の挙動を誤読するため、既定の `stop` の場合に限るなどの条件が必要である。
- `F014` [minor/`vp-qe-omissions-consistency`; line=999]: 「Antigravity（agy）provider」の章に番号がなく、連番を必須とする [[specdojo:guide-authoring-standard]] の「見出しレベルと章番号の原則」に反する。
- `F015` [minor/`vp-qe-omissions-consistency`; line=861]: codex の review は「result の記入が必要なため `read-only` にはできず」とし、copilot でも review agent に result を記入させるとしているが、「evidence とログの引き渡し方針」では result は runner が描画し reporter はファイルを書かない。従来の単一 agent フローに限る話なら、その条件を書く必要がある。
- `F016` [major/`vp-ux-readability`; line=696]: 1 つの箇条書きに、変更一覧の生成、機械判定、適用外の条件、対象 project の決定順、合成コマンドの展開、`index build` の例外、`requires_human` の扱いが数千字で続く。どの条件で block になるかという主要な判断点を読み取れないため、状態と条件ごとの表や小見出しに分ける必要がある。
- `F017` [minor/`vp-ux-readability`; line=333]: 「Vitest は型検査を行わないため、…初めて失敗するため、既定では」と理由の接続が重なり、因果関係を追いにくい。文を分ける必要がある。
- `F018` [major/`vp-ux-user-flow`; line=295]: 「register の難易度別振り分け」の節に、`connection_error_detection`、親検証の ID と `paths`、`commit_hook_skips`、`run.*`、`providers.*`、`agent_timeout_seconds` まで入っている。見出しから並列数・時間上限・親検証の説明を見つけられないため、`pipeline`・`run`・`providers` などの単位で小見出しに分ける必要がある。
- `F019` [minor/`vp-ux-user-flow`; line=23]: 「agentを1件動かす」の行に、起動に必要な `providers.＜provider＞.command_template` を説明する「exec-defaults」の章が含まれていない。
- `F020` [minor/`vp-ux-language-consistency`; line=415]: 同じ対象を「親検証」「親の検証」「親 runner の検証」「runner 検証」と書き分けており、別の検証と読まれ得る。「agent」と「エージェント」も混在しているため、用語をそろえる必要がある。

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
