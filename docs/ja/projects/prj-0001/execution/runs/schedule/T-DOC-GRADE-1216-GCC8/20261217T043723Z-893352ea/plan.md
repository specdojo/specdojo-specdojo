---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-gcc8-20261217t043723z-893352ea
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-GCC8
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/waza-guide.md
---

# Review Plan: T-DOC-GRADE-1216-GCC8

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: 技の全体ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: CLI の全体像と技ごとのガイドへの案内を示す
- `path`: `cli:docs/ja/specdojo/guides/waza-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-GCC8/20261217T043723Z-893352ea/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/waza-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.waza-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 3 回試して失敗した（最後の run id: `review-prj-0001-T-DOC-GRADE-1216-GCC8-932970b246-20261217T043711Z-a3`; cli:docs/ja/specdojo/guides/waza-guide.md: exit 75: grade run remaining: ../specdojo-cli/docs/ja/specdojo/guides/waza-guide.md）。runner はこの review タスクを完了にせず blocked にする
- 鮮度: 最新でない（評価対象の `content_hash` が評価結果の `content_hash` と一致しない）。以下は変更前の内容に対する評価結果であり、現在の内容の評価ではない
- `verdict`: `needs-work`
- `score`: 87
- `graded_at`: 2026-12-17T02:03:07.257Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 2 / minor 12 / note 0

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
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 3 | 75 |
| `vp-ux-readability` | 3 | 75 |
| `vp-ux-user-flow` | 3 | 75 |

finding:

- `F001` [major/`vp-arc-cross-document-consistency`; line=161]: 「プロジェクトに紐づくコマンドは、次の順序で解決します」と一律に書いて `current_project` を3番目に置いていますが、catalog・schedule・build・register の実装は `current_project` を参照せず `projects` の先頭を使い、job は先頭へのフォールバックを持ちません。specdojo:specdojo-config-reference も「一部のコマンドは `current_project` を参照せず…複数 project では `—project` を明示してください」と記しています。「通常は `current_project` を使います」に従うと複数 project の構成で別 project を生成・更新するおそれがあるため、例外と `—project` の明示を追記する必要があります。
- `F002` [minor/`vp-arc-cross-document-consistency`; line=193]: 「全生成物をまとめて更新したい場合は `specdojo build` を使います」とありますが、specdojo:command-reference の「watch / build」は「schedule は track の明示と上書きの判断が必要なため、一括 `build` に含めません」としています。strategy を変えた後に一括 build だけで済むと誤解されるため、schedule が対象外であることを添える必要があります。
- `F003` [minor/`vp-arc-cross-document-consistency`; line=221]: register を「立ち上げ時の未整理事項と進行中の計画外事項を扱い」と schedule に並べて説明していますが、specdojo:exec-operation-guide の「実行経路の使い分け」は、register を業務の起点・着手承認・完了判断を担う親、schedule をその子とし「同格の 2 経路ではなく」と明記しています。epic を起点とする現在の役割に合わせて直す必要があります。
- `F004` [minor/`vp-arc-conciseness`; line=35]: `where` の7種類の列挙と `specdojo where exec —project prj-0001` の例は、specdojo:command-reference の「保存先の確認（where）」とほぼ同じ内容です。種類が増えるたびに2か所の更新が要るため、用途の1文と参照に縮められます。
- `F005` [minor/`vp-arc-conciseness`; line=157]: `project_context` の既定値、空配列の意味、`depends_on` などへ影響しないことの説明は、specdojo:specdojo-config-reference の「projectの非パスキー」と重複しています。設定リファレンスへの参照に置き換えても判断情報は失われません。
- `F006` [minor/`vp-dev-implementation-readiness`; line=203]: `deliverable scaffold` は `dct-*.yaml` を辿って成果物本体を一括生成すると説明していますが、実装は `kind: work` で `path` を持つ項目だけを生成し、`control` と `generated` を対象外にします。カタログにあるのに作られないファイルの理由が分からないため、対象条件を追記する必要があります。
- `F007` [minor/`vp-dev-implementation-readiness`; line=209]: `*-template.md` と `*-template.yaml` の両方について `frontmatter_template` を平坦化すると書いていますが、YAML template で展開されるのは `metadata_template` です。template がない場合の YAML の雛形にも、次の行が挙げる `based_on`・H1・`overview`・`_TODO_` は入りません。Markdown と YAML の違いを書き分ける必要があります。
- `F008` [major/`vp-qe-done-criteria`; line=161]: 完了条件 DC-002（今の実装・ほかの正本と食い違わないこと）を満たしていません。project の解決順序が catalog・schedule・build・register・job の実装および specdojo:specdojo-config-reference の注意書きと一致しないため、例外を反映する必要があります。
- `F009` [minor/`vp-qe-omissions-consistency`; line=215]: `build` に含めない理由を「記入済みの本文を上書きしてしまうため」としていますが、直前の表は「すでにファイルが存在する場合は上書きしない（`—force` を指定した場合のみ）」としており、理由が成り立ちません。既定では既存ファイルを飛ばす動作と整合する理由に直す必要があります。
- `F010` [minor/`vp-qe-omissions-consistency`; line=62]: 「生成系動詞の標準」は、動詞の使い分けと再実行・上書きの原則をこの guide で定めており、command-reference もここを参照先にしています。対応する standard はなく、guide 記述標準の禁止事項「規範を guide で新規に定義・再定義しない」に触れます。規範は standard へ移して参照するか、現行コマンドの読み方の説明に改める必要があります。
- `F011` [minor/`vp-ux-readability`; line=183]: 代表フローの手順2は「`sch-strategy-launch.yaml` を用意し」とだけあり、用意する方法と前提（epic の範囲、`approach_rules`、`schedule strategy generate`）を示していません。ほかの手順は実行コマンドがあるのにここだけ進め方が途切れるため、生成コマンドか Quick Start の該当節への案内をこの手順に添える必要があります。
- `F012` [minor/`vp-ux-user-flow`; line=54]: 「技の名前」で評定（`grade`）と講評（`review`）を技として紹介していますが、直後の「技ごとのガイド」の表にはこの2つの行がなく、本文のどこからも specdojo:review-guide へ辿れません。技ごとの操作ガイドへの入口という目的に照らし、行を追加する必要があります。
- `F013` [minor/`vp-ux-user-flow`; line=129]: 「プロジェクト設定」の章に、全キーと既定値を持つ specdojo:specdojo-config-reference への参照がありません。例にない `roles_path` や `repos` などを調べたい読者が行き先を見失うため、章の冒頭で案内する必要があります。
- `F014` [minor/`vp-ux-language-consistency`; line=46]: 表の「CLI の機能」列で `review` を `register`・`exec`・`grade` と同じ形式で並べていますが、トップレベルの `specdojo review` コマンドはなく、存在するのは登録簿の状態を変える `register review` です。コマンドと誤解されるため、review は exec で実行する段であることを明記する必要があります。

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
