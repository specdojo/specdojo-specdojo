---
specdojo:
  id: prj-0001:pjr-28dr-bump-specdojo-0225
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: PM
  registered_at: "2026-12-29T07:05:25Z"
  due_on: "2026-12-30"
---

# PJR-28DR このリポジトリの specdojo を 0.23.0 に上げる

## 1. 概要

specdojo-specdojo の依存の下限を 0.22.2 から 0.23.0 に上げ、配布の写しとの差を確かめる。保護された設定を含むため、オーケストレーターが行い、indie の承認を得て取り込む。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- `package.json` と lockfile の `specdojo` が 0.23.0 で、`npx specdojo --version` が 0.23.0 を返す
- 配布の写しを新しくし、手直しした写しの扱いを 1 つずつ決めてある
- 移行のお知らせを起票し、`catalog validate` にエラーが無い
- 保護された設定の差分は、indie の承認を得て取り込んである

## 4. 作業内容

| No  | 作業                                                    | 担当 | 状態 | メモ                                  |
| --- | ------------------------------------------------------- | ---- | ---- | ------------------------------------- |
| 1   | 版上げ・配布の写し・設定の差分を feature ブランチで作る | PM   | done | `feature/prj-0001/bump-specdojo-0230` |
| 2   | 差分を確かめて承認する                                  | PO   | open | 保護された設定を含む                  |
| 3   | 取り込み、動きを確かめる                                | PM   | open | -                                     |

## 5. 対応結果

### 5.1. 用意した差分（2026-12-30、取り込みはまだ）

`feature/prj-0001/bump-specdojo-0230` に次を入れた。保護された設定を含むため、indie の承認の後に取り込む。

- 依存: `specdojo` を 0.23.0、`@specdojo/docs-lint` を 0.10.1 に上げた。
- 手直ししていない配布の写し 8 件: 新しい版に置き換えた。
- 手直ししてある 3 件:
  - `.specdojo/claude/settings.edit.json`: 新しい版に合わせ、`git mv` の許可を外し、`.git/` と `.lefthook/` への編集の拒否を足した。`npm --prefix` の許可は、cli の検査を流すために残した。
  - `opencode.json`: 配布の側に変更が無いため、変えていない。
  - `.devcontainer/devcontainer.json`: 時間帯は自前の Dockerfile で設定済みのため、変えていない。
- `.opencode/agents/` の独自の 2 件: 配布と同じく `sed -n` の許可を外した。
- job の YAML 3 件: PJR-B3QG の案のとおり、採点の選択を `grade list`・`grade run` の選び方に置き換え、廃止予定の別名を nickname に直した。

### 5.2. 確かめたこと

- `job validate` は 10 件とも誤りなし。採点の 2 件の選択は、未採点・3 件までの条件で実際に流し、対象が出た。
- `catalog validate` にエラーは無い。
- `doctor` の必須の項目は満たしている。

### 5.3. 残り

- 取り込んだ後に、移行のお知らせ 1 件（YAML の `based_on` の検査）を起票して確かめる。
- 残すと決めた手直し 3 件の理由を、`specdojo update` で記録し直す。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
