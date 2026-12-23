---
specdojo:
  id: prj-0001:xer-pjr-ge3n-20261223t005650z-1451cb57
  type: exec-result
  task_id: PJR-GE3N
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GE3N/20261223T005650Z-1451cb57/plan.md
  started_at: "2026-12-23T00:57:05.993Z"
  completed_at: "2026-12-23T01:07:35.575Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 第 2 組の英語版 10 件を原文と 1 文ずつ照合し、英語だけで通読して直した。意味・強さ・範囲・主体・足しすぎの直し 12 件、読みやすさだけの直し 27 件。対比の表・決まりの案・原文の側の一覧を個票の対応結果に記載した。Markdown lint と構造の検査は親の検証に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/en/specdojo/references/approach-reference.md`: 変更
- `cli:docs/en/specdojo/standards/people-and-organization-definition-standard.md`: 変更
- `cli:docs/en/specdojo/standards/philosophy-authoring-standard.md`: 変更
- `cli:docs/en/specdojo/standards/reference-authoring-standard.md`: 変更
- `cli:docs/en/specdojo/standards/sample-authoring-standard.md`: 変更
- `cli:docs/en/specdojo/standards/schema-versioning-standard.md`: 変更
- `cli:docs/en/specdojo/standards/standard-authoring-standard.md`: 変更
- `cli:docs/en/specdojo/standards/template-authoring-standard.md`: 変更
- `cli:docs/en/specdojo/standards/translation-standard.md`: 変更

## 3. 申し送り

- Markdown lint と構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、`translation-structure`）は executor からは流していない。親の検証の `cli:lint-md-changed` と `cli:test-docs` に任せる。用語の警告の一覧は orchestrator が流して見る。個票の作業内容の表の 5 行目はこの理由で `open` のまま残した。
- 一時ファイルは作っていない（消し残しなし）。
- 翻訳標準・用語集に足す決まりの案（個票の対応結果「翻訳標準・用語集に足す決まりの案」）: (1) 期間や範囲を伴う数値は、数値がかかる対象と範囲の両端を訳に残す（「月間50%削減」を `by 50% per month` にしない）。(2) 主語の無い「〜します」「〜とする」は、仕組みの動作・説明は平叙文、規則は命令形に訳し分ける（PJR-BV7B の案の 3 件目と同じ誤りが 4 文書で再発）。(3) 英語版の無い schema・exec のテンプレートへのリンクを日本語版のフォルダへ書き替える扱いを「訳さないもの」に明記する（今の「パスは変えない」と 3 文書の実際が食い違う）。(4) 用語集に「対応結果」を足す（本文は response result、個票テンプレートの英語版の見出しは Results）。
- 原文の側の誤り・食い違い（直していない。個票の対応結果に一覧）: 記述標準 3 件（philosophy・standard・reference）の英語名の行と「です・ます」体の規則が英語版に当てはめられない。`approach-reference` の `bootstrap` の「不要な3種」がどの 3 種か書かれていない。`coordinator-orchestrator-guide` の「上の 2 つのリファレンス」に対しリファレンスが 3 件挙がっている。`template-authoring-standard` だけファイル名・ID 規則の参照先が `docs-structure-guide.md`。`people-and-organization-definition-standard` の「委任」が用語集の「委譲」と違う。
- 英語版がまだ無く章の名前を照合できなかった参照先: `record-event-versioning-guide`、`command-reference-setup`、`command-reference-deliverables`、`command-reference-orchestrator`、`command-reference-register`、`specdojo-config-reference`。英訳を足す時に照合し直す（章の名前は個票の対応結果に一覧）。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-GE3N` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-GE3N` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-GE3N` | merged    | not applicable | `aa17c56b354127b9632d901b77cc995ec9d32d0e` | 2026-12-23T01:08:38.478Z |
| `prj-0001:PJR-GE3N` | `vscode`   | `develop`              | `exec/prj-0001-PJR-GE3N` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T01:08:38.478Z |

<!-- markdownlint-enable MD013 -->
