---
specdojo:
  id: prj-0001:pjr-j31a-i18n-draft-translate-02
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
  registered_at: "2026-12-22T22:39:59Z"
  completed_at: "2026-12-23T06:47:51Z"
  conclusion: 第 02 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-J31A draft の文書と型を英訳する（第 2 組／18）

## 1. 概要

draft の英訳のうち第 2 組の 10 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

- 作業用の一時ファイルは作らない。作って消せなかったときは、パスを申し送りに書けば「一時ファイルを残さない」を満たしたものとし、完了として報告してよい（orchestrator が消す）

## 3. 完了条件

cli の `feature/v0.20.0-i18n` の版を対象にする。

- 次の 10 件の英語版が、`cli:docs/en/` の同じ相対パス・同じ `specdojo.id` にある。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/ja/specdojo/standards/people-and-organization-definition-standard.md`
  - `cli:docs/ja/specdojo/standards/philosophy-authoring-standard.md`
  - `cli:docs/ja/specdojo/standards/reference-authoring-standard.md`
  - `cli:docs/ja/specdojo/standards/sample-authoring-standard.md`
  - `cli:docs/ja/specdojo/standards/schema-versioning-standard.md`
  - `cli:docs/ja/specdojo/standards/standard-authoring-standard.md`
  - `cli:docs/ja/specdojo/standards/template-authoring-standard.md`
  - `cli:docs/ja/specdojo/standards/translation-standard.md`
  - `cli:docs/ja/specdojo/references/approach-reference.md`
  - `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`
- 翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）と用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`、完成例は `cli:docs/ja/specdojo/samples/gl-sample.yaml`）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                  |
| --- | ------------------------------------ | ---- | ---- | --------------------------------------------------------------------- |
| 1   | 10 件を英訳する                      | DEV  | done | standards 8 件、references 1 件、guides 1 件                          |
| 2   | 残る日本語・章の名前・訳語を確かめる | DEV  | done | 対応結果に記載                                                        |
| 3   | 整形・markdownlint・構造の検査を流す | DEV  | done | どれも通った。用語の warning の一覧は見られていない（対応結果に記載） |

## 5. 対応結果

10 件の英語版を `cli:docs/en/` の同じ相対パスに作った。`status` は `draft` で、`translated_from` は今の原文の版を指す。

検査は、prettier、markdownlint、`cli:tests/docs/specdojo/translations.test.ts`、`cli:tests/docs/specdojo/shipped-doc-links.test.ts` が通った。`specdojo-docs-lint translation-structure` の直接の実行は executor の権限で止まったため、用語の warning の一覧は確かめていない。

残した日本語は次のとおり。どれもバッククォートの中に置いた。

- `translation-standard.md`: 訳し方の対象として示す原文の語と言い回し、対話の話者名。日本語を示さないと規則が成り立たない。
- `standard-authoring-standard.md`: 必須と推奨を書き分ける文末の例（`〜する` など）。日本語の文書の書き方の例のため。
- `sample-authoring-standard.md`: `.github/instructions/sample.instructions.md` の章名 `最終チェック`。英語版の無いファイルの見出しのため、英語の説明を添えた。

用語集に無く、訳を決めた語は次のとおり。

| 語                                | 訳                                                                                                   | 場所                                             |
| --------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| 型起こし / 見取り / 型寄せ        | Starting up kata / Learning by observation / Gathering into one source                               | `approach-reference.md`                          |
| 手入れ / 免許 / 皆伝              | Upkeep / License / Full mastery                                                                      | `approach-reference.md`                          |
| 下書き / 冗長さの整理（流の名前） | Drafting / Removing redundancy                                                                       | `approach-reference.md`                          |
| 主責任ロール                      | primary responsible role                                                                             | `people-and-organization-definition-standard.md` |
| 最小運用 / 標準運用 / 拡張運用    | minimal / standard / extended operation                                                              | `people-and-organization-definition-standard.md` |
| 移行のお知らせ                    | migration notice                                                                                     | `schema-versioning-standard.md`                  |
| 統括（オーケストレーター）        | coordinator (orchestrator)                                                                           | `coordinator-orchestrator-guide.md`              |
| 付与 / 催促 / 要約値              | grant / reminder / digest                                                                            | `coordinator-orchestrator-guide.md`              |
| 待ち受け / 合図 / 目印            | waiting for input / signal / marker                                                                  | `coordinator-orchestrator-guide.md`              |
| 登場人物の名前と店名              | ローマ字（例: Susumu Donomae、Aoba Seika）。読みは原文に無く推定。算野創太・算野きぬは既訳に合わせた | `sample-authoring-standard.md`                   |

英語版がまだ無い参照先と、名前を挙げた章は次のとおり。英語版を作るときに見出しを合わせる。

| 参照先                           | 英語版で使った章の名前                                                                        |
| -------------------------------- | --------------------------------------------------------------------------------------------- |
| `command-reference-orchestrator` | `coordinator`、`coordinator collect`、`coordinator plan`、`coordinator grant`、`orchestrator` |
| `command-reference-register`     | `register`、`register update`、`register changes`                                             |
| `command-reference-setup`        | `Migration notices (notice)`                                                                  |
| `command-reference-deliverables` | `index stale-translations`                                                                    |
| `specdojo-config-reference`      | “Keys of `coordinator` and `coordinated_by`”                                                  |
| `record-event-versioning-guide`  | `Changes that raise the version and changes that do not`                                      |

残課題（どれもこの項目の範囲の外）は次のとおり。

- `coordinator-orchestrator-guide.md` の通知の文面は、翻訳標準に従ってコードブロックの中も英訳した。CLI が実際に出す文面は日本語のため、英語の読者には実物と違って見える。
- 既にある英語版（`document-metadata-standard.md` など）には、今回訳した標準の日本語版（`../../../ja/`）を指すリンクが残る。英語版へ付け替えられる。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
- [[prj-0001:pjr-cyhr-i18n-docs-and-kata|PJR-CYHR]]
