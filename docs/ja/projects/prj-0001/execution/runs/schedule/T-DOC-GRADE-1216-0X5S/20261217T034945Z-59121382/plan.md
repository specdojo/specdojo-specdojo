---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-0x5s-20261217t034945z-59121382
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-0X5S
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/review-guide.md
---

# Review Plan: T-DOC-GRADE-1216-0X5S

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: レビューガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: レビューの進め方と採点との分担を示す
- `path`: `cli:docs/ja/specdojo/guides/review-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-0X5S/20261217T034945Z-59121382/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/review-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.review-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-DOC-GRADE-1216-0X5S-d02fa73e82-20261217T034717Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `pass`
- `score`: 91
- `graded_at`: 2026-12-17T03:49:42.928Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 0 / minor 8 / note 0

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

- `F001` [minor/`vp-arc-cross-document-consistency`; line=338]: パスの run ID を「先頭の項目 ID を除いた UTC と識別子」だけで説明しているが、本文 360 行目の手順で使う `exec plan —task` はタスク ID をそのまま run ID にするため、plan は `runs/schedule/` のタスク ID の下の `fixed/plan.md` に生成される。specdojo:plan-result-lifecycle-guide の「run ID」も、run ID が項目 ID と同じ run のディレクトリ名を `fixed` と定めている。固定名の run の例外を加え、`exec run —plan` には `exec plan` が `Generated:` で表示したパスを渡すと書く。
- `F002` [minor/`vp-arc-conciseness`; line=354]: review result が `exec claim` の時点で scaffold されるという説明が本文 219 行目と 354 行目にあり、schedule と register の置き場のパスも本文 306・354・378 行目で繰り返している。scaffold の説明と置き場をそれぞれ 1 か所にまとめ、ほかは参照にする。
- `F003` [minor/`vp-arc-conciseness`; line=270]: 自動 grade が `—if-busy wait` と `—isolate-pipeline-state` を使うという説明は、specdojo:command-reference の「grade」にも「Schedule の review 前の grade」の扱いとして書かれている。review の判断には要らない内部の仕組みなので、コマンドリファレンスへの参照に置き換える。
- `F004` [minor/`vp-arc-single-responsibility`; line=150]: 「grade と共有する評価属性・rubric」は、観点定義を保守する人が観点の追加や rubric 改訂のときに使う内容で、review 実施者が完了可否を判断する時点の内容とは読者も更新契機も異なる。境界候補は「grade が評価する観点」の章と「共通観点とプロジェクト差分」を独立した grade・観点定義のガイドへ移すことで、分ける場合は dct-framework-docs への登録と、review-guide を参照する用語集・コマンドリファレンス・全体概要ガイドのリンク先の見直しが要る。
- `F005` [minor/`vp-dev-implementation-readiness`; line=356]: `exec run —plan` で schedule のタスクを review する 3 段の手順に、`exec claim` と `exec complete` がない。この経路は claim・complete のイベントを記録しないため（specdojo:schedule-operation-guide の「planを確認してから実行する」）、手順どおりに終えてもタスクは完了にならない。前後の claim・complete を手順に加えるか、同ガイドの該当節へリンクする。
- `F006` [minor/`vp-qe-done-criteria`; line=338]: 完了条件のうち DC-002 と DC-004 が残る。DC-002 は `exec plan —task` の plan が `fixed` ディレクトリに置かれる実装と run ID の説明が合わず、DC-004 は scaffold の時点と result の置き場の説明が複数箇所にある。前回 major の根拠とした文体の混在、schema の値の欠落、判断の多重の言い直しは解消し、残りは局所的な補足と整理で直るため severity を minor に下げる。
- `F007` [minor/`vp-qe-omissions-consistency`; line=265]: `content_hash` が一致すれば既存の評価結果を使うとあるが、本文 201 行目は、本文が同じでも突き合わせ先が変わった grade を現在品質の根拠に使わないとしている。この場合は自動 grade が動かず、review の鮮度確認で `grade-stale` となってタスクが blocked になり、再実行しても解消しない。突き合わせ先だけが変わったときは先に `grade run` を流す必要があることと、対象種別（`—target`）が違う既存の結果は再評価されることを書く。
- `F008` [minor/`vp-ux-readability`; line=423]: 旧語彙の移行を、`verdict_definitions` と `review_verdict` の 4 組、`decision.recommendation` の 3 値の順に 1 段落で続けており、自分の旧値の移行先を拾いにくい。本文 269 行目の再開時の扱い（grade の確認、サイドカーの取り込み、指示への追記、executor からの流し直し）と、本文 404 行目の verdict の説明も論点が多い。移行先は旧値と新値の表に、ほかは項目ごとの箇条書きに分ける。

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
