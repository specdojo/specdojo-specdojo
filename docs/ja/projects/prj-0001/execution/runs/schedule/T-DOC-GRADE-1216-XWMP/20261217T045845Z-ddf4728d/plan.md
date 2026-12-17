---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-xwmp-20261217t045845z-ddf4728d
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-XWMP
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md
---

# Review Plan: T-DOC-GRADE-1216-XWMP

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: 統括オーケストレーター設計ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: [[specdojo:register-operation-guide]]、[[specdojo:orchestrator-operation-guide]]、[[specdojo:routine-operation-guide]]、[[specdojo:project-move-guide]]
- 個票の `入力`: なし
- `overview`: 複数の project をまとめて進める仕組みの設計を示す
- `path`: `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-XWMP/20261217T045845Z-ddf4728d/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.coordinator-orchestrator-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 3 回試して失敗した（最後の run id: `review-prj-0001-T-DOC-GRADE-1216-XWMP-d70f9a90e9-20261217T045833Z-a3`; cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md: exit 75: grade run remaining: ../specdojo-cli/docs/ja/specdojo/guides/coordinator-orchestrator-guide.md）。runner はこの review タスクを完了にせず blocked にする
- 鮮度: 最新でない（評価対象の `content_hash` が評価結果の `content_hash` と一致しない）。以下は変更前の内容に対する評価結果であり、現在の内容の評価ではない
- `verdict`: `needs-work`
- `score`: 77
- `graded_at`: 2026-12-17T01:12:08.371Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 5 / minor 17 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 2 | 50 |
| `vp-arc-cross-document-consistency` | 2 | 50 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 3 | 75 |
| `vp-arc-technical-constraints` | 4 | 100 |
| `vp-ba-business-value` | 3 | 75 |
| `vp-ba-requirements-completeness` | 4 | 100 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 4 | 100 |
| `vp-dev-implementation-readiness` | 3 | 75 |
| `vp-dev-testability` | 4 | 100 |
| `vp-ops-agent-boundary` | 4 | 100 |
| `vp-ops-operability` | 3 | 75 |
| `vp-ops-release-readiness` | 3 | 75 |
| `vp-pm-control-reporting` | 4 | 100 |
| `vp-pm-dependency-risk` | 4 | 100 |
| `vp-pm-plan-feasibility` | 3 | 75 |
| `vp-po-decision-readiness` | 3 | 75 |
| `vp-po-publication-accountability` | 4 | 100 |
| `vp-po-purpose-alignment` | 4 | 100 |
| `vp-qe-config-validity` | 2 | 50 |
| `vp-qe-done-criteria` | 2 | 50 |
| `vp-qe-omissions-consistency` | 2 | 50 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 3 | 75 |
| `vp-ux-readability` | 3 | 75 |
| `vp-ux-user-flow` | 3 | 75 |

finding:

- `F001` [minor/`vp-po-decision-readiness`; line=311]: 「費用と起票の連鎖の上限の案」は、実装済みの 1 日 10 件の付与と、未実装の起票数・連鎖の深さの上限を同じ「案」として並べており、PO が承認すべき未決事項を見分けられない。決定済みと未決を分け、未決の側に `_UNDECIDED_` などの目印を付ける必要がある。
- `F002` [minor/`vp-pm-plan-feasibility`; line=431]: 「実装の分け方の案」は「次の順に起票します」と未来形だが、監視の部品（`src/register/changes.ts`）、`orchestrator attach`、codex・opencode の型はすでに実装されている。残る作業と終わった作業を区別できず、進捗確認や順序付けの材料として使うと二重起票を招く。
- `F003` [minor/`vp-ba-business-value`; line=5]: 導入文は統括の働きと実装状況だけを述べ、複数の project を個別に見る運用のどの困りごとを解き、利用者の何が減るのかを示していない。導入する価値があるかを判断できるよう、課題と期待効果を 1 文加える必要がある。
- `F004` [major/`vp-arc-cross-document-consistency`; line=5]: 導入文は register の変化の通知（PJR-S7N9）を「設計だけで、実装は未着手」と書くが、`specdojo:command-reference` は `orchestrator attach` と `register changes` を使えるコマンド（experimental）として説明し、`src/orchestrator/attach.ts` と `src/register/changes-command.ts` も存在する。読み手が使える機能を使えないと誤解するため、現状に合わせて直す必要がある。
- `F005` [minor/`vp-arc-cross-document-consistency`; line=306]: 管理される側の `coordinated_by` の宣言を「承認の参照の検査と上限」のためとするが、同じ文書の「付与のときの検査」と `specdojo:command-reference` の `coordinator grant` は、上限を確かめるのは統括の側だけとしている。「と上限」を外す必要がある。
- `F006` [major/`vp-arc-conciseness`; line=84]: 「新しく足すコマンド」のオプションと出力、「同じ形で読む」の refs・鍵・終了コード、「付与のときの検査」の検査と別名の書き換え、「コマンドの形」と「検知」のカーソル・終了コードは、`specdojo:command-reference` の `coordinator`・`register changes`・`orchestrator attach` の説明とほぼ同じ内容である。設計の理由だけを残し、仕様は参照へ置き換えられる。
- `F007` [minor/`vp-arc-conciseness`; line=32]: 「今の実装で確かめた振る舞い」は PJR-PFC7 の時点の調査記録で、足りない 3 点も後の文で「足しました」と打ち消されている。現在の設計判断に要る行だけを残して削れる。
- `F008` [minor/`vp-arc-conciseness`; line=442]: 「子の todo の分け方の案」の中身は前の章の設計の言い直しで、実装済みの項目が大半を占める。登録簿の epic への参照に置き換えられる。
- `F009` [minor/`vp-arc-conciseness`; line=189]: 1 日 10 件の上限を「決まっていること」「付与のときの検査」の表と直後の段落、「費用と起票の連鎖の上限の案」で繰り返し、この段落の中でも相手の側が上限を確かめないことを 2 文続けて述べている。1 か所にまとめられる。
- `F010` [minor/`vp-arc-single-responsibility`; line=320]: 「register の変化の通知」は統括だけでなく各 project のオーケストレーターも使う `orchestrator attach` の設計で、PTY や待ち受けの型など、計画と付与とは読む人も更新の時期も異なる。境界候補はこの章全体を通知の guide として分けること。分ける場合は `specdojo:command-reference` の 2 か所の参照と `src/orchestrator/attach-idle.ts` のコメントの参照先も直す必要がある。
- `F011` [minor/`vp-dev-implementation-readiness`; line=89]: `coordinator plan draft` と `plan approve` のオプションに `—commit` がない。`grant` は計画を作業ツリーではなく Git の refs から読むため、commit せずに起票・承認すると計画を読めず付与できない。`—commit` が要ることと理由を示す必要がある（`plan draft` の `—epic` も載っていない）。
- `F012` [major/`vp-qe-done-criteria`; line=5]: 完了条件のうち、記述が今の実装・schema と食い違わないこと（DC-002）と、同じ説明を 2 か所に持たないこと（DC-004）を満たしていない。通知の「未着手」の記述と schema にない上限のキーを直し、コマンドの仕様は正本への参照にする必要がある。
- `F013` [major/`vp-qe-omissions-consistency`; line=317]: `coordinator.limits.daily_issues` と次の行の `coordinator.limits.max_derivation_depth` を設定の置き場として示すが、`src/shared/coordinator-config.ts` が受け付けるのは `daily_autopilot` だけで、ほかは unknown key の誤りになる。記述どおりに書くと設定の読み込みが失敗するため、未実装と明記するかキー名を外す必要がある。
- `F014` [minor/`vp-qe-omissions-consistency`; line=216]: `coordinator-orchestrator` が受け付ける操作を「許さない操作を止める場所」の 1 行目の範囲だけとするが、同じ節の後の項は統括の project の中で epic・decision・todo の起票と `update` を許すとしており矛盾する。1 行目の範囲に統括の project の中の例外を含める必要がある。
- `F015` [minor/`vp-qe-omissions-consistency`; line=5]: `specdojo:guide-authoring-standard` はタイトル直下の目的・概要を 1〜3 文と定めるが、この導入文は実装状況の列挙を含めて 7 文ある。目的と概要に絞り、実装状況は別の場所へ移す必要がある。
- `F016` [minor/`vp-ux-readability`; line=32]: 見出しは「今の実装で確かめた振る舞い」だが、中身は PJR-PFC7 の時点のもので、承認の参照の欄がない、予約名はどの操作も通る、別の project へは `add` しか書けないなど、現在と異なる行が残る。後の段落まで読まないと過去の状態だと分からないため、見出しと本文で時点を明示する必要がある。
- `F017` [minor/`vp-ux-user-flow`; line=17]: 「次に読む文書」にも本文にも `specdojo:command-reference` と `specdojo:specdojo-config-reference` への参照がない。`—input` の YAML の形や `plan draft` の全オプション、設定キーの正本に、この guide から到達できない。
- `F018` [minor/`vp-ux-language-consistency`; line=444]: 「FRTY の子」のほか「9C2B のとおり」「ERGC の場合」「QYGZ」など、`PJR-` を省いた ID が完全な表記と混在する。FRTY は本文のどこでも説明されておらず、初見の読者は何を指すか分からない。`PJR-XXXX` に統一し、初出で内容を添える必要がある。
- `F019` [minor/`vp-ux-language-consistency`; line=71]: 「流れ」の表の「新規」の列と次の「新しく足すコマンド」の見出しは、すでに実装済みの `coordinator` のコマンドを指している。未実装と読めるため、現在の状態に合う表現へ直す必要がある。
- `F020` [minor/`vp-ops-release-readiness`; line=5]: 「それ以外の新しく足すコマンドと設定は案」とだけ書かれ、`coordinator dashboard` のような実装済みのものと、`prj-0000` の配置・1 日分の通し確認・起票の上限のような残りを区別していない。ready にする前に何が残るかを判断できないため、未完了の項目を特定して示す必要がある。
- `F021` [minor/`vp-ops-operability`; line=156]: 承認の取り消しは `register reopen` で計画を開き直すとだけ書かれ、すでに付与済みの項目の扱いがない。夜間実行は項目の `autopilot: approved` で選ぶため、計画を開き直しても付与済みの項目は実行の対象に残る。各項目の `register update —autopilot -` も要ることを示す必要がある。
- `F022` [major/`vp-qe-config-validity`; line=399]: 未解決の _TODO_ / _ASSUMPTION_ が残っています。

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
