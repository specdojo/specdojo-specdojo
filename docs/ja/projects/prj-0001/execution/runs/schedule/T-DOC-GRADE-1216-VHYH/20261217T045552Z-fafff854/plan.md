---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-vhyh-20261217t045552z-fafff854
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-VHYH
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/exec-operation-guide.md
---

# Review Plan: T-DOC-GRADE-1216-VHYH

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: exec運用ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: タスクの実行・再開・失敗への対処の手順を示す
- `path`: `cli:docs/ja/specdojo/guides/exec-operation-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-VHYH/20261217T045552Z-fafff854/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/exec-operation-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.exec-operation-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 3 回試して失敗した（最後の run id: `review-prj-0001-T-DOC-GRADE-1216-VHYH-0257a89bdf-20261217T045540Z-a3`; cli:docs/ja/specdojo/guides/exec-operation-guide.md: exit 75: grade run remaining: ../specdojo-cli/docs/ja/specdojo/guides/exec-operation-guide.md）。runner はこの review タスクを完了にせず blocked にする
- 鮮度: 最新でない（評価対象の `content_hash` が評価結果の `content_hash` と一致しない）。以下は変更前の内容に対する評価結果であり、現在の内容の評価ではない
- `verdict`: `needs-work`
- `score`: 84
- `graded_at`: 2026-12-17T01:21:10.004Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 3 / minor 14 / note 0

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
| `vp-qe-config-validity` | 2 | 50 |
| `vp-qe-done-criteria` | 2 | 50 |
| `vp-qe-omissions-consistency` | 2 | 50 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 3 | 75 |
| `vp-ux-user-flow` | 3 | 75 |

finding:

- `F001` [minor/`vp-arc-cross-document-consistency`; line=827]: 本書は「指定した doc id が成果物カタログで解決できない場合もエラー」とするが、specdojo:command-reference の `—approach` の説明は、既存文書を文書索引と frontmatter から、新規文書を `—target-path` と `—target-rulebook` から解決できるとしており、`src/register/deliverable-target.ts` もそのとおり受け付ける。カタログなしで解決できる条件を本書に反映するか、command-reference への参照に置き換える。
- `F002` [minor/`vp-arc-cross-document-consistency`; line=94]: 本書は統合時に merge 対象と重ならない root の stage 済み変更を保持して続行するとするが、specdojo:schedule-operation-guide の「auto実行中の注意点」の表は「root index に stage 済み変更がある場合は merge 前に停止する」とし、相反する。実装は重ならない変更を退避して続行するため、Schedule実行運用ガイド側を直し、どちらか一方を正本として参照する。
- `F003` [minor/`vp-arc-conciseness`; line=517]: 統合段だけを再開すると agent を起動せず、merge 済みなら再 merge しないという説明が、「blockedタスクの復帰」の表と本文、「executor / reporter pipelineの実行と復旧」の失敗表と本文、「register実行の再開」の表と本文で繰り返されている。再開段の動作を1か所にまとめ、ほかは参照にできる。
- `F004` [minor/`vp-arc-conciseness`; line=419]: 「完了済みタスクの再実行」の、完了判定を取り消すなら `reopen` してから実行し、追加作業だけなら新しい task にするという説明は、直前の「完了済みタスクをtodoに戻す」の冒頭とコマンド例の言い直しである。この節は軽量実行の説明だけを残し、`reopen` は前節への参照にできる。
- `F005` [minor/`vp-arc-conciseness`; line=844]: 「実行手順の流れ」の `register add` の例は、「個票の起票と approach・target の指定」の例と `—difficulty` の有無以外は同じである。起票の例はどちらか一方に残し、他方は参照にできる。
- `F006` [minor/`vp-arc-single-responsibility`; line=728]: 「register の todo から approach で成果物・kata を作る・直す手順」は、起票、approach の選択、文脈の記入から確定までを扱う成果物作成者向けの手順で、実行の監視・復旧という本書の中心と独立して参照・更新できる。この章全体を境界候補として独立した guide へ分け、本書には経路選択からの参照だけを残すことを検討する。分割時は本書の「この文書で分かること」と、この章を参照するガイドの更新が要る。
- `F007` [minor/`vp-dev-implementation-readiness`; line=654]: 再開条件の表は executor が `failed` で再開できない場合を「準備段の記録がなく」に限っているが、`src/exec/register-resume.ts` は準備段が `succeeded` と記録されていても executor が `failed` なら再開を拒否し、通常の再実行を促す（未完了の申告がある場合を除く）。準備段の記録の有無によらない条件として書き直す。
- `F008` [major/`vp-qe-done-criteria`; line=815]: 完了条件 DC-003（目的の作業を本文と参照先だけで終えられること）を満たさない。章題は kata を「作る」手順を掲げるが、新規作成用の approach が本文になく、読み手は新しい kata を作る個票を起票できない。DC-001・DC-002・DC-004 にも未充足が残る。
- `F009` [major/`vp-qe-omissions-consistency`; line=815]: 章題と導入は kata を「作る・直す」手順とするが、approach の表には `*-maintenance` しかなく、新規作成用の `rulebook-authoring`・`recipe-authoring`・`sample-authoring`・`template-authoring` と手本を渡す `—source` が載っていない。直後の節は索引で解決できない kata をエラーとするため、register では新しい kata を作れないと誤読される。authoring の行と、対象が未作成でもよい条件を加える。
- `F010` [minor/`vp-qe-omissions-consistency`; line=539]: post-review の遷移表は todo / issue の verdict が `complete` / `complete-with-findings` なら `done` とするが、`src/exec/run/register-post-review.ts` は個票の「作業内容」の表が実績に合わない場合、verdict が完了でも `waiting` にする。この条件が表にも本文にもない。
- `F011` [minor/`vp-qe-omissions-consistency`; line=64]: 見出し「反復可能なJob」に番号がなく、`####` の連番規則に反している。`1.2.1.` を付ける。
- `F012` [minor/`vp-qe-omissions-consistency`; line=15]: 「次に読む文書」に6件が並んでおり、specdojo:guide-authoring-standard の「導入ブロック」が定める直接の後続文書2〜3件を超えている。直接の後続だけに絞る。
- `F013` [minor/`vp-ux-readability`; line=611]: 再開前に統合先を取り込む処理の段落が、取り込みの順序、専用ブランチ、複数リポジトリ、未コミット成果の退避、個票の3方向の合わせ、親検証のやり直し、競合時の巻き戻しを1段落で述べており、再開が拒否される条件を見つけにくい。処理の順序は番号付きリスト、拒否条件は箇条書きか表に分ける。
- `F014` [minor/`vp-ux-readability`; line=262]: trial の比較記録の段落が、置き場、ID の形、旧記録の移行手順、記録項目、検証件数の区分、reporter の失敗分類、採点を続けて述べており、読み手が必要な項目を拾えない。置き場と移行、記録項目の表、採点に分ける。
- `F015` [minor/`vp-ux-user-flow`; line=88]: 「ユースケース別の選び方」の表の後に、`—register-commit` の commit 範囲、checkpoint と stage 済み変更の扱い、grade サイドカーの競合、`—track` の限定が続いており、統合で止まった読者が目次からこれらに到達できない。commit・統合時の作業ツリーの扱いとして別の小見出しに分ける。
- `F016` [minor/`vp-ux-user-flow`; line=550]: 「register実行の再開」の冒頭に、新規の並列実行で項目別に executor を指定する方法と provider の枠の説明があり、再開の説明がその後になる。並列実行の指定はロックと並列の節へ移す。
- `F017` [major/`vp-qe-config-validity`; line=808]: 未解決の _TODO_ / _ASSUMPTION_ が残っています。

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
