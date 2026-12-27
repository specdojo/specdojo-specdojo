---
specdojo:
  id: prj-0001:pjr-vmsf-agent-git-read-outside-files
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T16:55:10Z"
  due_on: null
  derived_from:
    - PJR-W3MW
  commit_type: fix
  commit_scope: exec
---

# PJR-VMSF agent の specdojo git で、作業の場所の外のファイルを読む指定を拒む

## 1. 概要

diff --no-index・blame --contents・grep -f などで、作業の場所の外のファイルを読める。agent の環境では拒む。

## 2. 入力

- 由来: Fable の監査（PJR-W3MW、2026-12-28）の S-04・S-05（重さ 中）
- 根拠と再現の手順は、PJR-W3MW の対応結果にある
- PJR-C17R の続きで、`agentGitRefusal` を直す

## 3. 完了条件

- agent の環境で、`diff --no-index`・`blame --contents`・`grep --no-index`・`grep -f`・`ls-files --exclude-from`・`log -O<file>` などが、範囲の外のファイルを読むときに拒まれる。省略形とつなげた形も含める。
- リポジトリの中の読み取りは今までどおり通る。範囲の中のファイルを取る形を通すか一律に拒むかを決め、理由を書く。
- ファイルを取るほかのオプションを実物の Git で調べ、結果を対応結果に書く。
- 人とオーケストレーターの環境の動きは変えない。
- コマンドリファレンスを日英で合わせる。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。保護された設定の変更が要るときは、差分の案を対応結果と報告の `handoff` に書く。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- agent に許す範囲を広げない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | PJR-W3MW の対応結果を読み、再現を試す  | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 文書を日英で合わせ、対応結果にまとめる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
