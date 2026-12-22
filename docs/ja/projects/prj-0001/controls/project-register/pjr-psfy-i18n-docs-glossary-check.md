---
specdojo:
  id: prj-0001:pjr-psfy-i18n-docs-glossary-check
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-22T03:46:43Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-22T04:05:07Z"
  conclusion: 型の語の用語集 gl-kata を足して訳語の正本とし、翻訳標準と、原文と英語版の構造を突き合わせる docs-lint の translation-structure を作った。今ある英語版 41 件の食い違いを一覧にした。
  derived_from:
    - PJR-CYHR
---

# PJR-PSFY 用語集を訳語の正本にし、英語版の構造の照合の検査を作る

## 1. 概要

型でよく使う語を用語集に足して訳語の正本とし、翻訳の決まりの文書と、原文と英語版の構造を突き合わせる検査を作って、今ある英語版 41 件にかける

## 2. 入力

- indie の依頼（2026-12-22）: 文書と型の英語化（PJR-CYHR）を、対訳表と照合の検査、試しの訳 10 件から進める
- indie の判断（2026-12-22）: 対訳表は用語集に集約する

## 3. 完了条件

- 訳語の正本は、製品の用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`）の `englishName` と `aliases` とし、別の対訳表は作らない（indie の判断、2026-12-22）。
- 型（`cli:docs/ja/specdojo/` の rulebook・recipe・template・sample とガイド）でよく使うのに用語集に無い語を洗い出し、用語集に足す。足す先のファイル（既存の `gl-*.yaml` か、型の語の新しいファイルか）は、用語集の分け方に合わせて決め、理由を対応結果に書く。定義は原文の使い方から書き、推測で作らない。
- 語でない訳し方の決まり（文体、よく使う言い回しの訳し方、訳さない語: コマンド名・ファイル名・id・設定キーなど）は、翻訳の決まりの短い文書にまとめる。置き場所は、既存のガイド・standard の構成を読んで決める。
- 原文と英語版の構造を突き合わせる検査を作る。少なくとも次を確かめる: 見出しの数と階層、`specdojo.id`、リンクと wikilink の参照先、コードブロックの数と中身、表の行数、元の文書の版（`translated_from`）。用語集の訳語と違う訳語を使っていないかも、検査できる範囲で確かめる。既存の `cli:src/docs/translation-staleness.ts` と、検査の置き場（`cli:packages/docs-lint/` など）の今の作りに合わせる。
- 今ある英語版（`cli:docs/en/` の 41 件）に検査と、古い訳の検出（`translation-staleness`）をかけ、結果を対応結果に一覧で書く。英語版の文書そのものは、この項目では直さない。
- 検査のテストを足す。英語の固定の文の検査（`cli:tools/check-japanese-literals.mjs`）に当たらないようにする。
- 範囲の外の文書と、保護された設定（`package.json` など）は変えない。npm のスクリプトを足す必要があれば、案を対応結果に書く。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- typecheck・lint（ESLint は、新しく足したテストのファイルも含めて流す。型にしか使わない import は `import type` にする）・関係する単体テストを流す。全件のテストは報告の validations に載せない（`not_run` も、決まった理由のない `not_applicable` も、runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業                                                   | 担当 | 状態 | メモ                                                               |
| --- | ------------------------------------------------------ | ---- | ---- | ------------------------------------------------------------------ |
| 1   | 型でよく使う語を洗い出し、用語集に足す                 | DEV  | done | `gl-kata.yaml` を新設（102 件）。`gl-common.yaml` の登録簿に別名 2 |
| 2   | 翻訳の決まりの文書を作る                               | DEV  | done | `translation-standard.md`                                          |
| 3   | 原文と英語版の構造を突き合わせる検査を作る             | DEV  | done | `specdojo-docs-lint translation-structure`                         |
| 4   | 検査のテストを足す                                     | DEV  | done | テストのファイル 2 つ                                              |
| 5   | 今ある英語版 41 件に検査と古い訳の検出をかけ、記録する | DEV  | done | 結果は「対応結果」に記載。英語版の文書は直していない               |

## 5. 対応結果

### 5.1. 用語集

- 足す先は、新しい `cli:docs/ja/product/010-business-specs/060-glossary/gl-kata.yaml`（用語集（型の記述）、`draft`）とした。用語集は領域ごとに分かれ、`gl-common` は複数の領域で共有する概念だけを扱う。型の章の名前や書き方の語は、登録簿・計画・実行・評価・設定のどの領域にも当たらないため。
- 型とガイドの文書で、見出し・表の列名・本文の語を出てくる文書の数で数え、用語集に無い語を選んだ。内訳は、型の章の名前、書き方の概念（正本・根拠・境界・未決事項など）、よく出る成果物の名前（おおむね 10 文書以上）、完成例の題材の語。定義は記述標準・rulebook・成果物リファレンスなどの原文から書き、各語の `source` に示した。
- `gl-common.yaml` の「登録簿」に、別名「プロジェクト登録簿」「project register」を足した。
- 完成例の業務の語（店主代表・つけ・在庫など）は、既に `cli:docs/ja/specdojo/samples/gl-sample.yaml` が定めているため、重ねて定義せず、検査で併せて読む。

### 5.2. 翻訳の決まり

- `cli:docs/ja/specdojo/standards/translation-standard.md` に置いた（`draft`）。合否を判定できる規範なので、手順や使い方を扱う guide ではなく standard とした。文体、規則の強さの訳、よく使う言い回し、訳さないもの、変えない構造を定める。

### 5.3. 検査

- `cli:packages/docs-lint/` に `translation-structure` を足した。見出しの数と階層、`specdojo.id`、リンクと wikilink の参照先、コードブロック、表の行数と列数、`translated_from` の食い違いは error（終了コード 1）、用語集の訳語が見当たらない語は warning とする。`--strict` では warning でも終了コード 1 になる。
- コードブロックは、日本語を含む行（コメントなど）は訳してよいものとし、日本語のない行だけを原文と比べる。リンクの `#` 以降は、見出しを訳すと変わるため比べない。
- 用語は、見出しと表の列名の 1 対 1 の比較と、原文に 3 回以上出る語が訳文全体に一度もないかの比較で確かめる。語の意味までは見ないため、当たらない指摘もある（「完了」など一般の語）。2 文字以下の別名は比べない。
- 版の判定は `cli:src/docs/translation-staleness.ts` と同じ。docs-lint は単独で配る package で `src/` を読み込めないため判定を別に持ち、両者の結果が一致することをテストで確かめる。

### 5.4. 英語版 41 件の結果

古い訳の検出（`index stale-translations`）は fresh 6、stale 1、版の記録なし 34。構造の検査は error 73（版 35、リンク 26、表 7、コード 3、見出し 2）、warning 47 だった。版のほかに error があるのは次の 8 件。

| 英語版（`cli:docs/en/`）                                 | 版       | 構造の食い違い                                                     | warning |
| -------------------------------------------------------- | -------- | ------------------------------------------------------------------ | ------- |
| `index.md`                                               | 記録なし | リンク 15、表の数（原文 2、訳 1）                                  | 2       |
| `specdojo/guides/civic-tech-starter-guide.md`            | 記録なし | リンク 5、コードの行数（19、15）、表の行数（17、15）               | 1       |
| `specdojo/guides/quick-start-guide.md`                   | stale    | コードブロックの数（38、37）                                       | 4       |
| `specdojo/rulebooks/br-rulebook.md`                      | 記録なし | リンク 2、表の数（3、1）                                           | 3       |
| `specdojo/rulebooks/pjr-rulebook.md`                     | 記録なし | 見出し（22、20）、リンク 2、表の数（7、6）                         | 4       |
| `specdojo/rulebooks/prj-issues-and-approach-rulebook.md` | 記録なし | コードブロックの数（1、2）、表の数（10、9）                        | 2       |
| `specdojo/rulebooks/prj-overview-rulebook.md`            | 記録なし | 見出し（21、22）、リンク 2、表の行数と列数（4 行 4 列、6 行 3 列） | 2       |
| `specdojo/rulebooks/sf-index-rulebook.md`                | 記録なし | 表の数（6、5）                                                     | 3       |

残りの 33 件は、見出し・ID・リンク・コード・表が原文と一致した。

- 版の記録なし（27 件。括弧は warning の数、書いていないものは 0）
  - `recipes/`: `br-recipe`、`prj-issues-and-approach-recipe`、`prj-overview-recipe`（5）
  - `samples/`: `br-sample`（2）、`prj-issues-and-approach-sample`（5）、`prj-overview-sample`（4）、`sf-index-sample`（4）
  - `templates/`: `br-template`（1）、`prj-issues-and-approach-template`（1）、`prj-overview-template`、`pjr-change-request-template`、`pjr-decision-template`、`pjr-dependent-items-template`、`pjr-derived-items-template`、`pjr-epic-items-template`、`pjr-epic-template`（1）、`pjr-handoff-template`、`pjr-handoffs-template`、`pjr-index-template`（1）、`pjr-issue-template`、`pjr-note-template`、`pjr-question-template`、`pjr-risk-template`、`pjr-todo-template`（2）、`pjr-views-by-owner-template`、`pjr-views-by-priority-template`、`pjr-views-by-status-template`
- 指摘なし（6 件、版も fresh）: `templates/` の `dct-index-template`、`pjr-inbox-template`、`pm-change-request-log-template`、`pm-decision-log-template`、`pm-issue-log-template`、`pm-risk-register-template`

用語で繰り返し出た違いは、完了条件（用語集 done criteria、訳 completion criteria）、店主代表（shop owner representative、shop representative）、論点（point at issue、question）。

### 5.5. 申し送り

- 試しの訳の前に、`gl-kata.yaml` の訳語を利用者が確かめる。とくに、今の英語版と違う完了条件・店主代表・論点は、用語集と英語版のどちらに合わせるかを決める。
- `prj-0001:dct-glossary`（成果物カタログ）に `gl-kata` の項目がない。範囲の外なので足していない。足すかどうかを判断する。
- npm のスクリプトの案（`cli:package.json`、未変更）: `"validate:translations": "node packages/docs-lint/bin/specdojo-docs-lint.js translation-structure"`。今は error が残るため、`check` へ入れるのは英語版を直した後にする。
- [[specdojo:docs-structure-guide|ドキュメント構成ガイド]] の「翻訳文書」と、[[specdojo:docs-editing-guide|ドキュメント編集ガイド]] の検査の一覧から翻訳標準と新しい検査へ案内する変更は、範囲の外なので行っていない。
- 新しいサブコマンドを npm から使うには、`@specdojo/docs-lint` の次の版の公開が要る。

### 5.6. CHANGELOG に書く事項

- `specdojo-docs-lint translation-structure` を足した。英語版と原文の見出し・ID・リンク・コード・表・翻訳元の版を突き合わせ、用語集の訳語が見当たらない語を知らせる。
- 翻訳標準（`specdojo:translation-standard`）を足した。

## 6. 関連ドキュメント

- [[prj-0001:pjr-cyhr-i18n-docs-and-kata]]
- [[specdojo:translation-standard]]
- [[gl-kata]]
- [[specdojo:id-and-file-naming-standard]]
