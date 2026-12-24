---
specdojo:
  id: prj-0001:pjr-aw40-i18n-english-walkthrough
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-23T13:04:08Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-24T03:15:12Z"
  conclusion: 英語の設定で README と Quick Start の手順を最後まで流せ、画面と生成物に日本語が出ない。英訳 466 件はすべて最新で、日本語の混入を見つける検査を足した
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

| No  | 作業                           | 担当 | 状態 | メモ                                                    |
| --- | ------------------------------ | ---- | ---- | ------------------------------------------------------- |
| 1   | 英語の設定で通す               | DEV  | done | README と Quick Start を代わりの agent で最後まで通した |
| 2   | 見つけた日本語と食い違いを直す | DEV  | done | 残したものと理由は対応結果に書いた                      |
| 3   | 残りを見つける検査を足す       | DEV  | done | 英語の文書の日本語の検査と、YAML・雛形の翻訳の鮮度      |

## 5. 対応結果

英語の設定（`kata_locale` と `output_locale` が `en`）で README と Quick Start を最後まで通し、画面と作られるファイルに出る日本語を 0 行にした。実物の agent の起動だけは、応答を決めた代わりの `claude` コマンドで置き換えて流したため、下の「オーケストレーターへの申し送り」の手順で確かめる必要がある。

### 5.1. 流したコマンドと結果

新しい空のリポジトリ（`landing-page-specdojo`）と製品のリポジトリ（`landing-page`）を作り、組み立てた CLI（0.19.2 と今回の変更）で流した。

| 手順                 | コマンド                                                                                          | 直す前                                               | 直した後                                                        |
| -------------------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------- |
| 導入（対話）         | `npx specdojo init`（言語・provider・呼び名の 3 問）                                              | 進む                                                 | 進む。`package.json` が無いときの案内も流せる                   |
| 実行の設定           | `npx specdojo init --exec --provider claude --project prj-0001`                                   | 進む                                                 | 進む                                                            |
| 一括の導入           | `npx specdojo init --yes --project prj-0001 --provider claude --exec --kata-locale en`            | 進む                                                 | 進む                                                            |
| 前提の確認           | `npx specdojo doctor`                                                                             | 進む                                                 | 進む                                                            |
| 起票                 | `npx specdojo register add`（todo・issue・decision・epic）                                        | 進む                                                 | 進む                                                            |
| 計画書               | `npx specdojo exec plan --register <ID>`                                                          | 最後の行に「共通規約」が残る                         | 日本語なし                                                      |
| 実行                 | `npx specdojo exec run --register <ID> --worktree`（代わりの agent）                              | 進む                                                 | 進む。製品への統合と result の作成まで通る                      |
| 完了                 | `npx specdojo register close --id <ID> --commit`                                                  | 個票に `_TODO_` が残ると止まるが、手順に書いていない | 手順に書いたとおり、残りを埋めて commit してから流すと進む      |
| カタログの指示       | `npx specdojo catalog plan prompt --domain glossary --input README.md`                            | カタログの置き場が無いと ENOENT で止まる             | 進む。日本語なし                                                |
| カタログの判断の保存 | `npx specdojo catalog plan scaffold --domain glossary --from <file>`                              | カタログの置き場が無いと ENOENT で止まる             | 進む                                                            |
| カタログの作成       | `npx specdojo catalog scaffold --domain glossary --plan`、`catalog validate`、`catalog build`     | 前の段で止まり、流せない                             | 進む                                                            |
| strategy             | `npx specdojo schedule strategy generate --track launch`                                          | 段の説明が日本語                                     | 進む。日本語なし。`approach_rules` が無いと、説明のとおり止まる |
| schedule             | `npx specdojo schedule build --track launch --force`、`exec refresh`、`exec run --auto --dry-run` | 段の説明が日本語                                     | 進む。日本語なし                                                |
| 採点の指示           | `npx specdojo grade plan --target deliverable`                                                    | ほぼ全文が日本語（約 180 行）                        | 日本語なし                                                      |
| 生成物の更新         | `npx specdojo build`                                                                              | 進む                                                 | 進む                                                            |
| 翻訳の鮮度（cli で） | `specdojo index stale-translations`                                                               | 419 件のうち古い 1 件・記録なし 45 件                | 466 件すべて新しい（`stale` 0 件）                              |

最初の成果までの手順の数と時間は次のとおり。時間は CLI の処理だけの合計で、`npm install`（手元では置き場へのリンクで代えた）、人が入力する時間、実物の agent の時間を含まない。

- 計画書ができるまで: 9 手順（`git init`、`npm init`、`npm install`、対話の `init`、`init --exec`、commit、`register add`、完了条件と接続先を書いて commit、`exec plan`）。約 3 秒。
- 実行の結果が出るまで: 10 手順（上の後に `exec run`）。代わりの agent で合計約 6 秒。

### 5.2. 見つけた日本語と扱い

| 見つけた所                                              | 扱い                                                                                                                                 |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 採点の指示（grade の plan）                             | 直した。文を表へ移し、`output_locale` で切り替える。共通のレビュー観点の「確かめる材料」と、評価の水準の名前・説明にも英語版を足した |
| オーケストレーターへの合図（`[specdojo]` の行、仕分け） | 直した                                                                                                                               |
| `catalog plan prompt` の指示                            | 直した                                                                                                                               |
| schedule の段の説明                                     | 直した                                                                                                                               |
| `init` の最後の案内                                     | 直っていることを確かめた。英語の設定では英語版の Quick Start の URL を示す                                                           |
| `config init` と `register_sync` の誤りの案内           | 直した。英語の文なのに日本語版の URL を示していた                                                                                    |
| `kata list`                                             | 直した。exec の雛形は `output_locale` の言語の版を並べる                                                                             |
| 外部連携の一覧の schema                                 | 直した。`File`・`Message`・`Command`・`Other` も受ける。日本語の値は今までどおり通る                                                 |
| plan の最後の「共通規約」                               | 直した。英語では `Common conventions`。読むときはどちらも受ける                                                                      |
| 英語の計画書の意味の取りにくい文                        | 直した。「do not elaborate the content of each role」など 8 文を書き直した                                                           |
| 英語の型・ガイド・リファレンスに残る値や記号            | 直した。影響分析の `Needed` / `Not needed`、契約テストの `Smoke tests` など、CLI と英語の雛形が使う語にそろえた                      |
| `package.json` が無いときの `npm run orch:opus`         | 直した。`npx specdojo orchestrator launch …` を案内する                                                                              |

直さずに残したものと理由は次のとおり。

- 利用者のリポジトリへ配る agent と skill の指示文: PJR-WEY8 の決定で日本語のままにする。会話は英語になる。
- 採点の指摘を日本語へ直す、隠しコマンドの指示（`cli:src/grade/command-apply.ts`）: 日本語へ訳すこと自体が目的の文である。
- 英語の文書のうち、訳し方の標準の原文の例、日本語のファイル名の付け方、分野の日本語の正式名、日英の語の対応表、CLI が読み取る日本語の書式: 日本語そのものが説明の対象である。1 件ずつの理由は `cli:tests/docs/specdojo/english-docs-japanese.test.ts` の一覧に書いた。

### 5.3. 手順と実際の動きの食い違い

- 英語の Quick Start を日本語版に合わせ直した。対話の `init` の最初の言語の質問、`exec chat`、更新の道具、Windows の bash、5.5 の「Ready の作業を流す」などを足した。
- README と Quick Start の両方の言語に、`register close` は `_TODO_` が残ると止まるので、埋めて commit してから流すことを書いた。README の冒頭は変えていない。
- 設定リファレンス・採点・成果物のコマンドリファレンス・`cli:CONTRIBUTING.md` にあった「日本語のまま」という説明を、今の動きに直した。

### 5.4. 残りを見つける検査

- `cli:tests/docs/specdojo/english-docs-japanese.test.ts`: `docs/en/` と `README.md` に日本語があると落ちる。理由の付いた一覧で除き、使われなくなった項目があっても落ちる。
- 翻訳の鮮度: frontmatter に書けない YAML 47 件と exec の雛形 45 件の、翻訳元の版を `cli:docs/en/translated-from.yaml` に記録した。`index stale-translations` と docs-lint の両方がこれを読む。最初の版は、PJR-FRAW と PJR-DY9K で照合した今の原文を「訳した版」とみなして記録しており、今回この 92 件の訳文は読み直していない。
- 再開での直し: `cli:docs/en/translated-from.yaml` の `specdojo-schema` の注釈は、`reason` に空白があって親の検証 `cli:validate-schema` で落ちた。`reason=translation-versions-list` にして先頭の行へ移した。`npm run validate:schema` は親の検証だけが流すため、通ることは再開後の親の検証で確かめる。

### 5.5. 英語の型だけで成果物を作る

`prj-overview` を、英語の rulebook・recipe・sample・template だけを読んで 1 件作れた。`deliverable scaffold` の雛形から埋め、markdownlint・frontmatter の検査・`catalog validate` が通った。作った文書は一時のリポジトリに置いたもので、残していない。足りない点は 1 つある。

- rulebook が仕上げの確認に `npm run lint:fm` と `npm run lint:md` を求めるが、`init` したばかりのリポジトリにはこの script が無い。日本語の型も同じで、ほかの rulebook にも同じ文があるため、ここでは直していない。

### 5.6. CHANGELOG に書く事項

- `output_locale` が `en` のとき、採点の指示、`orchestrator attach` の合図と仕分けの指示、`catalog plan prompt`、schedule の段の説明、plan の共通規約の目印を英語で書く。
- `kata list` が、exec の雛形を `output_locale` の言語で並べる。
- `ifx-index` の `kind` に `File`・`Message`・`Command`、`format` に `Other` を書ける。
- `index stale-translations` が、YAML と exec の雛形の翻訳も数える（`docs/<locale>/translated-from.yaml`）。
- 修正: カタログの置き場がまだ無いときに、`catalog plan prompt` と `catalog plan scaffold` が ENOENT で止まる。
- 修正: `package.json` が無いリポジトリで、`init` が流せない `npm run orch:*` を案内する。

### 5.7. オーケストレーターへの申し送り

1. 実物の agent で流す。新しいリポジトリで README の手順 1〜7 を英語で流し、`npx specdojo exec run --project prj-0001 --register <ID> --worktree` の後の `result.md` と個票に日本語が無いことを確かめる。
2. 実物の agent で採点する。`npx specdojo grade run --target deliverable --path <成果物>` を `output_locale` が `en` のリポジトリで流し、指摘が英語になることを確かめる。
3. `npm run lint:fm` と `lint:md` が利用者のリポジトリに無い件を、別の項目として起票するかを決める。日英の rulebook を同じ形で直す必要がある。
4. 消す許可が無く、一時ファイルが残っている。`cli:tmp/walk/`、`cli:dist/`、`/tmp/aw40-ws/` を消す（どれも git の管理外）。
5. `schedule strategy generate` が `unknown format "date" ignored` を 6 行出す（日本語の設定でも同じ）。読み手を迷わせるので、別の項目で扱うかを決める。

### オーケストレーターが流した英語の通し（2026-12-24、cli `d5f5b4c`）

`npm pack` で固めた版を空のリポジトリに入れ、`LANG=en_US.UTF-8` で流した。コマンドは続けて流したので、読む時間と考える時間は含まない。

| 段                                                               | 始めてからの時間 | 結果                                                                        |
| ---------------------------------------------------------------- | ---------------: | --------------------------------------------------------------------------- |
| `npm install --save-dev`                                         |             3 秒 | 成功                                                                        |
| `init --yes --kata-locale en --exec --provider claude`           |             4 秒 | 成功。画面と作ったファイルに日本語なし（agent と skill の本文を除く）       |
| `register add`（完了条件つき、`--commit`）                       |             5 秒 | 成功。個票は英語                                                            |
| `exec plan`                                                      |             5 秒 | 成功。計画書の最後の 1 行に「共通規約」が残る                               |
| `exec run --worktree`（claude-executor と claude-reporter）      |            40 秒 | 成功。成果物・result・commit は英語                                         |
| `register close`・`build`・`exec validate`・`orchestrator brief` |                - | 成功。`exec plan` だけを流したときの run のフォルダに、欠落の `WARN` が出る |

`exec plan` の最後の行の「共通規約」は、統合した版（`e393f2a`）で英語になった。同じ版で `prj-overview` を実物の agent（sonnet-review-executor）に採点させた。`catalog_path` を設定してカタログを作った後に成功し、画面・判定・指摘 24 件・完了条件の理由に日本語は無かった。

- `catalog_path` が無いと、採点は `catalog_path is required for deliverable grading` で止まる。何を書けばよいかの例は示さない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-cyhr-i18n-docs-and-kata|PJR-CYHR]]: 英語化の全体の計画
- [[prj-0001:pjr-wey8-skill-output-locale|PJR-WEY8]]: agent と skill の指示文を日本語のままにする決定と、会話の言語の確認
- [[prj-0001:pjr-mk71-fix-first-run|PJR-MK71]]: 対話の `init` の言語の質問
- [[prj-0001:pjr-fraw-i18n-exec-templates-review|PJR-FRAW]]・[[prj-0001:pjr-dy9k-i18n-yaml-review|PJR-DY9K]]: 版の記録の基準にした、雛形と YAML の英訳の照合
- [[specdojo:quick-start-guide|Quick Start]]・[[specdojo:command-reference-deliverables|CLIコマンドリファレンス（成果物と計画）]]・[[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]: 今回直した文書
