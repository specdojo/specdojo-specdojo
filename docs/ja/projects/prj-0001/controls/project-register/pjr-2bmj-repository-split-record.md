---
specdojo:
  id: prj-0001:pjr-2bmj-repository-split-record
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: note
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-21T10:22:15Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T12:29:28Z"
  conclusion: 2026-12-06〜12-08 のリポジトリの分割の経緯・下書き・監査・移した後の不具合 15 件・次の移行への助言をまとめた。移した後に起票した 266 件を見直して件数を確かめ、残る作業は無い
  derived_from:
    - PJR-S3PZ
---

# PJR-2BMJ specdojo を specdojo-specdojo・specdojo-cli・specdojo-vscode に分けた移行の記録

## 1. メモ

2026-12-06〜12-08 に `specdojo/specdojo` を、プロジェクト（`specdojo-specdojo`）・CLI（`specdojo-cli`）・VS Code の拡張（`specdojo-vscode`）の 3 つのリポジトリへ分けた移行の記録である。全文は、2026-12-31 に公開のリポジトリ `specdojo-research` へ移した。

- 詳しい記録（この note の全文を移したもの）: <https://github.com/specdojo/specdojo-research/blob/main/docs/ja/history/repository-split-record-2026-12.md>
- 経緯と教訓の分析: <https://github.com/specdojo/specdojo-research/blob/main/docs/ja/history/repository-split-2026-12.md>
- 縮める前の全文: <https://github.com/specdojo/specdojo-specdojo/blob/a2f102164/docs/ja/projects/prj-0001/controls/project-register/pjr-2bmj-repository-split-record.md>

要点:

- 分けた理由は、プロダクトとプロジェクトの文書が同居し、2 つ目の project のブランチに古い写しと設定の食い違いが残ったことである（PJR-DK3Q）。
- 履歴は引き継がず、旧リポジトリを残して新しく 3 つを作った。下書きを 13 回、毎回元から作り直し、別々の 2 つのモデルで監査した。
- 移した後に、分割が原因の不具合が 15 件見つかった。2026-12-20 までにすべて close した。
- 次の移行への助言は、下書きで普段の操作まで流すこと、導入のしかたを本番にそろえること、記録に残すパスとその場で開くパスを分けることなど、8 つある。

## 2. 背景・文脈

規模・時系列・下書き 13 回の経緯・不具合の一覧・根拠の個票は、移した「詳しい記録」の「もとにした事実」の章にある。

本文は [[prj-0001:pjr-dacr-write-repository-split-record|PJR-DACR]] で書いた。移した判断と突き合わせは prj-0005:PJR-JDT1、この note を縮めた作業は PJR-CS2F にある。

## 3. フォローアップ

- 残る作業は無い。公開の事例にするときは、別の項目を起票し、内部の項目 ID を外して読み手向けに短くまとめ直す。
- 分割が原因の不具合がさらに見つかったら、この note を開き直して「移した後に見つかった不具合と直し」の表へ足す。

## 4. 関連ドキュメント

- [[prj-0001:pjr-s3pz-move-to-split-repos|PJR-S3PZ]]（移す作業。作業表・戻し方・移した結果）
- [[prj-0001:pjr-4kje-draft-audit-results|PJR-4KJE]]（移す前の下書きの監査の結果）
- [[prj-0001:pjr-4fzy-post-split-audit-cleanup|PJR-4FZY]]（移した後に直したもの）
