---
specdojo:
  id: prj-0001:pjr-32sg-upgrade-specdojo-0-22-1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-28T02:02:04Z"
  due_on: null
  completed_at: "2026-12-28T10:02:25Z"
  conclusion: このリポジトリの specdojo を 0.22.2 へ上げ、承認済みの agent の許可の設定を取り込んだ。
  derived_from:
    - PJR-5TC5
  commit_type: chore
  commit_scope: deps
---

# PJR-32SG このリポジトリの specdojo を 0.22.2 へ上げ、許可の設定を取り込む

## 1. 概要

公開した 0.22.2 をこのリポジトリの作業で使い、agent の許可の設定から素の git diff・log・show・grep を外す。

## 2. 入力

- 0.22.2 は 2026-12-28 15:35 に公開した。0.22.1 は飛ばす
- 依存のファイルと許可の設定は保護された設定。利用者が 2026-12-28 に、run が終わったところで両方を取り込むことを承認した
- 写しのリポジトリで、0.22.0 からの版上げ・配布ファイルの差分（変わるのは onboarding の skill の 1 件）・移行の作業が無いことを確かめてある

## 3. 完了条件

- このリポジトリの `specdojo` の依存が 0.22.2 で、`npx specdojo --version` が 0.22.2 を示す
- `specdojo update` が示す配布ファイルの差分を確かめ、取り込むものと取り込まないものを対応結果に書いてある
- `exec validate` と `register build` が、更新の前と同じ結果になる
- 動いている run が無いときに行い、commit してある
- agent の許可の設定の変更（`feature/prj-0001/perm-settings-0222`）を、続けて取り込んである

## 4. 作業内容

| No  | 作業                                             | 担当 | 状態 | メモ                       |
| --- | ------------------------------------------------ | ---- | ---- | -------------------------- |
| 1   | 写しのリポジトリで、版上げと配布の差分を確かめる | DEV  | done | オーケストレーターが行った |
| 2   | run の無いときに版を上げ、許可の設定を取り込む   | DEV  | done | 利用者の承認を得て行った   |
| 3   | 前後で検査の結果を比べる                         | DEV  | done | オーケストレーターが行った |

## 5. 対応結果

2026-12-28 16:46 に、run が 1 つも無いことを確かめてから行った（merge は `cb691f4b9`）。

- 版: 0.22.0 から 0.22.2 へ上げた。0.22.1 は飛ばした。移行の作業は無い。
- 取り込んだ配布ファイル: `.agents/skills/specdojo-onboarding/SKILL.md` の 1 件。
- 取り込まなかった配布ファイル: `.specdojo/claude/settings.edit.json`（製品の検査に使う `npm --prefix` の 2 行を残す）と `.devcontainer/devcontainer.json`（この環境に独自の構成）。どちらも、残すと決めてある違いである。`doctor` は、雛形の版が変わったため見直しを促す注意を出す。
- 許可の設定: agent が素の `git diff`・`git log`・`git show`・`git grep` を使わず、`specdojo git` で読む形にした。
- 確かめたこと: `npx specdojo --version` は 0.22.2。`exec validate` は前後とも成功し、違いは、その間に終わった run の警告 2 件が消えたことだけ。`register build` も成功した。`specdojo git -- -C <製品のリポジトリ> log` で、製品の履歴を読めた。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
