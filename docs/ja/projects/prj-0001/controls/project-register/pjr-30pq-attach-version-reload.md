---
specdojo:
  id: prj-0001:pjr-30pq-attach-version-reload
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-18T22:48:49Z"
  due_on: "2026-12-24"
---

# PJR-30PQ orchestrator attach が、specdojo の版の変化を見つけて監視を起動し直し、オーケストレーターに知らせる

## 1. 概要

常時起動の attach が、specdojo の更新や開発版の作り直しの後も古い版の監視のまま動き続けないよう、版の変化を見つけて監視の子プロセスを新しい版で起動し直し、待ち受けのときに 1 行で知らせる。agent の起動し直しはオプションのときだけ。

## 2. 入力

- 2026-12-19 indie: オーケストレーターは prj-0001・prj-0002 とも常時起動で運用する。常時起動のままでも specdojo を最新化したい。
- 版の計画（indie、2026-12-19）: 0.19.0 に含める。期限は 12/24。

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
