---
specdojo:
  id: prj-0001:pjr-vfgp-expire-local-run-logs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-30T01:09:54Z"
  derived_from:
    - PJR-KFGX
  depends_on:
    - PJR-WTPW
---

# PJR-VFGP 項目が閉じて指定した日数がたった実行のログと計測を、手元から消す

## 1. 概要

手元にたまるログを自動で片付ける。既定の日数は 7 日とし、設定で変えられるようにする

## 2. 入力

- 決定は PJR-KD66、残す条件は PJR-A623 の「案 A」にある

## 3. 完了条件

- 項目が閉じて（schedule のタスクは complete から、job は終わってから）指定した日数がたった run のログと計測だけが消える。`job-run.json` は消えない
- Git が追跡しているファイル、閉じていない項目、止まっている run、作業ツリーが残っている run の分は消えない
- 日数は設定で変えられ、消さない設定もできる。消した件数が分かる
- 上を自動テストで確かめ、日本語と英語のガイドに書いてある。全体の検査は、親の検証で確かめる

## 4. 作業内容

| No  | 作業                     | 担当 | 状態 | メモ |
| --- | ------------------------ | ---- | ---- | ---- |
| 1   | 消す処理と設定を足す     | DEV  | open | -    |
| 2   | 自動テストとガイドを足す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
