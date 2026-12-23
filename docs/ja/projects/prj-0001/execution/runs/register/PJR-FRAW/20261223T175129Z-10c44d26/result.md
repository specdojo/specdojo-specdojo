---
specdojo:
  id: prj-0001:xer-pjr-fraw-20261223t175129z-10c44d26
  type: exec-result
  task_id: PJR-FRAW
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-FRAW/20261223T175129Z-10c44d26/plan.md
  started_at: "2026-12-23T17:51:42.871Z"
  completed_at: "2026-12-23T18:03:22.573Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 英語版の指示書 43 件とレビューの観点の一覧を原文と照合し、英語だけで通読した。意味・範囲・抜けの誤り 6 件と取り違えやすい言い回し 11 種類を直し、英語版 25 件と観点一覧 1 件を変更した。見出しは対応の表と同じで、目印を含む行の数は 43 件すべて原文と同じ。日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えていない。個票の作業内容と対応結果を更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/defaults/pm-review-viewpoints.yaml`: 変更
- `cli:docs/en/specdojo/exec-templates/xep-bootstrap-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xep-condense-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xep-cross-deliverable-dedup-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xep-draft-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xep-freeform-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xep-fully-guided-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xep-recipe-guided-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xep-recipe-maintenance-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xep-retrofit-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xep-sample-maintenance-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xep-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xer-condense-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xer-human-bootstrap-finalize-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xer-human-finalize-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xp-common-conventions-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xrp-common-conventions-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xrp-freeform-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xrp-fully-guided-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xrp-recipe-guided-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xrp-recipe-maintenance-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xrp-retrofit-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xrp-rulebook-maintenance-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xrp-sample-maintenance-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xrp-template-maintenance-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xrp-template.md`: 変更

## 3. 申し送り

- 意味・強さ・範囲の誤りの直し 6 件（原文・直す前・直した訳）は、個票 `pjr-fraw-i18n-exec-templates-review.md` の対応結果「意味・強さ・範囲の誤りの直し」の表に書いた。対象は `xer-condense-template.md`（2 件）、`pm-review-viewpoints.yaml` の `vp-po-publication-accountability`、`xrp-common-conventions-template.md`、`xep-recipe-maintenance-template.md`、`xep-retrofit-template.md`。
- 原文の側の気づき（直していない）: (1) `xep-retrofit-template.md` の進め方 2 の「変更せず」に目的語がない。訳は「一覧を変えない」と解した。(2) maintenance 4 件と `xep-bootstrap-template.md` の「再評価で構造・整合性が劣化していないことを確認する」は、executor が再評価を起動するのか読み取れない。訳は曖昧さを残した。(3) recipe・sample・template の maintenance の手順 4 の「それらが」の指す先が直前の名詞に読める。(4) `xrp-common-conventions-template.md` の `changed-during-review` の行が、verdict を選ぶ表の中で「verdict を確定せず」と書いている。(5) `xp-common-conventions-template.md` の要点と検査表が `docs/ja/` の置き場だけを挙げており、`docs/en/` を使う project に当てはまるかが読み取れない。訳はパスを変えていない。
- CHANGELOG に書く事項: agent への指示書の英語版（exec plan・result の雛形 25 件）とレビューの観点の一覧の英語の文を、原文との照合と英語だけの通読で見直した。見出しと差し込みの目印は変えていない。
- 対象外で変えていない箇所: `cli:src/shared/messages/en.ts` の 89 行目に、雛形で直した言い回しと同じ `do not elaborate the content of each role` がある。雛形とそろえるかはオーケストレーターの判断に任せる。
- 英語の指示だけで同じ作業と報告ができるかは、plan ごとの内容の対応（読む範囲・してよい変更・記録先・報告の項目・異常終了の条件）で確かめた。実際の agent を英語の plan で起動する確認は行っていない。
- 流せなかった検査: Markdown の lint と単体テスト（`cli:tests/src/shared/document-headings.test.ts` を含む）は親の検証に任せる。`git -C` と `node` が承認待ちになったため、cli の差分の一覧は git で確かめておらず、目印の数は `grep` による行の数と通読で確かめた。
- 一時ファイル: project の worktree の `tmp/fraw-check.mjs`（目印を数える作業用のスクリプト）は、実行も `rm` も承認待ちになり残っている。`tmp/` 配下のため commit の対象には入らない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-FRAW` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-FRAW` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-FRAW` | merged    | not applicable | `11b9fdf4476bbeaded2e8d0b4bf430b61e9a8bae` | 2026-12-23T18:04:12.380Z |
| `prj-0001:PJR-FRAW` | `vscode`   | `develop`              | `exec/prj-0001-PJR-FRAW` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T18:04:12.380Z |

<!-- markdownlint-enable MD013 -->
