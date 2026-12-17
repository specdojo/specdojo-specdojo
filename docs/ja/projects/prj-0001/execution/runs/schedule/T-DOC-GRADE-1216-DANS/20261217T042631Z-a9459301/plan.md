---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-dans-20261217t042631z-a9459301
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-DANS
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md
---

# Review Plan: T-DOC-GRADE-1216-DANS

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: plan/resultライフサイクルガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 実行の計画と結果の作成から確定までを示す
- `path`: `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-DANS/20261217T042631Z-a9459301/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.plan-result-lifecycle-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 3 回試して失敗した（最後の run id: `review-prj-0001-T-DOC-GRADE-1216-DANS-f43296ffa6-20261217T042619Z-a3`; cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md: exit 75: grade run remaining: ../specdojo-cli/docs/ja/specdojo/guides/plan-result-lifecycle-guide.md）。runner はこの review タスクを完了にせず blocked にする
- 鮮度: 最新でない（評価対象の `content_hash` が評価結果の `content_hash` と一致しない）。以下は変更前の内容に対する評価結果であり、現在の内容の評価ではない
- `verdict`: `needs-work`
- `score`: 82
- `graded_at`: 2026-12-17T01:31:45.917Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 3 / minor 17 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
| `vp-arc-cross-document-consistency` | 3 | 75 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 3 | 75 |
| `vp-arc-technical-constraints` | 4 | 100 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 3 | 75 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 4 | 100 |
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
| `vp-qe-done-criteria` | 2 | 50 |
| `vp-qe-omissions-consistency` | 2 | 50 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 3 | 75 |
| `vp-ux-readability` | 3 | 75 |
| `vp-ux-user-flow` | 3 | 75 |

finding:

- `F001` [minor/`vp-ba-requirements-completeness`; line=363]: 生成ルールの表が schedule の操作だけを扱い、`exec run —register`、Job の実行、`exec resume` の行がない。この文書は出どころを register・schedule・job の3つとしているため、登録簿経路で plan と result がいつ作られ、状態がどこに記録されるかを表から判断できない。行を足すか、参照先を示す必要がある。
- `F002` [minor/`vp-arc-cross-document-consistency`; line=388]: `approach` が指定済みの場合のテンプレートを `xep-＜approach＞-template.md` だけとしているが、`docs/ja/specdojo/exec-templates/` には `xrp-retrofit-template.md`、`xrp-recipe-guided-template.md` など review 用があり、`src/shared/plan-templates.ts` も `mode: review` では `xrp-＜approach＞-template.md` を選ぶ。`approach-reference` がフォールバック規則の参照先を本書としているため、mode 別の2つの形を示す必要がある。
- `F003` [minor/`vp-arc-conciseness`; line=334]: 「リポジトリを分けるときのカタログと grade の結果」は使い方の正本を CLIコマンドリファレンスとしながら、`—map`・`—dry-run`・`skipped` の条件・`path` の形・対象外のカタログの計画を再掲している。同じ説明がリファレンスの `catalog rewrite-repo-paths` にあるため、参照1行に置き換えられる。
- `F004` [minor/`vp-arc-conciseness`; line=253]: 専用ブランチを有効にした project の説明で、`events` 段を専用ブランチの worktree で流すことと `exec move-events` の扱いを箇条書きで述べ、直後の番号付き手順でも言い直している。同じ内容は記録のイベントの版と移行ガイドにもあるため、手順へまとめて重複を減らせる。
- `F005` [minor/`vp-arc-conciseness`; line=480]: `reopen` が過去の run を変更しないことと `exec resume` で続けることを述べた後、次の段落で同じ手順の正本を exec運用ガイドとしている。正本側に同じ記述があるため、本書は新しい run が作られることだけを残して参照にまとめられる。
- `F006` [minor/`vp-arc-single-responsibility`; line=188]: 「既存記録の移行」は、版を上げる時だけ使う運用者向けの手順で、Job の状態・朝報告・見張りの event・trial まで対象にしている。日常の plan と result の生成・命名とは読者も利用時点も異なるため、独立した移行ガイドへの分割を検討する必要がある。
- `F007` [minor/`vp-arc-single-responsibility`; line=292]: npm tarball からの導入確認は、移行の道具を変えた SpecDojo 開発者だけが行う配布物の検証で、plan と result を運用する読者の作業ではない。開発者向けの文書へ移すのが望ましい。
- `F008` [minor/`vp-dev-testability`; line=223]: `exec shorten-run-dirs —dry-run` の出力例が `over 200 characters` となっているが、実装の `formatRunDirectoryShortening` は上限の定数から `over 160 characters` と出す。さらに `runs/ and exec/events/ path budget` の行が例にない。本書の160文字の目安とも食い違い、結果を照合できないため、現行の出力に直す必要がある。
- `F009` [major/`vp-qe-done-criteria`; line=154]: 完了条件「記述が今の実装・schema・ほかの正本と食い違わないこと」を満たしていない。result の文書 ID の接頭辞、review の approach 別テンプレート、`exec shorten-run-dirs` の出力例の3か所が実装と食い違うため、修正が必要である。
- `F010` [major/`vp-qe-omissions-consistency`; line=154]: plan と result の文書 ID をどちらも `xep-＜run ID を小文字にしたもの＞` としているが、実装では result は `xer-`（review は `xrr-`）、review の plan は `xrp-` である。同じ章の固定の名前の run の説明にある `xer-＜タスク ID＞` とも矛盾する。このまま wikilink を書くと result のつもりで plan を指すため、種類と mode ごとの接頭辞に直す必要がある。
- `F011` [minor/`vp-qe-omissions-consistency`; line=373]: `exec run —plan` の result を「plan 名から導出する」としているが、現行の plan はすべて `plan.md` で、実装の `resultForPlan` は同じ run ディレクトリの `result.md` を使う。名前からの導出は旧配置の規則なので、現行の規則に直す必要がある。
- `F012` [minor/`vp-qe-omissions-consistency`; line=290]: 参照が「1.3. 配置の検査」と章番号付きで書かれている。Guide 記述標準は章への参照を章タイトルで記載すると定めており、番号が変わると参照が古くなる。
- `F013` [minor/`vp-ux-readability`; line=392]: 共通規約の保存の段落に、記録の形、保存先、版の計算、agent への復元、エラー時の停止、旧形式の互換、追記位置、別 checkout への引き継ぎが続けて書かれている。利用者が守ること（参照より前に追記する、規約ファイルも引き継ぐ）が埋もれるため、箇条書きに分ける必要がある。
- `F014` [minor/`vp-ux-readability`; line=400]: `specdojo:＜path＞` の説明が1段落に、読み取り元の優先順位、パスへの変換条件、本文の埋め込み、ハッシュへの影響、wikilink との違い、旧記法の互換を詰め込んでいる。どの条件でパスが渡り、どの条件で本文が載るかを表か箇条書きに分けると判断しやすい。
- `F015` [minor/`vp-ux-user-flow`; line=263]: 移さない旧配置の制約（再開・dashboard・archive で探索されないこと）が「専用ブランチを有効にした project」の節の末尾に置かれている。専用ブランチを使わない読者は見落とすため、「`exec/plans`・`results`・`evidence` からの移行」の節へ移す必要がある。
- `F016` [minor/`vp-ux-user-flow`; line=13]: 「この文書で分かること」に、記録の移行と配置の検査が挙がっていない。移行は「命名規則」の章の下にあるため、版を上げて移行手順を探す読者が導入や章名から到達しにくい。
- `F017` [minor/`vp-ux-user-flow`; line=203]: 移行の段の表では、項目 ID をそのまま名前にした run を `item-named-runs` 段が移すとしている。しかし後の節では、先の `run-dirs` 段が `fixed` へ移すため、この段に移すものは残らないとしている。表の `run-dirs` の行に `fixed` への移動を書かないと、移行後の名前を誤解する。
- `F018` [minor/`vp-ux-language-consistency`; line=257]: 専用ブランチの手順1〜5が「片付ける」「確かめる」「push する」の常体で書かれ、ほかの手順の「です・ます」体と混在している。Guide 記述標準は1つの guide 内での混在を禁じているため、敬体にそろえる必要がある。
- `F019` [minor/`vp-ux-language-consistency`; line=176]: run ID の末尾を、run ID の節では `＜識別子＞` と定義しながら、旧名のディレクトリの説明では `＜rand＞`、記録の一覧では `＜乱数＞` や `＜ハッシュ＞` と呼んでいる。同じ位置の要素だと分かるよう、`＜識別子＞` にそろえるか対応を示す必要がある。
- `F020` [major/`vp-qe-config-validity`; line=410]: 未解決の _TODO_ / _ASSUMPTION_ が残っています。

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
