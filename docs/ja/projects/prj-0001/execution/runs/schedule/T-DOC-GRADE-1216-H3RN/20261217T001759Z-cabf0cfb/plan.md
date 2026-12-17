---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-h3rn-20261217t001759z-cabf0cfb
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-H3RN
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/git-branching-standard.md
---

# Review Plan: T-DOC-GRADE-1216-H3RN

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: Git ブランチ運用標準
- `depends_on`:
  - [[specdojo:standard-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: ブランチの種類・名前・統合の決まりを定める
- `path`: `cli:docs/ja/specdojo/standards/git-branching-standard.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-H3RN/20261217T001759Z-cabf0cfb/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/standards/git-branching-standard.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.git-branching-standard.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-DOC-GRADE-1216-H3RN-ab0331d638-20261217T001539Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `needs-work`
- `score`: 88
- `graded_at`: 2026-12-17T00:17:56.707Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 2 / minor 10 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
| `vp-arc-cross-document-consistency` | 2 | 50 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 4 | 100 |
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
| `vp-qe-done-criteria` | 2 | 50 |
| `vp-qe-omissions-consistency` | 3 | 75 |
| `vp-qe-verifiability` | 3 | 75 |
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 4 | 100 |
| `vp-ux-user-flow` | 4 | 100 |

finding:

- `F001` [major/`vp-arc-cross-document-consistency`; line=187]: 本文は複数人運用の exec の成果も Pull Request で統合し bypass の actor を置かないとするが、specdojo:branch-workflow-guide の「CODEOWNERS と branch protection を設定する」は統合専用の GitHub App または service account を bypass actor に指定して `exec → develop` を通すと定める。保護設定が正反対になるため、どちらかに揃える必要がある。
- `F002` [minor/`vp-arc-cross-document-consistency`; line=59]: 本文は別リポジトリ構成のどちらのリポジトリも統合ブランチを `develop` 1 本にすると定めるが、specdojo:branch-workflow-guide の「プロダクトリポジトリの統合先を指定する」はプロダクト側にブランチ戦略を求めず、GitHub flow のトピックブランチも `repos[].integration_branch` に指定できるとする。`develop` 1 本が必須か推奨かを明示する必要がある。
- `F003` [minor/`vp-arc-cross-document-consistency`; line=140]: 本文は複数人運用で feature を切る前にリモートの `develop` を取り込み、未 push の commit がないことを確認するとし、人の直接 push を禁じる。specdojo:branch-workflow-guide の「通常の作業ツリーで開始する」は、複数人運用でローカルの `develop` を `git push origin project/prj-0001/develop` で push する手順のままである。ガイドの手順を本文に揃える必要がある。
- `F004` [minor/`vp-arc-cross-document-consistency`; line=125]: 本文は sync ブランチの作成・同期・取り込みの手順を specdojo:register-operation-guide の「専用ブランチへの同期（v0.10.0）」に委ねるが、同節は専用ブランチを「種類ごとに 2 本」とし、`sync/routine` と `sync/routine-reports` を扱わない。routine の手順の参照先として specdojo:command-reference の `routine` も示すか、同ガイドを 4 本の構成に更新する必要がある。
- `F005` [minor/`vp-arc-conciseness`; line=170]: 「昇格方式の適用開始」は、過去の区間が集約されないことを 170・172・174 行の 3 段落で言い直している。specdojo:branch-workflow-guide の「project developをmainへ統合する」にも、同じ逆向き merge の説明がある。「適用後の昇格から有効で、過去区間は書き換えない」の 1 文と 176 行の merge の向きの確認だけを残し、経緯はガイドへの参照に置き換えられる。
- `F006` [minor/`vp-arc-conciseness`; line=218]: 公開用ブランチへ統合ブランチの先端だけを fast-forward で送るという説明は、specdojo:specdojo-config-reference の `preview_branch` と specdojo:command-reference の guarded-push 節にもある。送れる範囲の表に「宣言した `repos[].preview_branch`（統合ブランチの先端のみ）」の 1 項目を足し、詳細は参照に置き換えられる。
- `F007` [minor/`vp-dev-implementation-readiness`; line=104]: 複数人運用の exec の成果を Pull Request で統合するとするが、実現方法も参照先もない。specdojo:exec-worktree-guide の自動実行と `exec worktree merge` は、ローカルの統合先への merge だけを説明している。commit 後に merge せず exec ブランチを push して Pull Request を作るなど、使う経路を示す必要がある。
- `F008` [minor/`vp-dev-implementation-readiness`; line=106]: 複数人運用の層3は sync ブランチから `develop` へ一方向に merge するとだけあり、直接 push も bypass も認めない `develop` にその merge commit をどう反映するかが書かれていない。specdojo:register-operation-guide にある「取り込みの merge の commit は、通常の PR で develop へ入ります」を、統合方法の欄にも反映する必要がある。
- `F009` [major/`vp-qe-done-criteria`; line=187]: 記述がほかの正本と食い違わないという条件を満たさない。前回挙げた routine の欠落と `Refs:` の形式は解消したが、複数人運用の exec の統合方式は、bypass actor で通すとする specdojo:branch-workflow-guide と今も正反対である。
- `F010` [minor/`vp-qe-verifiability`; line=238]: 共通基盤の変更を「独立に長期間保持しません」とするが、長期間の基準がなく、守れたかを判定できない。「ほかの project が同じ共通ファイルの変更を始める前に `main` を経由して同期する」のような契機で示す必要がある。
- `F011` [minor/`vp-qe-omissions-consistency`; line=119]: 形や schema に反する記録を sync ブランチへの push のたびに CI の検査で止めると全ブランチに共通の規範として書くが、`register branch-check` が記録の形を調べるのは登録簿のブランチだけで、exec-events と routine のブランチではファイルの範囲しか調べない（`src/register/push-check.ts`）。形の検査の対象を登録簿に限って書く必要がある。
- `F012` [minor/`vp-qe-omissions-consistency`; line=213]: 対話型オーケストレーターが統合ブランチを送れるとする表に、運用規模の条件がない。複数人運用の `develop` は bypass なしの branch protection と Pull Request を必須とするため、統合ブランチを直接送れるのは単独運用に限ることを明記する必要がある。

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
