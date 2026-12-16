---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-9g8t-20261216t232952z-343ead0d
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-9G8T
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/id-and-file-naming-standard.md
---

# Review Plan: T-DOC-GRADE-1216-9G8T

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: ドキュメントIDおよびファイル命名標準
- `depends_on`:
  - [[specdojo:standard-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 文書の ID とファイル名の決まりを定める
- `path`: `cli:docs/ja/specdojo/standards/id-and-file-naming-standard.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-9G8T/20261216T232952Z-343ead0d/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/standards/id-and-file-naming-standard.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.id-and-file-naming-standard.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-DOC-GRADE-1216-9G8T-8b758da5b5-20261216T232722Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `pass`
- `score`: 90
- `graded_at`: 2026-12-16T23:29:50.526Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 0 / minor 11 / note 0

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
| `vp-dev-implementation-readiness` | 4 | 100 |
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
| `vp-qe-verifiability` | 3 | 75 |
| `vp-ux-language-consistency` | 3 | 75 |
| `vp-ux-readability` | 3 | 75 |
| `vp-ux-user-flow` | 4 | 100 |

finding:

- `F001` [minor/`vp-arc-cross-document-consistency`; line=277]: 「本文の wikilink は参照先の正規IDを書く」だけで、`specdojo:specdojo-config-reference` が定める `＜repo＞:＜id＞` 形式に触れていない。同リファレンスは、修飾しない ID が2つ以上のプロダクトリポジトリにある場合を曖昧とし、`＜repo＞:＜id＞` で書くよう求めている。複数リポジトリで同名のプロダクト文書を参照できる形として、この例外か同リファレンスへの参照を加える。
- `F002` [minor/`vp-arc-cross-document-consistency`; line=485]: 経路Bは旧ファイルを「最小限の内容（H1 と移行先への案内）」へ縮小し、旧IDの参照は「順次」更新が「望ましい」としている。しかし `specdojo:document-metadata-standard` の「文書の改訂・廃止とライフサイクル変更管理」は、冒頭に廃止理由・代替手段・廃止時期を明記することと、`deprecated` の文書を有効な文書の参照先にしないことを求めている。残す内容と参照更新の必須度を同標準に合わせるか、同標準への参照に置き換える。
- `F003` [minor/`vp-arc-cross-document-consistency`; line=126]: 型の文書の配置を一律に `docs/ja/specdojo/＜種類＞s/` と書いているが、`specdojo:philosophy-authoring-standard` と実際の配置は `docs/ja/specdojo/philosophy/` で、末尾に `s` が付かない。規則どおりに置くと誤った場所になるため、philosophy の例外を書く。
- `F004` [minor/`vp-arc-conciseness`; line=600]: 影響調査の置き場・ファイル名・文書IDの表と続く箇条書きは、`imp-business`・`imp-data`・`imp-interface`・`imp-operations` の各 rulebook の「ファイル命名・ID規則」とほぼ同じ内容である。直前で個別の命名は rulebook を正本とすると定めているため、対応表の1行と rulebook への参照に縮め、二重管理をなくす。
- `F005` [minor/`vp-dev-change-impact`; line=474]: 経路Aが更新する参照は wikilink の表示名だけで、ファイル名を含む Markdown の相対リンク（例: `[rulebook-authoring-standard.md](rulebook-authoring-standard.md)`）やカタログの `evidence_refs[].path` を挙げていない。これらは改名で切れるため、旧ファイル名を検索して更新する手順を加える。
- `F006` [minor/`vp-qe-done-criteria`; line=1]: 前回 major とした未充足の要因は解消したが、完了条件のうち、ほかの正本との一致（`＜repo＞:＜id＞` の参照、廃止文書の扱い、philosophy の配置）、本文だけで改名を終えられること、影響調査の命名表の二重記載の解消が未充足である。各観点の指摘を直してから充足を再確認する。
- `F007` [minor/`vp-qe-verifiability`; line=70]: 「無ければ既定言語へフォールバックする」の既定言語がどれかを定めておらず、解決結果を判定できない。実装と `specdojo:document-metadata-standard` は `locales` の宣言順で最初に存在する言語を使うため、その定義を書く。
- `F008` [minor/`vp-qe-omissions-consistency`; line=301]: 探索順の3番目を「参照値と同じ ID の文書（プロダクト文書）」としているが、`catalog validate` が調べる索引はプロジェクトリポジトリの `docs/` だけである。別リポジトリ構成では、カタログに載っていないプロダクト文書を `based_on` に書くと解決エラーになるため、成果物カタログへの登録が要ることを書く。
- `F009` [minor/`vp-qe-omissions-consistency`; line=245]: 型の文書の末尾を8種類に限っているが、`docs/ja/specdojo/defaults/pm-review-viewpoints.yaml` の ID `specdojo:pm-review-viewpoints`（`type: standard`）はどれにも当たらない。既定データの例外を加えるか、適用範囲で扱いを示す。
- `F010` [minor/`vp-ux-readability`; line=547]: 見出しの「（更新）」が「予約語と日本語名称との対応」と「ドキュメント種別とプレフィックスの対応表」に残り、何がいつ更新されたのか、旧版が別にあるのかを読者が判断できない。見出しから削り、変更履歴は Git に任せる。
- `F011` [minor/`vp-ux-language-consistency`; line=553]: 予約語の表にある `rules`（ルール）は、本文の `＜type-suffix＞` の一覧にも接頭辞の表にもなく、どの ID で使う語か分からない。逆に、実際に使う `standard`・`rulebook`・`recipe`・`sample`・`template` は表にない。表を本文の語彙に揃える。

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
