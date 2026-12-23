---
specdojo:
  id: prj-0001:pjr-pq5q-i18n-draft-translate-13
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
  registered_at: "2026-12-22T22:40:58Z"
  completed_at: "2026-12-23T06:54:36Z"
  conclusion: 第 13 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-PQ5Q draft の文書と型を英訳する（第 13 組／18）

## 1. 概要

draft の英訳のうち第 13 組の 16 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 16 件の英語版が、下のパスにある。原文は cli の日本語版の同じ相対パスで、`specdojo.id` は原文と同じである。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/en/specdojo/rulebooks/pr-rulebook.md`
  - `cli:docs/en/specdojo/samples/pr-sample.md`
  - `cli:docs/en/specdojo/recipes/sac-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/sac-rulebook.md`
  - `cli:docs/en/specdojo/samples/sac-sample.md`
  - `cli:docs/en/specdojo/templates/sac-template.md`
  - `cli:docs/en/specdojo/recipes/stsd-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/stsd-rulebook.md`
  - `cli:docs/en/specdojo/samples/stsd-sample.md`
  - `cli:docs/en/specdojo/templates/stsd-template.md`
  - `cli:docs/en/specdojo/rulebooks/stsd-mermaid-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/sysd-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/trc-requirements-to-specs-rulebook.md`
  - `cli:docs/en/specdojo/samples/trc-requirements-to-specs-sample.md`
  - `cli:docs/en/specdojo/rulebooks/uis-rulebook.md`
  - `cli:docs/en/specdojo/samples/uis-sample.md`
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                             | 担当       | 状態 | メモ                                         |
| --- | ------------------------------------------------ | ---------- | ---- | -------------------------------------------- |
| 1   | 対象の 16 件を英訳し、版の記録を付ける           | DEV (opus) | done | 16 件とも新しく作った                        |
| 2   | 整形・Markdown lint・構造の検査を通す            | DEV (opus) | done | 用語の警告の一覧は orchestrator が流して見る |
| 3   | 用語集に無い語と、英語版の無い参照先を一覧にする | DEV (opus) | done | 対応結果に記載                               |

## 5. 対応結果

完了条件の 16 件の英語版を `cli:docs/en/specdojo/` に作った。既存の文書は変えておらず、一時ファイルも残していない。構造の検査（`cli:tests/docs/specdojo/translations.test.ts`）は通った。用語の警告は見ていない。

ひらがな・カタカナ・漢字は残っていない。`stsd-template.md` のコメントにある全角記号の `＜＜choice＞＞` だけは、原文の表記のまま残した。

### 5.1. 訳し方の判断

- バッククォートの中の値と列名（PR の `高`・`リスク`、STSD の `開始`・`終了`・`イベント発生時`、SAC の `前提`、UIS の画面名など）は英語にした。翻訳標準の「バッククォートの中の値は残す」とは異なる。日本語を残さない完了条件と、既存の英語版の訳し方に合わせた。
- トレーサビリティの章名・列名・充足状況の値と、完成例の定型の文は、CLI が英語で出す文（`cli:src/trace/messages/en.ts`）に合わせた。このため「充足状況」の列は `Status`、値は `not started`・`partially satisfied`・`satisfied` である。
- トレーサビリティの「要求」は、用語集の need でなく requirement とした。CLI の表示と、既存の `cbt-*` の英語版（requirement document など）に合わせた。既存の `deliverables-reference.md` と `document-metadata-standard.md` などは “needs to specifications” としており、異なる。範囲外のため直していない。
- STSD の「日本語の名詞句」は言語に依る決まりだが、原文のとおり Japanese noun phrase とした。

### 5.2. 用語集に無い語

| 語                               | 訳                                                         | 場所          |
| -------------------------------- | ---------------------------------------------------------- | ------------- |
| 根拠 ID、次期予定                | basis ID、next period plan                                 | `pr-*`        |
| 補充点、補充責任者               | replenishment point、person responsible for replenishment  | `pr-sample`   |
| 子設計                           | child design                                               | `sysd-*`      |
| 仮置き、観測点                   | provisional value、observation point                       | `sac-*`       |
| ケース一覧                       | case list                                                  | `sac-*`       |
| 遷移元、遷移先、自己遷移         | source、destination、self-transition                       | `stsd-*`      |
| 到達点、継続状態、共有状態       | end state、continuing status、shared status                | `stsd-*`      |
| 通常系・正常系、例外系           | normal path、exception path                                | `stsd-*`      |
| 個品、過剰納品分                 | individual item、excess delivery                           | `stsd-sample` |
| 返品保管箱                       | return storage box（既存の `sld-sample` に合わせた）       | `stsd-sample` |
| 母集団、抽出範囲                 | population、extraction range（完成例は CLI の Spec range） | `trc-*`       |
| 要求漏れ、仕様漏れ               | missed requirement、missed specification                   | `trc-*`       |
| 預かり金額、内税額、税抜小計     | amount received、included tax、tax-excluded subtotal       | `uis-*`       |
| 在庫引落                         | inventory deduction                                        | `uis-sample`  |
| 登録中、会計処理中、結果確認待ち | Registering、Processing checkout、Awaiting result check    | `uis-sample`  |

### 5.3. 英語版の無い参照先

- `specdojo:command-reference-deliverables`（`trc-requirements-to-specs-rulebook.md` から参照）。挙げている章は `trace specs` で、コマンド名のため訳による違いは生じない。表示名は仮に “CLI Command Reference (Deliverables and Planning)” とした。

## 6. 関連ドキュメント

- [[prj-0001:pjr-rzvs-i18n-draft-review-13|draft の英語版を別の agent がレビューする（第 13 組／18）]]
- [[specdojo:translation-standard|翻訳標準]]
