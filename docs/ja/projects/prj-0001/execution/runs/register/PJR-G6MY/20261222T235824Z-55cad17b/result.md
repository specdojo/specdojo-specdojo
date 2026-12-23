---
specdojo:
  id: prj-0001:xer-pjr-g6my-20261222t235824z-55cad17b
  type: exec-result
  task_id: PJR-G6MY
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-G6MY/20261222T235824Z-55cad17b/plan.md
  started_at: "2026-12-22T23:58:39.515Z"
  completed_at: "2026-12-23T00:10:55.904Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 第 3 組の英語版 8 件を原文と 1 文ずつ照合し、英語だけでも通読して直した。意味・主体・範囲・訳語の誤り 21 件と読みやすさだけの直し 24 件を反映し、個票に対比表・決まりの案・原文の側の論点を記入した。構造の検査と cli 側の Markdown lint は sandbox で実行できず、親の検証に任せた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-watch-guide.md`: 変更
- `cli:docs/en/specdojo/guides/job-sequence-guide.md`: 変更
- `cli:docs/en/specdojo/guides/multi-repository-guide.md`: 変更
- `cli:docs/en/specdojo/guides/orchestrator-skill-guide.md`: 変更
- `cli:docs/en/specdojo/guides/project-move-guide.md`: 変更
- `cli:docs/en/specdojo/philosophy/needs-to-implementation-philosophy.md`: 変更
- `cli:docs/en/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/en/specdojo/references/directory-layout-reference.md`: 変更

## 3. 申し送り

- `specdojo-docs-lint translation-structure` と cli 側の Markdown lint は、agent の sandbox でコマンドが承認待ちになり実行できなかった。構造の検査は親の `cli:test-docs`、lint は親の `cli:lint-md-changed` の結果で確かめてほしい。8 件とも行数は直す前と同じで、見出し・表・コードブロック・リンクの数は変えていない。
- 用語の warning は道具で出せなかったため、主な語（前提・画面仕様・別リポジトリ構成・統合先・専用ブランチ・見張り・朝報告・つけ残高・前提・制約・依存関係）だけを用語集と手で照らした。全語の warning は未確認である。
- 翻訳標準に足す決まりの案（標準は変えていない）: (1) 主語のない「〜します」が runner・見張り・CLI の動作を述べるときは命令形にせず、主体を書くか受動態にする（`exec-watch-guide`・`multi-repository-guide`）。(2) 表のセルやツリーのコメントの「〜一覧」「定期実行〜」「各〜」などの修飾語を落とさない（`deliverables-reference`・`directory-layout-reference`・`needs-to-implementation-philosophy`）。(3) 「A の後の B が〜した場合」「〜したまま」は条件ごとに節を分け、代名詞でなく名詞で受ける（`orchestrator-skill-guide`・`job-sequence-guide`・`multi-repository-guide`。PJR-480W の案の再発）。
- 原文の側の論点（直していない）: `project-move-guide` の「実行中のブランチ」は何が実行中か書かれていない。同「空白やドットで始まる名前」は空白を含む名前か空白で始まる名前か読み分けられない。`exec-watch-guide` の「設定のキーは〜に書きます」は説明の所在とも読み手への指示とも読める。`multi-repository-guide` の「runner がローカルで統合した行は `not applicable` になります」は行でなく `PR` の列を指すと思われる。`directory-layout-reference` のツリーの「将来の英語ドキュメント用ディレクトリ」は `docs/en/` に英語版が入った今の状態と合わない。`deliverables-reference` の英語名称の列は `External System Interface`（一覧に当たる語がない）と `Non-Functional`／`Non-functional` が揺れ、リンクの表示名「ID・ファイル命名標準」が参照先のタイトルと違う。`job-sequence-guide` の英語名 `Sequential Job Guide` がタイトル「順次実行 Job の例」と合わない。
- 章の名前を挙げているが英語版がまだない参照先: `specdojo:specdojo-config-reference`（「`repos`のキー」「リポジトリをまたぐ wikilink」）、`specdojo:specdojo-philosophy`（2 章）、`specdojo:sample-authoring-standard`（`共通サンプル文脈`）、`specdojo:sysd-rulebook`（`全体方針`・`位置づけ`）、`specdojo:cbt-policy-rulebook`（`全体方針`）。英訳が入ったときに見出しと照合し直す。
- `exec-watch-guide` が引く朝報告の章名（`2. Stalled` など）は CLI が書く見出しである。英語の報告が実際にこの文言で出るかは確かめていない。CLI の文言の英訳の項目で照合するとよい。
- 一時ファイルは作っていない。Bash の大きい出力 1 件がハーネスの置き場（`~/.claude/projects/` 配下の `tool-results/bv30w1w5x.txt`）に自動で保存された。リポジトリの外であり、agent からは消していない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの `package.json` に `validate:history-links` の script がない）
- 人の確認が必要: `npx specdojo-docs-lint translation-structure docs/en/specdojo/guides/exec-watch-guide.md`（sandbox でコマンドが承認待ちになり実行できなかった。親の `cli:test-docs`（`tests/docs/specdojo/translations.test.ts`）で構造を確かめ、用語の warning は 8 件に対して host 側で流して確かめてほしい）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-G6MY` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-G6MY` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-G6MY` | merged    | not applicable | `b214c16bde384193c5c9f455b32907b031d37015` | 2026-12-23T00:11:37.048Z |
| `prj-0001:PJR-G6MY` | `vscode`   | `develop`              | `exec/prj-0001-PJR-G6MY` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T00:11:37.048Z |

<!-- markdownlint-enable MD013 -->
