---
specdojo:
  id: prj-0001:pjr-29pn-guard-agent-hook-directories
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
  registered_at: "2026-12-27T19:34:49Z"
  due_on: null
  derived_from:
    - PJR-H0DQ
  commit_type: fix
  commit_scope: exec
---

# PJR-29PN agent が読む hook の置き場を、保護の対象にそろえる

## 1. 概要

Copilot CLI が読む .github/hooks/ が保護の対象に無い。5 つの agent の読む場所を調べてそろえる。

## 2. 入力

- 由来: PJR-H0DQ の対応結果の「残る注意」。Copilot CLI は `.github/hooks/` の hook も読むが、保護の対象に無い
- 根拠の文書: <https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference>
- 入れる版: 0.23.0

## 3. 完了条件

- agent が `.github/hooks/` の下のファイルを作る・変える・消すと、統合と次の agent の起動の前に止まる。`.github/hooks` をリンクに替えた場合も止まる。
- 5 つの agent（claude・codex・opencode・copilot・antigravity）が、リポジトリの中から hook・許可・起動するコマンドを読む場所を公式の文書で調べ、保護の対象に無いものを一覧にする。足すものと足さない理由を対応結果に書く。
- 人が前から置いたファイルが変わらないだけなら止めない。
- テストで確かめてある。日英の実行の設定ガイドの保護の対象の説明を合わせる。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。配布する許可の設定への追加は、差分の案を対応結果に書く。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 対応結果にまとめる                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
