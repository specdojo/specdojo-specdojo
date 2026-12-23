---
specdojo:
  id: prj-0001:pjr-95d5-i18n-draft-translate-15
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
  registered_at: "2026-12-22T22:41:09Z"
  completed_at: "2026-12-23T06:55:49Z"
  conclusion: 第 15 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-95D5 draft の文書と型を英訳する（第 15 組／18）

## 1. 概要

draft の英訳のうち第 15 組の 3 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 3 件の英語版が、下のパスにある。原文は cli の日本語版の同じ相対パスで、`specdojo.id` は原文と同じである。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/en/specdojo/references/command-reference-orchestrator.md`
  - `cli:docs/en/specdojo/references/command-reference-register.md`
  - `cli:docs/en/specdojo/references/command-reference-setup.md`
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                    | 担当         | 状態 | メモ                                                                            |
| --- | --------------------------------------- | ------------ | ---- | ------------------------------------------------------------------------------- |
| 1   | 3 件を英訳する                          | executor     | done | orchestrator・register・setup のコマンドリファレンス                            |
| 2   | 整形・lint と、原文との構造の突き合わせ | executor     | done | 見出し・表・リンクの数を手で突き合わせた                                        |
| 3   | `translation-structure` の検査を流す    | orchestrator | open | executor の権限では流せない。error は親の検証、用語の警告は orchestrator が見る |

## 5. 対応結果

完了条件の 3 件の英語版を、翻訳標準と用語集に従って作った。`specdojo.id` は原文と同じ、`status` は draft、`translated_from` は今の形式である。

日本語を残した箇所（どれもバッククォートの中の実際の値で、英語の説明を添えた）:

- orchestrator: `orchestrator handoff` の題の既定値、`coordinator plan` の計画の題と表の列名（`順`・`理由`・`難しさ`）。`output_locale` が `ja` のときに出る値である。
- register: 個票の章の名前（`入力`・`完了条件`・`作業内容`）、作業内容の表の列名、event に残る値の例。日本語の個票での実際の名前である。

用語集に無い語の訳:

| 語                 | 訳                                 | 場所                         |
| ------------------ | ---------------------------------- | ---------------------------- |
| 統括               | coordinator                        | orchestrator・register       |
| 待ち受け           | waiting for input                  | orchestrator の attach       |
| 合図（再開の合図） | signal（resume signal）            | orchestrator の attach       |
| 標準の自動継続     | standard automatic continuation    | orchestrator の attach       |
| 手当て             | remedy                             | orchestrator の watch-scan   |
| 要約値             | digest                             | orchestrator・register       |
| 公開用のブランチ   | branch for publication             | orchestrator の guarded-push |
| 移行のお知らせ     | migration notice                   | orchestrator・setup          |
| 配った写し         | distributed copy                   | orchestrator・setup          |
| 残す判断           | decision to keep                   | setup の update              |
| 利用リポジトリ     | adopting repository                | setup                        |
| 本体の作業版       | working version of SpecDojo itself | setup の kata                |
| 付属ファイル       | supplementary file                 | setup の kata                |
| 常時稼働ホスト     | always-on host                     | setup                        |

参照先の英語版がまだ無いもの: `specdojo:command-reference-exec`（register の `register branch-merge` から参照）。

原文の気になる点（原文は変えていない）:

- setup の「移行のお知らせ（notice）」にある、本書の「入れる前の移行の確かめ」という章は、原文に無い。訳は “Checking migrations before installing” とした。原文の参照を直すかの判断が要る。
- register の「register update」の「次を確かめ、どれかに当たれば」は、続く箇条書きが満たすべき条件なので、文字どおりには逆の意味になる。訳は「満たさないものがあれば拒否する」とした。原文を直すのが望ましい。

範囲の外の気づき: 英語版の `quick-start-guide.md` に、setup を “CLI Command Reference: Setup and Configuration (Japanese)” と呼ぶ表示名が 2 か所残る。今の題は “CLI Command Reference (Setup and Settings)” である。

## 6. 関連ドキュメント

- 翻訳の決まり: [[specdojo:translation-standard|翻訳標準]]
- 原文: [[specdojo:command-reference-orchestrator|CLIコマンドリファレンス（オーケストレーター）]]、[[specdojo:command-reference-register|CLIコマンドリファレンス（register）]]、[[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]
