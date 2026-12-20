---
specdojo:
  id: prj-0001:pjr-a8vh-quick-start-add-exec-later
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: low
  owner: PM
  registered_at: "2026-12-20T07:10:28Z"
  due_on: "2026-12-24"
  derived_from:
    - prj-0002:PJR-KF5F
---

# PJR-A8VH Quick Start の会話の手順に、AI の実行設定を後から足すコマンドを書く

## 1. 概要

対話式 init と config init の後は agent の名簿と exec-defaults が無く exec が止まる。Quick Start は『その後の会話で必要に応じて設定します』とだけ書き、足し方（init --exec --provider `<name>` --project `<id>`）を示していない。

## 2. 入力

- 確かめたこと（prj-0002、0.19.0、2026-12-19、使い捨てのリポジトリ）: 対話式 init（provider と nickname の 2 問）→ config init --project prj-0001 --name … の後は .specdojo/agent-members.yaml と exec-defaults.yaml が無く、exec run --executor-by claude-executor --dry-run が『--executor-by agent nickname not found in agent-members.yaml』で止まる。config scaffold --provider claude を流しても名簿はできない（config scaffold には --exec が無い）。npx specdojo init --exec --provider claude --project prj-0001 を流すと、既にある project と登録簿を残して名簿と exec-defaults が足され、dry-run が sonnet-executor・sonnet-reporter で通る。
- 今の文書: quick-start-guide の会話の手順は『agent への委譲や開発環境は、その後の会話で必要に応じて設定します』。配布の skill specdojo-onboarding には config scaffold --provider と init --exec --provider --project の両方が挙がっている。
- LP（specdojo.org）は prj-0002:PJR-KF5F で、Do の前にオーケストレーターが init --exec --provider claude --project prj-0001 を提案する場面を載せた（PR #7）。文書と LP を揃えたい。担当と期限は prj-0001 の側で決める。
- 仕分け（2026-12-20、specdojo-orchestrator）: 優先度の案は low（今は low）。理由: prj-0002 からの todo。Quick Start の会話の手順に、AI の実行設定を後から足すコマンドを書く。受け付ける。担当 PM・期限 2026-12-24（indie）。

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
