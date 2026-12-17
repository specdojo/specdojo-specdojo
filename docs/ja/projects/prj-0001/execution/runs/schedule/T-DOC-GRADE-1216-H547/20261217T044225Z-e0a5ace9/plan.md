---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-h547-20261217t044225z-e0a5ace9
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-H547
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/kata-guide.md
---

# Review Plan: T-DOC-GRADE-1216-H547

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: 型の活用ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 型の使い分けと、型を作る・直す条件を示す
- `path`: `cli:docs/ja/specdojo/guides/kata-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-H547/20261217T044225Z-e0a5ace9/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/kata-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.kata-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 3 回試して失敗した（最後の run id: `review-prj-0001-T-DOC-GRADE-1216-H547-5465584760-20261217T044213Z-a3`; cli:docs/ja/specdojo/guides/kata-guide.md: exit 75: grade run remaining: ../specdojo-cli/docs/ja/specdojo/guides/kata-guide.md）。runner はこの review タスクを完了にせず blocked にする
- 鮮度: 最新でない（評価対象の `content_hash` が評価結果の `content_hash` と一致しない）。以下は変更前の内容に対する評価結果であり、現在の内容の評価ではない
- `verdict`: `needs-work`
- `score`: 87
- `graded_at`: 2026-12-17T01:27:30.152Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 2 / minor 13 / note 0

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
| `vp-dev-implementation-readiness` | 1 | 25 |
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
| `vp-ux-language-consistency` | 3 | 75 |
| `vp-ux-readability` | 3 | 75 |
| `vp-ux-user-flow` | 3 | 75 |

finding:

- `F001` [minor/`vp-arc-cross-document-consistency`; line=58]: 2 個目以降の `—target` を「互換性のため…同じ手本として受け付けます」とだけ書いていますが、specdojo:command-reference はこの旧入力を「非推奨」とし、警告を出して `—source` への置き換えを求めています。非推奨であることが伝わらず、新規の起票で旧入力を使わせるおそれがあるため、非推奨と明記するか参照に置き換えてください。
- `F002` [minor/`vp-arc-cross-document-consistency`; line=42]: rulebook frontmatter の宣言として「実在する rulebook / recipe / sample / template ID」を挙げていますが、`docs/specdojo/schemas/v1/rulebook-frontmatter.schema.yaml` で要否と所在を宣言する項目は `recipe`・`sample`・`template` だけです。rulebook の対応は成果物カタログが持つとする本文 36 行目とも合わないため、この欄から rulebook を外してください。
- `F003` [minor/`vp-arc-conciseness`; line=56]: `—target` / `—source` の書式、解決順、100 ファイルの上限とその理由、参照の付け替え規則（本文 56〜58 行）は、specdojo:command-reference の `register add —approach` の説明の再掲です。型を作る条件の判断には要らないため、authoring を選ぶ場面だけを残して参照に置き換えてください。
- `F004` [minor/`vp-arc-conciseness`; line=94]: scaffold が加える依存、対象 glob、別名の追加先 3 か所、外す 5 規則、override の先頭・末尾、旧設定の移行（本文 94〜123 行）は、specdojo:command-reference の `config scaffold —slidev` と `—lefthook` の説明と重複しています。検証の手順だけを残し、設定の詳細は参照にまとめてください。
- `F005` [minor/`vp-arc-conciseness`; line=62]: 旧 `docs/ja/kata/` 配置の互換読み込みと `kata_locale` の解決順（本文 62〜64 行）は、specdojo:practice-system-composition-guide の `npm package からの参照と eject` にも同じ説明があります。作る・直す条件の判断に使わないため、参照 1 文にまとめられます。
- `F006` [minor/`vp-arc-single-responsibility`; line=81]: `Slidev の kata を検証する` は、スライドの kata を作る人だけが環境整備のときに使う手順で、型の使い分けと作成条件という中心主題から独立しています。境界候補は Slidev の検証手順を扱う独立した guide です。分割する場合は、specdojo:command-reference からの参照 2 か所と `src/shared/slidev-scaffold.ts` の案内文の参照先も更新してください。
- `F007` [major/`vp-dev-implementation-readiness`; line=255]: R1〜R5 を起動する設定が読み取れません。示されているのは phase の `agent` の指名だけで、`mode`・`approach`・phase の記述例・実行コマンド・strategy の書き方の参照先がありません。`src/exec/reporter-output.ts` で指摘の `findings` を持つのは edit の出力だけなので、「レビュー」という名前から `mode: review` を選ぶと、指摘の表も差分も出せません。edit で実行することと phase の例を明記してください。
- `F008` [major/`vp-dev-implementation-readiness`; line=267]: R4 の確かめの表を「指摘の表の後に置く」としていますが、誰がどの欄に書くかが示されていません。`src/exec/result-reporter-body.ts` が result に描く表は `findings` の 7 列だけで、自由記述の改行は空白に変えるため、6 列の確かめの表を指示どおりには置けません。申し送りに 1 主張 1 項目で書くなど、実装で出せる形と担当を定めてください。
- `F009` [minor/`vp-qe-done-criteria`; line=188]: レビューの章に、起動する設定の不足と、実装で実現できない R4 の表の指示が残っています。このため「本文と参照先だけで作業を終えられる」「実装と食い違わない」という完了条件を満たしていません。
- `F010` [minor/`vp-qe-omissions-consistency`; line=236]: `vp-ux-user-flow` が「使う観点」と「使わない観点」のどちらの表にもありません。specdojo:pm-review-viewpoints ではこの観点に `grade_targets` の限定がなく、kata も対象になります。外したのか書き漏れなのかを判断できないため、R2 などに割り当てるか、外す理由を表に加えてください。
- `F011` [minor/`vp-ux-readability`; line=11]: 「この文書で分かること」は使い分け、作る・直す条件、段ごとのレビューだけを挙げ、独立した章である Slidev の検証と付属ファイルの配置・コピーに触れていません。初見の読者がこれらの手順の存在に気付けないため、範囲に加えてください。
- `F012` [minor/`vp-ux-readability`; line=56]: 1 段落に、`bootstrap` と authoring の選び方、オプションの意味、手本の指定形式、件数の上限とその理由が詰め込まれています。進め方の選択という主な判断が埋もれるため、選び方と指定方法を分けてください。
- `F013` [minor/`vp-ux-user-flow`; line=56]: authoring の進め方と `—target` / `—source` を説明していますが、使うコマンドが `register add` であることも、specdojo:command-reference や specdojo:exec-operation-guide の `register の todo から approach で成果物・kata を作る・直す手順` への参照もありません。型を作ると決めた読者が実行手順へ進めないため、ここに参照を置いてください。
- `F014` [minor/`vp-ux-language-consistency`; line=261]: `人への報告の形` の箇条書き（本文 261〜268 行）は「書く」「渡す」「置く」など常体の文で、ほかの本文の「です・ます」と混ざっています。guide-authoring-standard は 1 つの guide 内での混在を禁じているため、文末をそろえてください。
- `F015` [minor/`vp-ux-language-consistency`; line=81]: 前半の章は「型」、後半の章の見出しと本文は「kata」と呼び、両者が同じ対象を指すことを説明していません。別の概念と読まれるおそれがあるため、どちらかにそろえるか、初出で対応を示してください。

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
