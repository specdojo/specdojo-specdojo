---
specdojo:
  id: prj-0001:xer-pjr-j31a-20261223t001149z-5a3eee5c
  type: exec-result
  task_id: PJR-J31A
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-J31A/20261223T001149Z-5a3eee5c/plan.md
  started_at: "2026-12-23T00:12:04.254Z"
  completed_at: "2026-12-23T00:23:22.190Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- draft 第 2 組の 10 件（standards 8、references 1、guides 1）を英訳し、個票の作業内容と対応結果を記入した。構造の検査、リンクの検査、markdownlint、prettier は通った。用語の warning の一覧は未確認。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/coordinator-orchestrator-guide.md`: 追加
- `cli:docs/en/specdojo/references/approach-reference.md`: 追加
- `cli:docs/en/specdojo/standards/people-and-organization-definition-standard.md`: 追加
- `cli:docs/en/specdojo/standards/philosophy-authoring-standard.md`: 追加
- `cli:docs/en/specdojo/standards/reference-authoring-standard.md`: 追加
- `cli:docs/en/specdojo/standards/sample-authoring-standard.md`: 追加
- `cli:docs/en/specdojo/standards/schema-versioning-standard.md`: 追加
- `cli:docs/en/specdojo/standards/standard-authoring-standard.md`: 追加
- `cli:docs/en/specdojo/standards/template-authoring-standard.md`: 追加
- `cli:docs/en/specdojo/standards/translation-standard.md`: 追加

## 3. 申し送り

- `specdojo-docs-lint translation-structure` の直接の実行は executor の権限で止まった。error が無いことは `translations.test.ts` で確かめたが、用語の warning の一覧は見ていない。レビューの項目で `translation-structure` を流し、warning を確かめる。
- 残した日本語はバッククォートの中だけにある。`translation-standard.md` の原文の語・言い回し・話者名、`standard-authoring-standard.md` の文末の例、`sample-authoring-standard.md` の章名 `最終チェック` の 3 件で、理由は個票の対応結果に書いた。
- 用語集に無い語の訳を決めた。流の名前は 型起こし=Starting up kata、見取り=Learning by observation、型寄せ=Gathering into one source、手入れ=Upkeep、免許=License、皆伝=Full mastery、下書き=Drafting、冗長さの整理=Removing redundancy。ほかに 主責任ロール=primary responsible role、最小運用・標準運用・拡張運用=minimal・standard・extended operation、移行のお知らせ=migration notice、統括=coordinator、付与=grant、催促=reminder、要約値=digest、待ち受け=waiting for input、合図=signal、目印=marker。用語集へ足すかを決める。
- `sample-authoring-standard.md` の登場人物名と店名のローマ字は、原文に読みが無いため推定した（算野創太・算野きぬは既訳に合わせた）。読みが違う場合は直す。
- 英語版がまだ無い参照先は `command-reference-orchestrator`、`command-reference-register`、`command-reference-setup`、`command-reference-deliverables`、`specdojo-config-reference`、`record-event-versioning-guide`。英語版を作るときに、個票の一覧の章名と見出しを合わせる。
- `coordinator-orchestrator-guide.md` の通知の文面は、翻訳標準に従いコードブロックの中も英訳した。CLI が実際に出す文面は日本語のため、実物と違って見える。扱いを決める。
- 既にある英語版（`document-metadata-standard.md` など）に、今回訳した標準の日本語版（`../../../ja/`）を指すリンクが残る。範囲の外のため変えていない。英語版へ付け替えられる。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script が無い（実行して Missing script を確認した））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-J31A` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-J31A` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-J31A` | merged    | not applicable | `982ed04e2619fb141652b07d1df4048398f94a17` | 2026-12-23T00:24:04.657Z |
| `prj-0001:PJR-J31A` | `vscode`   | `develop`              | `exec/prj-0001-PJR-J31A` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T00:24:04.657Z |

<!-- markdownlint-enable MD013 -->
