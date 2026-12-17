---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-08nh-20261217t035501z-c9a14592
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-08NH
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md
---

# Review Plan: T-DOC-GRADE-1216-08NH

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: オーケストレーター運用ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 対話型オーケストレーターの使い方を示す
- `path`: `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-08NH/20261217T035501Z-c9a14592/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.orchestrator-operation-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-DOC-GRADE-1216-08NH-7b6168fce4-20261217T035300Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `pass`
- `score`: 91
- `graded_at`: 2026-12-17T03:54:59.409Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 0 / minor 11 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
| `vp-arc-cross-document-consistency` | 3 | 75 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 3 | 75 |
| `vp-arc-technical-constraints` | 4 | 100 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 4 | 100 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 4 | 100 |
| `vp-dev-implementation-readiness` | 3 | 75 |
| `vp-dev-testability` | 4 | 100 |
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
| `vp-qe-done-criteria` | 3 | 75 |
| `vp-qe-omissions-consistency` | 3 | 75 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 3 | 75 |
| `vp-ux-user-flow` | 4 | 100 |

finding:

- `F001` [minor/`vp-arc-cross-document-consistency`; line=187]: 「現在の指示本文は、この入口に対応済み」とし、183 行目で `—repo ＜name＞` を含む push の入口を案内するが、正本 `.agents/specdojo-orchestrator.agent.md` の `基本方針` は送れる範囲を `project/＜project-id＞/develop` と `feature/＜project-id＞/*` に限り、プロダクトリポジトリは「そのリポジトリへの push は行わず、利用者へ引き渡す」としている。利用者が `—repo` の push を頼んでも断られうるため、指示本文を直すか、`—repo` は指示本文が未対応と書き分ける必要がある。
- `F002` [minor/`vp-arc-cross-document-consistency`; line=65]: 仕組みの参照先 `sysd-orchestrator-agent-settings` の `npm スクリプト` は「`package.json` に `orch:` 接頭辞で用意する」として `:work` 付きを含む 14 件を挙げるが、specdojo-cli の `package.json` に `orch:*` はなく、本ガイドの表とも一致しない。同じ sysd は scaffold に agy の選択肢を復元しないとも書き、本ガイドの Antigravity の手順と相反するため、sysd を現状へ直すか、参照する範囲を主 worktree の解決の説明だけに限る必要がある。
- `F003` [minor/`vp-arc-conciseness`; line=81]: OpenCode の `permission.external_directory` を inline config で上書きし、`permission.edit` を相対パスで許可する説明は、コマンドリファレンスの `orchestrator` の章の再掲である。「宣言済みルートだけを許可し、設定ファイルは変更しない」だけを残し、仕組みは参照に置き換えられる。
- `F004` [minor/`vp-arc-conciseness`; line=105]: Antigravity の FAQ の要約（認められる使い方と禁止事項の列挙）は、`templates/antigravity/README.md` と `sysd-antigravity-agent-settings` の冒頭にほぼ同文がある。確認日の更新が 3 か所に要るため、正本を一つに決め、ここでは「改変していない公式 CLI を自分のログインで使う」の一文と参照にまとめられる。
- `F005` [minor/`vp-arc-conciseness`; line=195]: 本文の正本を 1 ファイルに集約する理由と、正本・環境別ラッパーの 7 行のパス表は、`sysd-orchestrator-agent-settings` の `設定ファイル構成` の再掲である。保守者向けの情報なので、表は sysd への参照に置き換えられる。
- `F006` [minor/`vp-arc-single-responsibility`; line=207]: 本文の同期手順と skill の配布原本の検査は、SpecDojo 本体の開発時にだけ使う保守の主題で、対話の利用とは読者も更新時点も異なる。境界候補は `設定ファイルの構成` の同期手順以降で、`sysd-orchestrator-agent-settings` の `保守` へ移し、この guide からは参照にとどめる分割を検討する。
- `F007` [minor/`vp-dev-implementation-readiness`; line=122]: user-level 設定の手順として `templates/antigravity/README.md` を指すが、scaffold は README をコピーしないため、利用リポジトリにこのパスはない。npm package 内の `node_modules/specdojo/templates/antigravity/README.md` と書く必要がある。
- `F008` [minor/`vp-qe-done-criteria`; line=187]: 正本と食い違わないこと（DC-002）は、指示本文がプロダクトリポジトリへの push を利用者へ引き渡すとしているのに「対応済み」と書く点で満たしていない。同じ説明を 2 か所に持たないこと（DC-004）も、OpenCode の権限注入・Antigravity の FAQ・設定ファイルの表の再掲が残るため満たしていない。
- `F009` [minor/`vp-qe-omissions-consistency`; line=51]: 旧スクリプトの移行は `orch:codex` だけを挙げるが、0.4.1 の scaffold は `orch:terra` も追加しており、`templates/codex/README.md` も既存の `orch:terra` は書き換えないとしている。現在の表にない `orch:terra` を持つ利用者が移行先を判断できないため、`orch:luna` への切り替えを加える必要がある。
- `F010` [minor/`vp-qe-omissions-consistency`; line=79]: 起動の入口として `orchestrator launch` だけを説明し、登録簿の変化を対話中に通知する `orchestrator attach` に触れていない。コマンドリファレンスの `orchestrator` の章にある対話用の起動方法なので、用途の一文と参照を加える必要がある。
- `F011` [minor/`vp-ux-readability`; line=122]: 「`—global` は復元しません」は、以前の版に何があり、なぜ外れたかを知らない読者には意味が取れない。さらに同じ段落に、user-level 設定・旧引数・旧スクリプト名の移行が詰め込まれている。「`—global`（user-level 設定の生成）には対応していません」と書き、旧版からの移行は箇条書きに分ける必要がある。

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
