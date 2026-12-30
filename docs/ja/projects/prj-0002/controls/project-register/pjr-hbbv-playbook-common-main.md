---
specdojo:
  id: prj-0002:pjr-hbbv-playbook-common-main
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: easy
  owner: PM
  registered_at: "2026-12-30T06:37:28Z"
  derived_from:
    - PJR-P0ZF
  commit_type: docs
---

# PJR-HBBV 運用メモを共通の main と 0.23.0 の構成に合わせる

## 1. 概要

PJR-P0ZF で、prj-0002 の develop は共通の `main` を取り込み、specdojo を 0.23.0 に上げた。運用メモには、共有の設定を prj-0001 の develop から受け取る前提と、0.20.0 までの送る範囲の確かめ方が残っている。今の構成に合わせて書き換える。

## 2. 入力

- 対象は docs/ja/projects/prj-0002/030-project-management/pm-orchestrator-playbook.md
- 2026-12-30 に prj-0002 の develop へ main を取り込み済み（PJR-P0ZF）。共有の設定の決まりは AGENTS.md の Project Policy にある
- PJR-P0ZF の完了条件にある、小さな項目での exec run の試しを兼ねる

## 3. 完了条件

- 運用メモの「prj-0001 との分担」に、specdojo-specdojo の共有の設定は `main` に置き、`main` から切ったブランチで直して、`main` から prj-0002 の develop へ取り込んで受け取ることが書かれている。「prj-0001 の develop を prj-0002 の develop へ取り込んで受け取る」という記述が残っていない。
- `.specdojo/specdojo.config.json` が衝突したときの記述が、`main` を取り込むときの記述になっていて、prj-0002 の側を残すことが分かる。
- prj-0002 の develop を `main` へ取り込まないことが書かれている。
- 「リリースの手順」の手順 1 の送る範囲の確認が、`npx specdojo push-range --project prj-0002 --repo specdojo-lp` になっている。push のたびに承認を得る決まりは変わっていない。
- 上の書き換えの由来（PJR-P0ZF、2026-12-30）が、メモのほかの記述と同じ形で書かれている。
- 上に挙げた箇所のほかの決まりは変わっていない。変えたファイルは、運用メモと個票の対応結果だけである。
- 文書の検査（markdownlint・Frontmatter・整形）は、親の検証とオーケストレーターの確かめで通す。executor が自分で流せなくても未完了としない。

## 4. 作業内容

| No  | 作業                                   | 担当                  | 状態 | メモ |
| --- | -------------------------------------- | --------------------- | ---- | ---- |
| 1   | 運用メモの該当する箇所を書き換える     | executor              | open | -    |
| 2   | 差分を完了条件と照らして確かめ、閉じる | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
