---
specdojo:
  id: prj-0001:xer-pjr-bv7b-20261222t234728z-dc5b116a
  type: exec-result
  task_id: PJR-BV7B
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-BV7B/20261222T234728Z-dc5b116a/plan.md
  started_at: "2026-12-22T23:47:42.537Z"
  completed_at: "2026-12-22T23:57:30.565Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 英語版 5 件を原文と 1 文ずつ照合し、英語だけで通読して 42 か所を直した（意味・強さ・範囲・訳語 10 件、読みやすさだけ 32 件）。対比の表、決まりの案 3 件、原文の側の食い違い 6 件を個票の対応結果に書いた。Markdown lint と構造の検査は sandbox で起動できず、親の検証に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/standards/document-metadata-standard.md`: 変更
- `cli:docs/en/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/en/specdojo/standards/guide-authoring-standard.md`: 変更
- `cli:docs/en/specdojo/standards/id-and-file-naming-standard.md`: 変更
- `cli:docs/en/specdojo/standards/job-definition-standard.md`: 変更

## 3. 申し送り

- Markdown lint と構造の検査（specdojo-docs-lint の markdownlint・translation-structure、cli:tests/docs/specdojo/translations.test.ts）は、sandbox で起動に承認が要り実行できなかった。親の検証の cli:lint-md-changed と cli:test-docs の結果で確かめる。見出し・リンクの ID とパス・コードブロック・表の行数と列数・`translated_from` は変えていない。
- 個票の作業内容の表の No 5（整形・lint・構造の検査）は、上の理由で状態を open のまま残した。整形は実施済み。
- 翻訳標準に足す決まりの案（翻訳標準と用語集は変えていない）: (1) 並んだ修飾語が一つの名詞にかかる句（不可逆・高リスク・framework schema 破壊的変更）は、名詞を修飾語ごとに繰り返して訳す。git-branching-standard と PJR-480W の register-operation-guide にあった。(2) バッククォートの中の山括弧のプレースホルダ名が日本語のときの扱いを「訳さないもの」に明記する。git-branching-standard と id-and-file-naming-standard は名前を英語に訳しており、今の決まり（バッククォートの中の値はそのまま残す）と違う。プレースホルダ名は説明なので訳すと決めるのがよい。今回は訳されたままにした。(3) 主語の無い文は、動作の主体が仕組み（CLI・runner・hook）か読み手かを前後から決め、仕組みは平叙文、読み手への規則は命令形にする。git-branching-standard と job-definition-standard にあった。
- 原文の側の誤り・食い違い（直していない）: git-branching-standard の `&lt;kind&gt;` の列挙に routine-reports が無く、図と表にはある。git-branching-standard の commit メッセージ規約は要約を日本語で書くと定め、英語で書くプロジェクトの扱いが無い。guide-authoring-standard は対象を docs/ja の guide とし、英語名の行と「です・ます」体を求めるため、英語版の guide に当てはめられない。document-metadata-standard の「文脈の目印」の draft・fully-guided・finalize が approach の名前だという説明が無い。document-metadata-standard の requirement の行が「受入基準」で、用語集の「受入条件」と違う。id-and-file-naming-standard の English の列（Requirements Traceability、Deliverables Catalog）が用語集の need・deliverable catalog と違う。
- 英語版がまだ無く、章の名前を照合できなかった参照先: reference-authoring-standard・standard-authoring-standard・philosophy-authoring-standard の Frontmatter conventions、specdojo-config-reference の Local settings・Keys of repos・sync、command-reference-deliverables の index stale-translations、command-reference-grade の grade、command-reference-exec の job。英訳を足す時に照合し直す。
- 日本語が残るのは id-and-file-naming-standard.md だけで、日本語ファイル名の例 6 か所、日本語名称の対応を示す表の 9 か所、その前の文の用語 5 語。どれも値として残すもので、英語の語と並べてある。
- 一時ファイルは作っていない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` の script が無い。個票に Markdown リンクと bare URL が無いことは grep で確かめた）
- 人の確認が必要: `npx specdojo-docs-lint translation-structure docs/en/specdojo/standards/document-metadata-standard.md docs/en/specdojo/standards/git-branching-standard.md docs/en/specdojo/standards/guide-authoring-standard.md docs/en/specdojo/standards/id-and-file-naming-standard.md docs/en/specdojo/standards/job-definition-standard.md`（sandbox で起動に承認が要り実行できなかった。構造は親の検証の cli:test-docs（translations.test.ts）で確かめる）
- 人の確認が必要: `npx specdojo-docs-lint markdownlint docs/ja/projects/prj-0001/controls/project-register/pjr-bv7b-i18n-draft-review-01.md`（sandbox で起動に承認が要り実行できなかった。親の検証の lint-md-changed と cli:lint-md-changed で確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-BV7B` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-BV7B` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-BV7B` | merged    | not applicable | `ed8e80c463d048b0728514a8f418e29b9da73b66` | 2026-12-22T23:58:12.429Z |
| `prj-0001:PJR-BV7B` | `vscode`   | `develop`              | `exec/prj-0001-PJR-BV7B` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T23:58:12.429Z |

<!-- markdownlint-enable MD013 -->
