---
specdojo:
  id: prj-0001:pjr-5ztx-environment-guide-real-machine-check
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: PO
  registered_at: "2026-12-26T07:11:54Z"
  derived_from:
    - PJR-N6Q2
  commit_type: docs
  commit_scope: guide
---

# PJR-5ZTX 環境の準備ガイドを、macOS・WSL・Windows の実機で通す

## 1. 概要

ガイドの macOS・WSL・Windows の手順を実機で確かめ、つまずく所を直して draft を外せる状態にする

## 2. 入力

- indie が 2026-12-26 の会話で起票を承認した
- 0.21.0 のレビュー（PJR-N6Q2）の起票の候補 No.7。実機が要るため agent だけではできない
- 期限と、WSL・Windows の実機の有無は未定

## 3. 完了条件

- 環境の準備ガイドの macOS・WSL・Windows の章を、それぞれの実機で上から順に行い、`doctor` と最初の起票まで進めるかを確かめてある。
- 環境ごとに、OS の版・確かめた日・つまずいた所が対応結果に書いてある。実機が無い環境は、確かめていないと書いてある。
- つまずいた所をガイド（日英）で直してあるか、直す項目を起票してある。
- ガイドの本文の「実機で確かめていない」という断りが、結果に合っている。
- draft を外せるかどうかの判断が書いてある。

## 4. 作業内容

| No  | 作業                        | 担当 | 状態 | メモ                     |
| --- | --------------------------- | ---- | ---- | ------------------------ |
| 1   | macOS で手順を通す          | PO   | open | -                        |
| 2   | WSL と Windows で手順を通す | PO   | open | 実機の有無を先に確かめる |
| 3   | 結果をガイドに反映する      | DEV  | open | -                        |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
