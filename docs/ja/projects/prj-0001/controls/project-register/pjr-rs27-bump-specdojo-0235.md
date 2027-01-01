---
specdojo:
  id: prj-0001:pjr-rs27-bump-specdojo-0235
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: PM
  registered_at: "2027-01-01T09:55:52Z"
  completed_at: "2027-01-01T11:35:36Z"
  conclusion: specdojo 0.23.5 と docs-site 0.13.4 に上げ、手元の main と 3 つの develop へ取り込んだ。--settings は足さない
  derived_from:
    - PJR-JTBS
---

# PJR-RS27 specdojo を 0.23.5 に上げ、オーケストレーターの起動に権限の設定を渡す

## 1. 概要

公開した 0.23.5 と docs-site 0.13.4 を使うようにし、doctor が知らせる orch:opus・orch:opus:attach の --settings の不足を直す

## 2. 入力

- 共通の設定は main から切ったブランチで直し、indie の承認を得てから main と各 project の develop へ取り込む
- このリポジトリの .devcontainer/install-d2.sh は、以前から独自に置いている同じ名前の別のファイル。同じ版（0.9.0）を入れるので、配布版で上書きしない

## 3. 完了条件

- `npx specdojo --version` が 0.23.5 を返し、`@specdojo/docs-site` が 0.13.4 になっている。
- `orch:opus`・`orch:opus:attach` に `--settings` を足すかを indie が決め、決めたとおりになっている。足さない場合は、`doctor` の警告が残る理由を対応結果に書いてある。
- このリポジトリの `.devcontainer/install-d2.sh` は、配布版で上書きしていない。
- `main` から切ったブランチで直し、差分を indie が承認し、`main` に入っている。`project/prj-0001/develop`・`prj-0004`・`prj-0005` に取り込んである。
- 取り込みの後に、起票の `--dry-run` と `register build` が通る。

## 4. 作業内容

| No  | 作業                                              | 担当 | 状態 | メモ                              |
| --- | ------------------------------------------------- | ---- | ---- | --------------------------------- |
| 1   | `main` から切ったブランチで版を上げ、差分を見せる | PM   | done | `ba61dcf05`                       |
| 2   | `--settings` を足すかを決める                     | PO   | done | 足さない（indie、2027-01-01）     |
| 3   | `main` と各 project の `develop` へ取り込む       | PM   | done | 手元の `main` と 3 つの `develop` |
| 4   | 取り込みの後の動きを確かめる                      | PM   | done | -                                 |

## 5. 対応結果

実施内容:

- `main` から切ったブランチで `specdojo` を 0.23.5、`@specdojo/docs-site` を 0.13.4 に上げ（`ba61dcf05`）、手元の `main` と prj-0001・prj-0004・prj-0005 の `develop` へ取り込んだ。GitHub への送信は別に承認を得る。
- `--settings` は足さない（indie の決定、2027-01-01）。足すと `gh run rerun` と `gh api` が禁止になり、macOS のジョブの流し直しとタグの確認が止まるため。`doctor` の警告は承知のうえで残す。
- `.devcontainer/install-d2.sh` は、同じ版の D2 を入れる独自のものなので、配布版で上書きしていない。

確認結果:

- 3 つの作業場所で `npx specdojo --version` が 0.23.5 を返した。prj-0001 で起票の `--dry-run` と `register build` が通った。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
