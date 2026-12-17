---
specdojo:
  id: prj-0001:pjr-ct65-docs-round2-structure-exec
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-17T14:53:59Z"
  derived_from:
    - PJR-C5HG
  commit_type: docs
  commit_scope: guides
---

# PJR-CT65 ガイドの 2 回目の手直し（編集・構成・exec 設定・worktree・kata・オーケストレーター）

## 1. 概要

再採点で残った指摘と、README から外して正本に無かった説明を直す

## 2. 入力

- 利用者の承認（indie、2026-12-16・2026-12-17）: 採点の指摘の手直しと、手元の develop への取り込み。0.19.0 に含める
- 1 回目の手直しは track doc-grade-1216 で済んだ。タスクの開き直しは人の操作が要るため、2 回目は todo で流す

## 3. 完了条件

対象: `docs-editing-guide`・`docs-structure-guide`・`exec-config-guide`・`exec-worktree-guide`・`kata-guide`・`orchestrator-operation-guide`（いずれも `cli:docs/ja/specdojo/guides/`）。

- 指摘の正本は `docs/ja/projects/prj-0001/execution/grade/results/cli/` の対象文書の記録（`specdojo.<文書名>.yaml`）と、同じ記録が指す `criteria/` の完了条件の詳細である。blocker と major をすべて直し、minor は同じ箇所か、誤りが明らかなものを直す。
- 直す前に、実装・schema・ほかの正本に照らす。誤った指摘は直さず、理由を対応結果に書く。決まりの意味を変えないと解けない指摘、文書の分割や追加が要る指摘は直さず、「判断が要る指摘」として選択肢を対応結果に書く。
- 分量を増やして解かない。同じ説明は 1 か所にまとめ、ほかは章タイトルで参照する。外した説明は、参照先に同じ情報があることを確かめる。
- ID・ファイル名・status・見出しの名前と、対象以外の文書は変えない。`CHANGELOG.md`・`package.json`・保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に文案を書く。
- 文書の検査は親の検証で確かめる。採点はオーケストレーターが流すため、流せないことを理由に未完了としない。
- `docs-editing-guide`: `@specdojo/docs-lint` は必須ではなく、SpecDojo 文書向けの検査を使う場合だけ足すことが読み取れる。
- `kata-guide`: 型は導入した npm package から参照し、lockfile によって SpecDojo と同じ版に固定されることが読み取れる。
- `orchestrator-operation-guide`: 利用リポジトリでのオーケストレーターの設定の置き場が、claude・opencode・codex・antigravity のそれぞれについて `config scaffold` の実装と合っている。
- `exec-worktree-guide`: 「標準手順」の統合先が、単独運用は対象 project の `develop`、複数人・複数 actor の運用は `develop` から切った feature だと読み取れる（正本は `git-branching-standard` と `branch-workflow-guide`）。
- `docs-structure-guide` の複数リポジトリの統合・復旧の章の分割は行わない。判断が要る指摘として残す。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
