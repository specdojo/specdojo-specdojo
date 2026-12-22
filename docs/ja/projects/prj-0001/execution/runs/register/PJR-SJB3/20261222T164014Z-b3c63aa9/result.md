---
specdojo:
  id: prj-0001:xer-pjr-sjb3-20261222t164014z-b3c63aa9
  type: exec-result
  task_id: PJR-SJB3
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SJB3/20261222T164014Z-b3c63aa9/plan.md
  started_at: "2026-12-22T16:40:25.575Z"
  completed_at: "2026-12-22T16:50:06.871Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 第 1 組の 4 件（branch-workflow-guide、civic-tech-starter-guide、docs-editing-guide、docs-structure-guide）の英語版を cli:docs/en/specdojo/guides/ に作成・訳し直し、個票の作業内容と対応結果を更新した。見出し・wikilink・表の行の総数は原文と一致し、整形と markdownlint は通った。translations.test.ts は未実行で、親の test:docs で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/civic-tech-starter-guide.md`: 変更
- `cli:docs/en/specdojo/guides/branch-workflow-guide.md`: 追加
- `cli:docs/en/specdojo/guides/docs-editing-guide.md`: 追加
- `cli:docs/en/specdojo/guides/docs-structure-guide.md`: 追加

## 3. 申し送り

- 用語集に無い語の訳（単独運用=solo operation、同一リポジトリ構成=single-repository setup、当事者=affected people など 13 語）は、個票の「用語集に無い語の訳」に語・訳・場所を記載した。用語集へ足すかを確かめる。
- 英語版がまだ無い参照先の見出しは仮の訳にし、個票の「英語版がまだ無い参照先の見出し」に一覧を書いた。参照先を訳すときに文字列をそろえる。
- docs-structure-guide.md のディレクトリの図の `# Schedule（sch-*.yaml）` は、構造の検査がかなと漢字の無いコードの行に原文との完全一致を求めるため、全角の括弧を残した。
- `translation-structure` の用語の warning は、CLI の実行に承認が要り未確認である。civic-tech-starter-guide の「復元」は文書を起こす意味のため、用語集の restoration ではなく reconstruction と訳した。
- project の worktree の `tmp/` に、照合に使った `a.txt`・`b.txt` と空の `gl.mjs` が残っている。削除に承認が要り消せなかった。commit の対象外だが、オーケストレーターによる削除が要る。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-SJB3` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-SJB3` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-SJB3` | merged    | not applicable | `89765bf89008c7e7a9f0faf0fa59d03ca692747c` | 2026-12-22T16:50:47.564Z |
| `prj-0001:PJR-SJB3` | `vscode`   | `develop`              | `exec/prj-0001-PJR-SJB3` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T16:50:47.564Z |

<!-- markdownlint-enable MD013 -->
