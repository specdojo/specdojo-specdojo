---
specdojo:
  id: prj-0001:pjr-vfz0-agent-allow-git-mv-and-sed
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-28T12:02:46Z"
  block_reason: "agent exited with non-zero code: agent-git-state-write: Git state changes detected; fields=global-config, cli:global-config, vscode:global-config; agent must leave commits and repository configuration…"
  derived_from:
    - PJR-MFZX
---

# PJR-VFZ0 claude の git mv と opencode の sed -n の許可に残る抜け道を確かめ、閉じる案を作る

## 1. 概要

編集を拒む先への git mv での移動と、sed の w・e によるファイルへの書き出しとコマンドの起動が通るかを確かめ、許可の設定の差分の案を作る。

## 2. 入力

- 気付きの元は、PJR-MFZX の対応結果の残課題。0.22.3 の配布の設定にも、claude の `Bash(git mv *)` と opencode の `sed -n *` の許可が残っている
- 起動の前後の比較（`agent-config-write:` など）が、この経路で書き換えた保護された設定を止めるかも合わせて確かめる
- 直しの効果が小さければパッチに急がない。入れる版は、確かめた後に決める

## 3. 完了条件

- 2 つの経路が実際に通るかと、起動の後の検知で止まるかを、使い捨てのリポジトリで確かめて対応結果に書いてある。試せないものは、試していないと書いてある
- 閉じる場合の許可の設定の差分の案と、失う読み取り・移動の代わりの方法を書いてある。agent に許す範囲は広げない
- 保護された設定・`CHANGELOG.md`・文書の `status` は変えない。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
