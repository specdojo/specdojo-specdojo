---
specdojo:
  id: prj-0001:pjr-b99p-docs-implementation-mismatch-rest
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-17T16:16:22Z"
  due_on: null
  completed_at: "2026-12-17T17:09:02Z"
  conclusion: 2 か所の説明を実装に合わせ、cli の develop へ取り込んだ（63bde6b）。
  derived_from:
    - PJR-VD9B
---

# PJR-B99P 実装と合わない説明の残り 2 件を直す

## 1. 概要

2 回目の手直しで見つかった対象外の誤り（exec stop の grade の止まり方、npm スクリプトの一覧）を実装に合わせる

## 2. 入力

- 見つけた経緯は PJR-4SRV と PJR-6A5C の result の申し送りと、PJR-CT65 の申し送り

## 3. 完了条件

- `cli:docs/ja/specdojo/guides/exec-operation-guide.md` の「走っている自動実行を区切りで止める」で、`exec stop --grade` と予約の列の `grade run` の止まり方（評価中の文書を終えるか、評価中の agent を中断するか）の説明が、実装と `command-reference` の `exec stop` の説明に合っている。食い違う場合の正は実装とする。
- `cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md` の「npm スクリプト」が、今の `config scaffold` が足すスクリプト（`cli:src/shared/provider-scaffold.ts`・`cli:src/init/init.ts`）と、SpecDojo 本体のリポジトリだけにあるスクリプト（`:work` 付きなど）を区別し、どちらも実物と合っている。
- 上の 2 か所のほかは変えない。見出しの名前・文書 ID・`status`・実装・`package.json`・`CHANGELOG.md` は変えない。対応結果の「CHANGELOG に書く事項」に文案を書く（要らなければ理由を書く）。
- 文書の検査は親の検証で確かめる。
- `plan-result-lifecycle-guide` の `reopen` の後の説明は PJR-6A5C で直っていることを 2026-12-18 に確かめたため、対象にしない。

## 4. 作業内容

| No  | 作業                                                                                              | 担当 | 状態 | メモ                                           |
| --- | ------------------------------------------------------------------------------------------------- | ---- | ---- | ---------------------------------------------- |
| 1   | `grade run` の止まり方を実装と `command-reference` で確かめ、`exec-operation-guide` を直す        | DEV  | done | 実装と `command-reference` は一致していた      |
| 2   | `orch:` のスクリプトを実物と照らし、`sysd-orchestrator-agent-settings` の「npm スクリプト」を直す | DEV  | done | `:work` 付きはどの `package.json` にもなかった |

## 5. 対応結果

### 5.1. 実施内容

- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 「走っている自動実行を区切りで止める」の `grade run` の段落を直した。`exec stop --grade` と、予約の列の段への `--queue` は、評価中の agent を中断し、評価を終えた文書の分だけを取り込んで終了コード 76 で抜ける。SIGINT・SIGTERM の 1 回目も同じ止まり方である。根拠は `cli:src/grade/interruption.ts`（指示を見ると中断の合図を出す）と `cli:src/grade/run.ts`（中断した文書を `pending` に戻す）で、`command-reference` の説明とも合う。
- `cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md`: 「npm スクリプト」の一覧を、`config scaffold` が追加するもの 8 件と、本体のプロジェクトリポジトリの `package.json` にあるもの 5 件が見分けられる表に替えた。起動方式の説明も、実際の引数と指示本文の置き場に合わせた。

### 5.2. 完了条件の想定と実物の違い

完了条件は `:work` 付きのスクリプトを本体のリポジトリだけにあるものの例に挙げるが、今は specdojo-specdojo・specdojo-cli・specdojo-vscode のどの `package.json` にもない。`orch:qwen`・`orch:gemma` も同じである。実物に合わせて一覧から外し、残っている `tools/worktree/open-agent-worktree.sh` を直接使う説明に替えた。

### 5.3. 対象外で見つけた誤り

この項目では直していない。どちらも、起票するかを人が決める。

- `sysd-orchestrator-agent-settings` の「起動方法」の agy の段落は、「SpecDojo から agy を起動する経路と scaffold の選択肢は復元せず」と書く。実装には `orchestrator launch --provider antigravity` と `config scaffold --provider antigravity` があり、同じ文書の「保守」の末尾とも食い違う。
- `sysd-antigravity-agent-settings` は、`orch:agy`・`orch:agy-neon` が `.agents/specdojo-orchestrator.agent.md` の本文を渡すと書く。scaffold のスクリプトが渡すのは `.specdojo/antigravity/orchestrator.md` で、`.agents/` の本文を渡すのは本体のプロジェクトリポジトリの `orch:agy` だけである。

### 5.4. CHANGELOG に書く事項

文案（「変更」の節）:

- 実行運用ガイドの `grade run` の止め方の説明を実装に合わせました。`exec stop --grade` と予約の列への `exec stop --queue` は、評価中の文書の終わりを待たずに agent を中断し、評価を終えた文書の分を取り込んで止まります。動作は変わりません（PJR-B99P）。

`sysd-orchestrator-agent-settings` は npm package に含まれない設計書のため、CHANGELOG には書かない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-4srv-docs-round2-reference-register]]・[[prj-0001:pjr-ct65-docs-round2-structure-exec]]: 誤りを見つけた項目
- [[specdojo:exec-operation-guide]]・[[sysd-orchestrator-agent-settings]]: 直した文書
- [[specdojo:command-reference]]: `exec stop` と `grade run` の中断の説明
- [[sysd-antigravity-agent-settings]]: 対象外の誤りを見つけた文書
