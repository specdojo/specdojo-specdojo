---
specdojo:
  id: prj-0001:pjr-qsyp-attach-resize-release-prep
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
  registered_at: "2026-12-15T10:27:24Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-DAD0
---

# PJR-QSYP orchestrator attach で端末の大きさの変更を Windows でも受け、リリースの準備をする

## 1. 概要

attach が標準出力の resize でも大きさの変更を受けるようにし、消してから通知までの 34 秒の原因を確かめ、attach を experimental にして CHANGELOG に足す

## 2. 入力

- 2026-12-15、indie の依頼。Windows では SIGWINCH が限られた場面でしか届かず、TUI の表示の幅が追従しないおそれがある（オーケストレーターの調べ）
- indie の考え: それなりに安定していれば新しい版をリリースし、試しながら使う

## 3. 完了条件

- `orchestrator attach`（cli の `src/orchestrator/attach.ts`）が、端末の大きさの変更を `SIGWINCH` に加えて標準出力の `resize` の知らせでも受け、PTY の大きさと待ち受けの見分けの行数を更新している。Windows では `SIGWINCH` が限られた場面でしか届かないため。同じ変更で 2 回更新しても害が無い（同じ大きさなら何もしないか、冪等である）。
- 打ちかけの文字を消してから通知が入るまでに 34 秒かかった件（PJR-DAD0 の対応結果）について、まとめる時間・入力と出力の静けさの待ち・監視の間隔のどれが効いたかを、コードと既存のテストで読み解き、対応結果に書いている。設計（PJR-9SCM の章）の意図より長いことが分かれば直し、テストを足す。意図どおりなら理由を書く。
- リリースの準備として、`orchestrator attach` を `src/shared/command-stability.ts` で experimental にしている（`register changes` と同じ）。`CHANGELOG.md` の Unreleased に、`orchestrator attach`・`register changes`・`doctor` の `node-pty` の確かめ・`node-pty` 1.2.0-beta.19（optionalDependencies）を、利用者向けの言葉で足している。
- 大きさの変更の受け方と、上の直しにテストがある（`tests/src/orchestrator/attach.test.ts`）。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
