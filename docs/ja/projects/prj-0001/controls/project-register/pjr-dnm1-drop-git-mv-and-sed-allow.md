---
specdojo:
  id: prj-0001:pjr-dnm1-drop-git-mv-and-sed-allow
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-29T02:52:27Z"
  completed_at: "2026-12-29T05:02:53Z"
  conclusion: 配布の雛形と cli 自身の設定から、claude の git mv と opencode の sed -n の許可を外した。このリポジトリの設定への反映は、0.23.0 への版上げのときに行う。
  derived_from:
    - PJR-VFZ0
---

# PJR-DNM1 git mv と opencode の sed -n の許可を、配布の設定から外す

## 1. 概要

2 つの許可は、ファイルの編集の拒否が効かない場所へ書ける。0.23.0 で外す

## 2. 入力

- 差分の案は PJR-VFZ0 の「差分の案」。indie が 0.23.0 で外すことを承認した（2026-12-29）
- 保護された設定を含むため、オーケストレーターが agent の実行の外で行う

## 3. 完了条件

- cli の配布の雛形と、cli 自身の設定から、2 つの許可を外してある。拒否の行は残す
- 許可の一覧のテストと、exec設定ガイド（日英）の説明が合っている
- このリポジトリの設定への反映は、0.23.0 への版上げのときに行うと書いてある

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ                                                                       |
| --- | ---------------------------------- | ---- | ---- | -------------------------------------------------------------------------- |
| 1   | 許可を外し、テストと説明を合わせる | DEV  | done | 雛形・cli 自身の設定・テスト・ガイドを直し、feature/next-0230 へ取り込んだ |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
