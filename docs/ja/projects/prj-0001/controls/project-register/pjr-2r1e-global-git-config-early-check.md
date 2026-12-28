---
specdojo:
  id: prj-0001:pjr-2r1e-global-git-config-early-check
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-28T12:52:32Z"
  due_on: "2026-12-29"
  block_reason: "parent validation failed: cli:test-integration (timed out after 601s (stage: test:integration)), cli:test-unit (timed out after 600s (stage: test:unit))"
  derived_from:
    - PJR-Q1TN
---

# PJR-2R1E agent が書き換えたグローバルの Git 設定のコマンドが、止めた理由を記録する間に動く

## 1. 概要

公開版の 0.22.3 で再現した。グローバルの設定と、設定が変わったときに Git を拒む範囲を直す。0.22.4 の候補。

## 2. 入力

- 0.22.3 の外部のレビュー（2026-12-28、ChatGPT）の指摘。オーケストレーターが、公開版の部品を順に呼ぶ使い捨ての試しで 1 つ目を再現した。グローバルの設定に `core.attributesFile` と `filter.<name>.clean` を書き、`package.json` も変えると、保護対象の差分の記録でコマンドが動き、`global-config` の検知はその後になる
- 直す所の見当は、`src/exec/agent-git-state.ts` の `agentGitPointerChanged`・`sharedGitConfigChanged`・`changedAgentGitStateFields` と、`src/shared/git-pointer.ts` の `refuseGitIn`
- 2 つ目は、共有の設定の変化を見つけても、Git を拒むのが見つけたプロセスの、その作業ツリーだけであること。共有の設定は同じリポジトリのすべての作業ツリーに効く。コードを読んで確かめたが、実害の再現はしていない
- 入れる版は 0.22.4 の候補。利用者の設定の書き換えや、新しい保護対象の追加はしない

- この環境は `GIT_CONFIG_GLOBAL` で本物のグローバルの設定を指しており、`HOME` を差し替えても隔離できない。試しとテストでは、`GIT_CONFIG_GLOBAL` を必ず一時のファイルへ向ける

## 3. 完了条件

- agent の終わりの後、ほかの Git を流す前に、グローバルの設定が起動の前から変わったかを確かめる。変わっていれば `global-config` で止め、書かれたコマンドは止めた理由の記録でも動かない。VS Code の再接続で変わる値では、今までどおり止まらない
- グローバルの設定が変わったときは、同じプロセスではどのリポジトリでも Git を流さない。共有の設定が変わったときは、同じリポジトリのほかの作業ツリーでも流さない
- 別のプロセス（並行の run・登録簿の記帳・人の操作）に残る危険を、並行の run が自分の終わりに気づく仕組みも含めて確かめ、対応結果に書いてある。止める仕組みを足すかは、効果と、誤って全体が止まる害を比べた案にとどめ、実装しない
- 起動の前後の比較にかかる時間を、このリポジトリの大きさで測って書いてある（直接の依存の中身の比較を含む）
- 使い捨てのリポジトリのテストで、コマンドが動かないことを確かめてある。テストは利用者のグローバルの設定を読み書きしない
- ガイドの説明を日英で合わせ、英語版の翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
