---
specdojo:
  id: prj-0001:pjr-cwy9-i18n-draft-review-06
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T22:41:55Z"
  completed_at: "2026-12-23T06:50:38Z"
  conclusion: 第 06 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-CWY9 draft の英語版を別の agent がレビューする（第 6 組／18）

## 1. 概要

opus が訳した第 6 組の 17 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

## 3. 完了条件

第 6 組の英訳（同じ番号の「英訳する」の項目）が cli の feature/v0.20.0-i18n に入った後に行う。原文は cli の日本語版の同じ相対パス。

- 次の 17 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/samples/cbt-policy-sample.md`
  - `cli:docs/en/specdojo/templates/cbt-policy-template.md`
  - `cli:docs/en/specdojo/recipes/cbt-smoke-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/cbt-smoke-rulebook.md`
  - `cli:docs/en/specdojo/samples/cbt-smoke-sample.md`
  - `cli:docs/en/specdojo/templates/cbt-smoke-template.md`
  - `cli:docs/en/specdojo/recipes/cbt-test-code-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/cbt-test-code-rulebook.md`
  - `cli:docs/en/specdojo/samples/cbt-test-code-sample.md`
  - `cli:docs/en/specdojo/templates/cbt-test-code-template.md`
  - `cli:docs/en/specdojo/rulebooks/cdfd-d2-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/cdfd-d2-sequence-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/cdfd-mermaid-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/cdfd-mermaid-sequence-rulebook.md`
  - `cli:docs/en/specdojo/recipes/cdfd-uc-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/cdfd-uc-rulebook.md`
  - `cli:docs/en/specdojo/samples/cdfd-uc-sample.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                 | 担当 | 状態 | メモ                                                                                    |
| --- | ---------------------------------------------------- | ---- | ---- | --------------------------------------------------------------------------------------- |
| 1   | 17 件を原文と 1 文ずつ照合して直す                   | DEV  | done | 本文・表のセル・図とコードの訳した行を照合した                                          |
| 2   | 英語だけで通読して直し、直した差分を原文と照合し直す | DEV  | done | 直した 62 か所すべてを原文に戻って確かめた                                              |
| 3   | 残る日本語・章の名前・訳語を確かめる                 | DEV  | done | 日本語は残っていない。英語版のある参照先の見出しと一致した。訳語 1 語を用語集に合わせた |
| 4   | 決まりの案と原文の側の食い違いを書く                 | DEV  | done | 対応結果の「決まりの案」「原文の側の食い違い」に書いた                                  |
| 5   | 整形・lint・構造の検査を流す                         | DEV  | done | 整形は通った。Markdown lint と構造の検査は実行を許可されず、親の検証に任せた            |

## 5. 対応結果

### 5.1. 実施範囲と結果

opus が訳した第 6 組の 17 件を、fable が cli の task worktree で確かめた。全文を原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、その後に原文を見ずに英語だけで通読して、直した箇所を原文に戻って照合し直した。直したのは 14 件の 62 か所（意味・範囲・訳語 30、読みやすさ 32）で、3 件（template 3 件）は直す所がなかった。見出し・表の行と列・コードブロックの行・wikilink・`translated_from` は変えていない。日本語の原文、翻訳標準、用語集、構造の検査、`CHANGELOG.md`、設定は変えていない。

次の表は、文書ごとの直した件数を示す。パスは `cli:docs/en/specdojo/` からの相対パスである。

| 文書                                          | 意味・強さ・範囲・訳語の直し | 読みやすさだけの直し |
| --------------------------------------------- | ---------------------------- | -------------------- |
| `samples/cbt-policy-sample.md`                | 1                            | 4                    |
| `templates/cbt-policy-template.md`            | 0                            | 0                    |
| `recipes/cbt-smoke-recipe.md`                 | 1                            | 4                    |
| `rulebooks/cbt-smoke-rulebook.md`             | 2                            | 3                    |
| `samples/cbt-smoke-sample.md`                 | 0                            | 1                    |
| `templates/cbt-smoke-template.md`             | 0                            | 0                    |
| `recipes/cbt-test-code-recipe.md`             | 7                            | 5                    |
| `rulebooks/cbt-test-code-rulebook.md`         | 6                            | 1                    |
| `samples/cbt-test-code-sample.md`             | 2                            | 1                    |
| `templates/cbt-test-code-template.md`         | 0                            | 0                    |
| `rulebooks/cdfd-d2-rulebook.md`               | 0                            | 1                    |
| `rulebooks/cdfd-d2-sequence-rulebook.md`      | 0                            | 3                    |
| `rulebooks/cdfd-mermaid-rulebook.md`          | 0                            | 1                    |
| `rulebooks/cdfd-mermaid-sequence-rulebook.md` | 1                            | 3                    |
| `recipes/cdfd-uc-recipe.md`                   | 3                            | 3                    |
| `rulebooks/cdfd-uc-rulebook.md`               | 5                            | 2                    |
| `samples/cdfd-uc-sample.md`                   | 2                            | 0                    |

強さ（必須・禁止・推奨・任意）、数値、条件、例外の食い違いと、抜け・足しすぎは見つからなかった。

### 5.2. 意味・範囲・訳語の直し

| 文書・場所                                                                  | 原文                                                 | 直す前の訳                                                                                 | 直した訳                                                                                                                | 種類                                                 |
| --------------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `cbt-smoke-rulebook` 禁止事項                                               | 配置先と違う版・設定・代役で導通テストを流す         | with a version, settings, or stand-ins different from those of the deployment destination  | with a version or settings different from those of the deployment destination, or with stand-ins                        | 範囲。配置先に代役があるように読めた                 |
| `cbt-smoke-rulebook` 禁止事項の理由                                         | 配置した環境で動くかを確かめられない                 | whether the deployed environment works cannot be checked                                   | whether the version works in the deployed environment cannot be checked                                                 | 主体。動くのは環境ではなく配置した版                 |
| `cbt-policy-sample` 代役と環境                                              | 検証用 DB に実接続し                                 | connect to the real verification DB                                                        | make a real connection to the verification DB                                                                           | 係り先。「実」は DB ではなく接続にかかる             |
| `cdfd-uc-sample` 例外時の戻りの注記                                         | データストアと商品の流れは通常の図に示す             | The flow of data stores and products is shown                                              | Data stores and the flow of products are shown                                                                          | 係り先。流れるのは商品だけ                           |
| `cdfd-mermaid-sequence-rulebook` 禁止事項の理由                             | 図の種類ごとの順序と出来事の表し方が食い違うため     | the way of representing the order and occurrences becomes inconsistent with each type      | the way each type of diagram represents the order and occurrences becomes inconsistent                                  | 係り先。「図の種類ごとの」は表し方にかかる           |
| `cdfd-uc-rulebook` 5 か所、`cdfd-uc-recipe` 3 か所、`cdfd-uc-sample` 1 か所 | 補完・再判断する参加単位、補完時、「補充依頼の補完」 | completes it or decides again、“For completion”、“Completion of the replenishment request” | fills in what is missing or decides again、“For filling in missing information”、“Filling in the replenishment request” | 意味。completion が「完了」に読めた                  |
| `cbt-smoke-recipe`・`cbt-test-code-recipe` 深掘り手順                       | 対応のない主張を探す                                 | look for claims without a counterpart                                                      | look for claims that nothing corresponds to                                                                             | 取り違え。この 2 件では counterpart が「相手」の訳語 |
| `cbt-test-code-recipe` 6 か所、`-rulebook` 6 か所、`-sample` 2 か所         | 照合先                                               | what they are matched against、What to match against                                       | what they are compared against、What to compare against                                                                 | 訳語。用語集の `照合対象`（別名 `照合先`）に合わせた |

### 5.3. 直さなかった判断

- バッククォートの中の日本語の値を英語にした訳（`なし` を `None`、`合格`・`不合格`・`未実施`・`保留` を `Pass`・`Fail`・`Not performed`・`On hold`、`母集団` を `Population`、テスト名の `現金販売を確定して記録を照合する` など）は、そのままにした。翻訳標準の「訳さないもの」は値を日本語のまま残すと定めるが、これらは英語の成果物に書き手が記入する値で、第 6 組の外の `cbt-contracts` の英語版とも同じ訳にそろっている。扱いは「決まりの案」に書いた。
- 「照合の外」の `outside the matching` は、そのままにした。行の名前 “Location of tests of internal components (outside the matching)” が、範囲の外の `cbt-policy-rulebook`・`cbt-contracts-recipe` の英語版と同じ文字列である。
- 「縦の線」の `vertical line` は、そのままにした。範囲の外の `cdfd-rulebook` の英語版は `vertical lifeline` と訳している。
- 「売場商品」の `goods for the shelf` は、そのままにした。`cdfd-uc-sample` では売場棚から販売へ渡る物なので向きが合わないが、範囲の外の `cdfd-sample` の英語版と同じ訳である。
- `cdfd-uc-recipe` の `claims without a counterpart` は、そのままにした。CDFD では counterpart が訳語として衝突せず、ほかの recipe の英語版 27 件と同じ言い回しである。

### 5.4. 章の名前と、英語版のない参照先

名前を挙げている章は、英語版のある参照先（`cbt-policy-rulebook`・`cbt-contracts-rulebook`・`cbt-contracts-sample`・`cdfd-overview-rulebook`、および第 6 組の中の相互の参照）の見出し・列名と同じ文字列だった。契約の名前（“Confirming the acceptance by headquarters” など）も `cbt-contracts-sample` の英語版と一致した。

次の参照先は英語版がまだ無く、挙げた章の名前を照合できていない。英訳が入ったときに照合し直す。

- `cbt-policy-sample`: [[specdojo:clis-sample]]、[[specdojo:sac-sample]]、[[specdojo:nfr-security-safety-sample]]、[[specdojo:nfr-availability-sample]]、[[specdojo:nfr-usability-sample]]、[[specdojo:ifx-api-sample]]、[[specdojo:ifx-cmd-sample]]、[[specdojo:opr-incident-sample]]（章 “Evidence”、“Switching to paper shop copies of sales, and copying and reconciliation”）。
- `cbt-smoke-sample`: [[specdojo:clis-sample]]。
- `cbt-test-code-recipe`: [[specdojo:nfr-performance-rulebook]]（“Scope of application and load conditions”、“Measurement and verification methods”、“Unresolved matters”）と [[specdojo:sac-rulebook]]（“Premises”、“Operation”、“Expected results”、“Assessment method”）。wikilink ではなく章の名前だけを挙げている。
- `cbt-test-code-sample`: [[specdojo:sac-sample]] の “Operation” と “Premises”。

### 5.5. 決まりの案

2 件以上の文書にあった同じ種類の誤りから、翻訳標準か用語集に足す決まりの案を挙げる。本項目では翻訳標準と用語集を変えていない。

- 翻訳標準の言い回しの表に「対応のない主張」を足し、`claims that nothing corresponds to` に固定する。`counterpart` は Contract-Based Testing の「相手」の訳語と紛れる。
- 翻訳標準の「補う」の行に「補完」を足し、欠けた情報を埋める意味では `fill in` を使い、「完了」に読める `complete`・`completion` を避けると書く。
- 翻訳標準の「追加・削除・変更」の行に「削る」を足し、`cut` ではなく `remove` にすると書く（`cdfd-uc-recipe`・`cdfd-uc-rulebook`）。
- 翻訳標準に、件数だけを指す「件数」は `count` と訳し、何の数か分からない `the number` を避けると書く（`cbt-policy-sample`・`cbt-test-code-recipe`・`cbt-test-code-rulebook`）。
- 翻訳標準の「訳さないもの」に、英語の成果物に書き手が記入する値（`なし`、結果の値、例のテスト名）は訳し、道具が読む値だけを日本語のまま残す、という区別を書く。今は 6 件以上の英語版が、決まりの文面と違って訳している。
- 用語集に「照合」を足し、`照合先` の `what to compare against` と、行の名前の `outside the matching` のどちらの語にそろえるかを決める。
- 用語集に「縦の線」を足し、`vertical line` と `vertical lifeline` のどちらかにそろえる。
- 完成例の用語集に「売場商品」を足す。`goods for the shelf` は棚へ向かう物に読めるため、`goods on the sales floor` が候補になる。

### 5.6. 原文の側の食い違い

原文は直していない。

- `cdfd-d2-sequence-rulebook` の全体方針は「縦の線」をかぎ括弧で挙げるが、その名前の章も列も無い。該当するのは位置づけの表の列「縦の線にする要素」と節「縦の線と出来事」である。英語版は列の名前を指している。
- `cdfd-uc-rulebook` の「概念データフロー」は、同じものを「開始イベント」「開始の出来事」と呼び分けている。英語版は原文どおり `start event` と `start occurrence` に訳し分けている。
- `cdfd-mermaid-rulebook` の「ノードとコンテナ」は、箇条書きが空行で 2 つのリストに分かれている。
- 「なし」の書き方が、`cbt-policy-template` と `cbt-test-code-rulebook` はバッククォート、`cbt-smoke-template` と `cbt-test-code-template` はかぎ括弧で、そろっていない。

### 5.7. 検証と申し送り

- 整形（`npx prettier --check`）は 17 件とも通った。17 件に日本語の文字が残っていないことを検索で確かめた。
- Markdown lint と `translation-structure` は、executor に実行が許可されなかった。親の検証（`cli:lint-md-changed`・`cli:test-docs`）に任せる。用語の警告の一覧は orchestrator が流して見る。
- 作業用のファイル `tmp/cwy9/rep.py` と `tmp/cwy9/s1.json`（project の task worktree）は、削除が許可されず残っている。`tmp/` は commit の対象外である。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|レビューの手順の案を出した項目]]
- [[prj-0001:pjr-r4vj-i18n-draft-translate-06|第 6 組を英訳した項目]]
- [[prj-0001:pjr-cyhr-i18n-docs-and-kata|統括の項目]]
- [[specdojo:translation-standard|翻訳標準]]
