---
specdojo:
  id: prj-0001:pjr-aw40-i18n-english-walkthrough
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-23T13:04:08Z"
  due_on: "2026-12-31"
  block_reason: "parent validation failed: cli:validate-schema"
  derived_from:
    - PJR-CYHR
  depends_on:
    - PJR-FRAW
    - PJR-DY9K
    - PJR-7SF1
---

# PJR-AW40 英語の設定だけで init から成果物の作成まで通し、残る日本語を直す

## 1. 概要

kata_locale と output_locale を en にした新しいリポジトリで、導入から成果物を 1 つ作るまでを通し、日本語が出る箇所と英語では進めない箇所を見つけて直す

## 2. 入力

- 2026-12-23 に indie が、0.19.3 を出さずに 0.20.0 を目指し、agent への指示書も 0.20.0 で英語にすることを承認した
- PJR-CYHR の完了の判断の基準「英語の型で実際に成果物を作り、型として使えることを確かめている」に当たる

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- `kata_locale` と `output_locale` を `en` にした新しいリポジトリで、英語の README と Quick Start の手順のとおりに、`init`・登録簿への起票・`exec plan`・`exec run`・`register close`・成果物カタログの作成・生成物の更新・`doctor` を流し、手順どおりに進む。流したコマンドと結果を対応結果の表に書く。agent を起動する段は、executor が流せなければ手順を書いてオーケストレーターに申し送る。
- 画面・生成物・計画書・個票・result に出る日本語を一覧にし、英語の利用者が見るものは直してある。直さないものは理由を書く。
- 英語の文書に日本語が残っていないかを確かめる検査が、テストの中にある。意図して残す箇所（原文を示す例、日本語のファイル名など）は、理由の付いた一覧で除く。
- 英語の型（rulebook・recipe・sample・template）だけを読んで、成果物を 1 つ作れることを確かめている。作れなければ、足りない点を対応結果に書く。
- 英語の README・Quick Start と実際の動きの食い違いを直してある。
- 用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 途中で見つかっている、英語の設定でも日本語が残る所を 1 件ずつ確かめ、直すか、直さない理由を書いてある。
  - 採点の指示（grade の plan）、オーケストレーターへの合図、`catalog plan prompt`、schedule の plan に載る手順の種類の説明文。
  - `init` の最後の案内が、英語でも日本語版の Quick Start のパスを示す。
  - `kata list` が、日本語版の exec の雛形だけを並べる。
  - 外部連携の一覧の schema の許可値（`コマンド`・`その他` など）が日本語だけである。英語の値も受けるようにし、日本語の値で書いた既存の文書は今までどおり通す。
  - YAML の英語版は、原文が変わっても古くなったことが分からない。
  - 作った plan の最後の、共通規約を指す行の「共通規約」。
  - 英語の指示書の雛形 43 件も、原文が変わっても古くなったことが分からない（`index stale-translations` が 43 件を `missing-translated-from` と出す）。
  - 英語の Quick Start が原文より古い。日本語版に合わせ直す。対話の `init` は最初に言語を聞く（PJR-MK71）ので、README と Quick Start の手順をその動きに合わせる。
  - 計画書の「do not elaborate the content of each role」など、`cli:src/shared/messages/en.ts` に残る日本語のままの語や、直訳で意味の取りにくい文。
  - `package.json` が無いリポジトリで対話の `init` を流すと、`orch:*` の script を足せないのに、次の手順で `npm run orch:opus` を案内する。流せる案内にする。
- README の冒頭のメッセージ（理解の負債を中心に置く書き出し）は、日本語版も英語版も変えない。直すのは、手順と事実の食い違いだけである。
- 新しいリポジトリで始めてから、最初の成果（起票した項目の計画書ができるまで、と実行の結果が出るまで）に着くまでの手順の数と、手元で流した時間を対応結果に書く。
- `cli:docs/en/` の `index stale-translations` で、古い英訳（`stale`）が 0 件になる。
- オーケストレーターとの会話が英語になることは PJR-WEY8 で確かめたので、ここでは繰り返さない。
- テストで `importOriginal` の型を書くときは、`import()` の型注釈でなく `import type` の文を使う（親の検証の `lint:ts` で止まるため）。

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ |
| --- | ------------------------------ | ---- | ---- | ---- |
| 1   | 英語の設定で通す               | DEV  | open | -    |
| 2   | 見つけた日本語と食い違いを直す | DEV  | open | -    |
| 3   | 残りを見つける検査を足す       | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
