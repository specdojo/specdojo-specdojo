---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-h94s-20261217t044505z-4377e081
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-H94S
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/docs-structure-guide.md
---

# Review Plan: T-DOC-GRADE-1216-H94S

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: ドキュメント構成ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 文書の分類・配置と管理の単位を示す
- `path`: `cli:docs/ja/specdojo/guides/docs-structure-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-H94S/20261217T044505Z-4377e081/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/docs-structure-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.docs-structure-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 3 回試して失敗した（最後の run id: `review-prj-0001-T-DOC-GRADE-1216-H94S-44344ad086-20261217T044454Z-a3`; cli:docs/ja/specdojo/guides/docs-structure-guide.md: exit 75: grade run remaining: ../specdojo-cli/docs/ja/specdojo/guides/docs-structure-guide.md）。runner はこの review タスクを完了にせず blocked にする
- 鮮度: 最新でない（評価対象の `content_hash` が評価結果の `content_hash` と一致しない）。以下は変更前の内容に対する評価結果であり、現在の内容の評価ではない
- `verdict`: `needs-work`
- `score`: 80
- `graded_at`: 2026-12-17T01:16:25.190Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 5 / minor 14 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 2 | 50 |
| `vp-arc-cross-document-consistency` | 2 | 50 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 2 | 50 |
| `vp-arc-technical-constraints` | 3 | 75 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 4 | 100 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 4 | 100 |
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
| `vp-qe-done-criteria` | 2 | 50 |
| `vp-qe-omissions-consistency` | 2 | 50 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 3 | 75 |
| `vp-ux-readability` | 3 | 75 |
| `vp-ux-user-flow` | 3 | 75 |

finding:

- `F001` [major/`vp-arc-cross-document-consistency`; line=233]: 実行記録のパスを「リポジトリの根から 200 文字以内を目安」としているが、参照先の specdojo:plan-result-lifecycle-guide の「run ID」は「160 文字以内」とし、src/exec/record-path-budget.ts の RUN_RECORD_PATH_BUDGET も 160 である。本書に従うと 161〜200 文字の記録が path-too-long で検査に落ちるため、数値を削って参照だけにするか 160 に直す。
- `F002` [minor/`vp-arc-cross-document-consistency`; line=456]: 「プロダクト文書の doc id による参照」を扱わない範囲とし targets はパスで指定するとしているが、specdojo:specdojo-config-reference の「repos のキー」は、index lookup と exec の doc id の targets を宣言したリポジトリの docs/ から探し ＜repo＞:＜path＞ に解決すると定めている。対応済みの機能なので制約の一覧から除き、参照に置き換える。
- `F003` [minor/`vp-arc-technical-constraints`; line=456]: 「次の範囲は扱いません」の先頭にあるプロダクト文書の doc id 参照は、src/shared/repo-ref.ts の resolveDocIdAcrossRepos などで実装済みであり、現行の技術制約として誤っている。doc-index.json に入らないことと、参照を解決できないことを分けて書き直す。
- `F004` [major/`vp-arc-conciseness`; line=603]: branch-only の扱い（push・PR を runner が行わない、prune で消さない、保持済み branch があると停止する）は specdojo:specdojo-config-reference の「repos のキー」とほぼ同文の再掲である。squash merge で Refs: を残す指示も 506・525・555・603 行で言い直している。branch-only の詳細は参照に置き換え、squash の指示は1か所にまとめる。
- `F005` [minor/`vp-arc-conciseness`; line=643]: 修飾付き wikilink の URL 置き換えとプロジェクトの入口の解決規則は、specdojo:specdojo-config-reference の「リポジトリをまたぐ wikilink」の再掲である。分担の判断だけを残し、解決規則は参照に置き換える。
- `F006` [minor/`vp-arc-conciseness`; line=386]: 別リポジトリ構成を既定とすることと、その理由（Git 履歴からの分離）を 47・52・386・392 行で繰り返している。「構成の選び方」か「採用条件」の一方にまとめる。
- `F007` [minor/`vp-arc-conciseness`; line=349]: prj-0001 の週報 routine が無効であることと、361 行の prj-0001 の旧 archive/ の移行経緯は、配置を設計する利用者の判断に要らない特定プロジェクトの事情である。削っても判断情報は失われない。
- `F008` [major/`vp-arc-single-responsibility`; line=466]: 「result によるトレーサビリティ」「複数リポジトリの worktree と統合順序」「複数リポジトリの統合の失敗と再開」は配置ではなく exec の統合・復旧・commit 追跡の運用で、読者（実行・監視の担当）も利用時点（統合時・障害時）も異なる。境界候補は「採用条件・レイアウト・文書の配置」を本書に残し、統合・再開・Refs: を複数リポジトリ運用のガイドへ分ける形である。分割時は branch-workflow-guide、exec-worktree-guide、exec-operation-guide、specdojo-config-reference の章参照と、カタログの更新が要る。
- `F009` [minor/`vp-arc-single-responsibility`; line=427]: doc-index.json の schema の契約と VS Code 拡張の版管理の約束は、CLI・拡張の開発者向けの主題であり、文書の配置を設計する読者の責務に寄与しない。schema または拡張側の文書へ移し、参照だけを残す。
- `F010` [minor/`vp-dev-implementation-readiness`; line=495]: trace 表の例は6列だが、src/exec/repo-trace.ts は integration branch の後に exec branch と state を加えた8列を出力する。597 行の「exec branch 名、状態を記録する」とも合わず、手で記録する読者が未統合かどうかを残せないため、例に2列を加える。
- `F011` [major/`vp-qe-done-criteria`; line=233]: DC-002（今の実装・schema・ほかの正本と食い違わないこと）を満たさない。パス長の 200 文字（実装は 160）、433 行の存在しない packages/vscode-specdojo、456 行の実装済みの doc id 参照、495 行の trace 表の列、618 行の ff の扱いが現行実装とずれている。
- `F012` [major/`vp-qe-omissions-consistency`; line=433]: 「移行が終わるまでは、このリポジトリの packages/vscode-specdojo に同じ内容を置きます」とあるが、specdojo-cli の packages/ には docs-lint と docs-site しかない。CHANGELOG でも拡張は specdojo/specdojo-vscode へ分離済みである。存在しない置き場を案内しているため、この文を削る。
- `F013` [minor/`vp-qe-omissions-consistency`; line=618]: 再開時に統合先を取り込まないプロダクトを統合済みと branch-only だけとしているが、src/exec/repo-integration-sync.ts は ff も取り込まずに飛ばす。例外に ff を加える。
- `F014` [minor/`vp-qe-omissions-consistency`; line=427]: 「10.3.1.」が ### で書かれ、親の「10.3.」と同じ見出しレベルになっている。章番号の階層と合わせて #### にする。
- `F015` [minor/`vp-qe-omissions-consistency`; line=595]: 統合順序の番号付きリストと 523 行からの確認手順が「である」体で、周囲の「です・ます」体と混在している。specdojo:guide-authoring-standard の「記述ガイド」は1つの guide 内での混在を禁じているため、文体を揃える。
- `F016` [minor/`vp-ux-readability`; line=452]: 「現行実装の扱い」の表は、「Job と routine」の行などで、リポジトリの宣言、revision の解決、checkpoint、統合テスト、定期 grade を1セルに詰めており、初見の読者が必要な条件を拾いにくい。長い行は表から出し、箇条書きか小見出しに分ける。
- `F017` [minor/`vp-ux-user-flow`; line=56]: 翻訳の translated_from の記録と古さの確認が「構成の選び方」の中にあり、リポジトリ構成の選択とつながらないため、翻訳の扱いを探す読者が見出しから見つけられない。翻訳を扱う文書へ移すか、独立した小見出しにする。
- `F018` [minor/`vp-ux-language-consistency`; line=468]: 定義済みの「プロダクトリポジトリ」「プロジェクトリポジトリ」に対し、「result によるトレーサビリティ」の章では「app 側」「SpecDojo 側」を使っている。「SpecDojo 側」は SpecDojo 本体とも読めるため、定義済みの用語に統一する。
- `F019` [minor/`vp-ops-operability`; line=618]: ff のプロダクトは再開時に統合先を自動で取り込まないため、統合先が先に進んで止まった場合は利用者が履歴を整理してから再開する必要がある（specdojo:specdojo-config-reference の「repos のキー」）。本書の記述では runner が取り込むと読め、再開しても同じ検査で止まるため、ff の復旧方法か参照を加える。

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
