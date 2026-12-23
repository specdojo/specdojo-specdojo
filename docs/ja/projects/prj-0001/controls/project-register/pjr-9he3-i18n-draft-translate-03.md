---
specdojo:
  id: prj-0001:pjr-9he3-i18n-draft-translate-03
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
  registered_at: "2026-12-22T22:40:05Z"
  completed_at: "2026-12-23T06:48:27Z"
  conclusion: 第 03 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-9HE3 draft の文書と型を英訳する（第 3 組／18）

## 1. 概要

draft の英訳のうち第 3 組の 8 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

## 3. 完了条件

cli の `feature/v0.20.0-i18n` の版を対象にする。

- 次の 8 件の英語版が、`cli:docs/en/` の同じ相対パス・同じ `specdojo.id` にある。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/ja/specdojo/references/deliverables-reference.md`
  - `cli:docs/ja/specdojo/references/directory-layout-reference.md`
  - `cli:docs/ja/specdojo/guides/exec-watch-guide.md`
  - `cli:docs/ja/specdojo/guides/job-sequence-guide.md`
  - `cli:docs/ja/specdojo/guides/multi-repository-guide.md`
  - `cli:docs/ja/specdojo/philosophy/needs-to-implementation-philosophy.md`
  - `cli:docs/ja/specdojo/guides/orchestrator-skill-guide.md`
  - `cli:docs/ja/specdojo/guides/project-move-guide.md`
- 翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）と用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`、完成例は `cli:docs/ja/specdojo/samples/gl-sample.yaml`）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                                      | 担当 | 状態 | メモ                                                                                   |
| --- | ------------------------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------- |
| 1   | 8 件を翻訳標準と用語集に従って英訳し、`cli:docs/en/` の同じ相対パスに置く | DEV  | done | `translated_from` は `locale`・`source_hash`（原文の sha256）・`date`、`status: draft` |
| 2   | 構造・用語の検査と整形・lint を流し、warning を原文で確かめる             | DEV  | done | 構造の error 0。用語の warning 6 件は誤検出と判断（対応結果に理由）                    |

## 5. 対応結果

対象は cli の `feature/v0.20.0-i18n` の版。8 件の英語版を `cli:docs/en/` の同じ相対パス・同じ `specdojo.id` で作った（`philosophy/` は新しいフォルダ）。日本語は 8 件のどこにも残していない（Mermaid の日本語のノード ID も英字の ID に替えた）。

- 検査: `cli:tests/docs/specdojo/translations.test.ts` は通過。8 件に限った `validateTranslationStructure` の報告は errors 0、warnings 6。prettier と markdownlint も 8 件で通過。
- 用語の warning 6 件は原文で確かめ、用語集の意味で使われていないため直していない。`モデル`（データモデル・業務モデル。agent model ではない）、`つけ`（「付けます」の部分一致）、`完了` 2 件（完了判定・完了済みの意味。item status の done ではない）、`論点`（表の列名。open question の意味ではない）、`対象外`（「見張りの対象外」。CLI の英語の表示 `watch.report.held` に合わせて excluded from the watch とした）。
- 一時ファイル: 検査に使った `cli:tmp/pjr9he3/` は orchestrator が消し、再開後に残っていないことを確かめた。
- 朝報告の章名と `next_action` は、CLI の英語の表示（`cli:src/exec/messages/en.ts` の `watch.report.*`）に合わせた。job run の「延期」は状態の値 `deferred` に合わせた。
- 文書の表題: `job-sequence-guide` は既存の英語版のリンクの表示名に合わせて Examples of Sequential Jobs、`project-move-guide` は原文の英語名の行の Project Move Guide とした（既存の英語版に Project Migration Guide という表示名が 1 か所あり、そろえるかは統括の項目で決める）。

参照先の英語版がまだ無いため、原文の章名を訳して書いたもの:

- `specdojo:specdojo-config-reference` の「`repos`のキー」（Keys of `repos`）、「リポジトリをまたぐ wikilink」（Wikilinks across repositories）
- `specdojo:specdojo-philosophy` の `SpecDojo が解く課題: 理解の負債`、`分野: 継続的仕様工学`（既存の英語版の訳に合わせた）
- `specdojo:sample-authoring-standard` の `共通サンプル文脈`（Shared sample context）
- `specdojo:sysd-rulebook` の `全体方針`・`位置づけ`、`specdojo:cbt-policy-rulebook` の `全体方針`（General policy・Position in the documentation）

用語集に無い語で訳したもの（語・訳・場所）:

- 三要素分析法: three-element analysis method（`deliverables-reference`）
- ハイパーケア: hypercare（`deliverables-reference`・`directory-layout-reference`）
- 業務設計・業務実装: business design・business implementation（`needs-to-implementation-philosophy`）
- 算野きぬ・算野創太: Kinu Sanno・Sota Sanno（`needs-to-implementation-philosophy`。読みは推定）
- 理解の負債: comprehension debt（`needs-to-implementation-philosophy`。既存の英語版の訳に合わせた）
- 手当て・診断案・解除の時刻・実行ロック: remedy・diagnosis proposal・lift time・execution lock（`exec-watch-guide`）
- トレースキー・逆参照: trace key・back-reference（`multi-repository-guide`）

残課題:

- 算野の読み（Sanno）と、上の用語集に無い語を用語集へ足すかは、統括の項目で決める。

## 6. 関連ドキュメント

- 翻訳標準: `cli:docs/ja/specdojo/standards/translation-standard.md`
- 用語集: `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`、`cli:docs/ja/specdojo/samples/gl-sample.yaml`
- 英訳した 8 件: `cli:docs/en/specdojo/references/deliverables-reference.md`、`cli:docs/en/specdojo/references/directory-layout-reference.md`、`cli:docs/en/specdojo/guides/exec-watch-guide.md`、`cli:docs/en/specdojo/guides/job-sequence-guide.md`、`cli:docs/en/specdojo/guides/multi-repository-guide.md`、`cli:docs/en/specdojo/philosophy/needs-to-implementation-philosophy.md`、`cli:docs/en/specdojo/guides/orchestrator-skill-guide.md`、`cli:docs/en/specdojo/guides/project-move-guide.md`
