---
specdojo:
  id: prj-0001:pjr-30pq-attach-version-reload
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-18T22:48:49Z"
  due_on: "2026-12-24"
  block_reason: "executor reported incomplete: 監視とPTY処理を調査し個票を更新したが、要求機能の実装とテストは未着手。"
---

# PJR-30PQ orchestrator attach が、specdojo の版の変化を見つけて監視を起動し直し、オーケストレーターに知らせる

## 1. 概要

常時起動の attach が、specdojo の更新や開発版の作り直しの後も古い版の監視のまま動き続けないよう、版の変化を見つけて監視の子プロセスを新しい版で起動し直し、待ち受けのときに 1 行で知らせる。agent の起動し直しはオプションのときだけ。

## 2. 入力

- 2026-12-19 indie: オーケストレーターは prj-0001・prj-0002 とも常時起動で運用する。常時起動のままでも specdojo を最新化したい。
- 版の計画（indie、2026-12-19）: 0.19.0 に含める。期限は 12/24。

## 3. 完了条件

- `orchestrator attach` が、動いている間に specdojo の版が変わったこと（attach が起動した時と、いま `specdojo` として解決されるパッケージの `package.json` の版、または開発版の `dist` の作り直し）を見つける。確かめは監視の間隔に合わせ、重い処理を中継のプロセスで行わない。
- 版の変化を見つけたら、通知の監視の子プロセスを止めて新しい版で起動し直す。中継と会話は止めない。カーソル（`register changes` の読んだ位置）を失わない。
- 版の変化を、待ち受けのときに 1 行の通知（`[specdojo]` で始まる、今の通知と同じ形）でオーケストレーターに知らせる。文面には前と後の版と、本文（agent の指示）は会話を始め直すまで古いままであることを含める。同じ変化を何度も知らせない。
- オプション（例: `--restart-on-update`。名前は決めて記録する）を付けたときだけ、待ち受けの間に agent を `--continue` 付きで起動し直す。既定では起動し直さない。作業の途中（待ち受けでないとき）には起動し直さない。
- 単体テストを足す（版の変化の検出、監視の起動し直しでカーソルが残ること、通知が 1 回だけのこと、オプションの有無）。`orchestrator attach` のコマンドリファレンスと coordinator-orchestrator-guide の通知の章を直す。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。保護された設定は変えない。型検査・テスト・lint は親の検証で通す。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
