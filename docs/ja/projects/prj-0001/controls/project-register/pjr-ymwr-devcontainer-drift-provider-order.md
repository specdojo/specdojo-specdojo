---
specdojo:
  id: prj-0001:pjr-ymwr-devcontainer-drift-provider-order
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-27T15:26:18Z"
  due_on: null
  derived_from:
    - PJR-HRN6
  commit_type: fix
  commit_scope: update
---

# PJR-YMWR provider を選ぶ順によって、Dev Container に誤った差分の注意が出るのを直す

## 1. 概要

codex,claude のように既定と違う順で選ぶと、導入の直後から差分の注意が出る。どの順でも出ないようにする。0.23.0 で直す。

## 2. 入力

- PJR-HRN6 の確かめ（2026-12-28、`hotfix/0.22.1` の `09edd0e4`）で見つけた。`init --yes --provider codex,claude --devcontainer` の直後に、`update --files-only` が `.devcontainer/devcontainer.json`・`post-create.sh`・`prepare-agent-dirs.sh` を「更新あり」と示す。`claude,codex` の順では出ない
- 差分は並びの違いだけと見込む。案内のとおり更新しても拡張や mount は失われない（中身の比較は未確認）
- PJR-HRN6 の完了条件が「copilot を選ばないときの判定を変えない」だったため、そこでは直していない

## 3. 完了条件

- `claude`・`codex`・`opencode`・`antigravity`・`copilot` を、どの順で選んで導入しても、直後に差分の注意が出ない。
- 並びを復元して比べるか、書き出す並びを決まった順にそろえるかを選び、理由を対応結果に書く。すでに導入した利用者に新しい差分の注意を出さない。
- 順を変えた組み合わせをテストで確かめてある。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 並びの扱いを決めて直す                 | DEV  | open | -    |
| 2   | 順を変えた組み合わせをテストで確かめる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
