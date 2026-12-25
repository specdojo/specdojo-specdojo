---
specdojo:
  id: prj-0001:pjr-b8m4-retained-hash-folder-name
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: low
  registered_at: "2026-12-25T15:36:28Z"
  derived_from:
    - prj-0002:PJR-66SZ
---

# PJR-B8M4 devcontainer.json を残す記録が作業フォルダの名前で無効になる

## 1. 課題内容

update --files-only で「残す」と記録した .devcontainer/devcontainer.json が、フォルダ名の違う clone や worktree では「source changed」と扱われ、見直しの注意が出る。雛形に作業フォルダのパスが入り、source_sha256 がフォルダ名で変わるため

## 2. 入力

- 2026-12-26 に prj-0002 で確認（specdojo 0.20.0）: 同じ commit でも `source_sha256` は worktree（prj2-bump-0200）で 0213bafc…、主 checkout（specdojo-prj-0002）で 95e9a1d8…。主 checkout の値は 0.19.1 の記録と同じで、雛形は変わっていなかった
- 影響: worktree で付けた記録が主 checkout で無効になり、doctor・orchestrator brief・update --files-only に注意が出る。主 checkout で記録し直すと消える
- 原因の箇所: dist/devcontainer/scaffold.js が path.basename(repoRoot) から作業フォルダのパスを組み立てる。フォルダ名の違う clone でも起きると考えられるが、clone では未確認
- 案（未決定）: パスの部分を固定の値に置き換えてから `source_sha256` を計算する。担当と期限は未定
- 仕分け（2026-12-26、specdojo-orchestrator）: 優先度の案は medium（今は low）。理由: indie が 2026-12-26 に、今晩の作業に加えると決めた。原因の箇所がはっきりしているため直しまで進める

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
