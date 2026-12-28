---
specdojo:
  id: prj-0001:pjr-0yv8-git-config-guard-minor-gaps-0230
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
  registered_at: "2026-12-28T21:07:14Z"
  due_on: "2027-01-05"
  block_reason: "executor validation failed or not run: npm run validate:history-links"
  derived_from:
    - PJR-NCNG
---

# PJR-0YV8 0.22.4 の再確認で出た、守りと再開の案内の細かい抜け 4 件を直す

## 1. 概要

Windows のホームの決め方、統合先で消した知らない欄、in-place の再開の案内、記録を人が commit した後の再開を直す

## 2. 入力

- 0.23.0 に入れる。指摘の場所と筋道は PJR-NCNG の対応結果の A〜D
- A: `HOME` の無い Windows で、Git for Windows は `HOMEDRIVE` と `HOMEPATH` の指すフォルダを先に使うが、`globalConfigFiles` は `USERPROFILE` だけを見る
- B: 統合先で消した知らない欄が、個票の競合した統合で、古い値のまま残る
- C: in-place の登録簿の run でも、続け方に `--worktree --resume` を出す
- D: `sync` が無効な worktree の run が設定の変化で止まり、人が記録を commit した後に `--resume` で続くかが、確かめられていない

## 3. 完了条件

- A: Git for Windows の決め方の根拠（公式の文書かソース）を示し、同じ順で決める。環境変数を差し替えたテストがある
- B: 統合先が最後に消した欄は、個票からも消える。作業側が後で変えた場合は残す。テストがある
- C: run の形に合う続け方を出す。テストがある
- D: 使い捨てのリポジトリで再開まで通し、通らなければ直すか案内を直す。テストがある
- ガイド（日英、翻訳元のハッシュを含む）が実際の動きと合う
- 対応結果に「CHANGELOG に書く事項」がある。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ |
| --- | ------------------------------ | ---- | ---- | ---- |
| 1   | 4 件を直し、テストと説明を足す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
