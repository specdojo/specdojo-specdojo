---
specdojo:
  id: prj-0001:pjr-vkb5-patch-release-branch-flow
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T03:42:42Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-27T03:58:40Z"
  conclusion: マイナーは develop、パッチは main から切る hotfix/`<版>` で出す運用を、標準・手順・検査・道具に反映した
---

# PJR-VKB5 パッチのリリース用のブランチの運用を決め、検査と道具を合わせる

## 1. 概要

v1 に向けて、マイナーはまとめて出し、不具合の修正はパッチで出す。develop は次のマイナー用のまま、パッチは main から hotfix/<版> を短く切る運用を、標準・手順・検査に反映する。

## 2. 入力

- 利用者の方針と承認（2026-12-27）: 0.20.0 以降は v1 に向けて、マイナーをまとめて実行し、不具合解消のパッチを出していく。ブランチの運用の反映と GitHub の検査の設定の変更を承認した

## 3. 完了条件

- Git ブランチ運用標準（日英）に、パッチのリリース用の `hotfix/<版>` の切り方・入れてよい変更・`develop` への戻し方・消す時点・常設の 2 本目が要る場合が書いてある。
- cli の `CONTRIBUTING.md` に、パッチを出す手順がコマンドで書いてある。
- GitHub の `ci` と `Onboarding` が、`hotfix/*` への push でも動く。
- リリースの道具 `publish.mjs` が、版と一致する `hotfix/<版>` を指定なしで受け付け、版の違う `hotfix/*` は止める。テストがある。
- 使い捨ての clone で、`main` から切る → 直しと版の更新 → `publish.mjs --dry-run` → `main` への merge → `develop` への取り込み、を通す。公開・push・タグ付けはしない。
- `hotfix/*` の実際の GitHub の検査は、最初のパッチのときに確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 標準・手順・検査の設定・リリースの道具を直す | DEV  | done | -    |
| 2   | 使い捨ての clone で流れを確かめる            | DEV  | done | -    |

## 5. 対応結果

- cli の標準（日英）・CONTRIBUTING.md・workflow 2 件・publish.mjs とテストを直した。使い捨ての clone で main から切る・版の更新・publish.mjs の dry-run・main への merge・develop への取り込みを通し、未公開の変更が混ざらないこと、版の違う hotfix が止まることを確かめた。GitHub の検査が hotfix で動くことは、最初のパッチのときに確かめる

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
