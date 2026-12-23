---
specdojo:
  id: prj-0001:pjr-9xyz-i18n-draft-translate-16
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
  registered_at: "2026-12-22T22:41:14Z"
  completed_at: "2026-12-23T06:56:23Z"
  conclusion: 第 16 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-9XYZ draft の文書と型を英訳する（第 16 組／18）

## 1. 概要

draft の英訳のうち第 16 組の 1 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 1 件の英語版が、下のパスにある。原文は cli の日本語版の同じ相対パスで、`specdojo.id` は原文と同じである。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/en/specdojo/references/command-reference-exec.md`
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                              | 担当         | 状態 | メモ                                                                                               |
| --- | ------------------------------------------------- | ------------ | ---- | -------------------------------------------------------------------------------------------------- |
| 1   | `command-reference-exec.md` を英訳する            | DEV          | done | -                                                                                                  |
| 2   | 整形・Markdown の検査と、原文との構造の突き合わせ | DEV          | done | 見出し・表の行数・リンクを原文と突き合わせた                                                       |
| 3   | 構造の検査のコマンドと用語の警告を確かめる        | orchestrator | open | executor の権限では `specdojo-docs-lint` を流せない。構造は親の検証（`cli:test-docs`）でも確かめる |

## 5. 対応結果

- 成果物: `cli:docs/en/specdojo/references/command-reference-exec.md` を新しく作った。
- 残した日本語は 1 か所だけである。「exec smoke」の「Detailed behavior」にある `（PJR-XXXX・PJR-YYYY）のうち` は、CLI がこの文字列のまま読み取る書式なので、英語の説明を添えて残した。
- 対象一覧の例の区切りは「・」から半角のカンマと空白に変えた。CLI は ID だけを拾い、英語の設定では同じ区切りで書き足す。
- 章の名前は、英語版の CLI Command Reference の一覧にある呼び名（“Run”、“Stop, watch, and resume” など）と、各ガイドの英語版の見出しに合わせた。

用語集に無く、訳した語は次のとおり。

| 語                         | 訳                                          | 場所                          |
| -------------------------- | ------------------------------------------- | ----------------------------- |
| 何をするか                 | What it does                                | 各コマンドの見出し            |
| 書式と主なオプション       | Syntax and main options                     | 各コマンドの見出し            |
| 詳しい動き                 | Detailed behavior                           | 各コマンドの見出し            |
| 終了コードと安定度         | Exit codes and stability                    | 見出し                        |
| 予約 actor                 | reserved actor                              | 「Run」                       |
| 枠                         | slot                                        | 「Run」、「exec run」         |
| 区切り                     | break                                       | 「exec queue」、「exec stop」 |
| 取り合い                   | competition                                 | 「routine run」               |
| 回（定期実行の）           | scheduled run                               | 「routine」、「routine run」  |
| 印                         | marker                                      | 「exec run」、「routine run」 |
| 動作確認用個票、確認用個票 | ticket for smoke tests、ticket for checking | 「exec smoke」                |

参照先の英語版がまだ無いものは次のとおり。

- `command-reference-grade.md`: 章の名前 “grade” は原文の見出しのまま書いた。
- `pm-review-viewpoints`: 表示名だけで、章の名前は挙げていない。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:command-reference-exec|CLIコマンドリファレンス（exec）]]
