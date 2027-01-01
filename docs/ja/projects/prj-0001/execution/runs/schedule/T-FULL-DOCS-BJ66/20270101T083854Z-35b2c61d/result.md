---
specdojo:
  id: prj-0001:xer-t-full-docs-bj66-20270101t083854z-35b2c61d
  type: exec-result
  task_id: T-FULL-DOCS-BJ66
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-BJ66/20270101T083854Z-35b2c61d/plan.md
  started_at: "2027-01-01T08:39:07.282Z"
  completed_at: "2027-01-01T08:44:23.843Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - prj-0001:dmd-slack-records
---

# Edit Result

## 1. 実施内容

- データ移行設計（Slack の議論と記録）`dmd-slack-records` を新規に下書きした。
- 登録簿への対応づけ、対応表の列、カタログへの対応の案、変換・除外、手順、途中で止まったときの再開、全件照合の合格基準を記載した。
- 移す項目の概算件数と手順ごとの所要時間は、根拠がないため `_UNDECIDED_` とした。
- executor の整形と markdownlint、カタログ検証は通った。runner の検査のうち適用されたものはすべて passed だった。
- 投入の手順は CLI の実装とヘルプの読み取りだけで書いており、実際の動作はリハーサルで確かめる必要がある。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/060-migration-planning/dmd-slack-records.md`: Slack の議論と記録を登録簿の項目へ移すためのデータ移行設計を新規に下書きした。対象、登録簿への対応づけ、対応表の列、カタログへの対応の案、変換・除外、手順、再開の条件、全件照合の合格基準を記載した。

## 3. 申し送り

- 進め方と型の適用: `dmd-rulebook`・`dmd-recipe`・`dmd-sample`・`dmd-template` に沿って新規に作成した。対象成果物に `_CONTEXT_` の指示はなく、外部調査もしていない。根拠は `dmd-index`、`mip-index`、`mtp-index`、`cop-index`、`imp-data`、`imp-interface`、`cdfd-jibungoto-planet`、登録項目とカタログの業務データ辞書、CLI の `register` の実装とヘルプである。
- 未決: 移す項目の概算件数。`BA` が第 1 回リハーサルで 1 回分を数え、`PM` が第 2 回の前に全体を見積もる。
- 未決: 手順ごとの所要時間。`PM` が第 1 回リハーサルの実測から、T の前に見積もる。
- 未決（`dmd-index`・`imp-interface` から引き継ぎ）: 締めの時点の写しの置き場と読める人、記録の保管期間、Slack の発言を公開の登録簿に書ける範囲。いずれも `PO` が決める。
- 提案（`_ASSUMPTION_`）: 元の記録の番号の形（`SLK-0001`、`HMD-0001`、枝番）は `BA` が第 1 回リハーサルの前に決める。
- 提案（`_ASSUMPTION_`）: カタログと Schedule へ移した todo を、移した先を結論に書いて却下で終える扱いは、`PM` がカタログを使うと決めるときに確かめる。
- 対象の範囲: カタログの `overview` は成果物カタログの項目への移行も含むが、`dmd-index` と `imp-data` は初めの導入でカタログを使わないとしている。上位の方針に合わせ、本書ではカタログへの対応づけを案にとどめた。
- 後続の見直し: `mtp-index`・`cop-index`・`imp-data`・`dmd-index` は本書を未作成として参照している。確定の後に wikilink へ直し、`mtp-index` の検証観点と `cop-index` の作業手順を本書に合わせるかを確かめる。本タスクでは編集していない。
- 確かめていないこと: `npx specdojo register add --batch &lt;file&gt; --dry-run` は agent の実行では拒否されるため、投入の手順は CLI の実装とヘルプの読み取りだけで書いた。リハーサルで実際の動作を確かめる必要がある。
- 一時ファイル: `tmp/dmd-batch-check.yaml`（架空の例だけ）は、削除に承認が要るため worktree に残っている。`tmp/` 配下のため commit の対象外である。
- 型の気づき: なし
- 適用外の検証: `npm run validate:history-links`（登録簿の個票、plan、result を変更していないため）

## 4. 進め方と型の適用

`dmd-rulebook`・`dmd-recipe`・`dmd-sample`・`dmd-template` に沿って作成した。対象成果物に `_CONTEXT_` の指示はなく、外部調査はしていない。根拠には `dmd-index`、`mip-index`、`mtp-index`、`cop-index`、`imp-data`、`imp-interface`、`cdfd-jibungoto-planet`、登録項目とカタログの業務データ辞書、CLI の `register` の実装とヘルプを使った。件数と所要時間は根拠がないため `_UNDECIDED_` とし、元の記録の番号の形などの提案値は `_ASSUMPTION_` とした。カタログへの対応づけは、上位の `dmd-index` と `imp-data` が初めの導入でカタログを使わないとしているため、案にとどめた。型の気づき: なし。
