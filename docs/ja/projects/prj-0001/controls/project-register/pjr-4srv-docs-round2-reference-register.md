---
specdojo:
  id: prj-0001:pjr-4srv-docs-round2-reference-register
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
  registered_at: "2026-12-17T14:54:39Z"
  derived_from:
    - PJR-C5HG
  commit_type: docs
  commit_scope: references
---

# PJR-4SRV コマンドリファレンスと登録簿運用ガイドの 2 回目の手直し

## 1. 概要

削除したコマンドの記載や実装と逆の説明を直し、抜けた上限の説明を戻す

## 2. 入力

- 利用者の承認（indie、2026-12-16・2026-12-17）: 採点の指摘の手直しと、手元の develop への取り込み。0.19.0 に含める
- 1 回目の手直しは track doc-grade-1216 で済んだ。タスクの開き直しは人の操作が要るため、2 回目は todo で流す

## 3. 完了条件

対象: `cli:docs/ja/specdojo/references/command-reference.md` と `cli:docs/ja/specdojo/guides/register-operation-guide.md`。

- 指摘の正本は `docs/ja/projects/prj-0001/execution/grade/results/cli/` の対象文書の記録（`specdojo.<文書名>.yaml`）と、同じ記録が指す `criteria/` の完了条件の詳細である。blocker と major をすべて直し、minor は同じ箇所か、誤りが明らかなものを直す。
- 直す前に、実装・schema・ほかの正本に照らす。誤った指摘は直さず、理由を対応結果に書く。決まりの意味を変えないと解けない指摘、文書の分割や追加が要る指摘は直さず、「判断が要る指摘」として選択肢を対応結果に書く。
- 分量を増やして解かない。同じ説明は 1 か所にまとめ、ほかは章タイトルで参照する。外した説明は、参照先に同じ情報があることを確かめる。
- ID・ファイル名・status・見出しの名前と、対象以外の文書は変えない。`CHANGELOG.md`・`package.json`・保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に文案を書く。
- 文書の検査は親の検証で確かめる。採点はオーケストレーターが流すため、流せないことを理由に未完了としない。
- `command-reference`: 0.10.0 で削除した `exec link`・`exec estimate`・`exec note`・`register migrate` の記載がない。`commit_type`・`commit_scope` の説明が今の実装（`src/exec/register-product-message.ts`・`src/exec/product-branches.ts`）と設定リファレンスに合う。job の章の `--worktree` の併用、grade の章の評価対象（YAML を含む）、安定度の表のコマンドの名前が実装と合う。安定度の表の名前の誤りが `src/shared/command-stability.ts` にもあれば、テストと合わせて直す。
- 専用ブランチへの push が競合したときの再 push の上限（最大 3 回）が、どちらか 1 つの文書に書かれ、もう一方はそこを参照している。
- `register-operation-guide`: 専用ブランチの一覧に `sync/routine-reports` がある。`register_sync` から `sync` への移し替えの手順が、保護した `develop` では Pull Request で入れることに触れている。見張りの朝報告の公開の説明が、`routine-operation-guide` と `command-reference`、実装に合う。
- 「止まった実行を見張る」などの実行監視の節の分割と、`tools/grade/run-per-document.sh` の節の置き場は変えない。判断が要る指摘として残す。

- `cli:docs/ja/specdojo/guides/exec-operation-guide.md` の「完了済みタスクをtodoに戻す」の、次の `exec plan` で新しい run を作るという説明を、実装に合わせて直している（`exec plan --task` は `fixed` の plan を上書きし、新しい run は `exec run` が作る）。この文書のほかの箇所は変えない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
