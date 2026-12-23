---
specdojo:
  id: prj-0001:xer-pjr-rbqc-20261223t055756z-87ad51de
  type: exec-result
  task_id: PJR-RBQC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-RBQC/20261223T055756Z-87ad51de/plan.md
  started_at: "2026-12-23T06:00:55.144Z"
  completed_at: "2026-12-23T06:08:48.107Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 第 16 組の英訳 1 件（cli:docs/en/specdojo/references/command-reference-exec.md）を原文と全文照合し、英語だけでも通読して、意味の直し 5 件と読みやすさの直し 4 件を入れた。章名 13 件・文書名 15 件・訳語は一致。個票の作業内容・対応結果・関連ドキュメントを記入した。構造の検査 translation-structure は executor の権限で流せず、親の検証に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更

## 3. 申し送り

- 英語版への `specdojo-docs-lint translation-structure` は executor の権限では流せなかった。直しは既存の行の中の語句だけで、見出し・表・コードブロック・リンク・行数（888 行）は変えていない。構造の検査（`cli:test-docs`）は親の検証で、用語の警告の一覧は orchestrator が確かめる。
- 原文の側の食い違い（直していない。日本語の側で直すかどうかの判断が要る）: (1)「exec run」の詳しい動きの wikilink の表示名 `exec worktree ガイド` が、参照先の題 `exec worktree運用ガイド` と違う。(2) 実行の置き場のプレースホルダが `&lt;execution_path&gt;`・`&lt;execution-path&gt;`・山括弧なしの `execution_path/` の 3 通りある。(3) 同じ文書への参照に wikilink と相対パスの Markdown リンクが混ざっている。(4)「段」が予約の列の段・Job の `task.steps` の段・pipeline の段の 3 つを指す（英語版は stage と step に分けている）。(5) 見出し「終了コードと安定度」の 3 つの節（exec watch・exec smoke・agent run）が安定度に触れていない。
- 日本語が残るのは「exec smoke」の `（PJR-XXXX・PJR-YYYY）のうち` の 1 か所だけ。CLI（`cli:src/exec/smoke.ts`）が読み取る書式そのもので、翻訳標準の「訳さないもの」のとおりバッククォートの中に残し英語の説明が添えてあるため、直していない。
- 「区切り」の訳 `break` は英語だけでは少し取りにくいが、英語版の exec 運用ガイドの見出し `Stopping a running automatic execution at a break` と同じ語なので変えていない。変えるなら両方の文書をそろえて直す必要がある。
- この組は 1 件だけなので、翻訳標準・用語集に足す決まりの案は無い。
- project のカタログの検証は、出力を絞って確かめたため終了コードそのものは取っていない。出力に error は無く、対象外の sample の warning だけだった。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script が無い。個票には Markdown リンクを書かず wikilink とパス表記だけを使った）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-RBQC` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-RBQC` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-RBQC` | merged    | not applicable | `4a5f5600e0123544e2e62e15674f4781639b1523` | 2026-12-23T06:09:29.644Z |
| `prj-0001:PJR-RBQC` | `vscode`   | `develop`              | `exec/prj-0001-PJR-RBQC` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T06:09:29.644Z |

<!-- markdownlint-enable MD013 -->
