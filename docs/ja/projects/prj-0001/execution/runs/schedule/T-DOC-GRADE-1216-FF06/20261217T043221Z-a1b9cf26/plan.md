---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-ff06-20261217t043221z-a1b9cf26
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-FF06
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/docs-editing-guide.md
---

# Review Plan: T-DOC-GRADE-1216-FF06

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: ドキュメント編集ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 文書を編集・検査・整形する手順を示す
- `path`: `cli:docs/ja/specdojo/guides/docs-editing-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-FF06/20261217T043221Z-a1b9cf26/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/docs-editing-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.docs-editing-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 3 回試して失敗した（最後の run id: `review-prj-0001-T-DOC-GRADE-1216-FF06-68113e6c9a-20261217T043209Z-a3`; cli:docs/ja/specdojo/guides/docs-editing-guide.md: exit 75: grade run remaining: ../specdojo-cli/docs/ja/specdojo/guides/docs-editing-guide.md）。runner はこの review タスクを完了にせず blocked にする
- 鮮度: 最新でない（評価対象の `content_hash` が評価結果の `content_hash` と一致しない）。以下は変更前の内容に対する評価結果であり、現在の内容の評価ではない
- `verdict`: `needs-work`
- `score`: 77
- `graded_at`: 2026-12-17T01:14:19.880Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 5 / minor 16 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
| `vp-arc-cross-document-consistency` | 1 | 25 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 3 | 75 |
| `vp-arc-technical-constraints` | 3 | 75 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 3 | 75 |
| `vp-ba-stakeholder-clarity` | 3 | 75 |
| `vp-dev-change-impact` | 4 | 100 |
| `vp-dev-implementation-readiness` | 2 | 50 |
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
| `vp-qe-done-criteria` | 2 | 50 |
| `vp-qe-omissions-consistency` | 2 | 50 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 3 | 75 |
| `vp-ux-readability` | 3 | 75 |
| `vp-ux-user-flow` | 3 | 75 |

finding:

- `F001` [minor/`vp-ba-requirements-completeness`; line=11]: 「この文書で分かること」に、本文で大きな割合を占める lint の導入、Mermaid・D2 の図の作成、プロダクトのリポジトリの取り込みと CI、変更履歴の調べ方がなく、読者が対象範囲を判断できない。実際の章に合わせて範囲を書き直す。
- `F002` [minor/`vp-ba-stakeholder-clarity`; line=9]: 対象読者が VS Code の文書編集者だけで、`.remarkrc.yaml` の設定や文書サイトの CI ビルドを担う導入担当・サイト運用者が含まれていない。該当する読者を加え、どの章が誰向けかを示す。
- `F003` [major/`vp-arc-cross-document-consistency`; line=404]: 本文は「plan / result / event などの実行記録はページとして公開します」とするが、`packages/docs-site/README.md` は「`plan.md`・`result.md` はページとしてビルドせず、リンクを GitHub 上の正本へ置き換えます」とし、`packages/docs-site/.vitepress/exec-record-paths.ts` も build・dev の両方で除外しており矛盾する。`dev` では既定で event などの実行記録も除外される点を含めて、現在の挙動に直す。
- `F004` [major/`vp-arc-cross-document-consistency`; line=40]: 本文は VSIX の作成元を「`packages/vscode-specdojo` を含む SpecDojo 本体のリポジトリ」とするが、`CHANGELOG.md` は拡張を `specdojo/specdojo-vscode` へ分けたと記し、`specdojo-cli/packages/` にこのディレクトリはない。作成元を `specdojo/specdojo-vscode` に直す。
- `F005` [minor/`vp-arc-technical-constraints`; line=42]: 拡張のビルドと導入に必要な版（`specdojo-vscode/README.md` では Node 22.17 以上、VS Code 1.85 以上、CLI 0.14.0 以降）が書かれておらず、前提を満たさない環境での失敗を事前に判断できない。必要な版を書くか、拡張の README への参照を加える。
- `F006` [minor/`vp-arc-conciseness`; line=179]: 「なぜプレビューが重要か」の確認項目（表の崩れ、見出しレベル、改行位置）は、直前の「よくあるミス」の表と重なる。分割プレビューの推奨も「基本操作」「おすすめの使い方」「よくあるミス」で繰り返している。確認項目を 1 つの表にまとめ、推奨は 1 か所にする。
- `F007` [minor/`vp-arc-conciseness`; line=268]: 「この仕組みを使う理由」の差分の最小化と形式の統一は、章の冒頭（191〜196 行）と同じ説明である。「注意事項」の `＜!— prettier-ignore —＞` の指示（294 行）も 199 行の再掲である。理由は章の冒頭、Prettier の注意は 1 か所にまとめる。
- `F008` [minor/`vp-arc-conciseness`; line=353]: ステージングの仕組み、生成物の置き場、`.gitignore` の追記内容、旧配置の片付け（353〜367 行）は `packages/docs-site/README.md` とほぼ同じ説明である。編集者に要る起動コマンドと影響だけを残し、詳細は README への参照に置き換える。
- `F009` [minor/`vp-arc-single-responsibility`; line=344]: 「文書サイトを確認する」の章に、図の作成、プロダクト文書の取り込みと公開 CI、Git の履歴調査が同居し、VS Code での編集操作とは読者も更新の契機も異なる。境界の候補は「図の作成」と「文書サイトの構築・公開」である。分ける場合は、`specdojo:specdojo-config-reference` の「文書サイトへの取り込み」からの参照と `specdojo:specdojo-overview-guide` の一覧を更新する。
- `F010` [major/`vp-dev-implementation-readiness`; line=42]: VSIX の導入手順は `packages/vscode-specdojo` への移動を前提とするが、このディレクトリは現在の `specdojo-cli` になく、最初の移動で止まる。`specdojo/specdojo-vscode` を clone し、そのルートで `npm ci` 以降を実行する手順に直す。
- `F011` [minor/`vp-dev-testability`; line=333]: 検証コマンドの一覧に、`@specdojo/docs-lint` が提供する `mermaid` と `d2` のサブコマンドがない。Mermaid は構文検査の方法がなく、D2 は本体専用の `node tools/lint-d2.mjs` しか示されていないため、利用リポジトリの編集者が図を検査できない。`npx specdojo-docs-lint mermaid` と `npx specdojo-docs-lint d2` を加える。
- `F012` [major/`vp-qe-done-criteria`; line=40]: 実装・正本との一致（DC-002）と、本文と参照先だけで作業を終えられること（DC-003）を満たしていない。拡張の作成元、実行記録の公開、表整形の挙動が現状と異なるため、これらを直して再確認する。
- `F013` [major/`vp-qe-omissions-consistency`; line=222]: 「セルの内容は一切変更されない」は誤りである。拡張の `src/markdown-table.ts` は `\|` も列の区切りとして分割するため、本ガイドが 71 行で勧める `[[id\|表示名]]` を含む表を整形すると、`[[id\ | 表示名]]` となって列とリンクが壊れる。実装を直すまでは、`\|` を含む表に使わないよう明記する。
- `F014` [minor/`vp-qe-omissions-consistency`; line=213]: 区切り行は必ず `| — |` に統一され左寄せになるとするが、実装は `:—`・`—:`・`:—:` の配置指定を保持する。配置指定がある場合は残ることを書く。
- `F015` [minor/`vp-qe-omissions-consistency`; line=442]: 「本リポジトリ」の親検証として `.specdojo/exec-defaults.yaml` の `lint-d2` を挙げるが、この文書を置く `specdojo-cli` にこのファイルはない。423 行の「このリポジトリの Dev Container」も、`CONTRIBUTING.md` では隣の `specdojo-specdojo` にあるとされる。どのリポジトリの設定かを明示する。
- `F016` [minor/`vp-qe-omissions-consistency`; line=198]: 列数の少ない表に「VS Code 標準の表フォーマッター」を使うよう指示するが、VS Code 本体には Markdown の表を整形する標準機能がない。使う拡張（Prettier など）を名前で示す。
- `F017` [minor/`vp-ux-readability`; line=353]: `build` と `dev` の段落は、ステージング、配信 URL、eject の優先、同期、走査の範囲を 1 段落に詰めており、編集者が知るべき結果を拾いにくい。438〜442 行の D2 の段落と 486 行の履歴の段落も同様である。論点ごとに箇条書きへ分ける。
- `F018` [minor/`vp-ux-readability`; line=176]: 見出し階層の誤りを「プレビューの目次表示で確認」とするが、VS Code 標準の Markdown プレビューに目次表示はなく、読者が操作を見つけられない。エクスプローラーのアウトライン表示など、実在する画面名に直す。
- `F019` [minor/`vp-ux-user-flow`; line=401]: サイドバーと検索の対象範囲（401〜407 行）が「Mermaid 図を組み立てる」の末尾に置かれ、見出しから見つけられない。「サイドバーと検索の範囲」などの独立した節に分け、サイトの起動方法の直後へ移す。
- `F020` [minor/`vp-ux-user-flow`; line=409]: 道具の選び方が Mermaid の書き方の後にあり、選んでから書く順序になっていない。「図の道具を選ぶ」を「Mermaid 図を組み立てる」の前に置く。
- `F021` [minor/`vp-ux-language-consistency`; line=28]: 「このリポジトリ」「本リポジトリ」「SpecDojo 本体のリポジトリ」「本プロジェクト」が混在し、`specdojo-cli`・`specdojo-vscode`・`specdojo-specdojo`・利用者のリポジトリのどれを指すか判別できない。リポジトリ名で書き分ける。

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
