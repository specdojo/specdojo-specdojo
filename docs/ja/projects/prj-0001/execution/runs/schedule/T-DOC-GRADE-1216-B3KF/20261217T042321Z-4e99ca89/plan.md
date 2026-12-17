---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-b3kf-20261217t042321z-4e99ca89
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-B3KF
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/practice-system-composition-guide.md
---

# Review Plan: T-DOC-GRADE-1216-B3KF

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: 型の構成ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: [[specdojo:specdojo-overview-guide]]、[[specdojo:docs-structure-guide]]
- 個票の `入力`: なし
- `overview`: 型の種別・役割と成果物との関係を示す
- `path`: `cli:docs/ja/specdojo/guides/practice-system-composition-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-B3KF/20261217T042321Z-4e99ca89/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/practice-system-composition-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.practice-system-composition-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 3 回試して失敗した（最後の run id: `review-prj-0001-T-DOC-GRADE-1216-B3KF-e699ed9e26-20261217T042308Z-a3`; cli:docs/ja/specdojo/guides/practice-system-composition-guide.md: exit 75: grade run remaining: ../specdojo-cli/docs/ja/specdojo/guides/practice-system-composition-guide.md）。runner はこの review タスクを完了にせず blocked にする
- 鮮度: 最新でない（評価対象の `content_hash` が評価結果の `content_hash` と一致しない）。以下は変更前の内容に対する評価結果であり、現在の内容の評価ではない
- `verdict`: `needs-work`
- `score`: 83
- `graded_at`: 2026-12-17T01:33:28.679Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 1 / minor 14 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
| `vp-arc-cross-document-consistency` | 3 | 75 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 3 | 75 |
| `vp-arc-technical-constraints` | 3 | 75 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 4 | 100 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 3 | 75 |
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
| `vp-qe-config-validity` | 2 | 50 |
| `vp-qe-done-criteria` | 3 | 75 |
| `vp-qe-omissions-consistency` | 3 | 75 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 3 | 75 |
| `vp-ux-readability` | 3 | 75 |
| `vp-ux-user-flow` | 3 | 75 |

finding:

- `F001` [minor/`vp-arc-cross-document-consistency`; line=41]: 索引の走査範囲を「利用リポジトリ」と「package」の2スコープとし、両者の間の優先だけを説明しているが、`specdojo:docs-structure-guide` の「現行実装の境界」は「利用リポジトリ → 本体の作業版 → npm 同梱」の3段とし、`src/docs/doc-index.ts` も `repos` に宣言した本体リポジトリを中間のスコープとして走査する。宣言済み本体リポジトリの段と優先順を加える必要がある。
- `F002` [minor/`vp-arc-technical-constraints`; line=35]: variant package に `construction-dojo:` などの authority を使い、育てた kata を ID とパスを変えずに package へ移せると述べているが、現行の `src/docs/doc-index.ts` は package 側の `specdojo:` 以外の authority の ID を索引から除き、`src/kata/authoring.ts` も利用リポジトリの `kata_authority` 以外を解決しない。package へ移した kata が自動では解決されないという制約、または将来の想定であることを明記する必要がある。
- `F003` [minor/`vp-arc-conciseness`; line=33]: authority の付け方、ファイル名に含めない規則、override 時の ID 維持、次段落の配置規則は `specdojo:id-and-file-naming-standard` の authority と配置の規則の再掲である。要点の1文と同標準への参照に置き換えられる。
- `F004` [minor/`vp-arc-conciseness`; line=43]: 旧 `docs/ja/kata/` 配置の互換と次段落の `kata_locale` の解決順は、`specdojo:kata-guide` の「型を作る・直す条件」にほぼ同じ説明があり、`kata_locale` は設定リファレンスにもある。一方を正本と決め、本書は参照に置き換えられる。
- `F005` [minor/`vp-arc-conciseness`; line=105]: 「関連ドキュメント」の5件のうち全体概要・流・approach リファレンスの3件は冒頭の担当表と重複し、ドキュメント構成ガイドは「次に読む文書」と重複する。未掲載のドキュメントメタ情報標準も本文中で参照済みのため、章を削るか担当表へまとめられる。
- `F006` [minor/`vp-arc-single-responsibility`; line=37]: 「npm package からの参照と eject」は索引の走査範囲、旧配置の互換、言語の切り替え、VitePress のステージングの責務まで扱い、冒頭で宣言した「8種の構成・役割・成果物との結びつき」から外れる。境界候補はこの節全体で、eject を扱う `specdojo:kata-guide` または設定リファレンスへ移し、本書には解決の優先順と参照だけを残すとよい。既存文書への移動ならカタログの項目追加は要らず、本書を同梱 Kata の既定参照の根拠とする `bps-init-required` の参照先の見直しが要る。
- `F007` [minor/`vp-dev-implementation-readiness`; line=39]: 変更が必要な文書だけを eject するよう案内しているが、操作コマンド `specdojo kata eject —id ＜id＞` も、その説明がある `specdojo:kata-guide` の「kata の付属ファイル」への案内もない。コマンド例または参照先を添える必要がある。
- `F008` [minor/`vp-dev-change-impact`; line=39]: eject した文書は利用リポジトリ側が常に優先されるため、以後の package 更新が自動では反映されないが、その影響が書かれていない。eject するかどうかの判断に要る結果として明記する必要がある。
- `F009` [minor/`vp-dev-testability`; line=41]: override が採用されたか、package と差があるか、ID が重複していないかを確かめる手段が示されていない。`specdojo kata status` と `specdojo index build` など、確認に使うコマンドかその参照先を添える必要がある。
- `F010` [minor/`vp-qe-done-criteria`; line=33]: 完了条件のうち、guide で規範を再定義しないこと（DC-001）、実装・ほかの正本と食い違わないこと（DC-002）、同じ説明を2か所に持たないこと（DC-004）が、authority・配置の規則の再掲と索引の説明のずれにより満たされていない。
- `F011` [minor/`vp-qe-omissions-consistency`; line=43]: 新旧配置に同じ ID がある場合は「新配置を優先して警告」とするが、直前の段落は同一スコープ内の同じ ID をエラーとしている。`src/docs/doc-index.ts` は `docs/` 配下の新旧両方を同じスコープとして走査するため索引の作成はエラーになり、警告で済むのは kata の個別解決と一覧だけである。どの処理で警告になり、どの処理でエラーになるかを分けて書く必要がある。
- `F012` [minor/`vp-ux-readability`; line=41]: 「resolver」「スコープ」を説明なしに使っており、型の全体像を知りたい初見の読者には、何が package ルートを返すのかが分からない。「SpecDojo CLI が導入済み package の場所を求める処理」のように初出で言い換える必要がある。
- `F013` [minor/`vp-ux-user-flow`; line=37]: rulebook・recipe などの種別を説明する「種別と役割」より前に、それらの ID・配置・eject・索引の解決を説明しており、前提から詳細への順序になっていない。また章名「ガイドの担当と型の識別」からは eject の説明を見つけにくい。この節を種別と紐付けの説明の後へ移すとよい。
- `F014` [minor/`vp-ux-language-consistency`; line=64]: プレースホルダの記法を説明する `_TODO_` がインラインコードで囲まれていないため、表示では下線が消えて斜体の「TODO」になり、実際の記法が読者に伝わらず、未完了の目印とも区別できない。
- `F015` [major/`vp-qe-config-validity`; line=64]: 未解決の _TODO_ / _ASSUMPTION_ が残っています。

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
