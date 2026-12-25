---
specdojo:
  id: prj-0001:pjr-wr0y-trace-touched-windows-short-path
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-25T12:35:36Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-NGHM
  commit_type: fix
  commit_scope: trace
---

# PJR-WR0Y trace touched が、Windows の短い名前のパスで根拠の変更を見落とすのを直す

## 1. 概要

Windows の CI で evidence-exclude のテスト 7 件が落ちた。リポジトリの場所を、短い名前と git が返す長い名前で比べ、別の場所とみなしている

## 2. 入力

- GitHub Actions の Onboarding（run 51776550757）の windows-git-bash で落ちた。場所の比べ方は 0.20.0 と同じで、今回足したテストで見つかった

## 3. 完了条件

- リポジトリの場所が Windows の短い名前（8.3 形式）で渡されても、`trace touched` が根拠の変更を警告する。
- GitHub の Windows の検査（`Onboarding` の `windows-git-bash`）で `npm run test:unit` が通る。
- `CHANGELOG.md` の 0.21.0 の節に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
