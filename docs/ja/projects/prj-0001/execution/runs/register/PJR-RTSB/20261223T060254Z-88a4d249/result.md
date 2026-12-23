---
specdojo:
  id: prj-0001:xer-pjr-rtsb-20261223t060254z-88a4d249
  type: exec-result
  task_id: PJR-RTSB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-RTSB/20261223T060254Z-88a4d249/plan.md
  started_at: "2026-12-23T06:04:00.407Z"
  completed_at: "2026-12-23T06:13:45.376Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 第 15 組の英訳 3 件を原文と全文照合し、英語だけで通読して直した。意味・範囲の誤り 4 件（orchestrator 2、register 2）と読みやすさだけの直し 12 件（orchestrator 8、register 1、setup 3）。日本語の残り・章の名前・表示名・訳語・規則の強さに直す箇所はなかった。個票の作業内容・対応結果・関連ドキュメントを記入した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更

## 3. 申し送り

- 構造の検査（`cli:tests/docs/specdojo/translations.test.ts`）と Markdown・frontmatter の lint は親の検証（`cli:test-docs`、`cli:lint-md-changed`、`cli:lint-fm-changed`）に任せた。直しは本文の文だけで、見出し・リンク・コードブロック・表の行と列は変えていない。
- `specdojo-docs-lint translation-structure` は executor に許可されていないため流していない。用語の警告の一覧は orchestrator が流して見る。
- 決まりの案 1: 翻訳標準の「基本方針」に「修飾句の係り先が二通りに読める文は、実装か関連文書で係り先を確かめてから訳し、原文の側の曖昧さを一覧に書く」を足す。orchestrator（その後にたまった変化）と register（merge で取り込んだ親が…内容と一致する）で係り先の取り違えがあった。
- 決まりの案 2: 用語集（設定）の「人の名簿」「agent の名簿」に、限定のない「名簿」の訳し方の注記を足す。orchestrator と setup は agent だけを指す「名簿」を `roster` と訳しており、`agent member registry` と割れている。原文が「名簿」とだけ書くため今回は直していない。注記を足した後に、3 件と `command-reference-exec.md` を合わせて直す。
- 原文の側の食い違い（直していない、詳細は個票の「原文の側の食い違い」）: setup の「入れる前の移行の確かめ」という見出しがどの文書にもない。setup の H4「意図して残す差分」に番号がない。setup の `systempaths=unconfined` の「保護範囲をさらに広げる」は字面が逆に読める。register の「`exec` の章を参照」は分割後の本書に章がない。register の `register update` の「どれかに当たれば拒否」は続く箇条書きが満たすべき条件である。register の統括オーケストレーターのガイドの表示名がほかの箇所と違う。register の「専用ブランチへの同期」は参照先の見出し（v0.10.0 付き）と違う。orchestrator と register で設定リファレンスの表示名が 2 通りある。orchestrator の「その後にたまった変化」は係り先が二通りに読める。orchestrator の `watch-scan` の終了コード 75 はどの場合に返すのかが読み取れない。
- 一時ファイルは作っていない。日本語の原文、翻訳標準、用語集、用語集の完成例、構造の検査、`CHANGELOG.md`、保護された設定、範囲の外の文書は変えていない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの `package.json` に `validate:history-links` script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-RTSB` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-RTSB` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-RTSB` | merged    | not applicable | `421ddf172f6cde26859faeb930404286604f5977` | 2026-12-23T06:14:26.922Z |
| `prj-0001:PJR-RTSB` | `vscode`   | `develop`              | `exec/prj-0001-PJR-RTSB` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T06:14:26.922Z |

<!-- markdownlint-enable MD013 -->
