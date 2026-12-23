---
specdojo:
  id: prj-0001:xer-pjr-yqzp-20261223t053459z-374aab8a
  type: exec-result
  task_id: PJR-YQZP
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-YQZP/20261223T053459Z-374aab8a/plan.md
  started_at: "2026-12-23T05:35:34.112Z"
  completed_at: "2026-12-23T05:51:32.103Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 第 12 組の 12 件を原文と 1 文ずつ照合し、英語だけの通読と直した差分の再照合を行った。11 件を直した（意味・強さ・範囲の直し 9 件、読みやすさだけの直し 41 件）。`pm-orchestrator-playbook-template.md` は直しなし。日本語の残りは 0 行。個票の作業内容・対応結果・関連ドキュメントを更新した。Markdown lint と構造の検査は executor に許可がなく、親の検証に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/rulebooks/opr-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/otp-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/otp-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/pm-orchestrator-playbook-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/opr-incident-sample.md`: 変更
- `cli:docs/en/specdojo/samples/opr-index-sample.md`: 変更
- `cli:docs/en/specdojo/samples/opr-monitoring-sample.md`: 変更
- `cli:docs/en/specdojo/samples/opr-support-sample.md`: 変更
- `cli:docs/en/specdojo/samples/otp-index-sample.md`: 変更
- `cli:docs/en/specdojo/samples/otp-sample.md`: 変更
- `cli:docs/en/specdojo/samples/pm-orchestrator-playbook-sample.md`: 変更

## 3. 申し送り

- Markdown lint と構造の検査（`translation-structure`、`cli:tests/docs/specdojo/translations.test.ts`）は、executor に `specdojo-docs-lint` を流す許可がなく流していない。親の検証（`cli:lint-md-changed`・`cli:lint-fm-changed`・`cli:test-docs`）で確かめる。見出し・表の行数と列数・コードブロックの行数・wikilink の ID・`source_hash` は変えていない。
- 用語の警告の一覧は、完了条件のとおり orchestrator が流して見る。個票の作業内容の No 5・No 6 は、この理由で `open` のまま残している。
- CLI の worktree の `git diff` と `git status` は executor に許可がなく、差分の一覧は出していない。変更した英語版は 11 件で、`cli:docs/en/specdojo/templates/pm-orchestrator-playbook-template.md` は変えていない。
- 意味・強さ・範囲の直し 9 件の内訳: `opr-index-sample` 3 件（障害前の当日の取引、復元した前日分、実行ログの `run_id`）、`opr-incident-sample` 1 件（転記済みでない控え）、`otp-sample` 1 件（一次対応の受け手）、`otp-index-sample` 2 件（連絡を受けてから当日の閉店まで、アカウントで 1 件ずつ）、`otp-rulebook` 1 件（分冊が無い場合も）、`pm-orchestrator-playbook-sample` 1 件（wikilink の表示名）。原文・直す前・直した訳は個票の対応結果の表にある。
- 翻訳標準か用語集に足す決まりの案（本タスクでは変えていない）: (1)「当日の〜までに」と前後関係の句が同じ文にあるときは `the day before ...`・`the day after ...` の並びを作らず、前後関係の句を先頭に出すか `the same day` を使う。(2)「戻す」「戻し」は目的語のない `return` にせず、版・変更は `roll back` か `revert`、記録先の切替は `revert` か `switch back`、データは `restore` と訳し分ける。(3)「照合」は件数・金額には `reconcile`、識別子には `match` を使い、`compare` に固定しない。(4) 画面の「操作」は複数形の `operations` だけで訳さず `an operation`・`how to perform an operation` とし、「操作の質問」を `gl-sample.yaml` に `question about an operation` として足す。
- 原文の側の論点（直していない）: (1) `otp-rulebook` の「日本語の表示名は H1 に書く」は言語を日本語に限った書き方。(2) `otp-index-sample` の検証方法「店主代表と家族利用者代表のアカウントで、現金販売とつけ販売を 1 件ずつ記録する」は、アカウントごとか合わせてかを決めていない。(3) `opr-index-sample` の緊急停止「`OPS` が気付いた時刻から 15 分以内に」は気付く主体を決めていない。(4) `otp-sample`・`otp-index-sample` の「閉店後までに」は期限の終わりが決まらない。(5) 全体構成の章の名前「アカウント付与/剥奪手順」と分冊の「アカウント付与・剥奪手順」で区切りが違う。
- 範囲の外の英語版との食い違い（直していない）: `cli:docs/en/specdojo/rulebooks/opr-rulebook.md` の記述ガイドの見出し（`Batch re-execution`・`first-line handling`・`provisional handling` など）と、`cli:docs/en/specdojo/samples/opr-change-sample.md` の見出し `First-line inquiry handling procedure` は、第 12 組の英語版（`Batch reruns`・`first response`・`interim response`・`First-response procedures for inquiries`）と訳が違う。統括の項目で、運用手順の章の名前の訳をそろえる対象にする。
- 一時ファイルは作っていない。日本語の原文・翻訳標準・用語集・`gl-sample.yaml`・構造の検査・CHANGELOG・保護された設定は変えていない。
- 適用外の検証: `npm run validate:history-links`（個票を変えた project リポジトリの `package.json` に `validate:history-links` の script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-YQZP` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-YQZP` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-YQZP` | merged    | not applicable | `1131f22a2d7d297d832a9ab79e33c53c15ccf7df` | 2026-12-23T05:52:22.359Z |
| `prj-0001:PJR-YQZP` | `vscode`   | `develop`              | `exec/prj-0001-PJR-YQZP` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T05:52:22.359Z |

<!-- markdownlint-enable MD013 -->
