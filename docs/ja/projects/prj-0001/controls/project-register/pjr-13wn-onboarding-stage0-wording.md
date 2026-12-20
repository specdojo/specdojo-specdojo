---
specdojo:
  id: prj-0001:pjr-13wn-onboarding-stage0-wording
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T02:28:46Z"
  due_on: "2026-12-24"
---

# PJR-13WN onboarding の段階 0 の返しを、初めての利用者に分かる言い方にする

## 1. 概要

quick-start-guide の対話例と onboarding の skill で、導入直後の返しが「orchestrator brief は段階 0（未設定）です。project の ID と名前を教えてください。」となっていて、初めての利用者に伝わらない。何が済んでいないか、ID の形とお勧め、名前の付け方、変えられるかを伝えて聞く形にする。

## 2. 入力

- indie の指摘（2026-12-20）と文案: このプロジェクトはプロジェクト初期設定が完了していません。先ずはプロジェクト ID とその名前を教えてください。プロジェクト ID は `prj-<4 桁の数字>` の形式で、お勧めは prj-0001 ですが如何ですか？また、プロジェクト名は日本語でわかりやすい名称で設定下さい。プロジェクト ID は今後変更不可ですが、プロジェクト名はいつでも変更できます。
- 確かめた事実: init は project の ID に ^prj-[0-9]{4,}$ だけを受け付ける。ID を変えるコマンドは無い（project move も ID を保つ）。名前を変えるコマンドは無く、設定の name を書き換える。brief の出力は英語の機械向け（stage: 0 unconfigured）。段階 0 の言い方は skill（段階 0: project を作る）とガイドの対話例から来ている。

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
