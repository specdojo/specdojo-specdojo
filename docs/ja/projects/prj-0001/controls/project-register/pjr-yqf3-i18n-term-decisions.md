---
specdojo:
  id: prj-0001:pjr-yqf3-i18n-term-decisions
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-22T15:17:06Z"
  completed_at: "2026-12-22T16:02:14Z"
  conclusion: 用語集・英語版・CLI の見出しを 2026-12-23 の訳語の決定にそろえた。古い見出し Completion criteria も同じ章として読める。
  derived_from:
    - PJR-CYHR
---

# PJR-YQF3 英語版の訳語を indie の決定にそろえる

## 1. 概要

完了条件・プロセス領域・店主代表・論点・流と技・確定・守破離の英訳を決定にそろえ、用語集・英語版の文書・CLI が書く見出しを直す。古い見出し Completion criteria も読めるようにする

## 2. 入力

- 訳語は 2026-12-23 に indie が決めた。完了条件は設定のキー `done_criteria` と同じ語にする
- 作業は cli の feature/v0.20.0-i18n で行い、0.20.0 に入れる

## 3. 完了条件

訳語（2026-12-23、indie の決定）:

| 原文                       | 訳                                                                                              |
| -------------------------- | ----------------------------------------------------------------------------------------------- |
| 完了条件（タスク・成果物） | done criteria（設定のキー `done_criteria` と同じ語）                                            |
| 完了条件（業務プロセス）   | completion condition                                                                            |
| プロセス領域               | process area                                                                                    |
| 店主代表                   | shop representative                                                                             |
| 論点                       | open question                                                                                   |
| 流・技                     | Ryu・Waza（文書の初出で Ryu (approach) のように補う）。`ryu-guide` の表示名は Ryu Guide         |
| 確定                       | 文書・タスクは finalize、決定・事実は decide または determine。文脈でより自然な動詞があれば使う |
| 守破離                     | Shu-Ha-Ri（初出で follow, break away, transcend と補う）                                        |

用語集と標準:

- `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` と `cli:docs/ja/specdojo/samples/gl-sample.yaml` の `englishName` が上の訳語と一致する。無い語（プロセス領域・守破離・業務プロセスの完了条件など）は、`gl-kata.yaml` に足す。同じ語を 2 つの用語集で重ねて定義しない。
- 翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）に、完了条件の 2 つの訳し分けと、「確定」の訳し分けが分かる記述がある。すでにあれば足さない。

英語版の文書（`cli:docs/en/specdojo/**` と `cli:README.md`）:

- 上の訳語にそろっている。`completion criteria`・`shop owner representative`・`point at issue`・`Practice Guide`・日本語の「プロセス領域」「守破離」が残っていない（検索の結果を対応結果に書く）。schema のキーや識別子など、変えてはいけない文字列は残してよい。
- 確定の意味の `settle` を残していない。会計の精算など別の意味の語は残してよい。
- 見出しを変えたときは、同じ文書と、ほかの英語版からのアンカーのリンクも合わせて直す。
- 規則の強さ（必須・禁止・推奨）と、訳語以外の意味を変えない。日本語の原文は変えない。`status` は draft のままにする。

CLI の見出し:

- `output_locale` が `en` のとき、CLI が個票などに書く見出しと画面の文は `Done criteria` を使う。英語の個票の template 4 件（todo・issue・change-request・epic）の見出しも `Done criteria` である。
- 個票の見出しの読み取り（`cli:src/register/ticket-headings.ts`・`cli:src/exec/run/change-scope.ts` ほか、見出しを見ている所すべて）は、`完了条件`・`Done criteria`・`Completion criteria` のどれも同じ章として読む。`register update --section` の章の名前も 3 つとも受け付ける。すでに `Completion criteria` の見出しで個票を作っている利用者のためである。
- 上の 3 つの見出しの読み取りと、`en` で書く見出しが `Done criteria` であることを単体テストで確かめる。
- `docs/specdojo/schemas/v1/` の説明の文は `done criteria` にそろえてよいが、キー・型・必須の項目は変えない。

検証と報告:

- 構造の検査（`cli:tests/docs/specdojo/translations.test.ts`）で、試しの訳 10 件の構造の error が 0 件である。
- 整形・lint（ESLint は変えたテストのファイルも含めて流す。型にしか使わない import は `import type` にする）・typecheck・関係する単体テストを流す。全件のテストと `docs:build` は親の検証とオーケストレーターが確かめるので、流せないことだけを理由に incomplete にしない。全件のテストは報告の validations に載せない（`not_run` も、決まった理由のない `not_applicable` も、runner が失敗と扱う）。
- `CHANGELOG.md` と保護された設定は変えず、対応結果に「CHANGELOG に書く事項」を書く。一時ファイルを残さない。

## 4. 作業内容

| No  | 作業                                                                | 担当 | 状態 | メモ                             |
| --- | ------------------------------------------------------------------- | ---- | ---- | -------------------------------- |
| 1   | 用語集と翻訳標準を決定にそろえる                                    | DEV  | done | `gl-kata.yaml` に無い語を足した  |
| 2   | 英語版の文書と `README.md` の訳語をそろえる                         | DEV  | done | 残した文字列は対応結果に記載     |
| 3   | CLI が書く見出しを `Done criteria` にし、旧見出しも読めるようにする | DEV  | done | 英語の個票の template 4 件を含む |
| 4   | 単体テストと snapshot を直し、検証する                              | DEV  | done | 全件のテストは親の検証で確かめる |

## 5. 対応結果

### 5.1. 実施内容

- 用語集: `gl-kata.yaml` の論点の `englishName` を open question にし、確定・流・技・守破離・プロセス領域・業務プロセスの完了条件を足した。重複を避けるため、`gl-planning.yaml` の approach の別名から流・Ryu を外した。`gl-sample.yaml` の店主代表は shop representative にした。
- 用語集の `relatedTerms` は同じファイルの中の語だけを指せるため、別の用語集の語との区別は `notes` に書いた。
- 翻訳標準: 「訳語」の章に、完了条件と「確定」の訳し分けを足した。
- 英語版: rulebook・recipe・sample・template・guide と `README.md` を決定にそろえた。`ryu-guide` の表題は Ryu Guide にし、初出で Ryu (approach)・Waza (technique)・Shu-Ha-Ri (follow, break away, transcend) と補った。
- CLI: `en` で書く見出しと画面の文を done criteria にした。個票の章の読み取りと `--section` は、`完了条件`・`Done criteria`・`Completion criteria` を同じ章として扱う。schema は説明の文だけを変えた。
- 日本語のコマンドリファレンス（`command-reference-register.md`）の `--section` の説明も、新しい見出しに合わせた。
- テスト: 3 つの見出しの読み取り（個票の章・変更範囲・plan の完了条件・`--section`）と、`en` で書く見出しを確かめるテストを足し、英語の snapshot 3 件を直した。

### 5.2. 残っている訳語の検索

`docs/en` と `README.md` を、大文字と小文字を区別せずに検索した。`shop owner representative`・`point at issue`・`Practice Guide`・「プロセス領域」・「守破離」は 0 件だった。残したものは次のとおり。

| 文字列                      | 場所                                        | 残した理由                                                             |
| --------------------------- | ------------------------------------------- | ---------------------------------------------------------------------- |
| `completion criteria unmet` | `exec-operation-guide.md` のコマンド例 1 件 | 日本語の原文のコードブロックと同じ行で、構造の検査が完全な一致を求める |
| credit settlement           | `sf-index-sample.md` の 3 行                | 会計の精算の意味                                                       |
| completion condition        | cdfd の rulebook・recipe・sample・template  | 業務プロセスの完了条件の訳語                                           |

### 5.3. 検証

- 構造の検査（`translations.test.ts`）は合格し、試しの訳の構造の error は 0 件だった。
- 関係する単体テスト（register・notice・変更範囲・実行記録・plan・文書の lint）は合格した。
- 整形、変えた `.ts` の ESLint、typecheck、変えた文書の markdownlint、用語集の参照と YAML の schema の検査は合格した。
- 全件のテストと `docs:build` は、親の検証とオーケストレーターが確かめる。

### 5.4. CHANGELOG に書く事項

- 変更: 英語の出力（`output_locale: en`）と英語の個票の template で、完了条件の見出しを `Completion criteria` から `Done criteria` に改めた。
- 互換: `Completion criteria` の見出しを持つ個票も引き続き読める。`register update --section` も両方の名前を受け付ける。
- 文書: 英語版の訳語をそろえた（process area・shop representative・open question・Ryu・Waza・Shu-Ha-Ri・finalize と decide の訳し分け）。

### 5.5. 残課題

- コマンド例の `completion criteria unmet` を直すには、日本語の原文も同時に直す必要がある。今回は原文を変えないため残した。
- git の管理外の `tmp/yqf3-edit.py`（使わなかった作業用のスクリプト）が task worktree に残っている。削除のコマンドが実行環境で許可されなかったため、オーケストレーターによる削除が要る。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]: 訳語の決まり
- [[specdojo:ryu-guide|流（進め方）ガイド]]: 流と守破離の原文
