---
specdojo:
  id: prj-0001:pjr-3y2j-update-devcontainer-jsonc
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: low
  owner: DEV
  registered_at: "2026-12-20T07:10:09Z"
  due_on: "2026-12-24"
  derived_from:
    - prj-0002:PJR-MCWT
---

# PJR-3Y2J update --files-only がコメント付きの devcontainer.json を比べられない

## 1. 課題内容

配った写しの確かめで、.devcontainer/devcontainer.json を JSON.parse で読むため、コメント付き（JSONC）の devcontainer.json は比べられずに飛ばされる。

## 2. 入力

- 現象（prj-0002、0.19.0、2026-12-20）: npx specdojo update --files-only --dry-run が『Distributed files that were not compared (review them by hand): .devcontainer/devcontainer.json (devcontainer): Expected double-quoted property name in JSON at position 361 (line 13 column 3)』と出す。prj-0002 の devcontainer.json は prj-0001 の develop と同じ（PJR-QHCK で揃えた）で、コメントを含む。
- 原因の見立て: 0.19.0 の dist/update/generated-drift.js の inferDevcontainerOptions が、既存の devcontainer.json を JSON.parse で読む。VS Code の devcontainer.json はコメントを許すため、手で直した利用者のファイルで起きやすい。
- 直し方の候補（prj-0001 で決める）: JSONC として読む（jsonc-parser など）、または読めないときに理由と手で確かめる方法を今より具体的に示す。担当と期限は prj-0001 の側で決める。
- 仕分け（2026-12-20、specdojo-orchestrator）: 優先度の案は low（今は low）。理由: prj-0002 からの issue。prj-0001 の devcontainer.json も同じ内容で同じく起きる。受け付けて JSONC として読む方向で直す。担当 DEV・期限 2026-12-24（indie）。

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
