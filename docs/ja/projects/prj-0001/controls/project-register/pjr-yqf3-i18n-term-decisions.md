---
specdojo:
  id: prj-0001:pjr-yqf3-i18n-term-decisions
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-22T15:17:06Z"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
