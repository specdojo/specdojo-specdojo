---
specdojo:
  id: prj-0001:pjr-1qn8-codeql-open-alerts-after-split
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: low
  owner: DEV
  registered_at: "2026-12-28T04:01:26Z"
  block_reason: "executor rate limit reached; rate limit fallback: opus-executor -> sonnet-executor at 2026-12-28T13:49:35.791Z"
  derived_from:
    - PJR-FY4Q
---

# PJR-1QN8 CodeQL の開いている 24 件を、直すものと閉じるものに分ける

## 1. 概要

リポジトリを分けた後の specdojo-cli で、CodeQL の指摘が 24 件開いている（高 7・中 17）。0.22.1 の PR でも、テストのコードの 1 件（#28）で CodeQL の検査が失敗の印になった。src の高 3 件は、オーケストレーターの確認では誤検知に見える。指摘が残っていると、新しい本物の指摘を見落とす。

## 2. 入力

- 指摘の一覧は、オーケストレーターが 2026-12-28 に読み取った番号・場所を使う。#28 worktree-base-access.test.ts:10、#27 source-scans.ts:57、#26 kill-stale-vscode.integration.test.ts:257、#25 orchestrator/launch.ts:268、#24 markdownlint-rule-no-unbalanced-html-tags.cjs:39、#23 attach.test.ts:1726、#22 generated-drift.test.ts:126、#20 grade-records.test.ts:545、#17・#9 external-project.ts:532・434、#16 project-docs-boundary.test.ts:39、#15 orchestrator/launch.ts:127、#14 agent-read-roots.ts:40、#13 grade-per-document.test.ts:875、#12 update/system.ts:10、#10 dist-freshness.ts:168、#8 nightly-integration-tests.ts:244、#7 job.ts:305、#6 worktree-ops-commit.ts:803、#5 worktree-process.ts:55、#4 parent-validation.ts:649、#3 doctor.ts:100、#2・#1 job-worktree.integration.test.ts:170・166（いずれも main の行）

## 3. 完了条件

- `main` で開いている CodeQL の 24 件（#1〜#28 のうち開いているもの）を、直す・誤検知・想定どおりに分け、理由を対応結果の表に書いてある。PJR-FY4Q・PJR-NJJY の判断と同じ箇所は、その判断を引き継ぐ
- 直すと決めたものを直してある。少なくとも `cli:tests/src/shared/worktree-base-access.test.ts` の 10 行（最初の引用符だけを置き換える。#28）は、`replaceAll` にする
- 閉じる理由の文案（英語）を、番号ごとに書いてある。GitHub で閉じる操作は人が行う
- 警告を消すためだけに、動きや読みやすさを損なう書き換えをしない
- 保護された設定・`CHANGELOG.md`・文書の `status` は変えない。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
