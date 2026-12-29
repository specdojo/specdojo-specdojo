---
specdojo:
  id: prj-0001:pjr-4c0z-ci-minimum-node-2217
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-29T15:49:32Z"
  block_reason: "agent exited with non-zero code: agent-config-write: protected configuration changes detected; paths=cli:.github/workflows/ci.yml; agent must record the required change in the result handoff for human…"
---

# PJR-4C0Z 対応する最小の Node.js（22.17）で、導入と基本の操作を CI で確かめる

## 1. 概要

`package.json` は Node.js 22.17 以上を求めるが、CI は 22 系の最新と 24 だけで動いている。最小の版でも動くことを毎回確かめる。

## 2. 入力

- 入れる版は 0.23.1。ChatGPT による v0.23.0 のレビューの指摘を確かめて見つけた（2026-12-30）。
- Windows の単体テストと導入、macOS の導入は、Onboarding の workflow で既に確かめている。

## 3. 完了条件

- CI に、Node.js 22.17 系を指定して、パッケージの導入・`init`・`register add` を確かめる段がある。OS は Linux だけでよい
- 今ある段の OS と Node.js の版を減らしていない
- 開発用の依存が 22.17 で導入できないときは、組み立てたパッケージを 22.17 で導入する形にし、その理由を対応結果に書く
- 手元で 22.17 を用意できるときは同じ手順を流し、できないときは試していないことを対応結果に書く
- 22.17 で動かない所が見つかったら、直すか、最小の版を上げるかの案を対応結果と報告の `handoff` に書く。`package.json` の `engines` は変えない
- 変更履歴は書かず、個票の対応結果の「CHANGELOG に書く事項」に区分と文案を書く
- 型検査・lint・単体テストは親の検証で確かめる

## 4. 作業内容

| No  | 作業                            | 担当 | 状態 | メモ                                                        |
| --- | ------------------------------- | ---- | ---- | ----------------------------------------------------------- |
| 1   | 段を足して確かめる              | DEV  | done | cli の `feature/ci-minimum-node` にある。取り込みは承認待ち |
| 2   | GitHub で段が通ることを確かめる | PM   | open | 取り込みと送信の承認が要る                                  |

## 5. 対応結果

### 5.1. 実施内容

- `cli:.github/workflows/ci.yml` に、Linux の `minimum-node` の段を足した。Node.js 24 で組み立てたパッケージを 22.17.0 に導入し、`init` と `register add` までを確かめる。今ある段の OS と版は減らしていない。
- 組み立てを 24 で行うのは、開発用の依存の `ini@7.0.0` が 22.17 より新しい Node.js を求めるためである。`package.json` の `engines` は変えていない。
- executor は CI の設定を変えられないため、run は統合の前で止まった。オーケストレーターが差分を読み、cli の `feature/ci-minimum-node` に置いた。indie の承認の後に `hotfix/0.23.1` へ取り込む。

### 5.2. 確かめたこと

- 2026-12-30 に、手元の Node.js 22.17.0（arm64 の Linux）へ公開済みの `specdojo` 0.23.0 を `--engine-strict` で導入し、`init` と `register add` が通ることを確かめた。22.17 で動かない所は見つかっていない。
- GitHub での実行は、送信の後に確かめる。

### 5.3. CHANGELOG に書く事項

- 区分: 変更（0.23.1）。文案: 対応する最小の Node.js 22.17.0 で、パッケージの導入・`init`・`register add` を Linux の CI で確かめるようにした。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
