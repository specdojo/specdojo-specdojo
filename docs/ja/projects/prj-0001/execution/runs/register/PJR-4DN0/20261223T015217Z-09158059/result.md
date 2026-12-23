---
specdojo:
  id: prj-0001:xer-pjr-4dn0-20261223t015217z-09158059
  type: exec-result
  task_id: PJR-4DN0
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4DN0/20261223T015217Z-09158059/plan.md
  started_at: "2026-12-23T01:52:30.279Z"
  completed_at: "2026-12-23T05:41:21.350Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 第 10 組の英語版 18 件を原文と 1 文ずつ照合し直し、英語だけでも通読した。17 件を直し（`templates/mtp-template.md` は直す箇所なし）、個票に誤りの表・読みやすさの直しの件数・決まりの案・原文側の食い違いを書いた。18 件と個票の整形は通った。lint と構造の検査は親の検証に任せた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/mtp-recipe.md`: 変更
- `cli:docs/en/specdojo/rulebooks/mtp-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-availability-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-integrity-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-maintainability-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-operations-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-performance-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-reliability-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/mtp-sample.md`: 変更
- `cli:docs/en/specdojo/samples/nfr-availability-sample.md`: 変更
- `cli:docs/en/specdojo/samples/nfr-index-sample.md`: 変更
- `cli:docs/en/specdojo/samples/nfr-integrity-sample.md`: 変更
- `cli:docs/en/specdojo/samples/nfr-maintainability-sample.md`: 変更
- `cli:docs/en/specdojo/samples/nfr-operations-sample.md`: 変更
- `cli:docs/en/specdojo/samples/nfr-performance-sample.md`: 変更
- `cli:docs/en/specdojo/samples/nfr-reliability-sample.md`: 変更

## 3. 申し送り

- 一時ファイル `tmp/pjr-4dn0/apply.py`（project の worktree、commit の対象外）は 1 回目の試行が残したもので、削除のコマンドが許可されていないため消せなかった。orchestrator が消す。
- `translation-structure` の単体の実行と用語の警告の一覧は、executor に許可されたコマンドに無いため流していない。構造の検査は親の `cli:test-docs`、Markdown と frontmatter の lint は親の `cli:lint-md-changed`・`cli:lint-fm-changed` に任せる。用語の警告の一覧は orchestrator が流して見る。
- executor は cli の worktree で `git diff` を使えなかった。個票の「直す前の訳」と件数は、1 回目の試行の直しの一覧（`tmp/pjr-4dn0/apply.py`）と再開後に読んだ本文から書いた。件数は直した箇所の数であり、差分の行数ではない。必要なら orchestrator が cli の差分と突き合わせる。
- 翻訳標準・用語集に足す決まりの案（本タスクでは変えていない。採否は統括 PJR-CYHR で判断）: (1)「言い直さない」は `do not restate`、`rephrase` は使わない。(2)「一意に判定・決まる」は `unambiguously`、`uniquely` は ID や値が重ならないことにだけ使う。(3)「バッククォートで仮置きする」は `put a placeholder in backticks`。(4) 行為を表す良い例・悪い例は動名詞か引用で書き、命令形にしない。(5) 基準に付く「最大」「平均」は集計方法なので `maximum`・`average` を残し、`at most` にしない。(6) 完成例の ACD の項目を指す「前提条件」「前提」は `assumption` とし、用語集の「前提」（premise）との使い分けを書く。(7) データを「戻す」は `restore`、「切り戻す」は `roll back`、`return` は使わない。(8)「停止」は時間の長さなら `downtime`、出来事なら `stop`。
- 原文の側の誤り・食い違い（直していない。個票の対応結果に一覧あり）: `nfr-integrity-sample` が依存関係の ACD-D03 を「前提条件」と呼ぶ。同じ完成例の関連ドキュメント導線の「契約とテスト」の行だけ列と中身がずれている。`nfr-integrity-sample`・`nfr-maintainability-sample`・`nfr-reliability-sample` は「測定・検証方法」の記録先を参照するが、その表に記録先の列が無い。`nfr-integrity-rulebook`・`nfr-operations-rulebook`・`nfr-performance-rulebook` の UNDECIDED が言う sample の章のそろい具合が今の完成例と合わない。参照先の表示名が完成例ごとに違う。
- 型のタイトルの区切りが組によって違う。この組は原文に合わせて `Non-Functional Requirements / Availability Rulebook` の形だが、別の組の `nfr-security-safety-rulebook`・`nfr-usability-rulebook` の英語版は `Non-Functional Requirements: …` である。統括の項目でそろえるか判断する。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-4DN0` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-4DN0` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-4DN0` | merged    | not applicable | `8cead1a1dff45bbb636cb90ac1d830bc0eb84c50` | 2026-12-23T05:42:01.547Z |
| `prj-0001:PJR-4DN0` | `vscode`   | `develop`              | `exec/prj-0001-PJR-4DN0` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T05:42:01.547Z |

<!-- markdownlint-enable MD013 -->
