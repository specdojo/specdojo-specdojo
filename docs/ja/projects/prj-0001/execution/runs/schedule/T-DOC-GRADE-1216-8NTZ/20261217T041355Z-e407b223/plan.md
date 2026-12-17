---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-8ntz-20261217t041355z-e407b223
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-8NTZ
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/project-move-guide.md
---

# Review Plan: T-DOC-GRADE-1216-8NTZ

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: プロジェクト移行ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: [[specdojo:specdojo-overview-guide]]、[[specdojo:specdojo-config-reference]]、[[specdojo:branch-workflow-guide]]、[[specdojo:id-and-file-naming-standard]]
- 個票の `入力`: なし
- `overview`: プロジェクトを別のリポジトリへ移す手順を示す
- `path`: `cli:docs/ja/specdojo/guides/project-move-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-8NTZ/20261217T041355Z-e407b223/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/project-move-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.project-move-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-DOC-GRADE-1216-8NTZ-d6dd4e5df1-20261217T041144Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `pass`
- `score`: 93
- `graded_at`: 2026-12-17T04:13:53.112Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 0 / minor 9 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
| `vp-arc-cross-document-consistency` | 3 | 75 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 4 | 100 |
| `vp-arc-technical-constraints` | 4 | 100 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 4 | 100 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 3 | 75 |
| `vp-dev-implementation-readiness` | 3 | 75 |
| `vp-dev-testability` | 4 | 100 |
| `vp-ops-agent-boundary` | 4 | 100 |
| `vp-ops-operability` | 3 | 75 |
| `vp-ops-release-readiness` | 4 | 100 |
| `vp-pm-control-reporting` | 4 | 100 |
| `vp-pm-dependency-risk` | 4 | 100 |
| `vp-pm-plan-feasibility` | 4 | 100 |
| `vp-po-decision-readiness` | 4 | 100 |
| `vp-po-publication-accountability` | 4 | 100 |
| `vp-po-purpose-alignment` | 4 | 100 |
| `vp-qe-config-validity` | 4 | 100 |
| `vp-qe-done-criteria` | 3 | 75 |
| `vp-qe-omissions-consistency` | 4 | 100 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 3 | 75 |
| `vp-ux-readability` | 4 | 100 |
| `vp-ux-user-flow` | 4 | 100 |

finding:

- `F001` [minor/`vp-arc-cross-document-consistency`; line=64]: 片付ける対象を「doing の schedule タスク」としているが、specdojo:command-reference の `project move` の表は `schedule-tasks` を「状態が `doing` または `blocked` の schedule タスク」とし、実装（src/project/move-check.ts）も `blocked` を `needs-cleanup` にする。このとおりに片付けても次の `—check` が終了コード 1 になり得るため、`blocked` を加える必要がある。
- `F002` [minor/`vp-arc-conciseness`; line=196]: 「元から削除する前に新リポジトリで動作を確認する」という判断を、安全原則の「削除前の確実な点検」、この段落、「点検後に元から外す」の冒頭で言い直している。実行の関門である「点検後に元から外す」を残し、この段落は直後の再確認の指示とまとめて縮められる。
- `F003` [minor/`vp-arc-conciseness`; line=64]: 実行中・waiting の項目、doing のタスク、exec ブランチの確認は、2 項目下で実行する `project move —check` の点検（`register-items`・`schedule-tasks`・`exec-worktrees`）と重なる。点検に含まれない「定期起動を止める」「未統合の変更を取り込む」だけを残し、確認は `—check` に任せられる。
- `F004` [minor/`vp-dev-implementation-readiness`; line=253]: `npx specdojo config init` は `.gitignore` のほかに `.gitattributes` と、markdownlint の設定がなければ `.markdownlint.yaml` も書く（src/shared/specdojo-config-commands.ts）が、`git add` の対象にも後続の個別追加の一覧にも `.gitattributes` が無い。未追跡のまま残り、手順4の「作業ツリーがクリーン」の確認で止まるため、追加対象に加える必要がある。
- `F005` [minor/`vp-dev-implementation-readiness`; line=211]: 写す設定が `projects.prj-0002` と `current_project` だけで、トップレベルの `kata_authority`・`kata_locale` に触れていない。`kata_authority` は省略時にリポジトリのディレクトリ名から決まるため、省略していた project では新リポジトリで authority が変わり、「既存の authority と ID を維持します」を満たせない。元の値を明記して写す指示が必要である。
- `F006` [minor/`vp-dev-change-impact`; line=283]: `coordinator.manages` と `coordinated_by` への影響に触れていない。specdojo:specdojo-config-reference は、`projects` の ID でも `external_projects` の別名でもない値を設定の読み込みエラーにするとしている。統括を使う構成では、`coordinated_by` を写した新リポジトリの手順3の点検と、`prj-0002` を外した直後の元リポジトリの CLI が、手順4の宣言前に失敗する。該当する場合は別名を先に宣言することと、specdojo:coordinator-orchestrator-guide の「新しいリポジトリへ移す」への参照を加える必要がある。
- `F007` [minor/`vp-qe-done-criteria`; line=196]: 完了条件「同じ説明を 2 か所に持たず、正本への参照にしていること」を満たしていない。削除前の点検の説明が複数の章にあり、移行前の片付けの確認も `project move —check` の点検内容と重なっている。
- `F008` [minor/`vp-ux-language-consistency`; line=319]: 見出し「元から新しい管理先を宣言する」「新しい管理先から元を宣言する」だけが「新しい管理先」「元」と呼び、本文の「新リポジトリ」「元リポジトリ」とそろっていない。宣言を書く側と指す側を取り違えやすいため、見出しも本文の呼称に統一する必要がある。
- `F009` [minor/`vp-ops-operability`; line=275]: 元リポジトリのリモートに残る専用ブランチを「点検が終わるまで書き込まないでください」とするだけで、点検後の扱いが無い。点検後は書き込んでよいとも読め、記帳が新旧に分かれるおそれがある。移行後も書き込まないことと、削除するか参照用に残すかの判断を示す必要がある。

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
