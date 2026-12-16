---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-ecmb-20261216t224224z-1eddc78f
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-ECMB
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/rulebook-authoring-standard.md
---

# Review Plan: T-DOC-GRADE-1216-ECMB

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: Rulebook 記述標準
- `depends_on`:
  - [[specdojo:standard-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: rulebook の構成と書き方の決まりを定める
- `path`: `cli:docs/ja/specdojo/standards/rulebook-authoring-standard.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-ECMB/20261216T224224Z-1eddc78f/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/standards/rulebook-authoring-standard.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.rulebook-authoring-standard.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-DOC-GRADE-1216-ECMB-880ee1c9b2-20261216T224012Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `needs-work`
- `score`: 89
- `graded_at`: 2026-12-16T22:42:22.588Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 1 / minor 10 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
| `vp-arc-cross-document-consistency` | 4 | 100 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 4 | 100 |
| `vp-arc-technical-constraints` | 4 | 100 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 4 | 100 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 3 | 75 |
| `vp-dev-implementation-readiness` | 4 | 100 |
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
| `vp-qe-config-validity` | 2 | 50 |
| `vp-qe-done-criteria` | 3 | 75 |
| `vp-qe-omissions-consistency` | 3 | 75 |
| `vp-qe-verifiability` | 3 | 75 |
| `vp-ux-language-consistency` | 3 | 75 |
| `vp-ux-readability` | 4 | 100 |
| `vp-ux-user-flow` | 4 | 100 |

finding:

- `F001` [minor/`vp-arc-conciseness`; line=30]: `deliverable_type` の列挙値に加え、`status` と `target_format` の許可値も表に並べているが、直前で許可項目・値制約の正本を `rulebook-frontmatter.schema.yaml` と定めている。`standard-authoring-standard.md` の「schema で機械検証する制約を本文に二重定義しない」にも反するため、値の列挙を削って schema とドキュメントメタ情報標準への参照にする。
- `F002` [minor/`vp-arc-conciseness`; line=41]: 「index は扱う内容で分類し、`project` はプロジェクトの管理文書に限る」は、ドキュメントメタ情報標準の `共通原則` にある「index も扱う内容と同じ分類にする」「`project` をプロダクト仕様の受け皿にしない」の再掲である。値の意味は 24 行で同標準へ参照済みなので、この文を削り、記法部品も種別を宣言するという固有の規則だけを残す。
- `F003` [minor/`vp-arc-conciseness`; line=111]: 「共通事項は上位ドキュメントを SSOT とし、重複記載を避ける」は、77 行の「重複を避けるため共通事項は上位（index）を SSOT とする方針を記載する」と同じ判断の言い直しである。どちらか一方にまとめる。
- `F004` [minor/`vp-dev-change-impact`; line=152]: 適用範囲には `rulebooks/＜authority＞/` 配下の rulebook も含むのに、追加・改名時は一律に `pm-review-viewpoints.yaml` へ ID を追加するとしている。検証の `collectRulebookIds` は `docs/ja/specdojo/rulebooks/` 直下しか読まないため、利用者作成の rulebook の ID を追加すると `unknown-rulebook` のエラーになる。この手順と検証の対象を直下の同梱 rulebook（`specdojo:`）に限ると明記する。
- `F005` [minor/`vp-dev-testability`; line=142]: `運用ルール` に、rulebook の作成・変更後に必ず実行する `npm run lint:fm`（Frontmatter の schema 検証）と `npm run lint:md` が書かれていない。示されているのは ready の YAML / JSON 系統向けの enum 検査と追加・改名時の検証だけで、Markdown 系統や draft の rulebook を直した人は確認方法が分からない。`standard-authoring-standard.md` の `運用ルール` と同様に 1 行で示す。
- `F006` [minor/`vp-qe-done-criteria`; line=23]: 完了条件 4 件のうち DC-001・DC-002・DC-004 に軽微な不足が残る。DC-001 は schema の許可値の二重定義と章番号だけの参照、DC-002 は利用者作成の rulebook に観点定義の手順を当てはめると検証エラーになる点、DC-004 は許可値・分類規則・SSOT 方針の重複が原因である。前回の major の原因は解消し、残りは局所的な修正で済むため severity を minor に下げる。
- `F007` [minor/`vp-qe-verifiability`; line=61]: 「不要な章は省略可」とあるが、直下の表には必須（○）の章があり、必須章も省略できるのか判定できない。省略できるのは `任意` の章だけか、必須章を省略できる条件は何かを明記する。
- `F008` [minor/`vp-qe-omissions-consistency`; line=84]: 17 行で章への参照は番号のみにせず章タイトルで書くと定めながら、84 行と 88 行では「2 章の名前」「2 章には規則を置かない」と番号だけで参照している。この章は `任意` で、省略すると 2 章は `ファイル命名・ID規則` になり対象がずれるため、66 行の表と同じ `位置づけ系の章` と書く。
- `F009` [minor/`vp-qe-omissions-consistency`; line=113]: 改訂・廃止の担当 Role code はドキュメントメタ情報標準に従うとした直後に、各 rulebook が役割分担を定義するとしており、共通の分担と何を分けて書くのか決まらない。110 行の、作成・確認・承認の役割の割り当てを成果物の本文に求めない規則との境界も示されていない。rulebook に書くのは系統固有の追従対象と共通の分担と異なる担当だけ、のように範囲を限定する。
- `F010` [minor/`vp-ux-language-consistency`; line=137]: 禁止事項では共通ラベルを `_TODO_:`・`_UNDECIDED_:`・`_ASSUMPTION_:` とコロン付きで示すが、118〜120 行の定義はコロンなしである。文字どおり読むと定義どおりの表記が独自ラベルとして禁止される。`standard-authoring-standard.md` と同じく、3 つは単体でもコロン付きでもよく、`_CONTEXT_:` だけコロンを必須とする形にそろえる。
- `F011` [major/`vp-qe-config-validity`; line=118]: 未解決の _TODO_ / _ASSUMPTION_ が残っています。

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
