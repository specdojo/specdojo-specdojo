---
specdojo:
  id: prj-0001:xer-pjr-2fry-20261229t044215z-69424e79
  type: exec-result
  task_id: PJR-2FRY
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2FRY/20261229T044215Z-69424e79/plan.md
  started_at: "2026-12-29T04:44:38.955Z"
  completed_at: "2026-12-29T05:09:50.722Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 標準 4 件を CLI・schema・検査と照らし、食い違い 8 件を日英 3 件の標準で直した（翻訳標準は変更なし）。判断は、ドキュメントメタ情報標準・ID およびファイル命名標準・翻訳標準が「確定してよい」、Schema 版管理標準が「条件付きで確定してよい」。照合はコードと schema の読み取りと検索によるもので、コマンドの実行による確認はしていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/standards/document-metadata-standard.md`: 変更
- `cli:docs/en/specdojo/standards/id-and-file-naming-standard.md`: 変更
- `cli:docs/en/specdojo/standards/schema-versioning-standard.md`: 変更
- `cli:docs/ja/specdojo/standards/document-metadata-standard.md`: 変更
- `cli:docs/ja/specdojo/standards/id-and-file-naming-standard.md`: 変更
- `cli:docs/ja/specdojo/standards/schema-versioning-standard.md`: 変更

## 3. 申し送り

- 対象ごとの判断: `document-metadata-standard` は確定してよい（食い違い 3 件を直した）。`id-and-file-naming-standard` は確定してよい（食い違い 4 件を直した。命名の決まりは実際の文書で違反 0 件）。`schema-versioning-standard` は条件付きで確定してよい（決まりは実装と合う。`運用・見直しルール` に `_UNDECIDED_` が 1 つ、3 項目残るため、残したまま確定するかを indie が決める）。`translation-standard` は確定してよい（変更なし）。
- CHANGELOG に書く事項（区分「修正」）: ドキュメントメタ情報標準・ID およびファイル命名標準・Schema 版管理標準を、CLI の動きに合わせて直した。コロンを含む ID をクォートで囲む決まりをやめ、囲んでも囲まなくてもよいとした。成果物カタログの雛形の生成処理を `specdojo catalog scaffold` に、言語のフォールバック先を `locales` の宣言順に、検査のプラグイン名を `@specdojo/docs-lint` の公開名に直した。`catalog validate` が `based_on` を検査するのは Markdown だけであることと、`devcontainer scaffold` が書く `yaml.schemas` はエディタ用であることを書き足した。移行の注意は要らない。
- 実際の文書が守っていなかった決まり: 「コロンを含む ID はクォートで囲む」。囲まない ID の行を持つファイルが 3312 件、囲むファイルは標準自身の記述例だけで、CLI の生成物も囲まない。決まりの側を直し、文書は変えていない。
- 直さずに挙げる案 P-1: `gl.schema.yaml` の `required` に `status` が無い。標準は独立 YAML の `status` を必須とする。同梱の用語集 8 件はすべて `status` を持つ。`required` に足すと利用者の用語集が検査に落ちうるため、`v2` を出すときに足す案を推奨する。
- 直さずに挙げる案 P-2: `catalog validate` は独立 YAML の `based_on` を検査しない。検査を足すと利用者の YAML が新しく落ちうるため、別の todo にし、移行のお知らせを付ける案を推奨する。
- 直さずに挙げる案 P-3（設定の変更の提案）: specdojo-cli の `.remarkrc.yaml` に `docs/en/specdojo/standards/` の規則が無く、英語版の標準 16 件の Frontmatter（`translated_from` を含む）が schema で検査されない。規則を足す todo を起こす案を推奨する。
- 直さずに挙げる案 P-4: `deliverable trash` の説明文が標準の章を番号（`9.1`）で指す。規約は章をタイトルで指すと定めるため、番号を外す案。動きは変わらず、急がない。
- 確かめていないこと: 照合はコード・schema・設定の読み取りと検索による。agent の環境ではスクリプトと CLI を実行できず、コマンドを流した確認はしていない。文書サイトが `status` を冒頭に出す表示と、`@specdojo/update` の計画と実行の動き（オプション名だけ確かめた）も確かめていない。
- `translation-structure` は親の検証の一覧に無い。英語版 3 件は `source_hash` を `sha256sum` の値に合わせ、見出し・表・コードブロック・リンクの数を変えていないことを目で確かめただけである。確定の前に `npx specdojo-docs-lint translation-structure` を英語版 3 件に流すとよい。
- 個票の完了条件に従い、lint・テスト・カタログの検査は executor では流していない。親の検証の結果を見てから確定の判断をする。
- 作業用のファイル `tmp/pjr-2fry/scan.mjs` が project の作業ツリーに残っている。削除のコマンドが許可されなかった。`tmp/` は commit の対象外である。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-2FRY` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                          | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-2FRY` | `cli`      | `feature/next-0230` | `feature/standards-review-documents` | merged    | not applicable | `719611a717a2c808bbddd23c9e179bf203105850` | 2026-12-29T05:10:28.459Z |
| `prj-0001:PJR-2FRY` | `vscode`   | `develop`           | `feature/standards-review-documents` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T05:10:28.459Z |

<!-- markdownlint-enable MD013 -->
