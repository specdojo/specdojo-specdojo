---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-pnn9-20261217t002836z-c62c3c25
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-PNN9
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/job-definition-standard.md
---

# Review Plan: T-DOC-GRADE-1216-PNN9

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: Job 定義標準
- `depends_on`:
  - [[specdojo:standard-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 定期に実行する Job の定義の書き方を定める
- `path`: `cli:docs/ja/specdojo/standards/job-definition-standard.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-PNN9/20261217T002836Z-c62c3c25/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/standards/job-definition-standard.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.job-definition-standard.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-DOC-GRADE-1216-PNN9-952c408079-20261217T002624Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `pass`
- `score`: 90
- `graded_at`: 2026-12-17T00:28:33.848Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 0 / minor 9 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
| `vp-arc-cross-document-consistency` | 3 | 75 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 4 | 100 |
| `vp-arc-technical-constraints` | 3 | 75 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 4 | 100 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 4 | 100 |
| `vp-dev-implementation-readiness` | 3 | 75 |
| `vp-dev-testability` | 3 | 75 |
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

- `F001` [minor/`vp-arc-cross-document-consistency`; line=158]: 記述例の grade Job に `partial_exit_code: 2` がない。`specdojo:routine-operation-guide` は「grade Jobは`partial_exit_code: 2`を宣言するため、2だけが`partial`になりanalysis reporterとreviewへ進みます」と書き、実際の `job-grade-kata.yaml` も `partial_exit_code: 2` を宣言している。例を両者に合わせる必要がある。
- `F002` [minor/`vp-arc-technical-constraints`; line=75]: 「analysis の根拠は command が stdout へ出力する」とあるが、`task.steps` の Job には当てはまらない。実装が reporter へ渡す stdout は各段の id・状態・終了コード・evidence 参照の JSON だけで、段のコマンドの stdout / stderr は入らず、reporter は参照先も読まない。段を使う Job では出力の内容を analysis で判断できないという制約を書く必要がある。
- `F003` [minor/`vp-arc-conciseness`; line=178]: 前回の major だった手順と判断の切り分けの言い直しは「判断と手順の切り分け基準」への参照に整理され、残りは数行なので minor に下げる。35・134・178行は同じ「手順に当たる記述を `task.description` へ書かない」を繰り返し、58・139・181行は「result を書かない agent を reporter なしで指名しない」を、80・179行は「順序を Job の分割で表さない」を繰り返している。それぞれ規範本体の1か所に残し、表と禁止事項は違反時の結果や例だけにすれば、判断情報を失わずに削れる。
- `F004` [minor/`vp-dev-implementation-readiness`; line=162]: 記述例の analysis は「未完了の文書の有無、失敗の切り分け」を求めるが、`task.partial_exit_code` がない。`grade run` は完了と失敗が混在すると終了コード 2 を返すため、この例では Run が `failed` になり、reporter は起動しない。失敗の切り分けが必要な場面で analysis が動かないので、`partial_exit_code: 2` を加える必要がある。
- `F005` [minor/`vp-dev-testability`; line=187]: 変更時の確認として `job validate` だけを挙げているが、このコマンドは `job.schema.yaml` を使わず、最上位・`task`・`checkpoint` の未知キーを誤りにしない。例えば `partial_exit_code` の綴り誤りは検証を通り、設定が黙って無視される。「許されるキー」の SSOT とした schema での検証方法（エディタの schema 関連付けなど）か、`job validate` で検出できない範囲を書く必要がある。
- `F006` [minor/`vp-qe-done-criteria`; line=29]: 前回の未充足の原因だった章番号だけの参照、`—executor-by` の食い違い、切り分けの大きな重複は解消し、残りは局所的なので minor に下げる。未充足は3件で、template 値を参照できる場所と `—reporter-by` の条件が実装と合わない（DC-002）、`task.steps` での analysis の制約と部分成功を扱う例が足りない（DC-003）、同じ禁止の言い直しが残る（DC-004）。
- `F007` [minor/`vp-qe-omissions-consistency`; line=29]: template 値を参照できる場所を `task` 全体としているが、実装が展開するのは `task.description`、`task.command`、`task.precondition.command`、`task.steps[]` の `command` と `completion.path` / `field`、`task.analysis.description` だけである。`task.paths`・`task.targets`・agent の nickname に `{{...}}` を書いても展開されずそのまま残るため、展開される項目を列挙する必要がある。
- `F008` [minor/`vp-qe-omissions-consistency`; line=91]: `—reporter-by` は Run と review の両方の reporter を差し替えるとあるが、`task.analysis` のない command Job では使えない。`task.review` を宣言した Job でもこの指定は子の実行へ渡り、`—reporter-by requires task.analysis on a command Job.` で失敗する。この場合は `task.review.agent.reporter` で指名する、という条件を書く必要がある。
- `F009` [minor/`vp-ux-readability`; line=102]: checkpoint を進める状態として `noop` が説明なしに現れる。71行の状態の説明は `succeeded`・`partial`・`failed` だけで、52行の「対象が0件の場合の扱い（no-op）」や、Run を作らない precondition の skip との違いが分からない。`noop` は成功したが成果物に変更がなかった Run の状態であると、初出で1文の説明を添える必要がある。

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
