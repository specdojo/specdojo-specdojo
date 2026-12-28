---
specdojo:
  id: prj-0001:pjr-vfcr-git-config-guard-remaining-gaps
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T19:33:09Z"
  due_on: "2026-12-30"
  block_reason: "executor validation failed or not run: 統合テストの全件と、親の検証の lint・schema・vscode の検査"
  derived_from:
    - PJR-H6XH
    - PJR-2R1E
---

# PJR-VFCR agent が書いた Git の設定が、run を止めた後の記録や、.git の同時の変更で動く抜けを直す

## 1. 概要

PJR-2R1E の直しの漏れ。止めた後に起動する子のプロセスが Git を流すことと、.git の変化を見つけると設定の比較をやめることを直す

## 2. 入力

- 0.22.4 に入れる。統合先は `cli` のパッチの作業ブランチ
- 指摘 1: `spawnBlock`（`cli:src/exec/run/mode-shared.ts`）が起動する `exec block` は別のプロセスで、Git を拒む状態を引き継がない。`sync` が有効だと、子が `cli:src/exec/events.ts` から Git を流し、agent の書いた filter が動く。グローバルの設定と、共有の設定のどちらでも再現した
- 指摘 2: `agentGitPointerChanged`（`cli:src/exec/agent-git-state.ts`）は、`.git` の変化を見つけると戻り、グローバルと共有の設定を比べない。`.git` に改行を 1 つ足すだけで守りを避けられ、止めた理由にも設定が出ない
- 指摘 3: `globalConfigDigest` の `git config --global --list` は、`~/.gitconfig` があると `$XDG_CONFIG_HOME/git/config` を読まない。ふだんの Git は両方を読むため、XDG 側の変化を見つけない
- 指摘は PJR-H6XH の確かめで出た。上の説明で足りる

## 3. 完了条件

- 指摘 1: 設定の変化で止めた後は、子のプロセスを含めて、SpecDojo が Git を流さない。`exec block` のほか、run の処理が起動して Git を流しうる子（登録簿の記帳・同期・後始末・親の検証・reporter）を洗い出し、扱いを書いてある
- 指摘 1: 記録を残せないときは、そのことと、設定を戻した後の続け方を案内する。Git を使わずに残せる記録は残す
- 指摘 2: `.git` の変化があっても、グローバルと共有の設定を続けて比べ、見つけた欄をすべて理由に出す
- 指摘 3: `~/.gitconfig` と XDG 側の両方を、`GIT_CONFIG_GLOBAL` の指定がある場合も含めて、Git が実際に読む範囲と同じに比べる。`include` の先の扱いは今より狭めない
- 使い捨てのリポジトリの統合テストで、同期が有効な schedule の run と、`.git` と設定の同時の変更のどちらでも、埋め込んだコマンドが動かないことを確かめてある。直す前のコードでは動くことも確かめてある
- テストと試しは、本物のグローバルの Git 設定に触れない
- 誤って止まる場合が増えないこと（設定が変わっていない run、run の無いときの登録簿のコマンド）を確かめてある
- ガイドの説明が実際の動きと合う（日英、翻訳元のハッシュを含む）。対応結果に、変更履歴の 0.22.4 の節の直しの文案がある。`CHANGELOG.md` は変えない
- 全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ |
| --- | ------------------------------------ | ---- | ---- | ---- |
| 1   | 抜けを再現するテストを書き、直す     | DEV  | open | -    |
| 2   | Git を流しうる子のプロセスを洗い出す | DEV  | open | -    |
| 3   | ガイドと変更履歴の文案を直す         | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
