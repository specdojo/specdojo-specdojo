---
specdojo:
  id: prj-0001:pjr-26kj-devcontainer-recommended-cli-tools
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  registered_at: "2026-12-26T08:39:53Z"
---

# PJR-26KJ fd・fzf・yq・shellcheck・shfmt を devcontainer の recommended に移す

## 1. 概要

full だけに入る fd・fzf・yq・shellcheck・shfmt を recommended にも入れ、full は Slidev・Ollama・cron を足す構成にする。update が shellcheck の有無で full と判定する処理も直す

## 2. 入力

- 利用者の提案と承認（2026-12-26）: recommended にも fd・fzf・yq・shellcheck・shfmt を入れる
- 確認（2026-12-26）: 5 つの容量は合わせて約 50 MB で、約 40 MB は shellcheck。yq の Debian の package は jq に依存する。ripgrep は Emacs の設定を通して recommended にすでに入る
- 直す箇所: src/devcontainer/scaffold.ts の full の apt の一覧と fd のリンク、src/update/generated-drift.ts の preset の判定（shellcheck があれば full とする）
- 既存の recommended の環境を full と誤って判定しないことを確かめる。既存の利用者には devcontainer.json の更新の差分が出る
- コマンドリファレンスの preset の表と英語版も合わせる。担当と期限は未定

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
