---
specdojo:
  id: prj-0001:pjr-k02q-split-large-src-files
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-09T12:03:15Z"
  derived_from:
    - PJR-4FZY
---

# PJR-K02Q 1,000 行を超える src のファイルを分ける

## 1. 概要

NAM-10。1,000 行を超える src のファイル 9 件を、責務ごとに分ける

## 2. 入力

- 4FZY の対応結果「NAM-10 の分ける候補」に 9 件の一覧がある
- PJR-4FZY の完了条件 2（量が多い指摘は別の todo に分けてよい）に従い、4FZY の executor が分ける候補とした。詳しい案は 4FZY の対応結果にある

## 3. 完了条件

- 今回は、NAM-10 の 9 件のうち `src/shared/specdojo-config.ts`（1,279 行）・`src/exec/reporter.ts`（1,154 行）・`src/dashboard/dashboard.ts`（1,132 行）の 3 件を分ける。残りの 6 件は、この個票の対応結果に次に分ける候補として残す。
- 分けた後の各ファイルが、ESLint の `max-lines`（空行・コメントを除く 1,000 行）に当たらない。分け方は責務ごとにし、分けた先のファイル名と責務を対応結果に表で書く。
- 動きを変えない。公開している関数・型の名前と import の入口（既存の import のパスからの再 export を含む）を保ち、呼び出し側の変更は import の付け替えだけにする。テストの期待値は変えない。
- 分けたファイルが `eslint.config.js` の `srcFeatureDirectories` などの決まりに合う。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）が通る。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
