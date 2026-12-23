---
specdojo:
  id: prj-0001:xer-pjr-xjjx-20261223t005940z-3de18cd9
  type: exec-result
  task_id: PJR-XJJX
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XJJX/20261223T005940Z-3de18cd9/plan.md
  started_at: "2026-12-23T01:01:35.073Z"
  completed_at: "2026-12-23T01:13:26.978Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 第 4 組の 5 件を英訳し、cli:docs/en/specdojo/ の同じ相対パスに新規作成した。行の対応・表・コードブロック・リンク先は diff と grep で原文と比べ、食い違いは無かった。translation-structure は executor の権限で流せず、構造の error の確認は親の検証に任せる。個票の作業内容・対応結果を更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/record-event-versioning-guide.md`: 追加
- `cli:docs/en/specdojo/guides/remote-host-development-guide.md`: 追加
- `cli:docs/en/specdojo/philosophy/specdojo-philosophy.md`: 追加
- `cli:docs/en/specdojo/references/skill-reference.md`: 追加
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 追加

## 3. 申し送り

- 構造の検査 `specdojo-docs-lint translation-structure` は承認が要るため executor では流せなかった。構造の error は親の検証（`cli:test-docs`）で確かめ、用語の警告の一覧は orchestrator が流して見る（個票の作業内容 3 行目は、このため `open` のまま残した）。
- 日本語を残したのは `cli:docs/en/specdojo/philosophy/specdojo-philosophy.md` の 3 行だけ。CSpE の日本語名、愛称、日本語の定義の文、読み方、日本語の文書での初出の書き方で、日本語の表記そのものを示すためである。
- 用語集に無い語の訳: 理解の負債 = comprehension debt、継続的仕様工学 = Continuous Specification Engineering、記して・形にして・磨き続ける = Record / Give it form / Keep sharpening、評定 = grading（以上 `specdojo-philosophy.md`）、常時稼働ホスト = always-on host、作業端末 = work terminal（以上 `remote-host-development-guide.md`）、昔の形の読み替え = reading old formats、移行のお知らせ = migration notice（以上 `record-event-versioning-guide.md`）、配布原本 = distributed original（`skill-reference.md`）、主の作業ツリー = main working tree、専用 worktree = dedicated worktree、統括の project = coordinator project、別名 = alias、ローカル設定 = local settings（以上 `specdojo-config-reference.md`）。
- 英語版がまだ無い参照先: `command-reference-setup`（Migration notices (notice)、`doctor`、`devcontainer`、`devcontainer scaffold`）、`command-reference-exec`（`routine`）、`command-reference-orchestrator`（`guarded-push`）、`timeline-design-guide`。章の名前は仮の訳なので、参照先を訳すときに見出しと文字列をそろえる。
- 範囲外の既存の英語版との表示名の違い: `quick-start-guide.md` は Always-on Host Development Guide (Japanese) と書くが、訳した H1 は Always-On Host Operation Guide である。`timeline-design-guide` の表示名も既存の英語版の中で 2 通りある。範囲外のため直していない。
- 一時ファイルは作っていない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script が無い（実行して Missing script を確認した）。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-XJJX` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-XJJX` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-XJJX` | merged    | not applicable | `683ffb9e36bbc633253789cb0cd8eaea3edd61d7` | 2026-12-23T01:14:07.047Z |
| `prj-0001:PJR-XJJX` | `vscode`   | `develop`              | `exec/prj-0001-PJR-XJJX` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T01:14:07.047Z |

<!-- markdownlint-enable MD013 -->
