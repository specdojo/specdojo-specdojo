---
specdojo:
  id: prj-0001:pjr-wr0y-trace-touched-windows-short-path
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-25T12:35:36Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-25T13:41:33Z"
  conclusion: リポジトリの場所を長い名前に直して比べ、Windows の短い名前のパスでも trace touched が警告するようにした（cli aa8d77f）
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

| No  | 作業                                         | 担当         | 状態 | メモ |
| --- | -------------------------------------------- | ------------ | ---- | ---- |
| 1   | 場所の比べ方を直し、Windows の検査で確かめる | orchestrator | done | -    |

## 5. 対応結果

- `cli` の `src/trace/touched.ts` の `realRoot` を `realpathSync.native` にし、短い名前を長い名前へ直してから比べるようにした（`9d077cb`、develop の `aa8d77f` に取り込み済み）。
- 手元の全件のテストは commit の検査で通った。GitHub の Windows の検査（run 51792330910 の `windows-git-bash`）で、落ちていた 7 件を含む単体テストが通った。
- 残課題: ほかの場所にも `realpathSync` での比較があるが、短い名前と長い名前が混ざるかは調べていない。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-nghm-release-0-21-0]]
