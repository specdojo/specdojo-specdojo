---
specdojo:
  id: prj-0001:pjr-36qg-competitive-landscape-and-release
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: note
  item_status: open
  priority: high
  owner: ARC
  registered_at: "2026-09-06T13:53:16Z"
---

# PJR-36QG 競合状況

## 1. 概要

競合の道具の調査の入口である。調査の本文は、2026-12-31 に公開のリポジトリ `specdojo-research` へ移した。新しい調査もそちらに書き、この note には要点と参照先だけを足す。終端させない。

公開作業は [[prj-0001:pjr-7vkr-npm-release]] と [[prj-0001:pjr-0143-vs-code-marketplace]] で扱う。

いまの評価（2026-12-24 と 2026-12-28 の調査）:

- 残る強みは 4 つで、どれも「文書を長く正しく保つ」ための仕組みである。規範・作り方・完成例・ひな形を分けた型、書き終えた文書を採点し直して古さを見つけること、判断・質問・リスク・引き継ぎまで同じ登録簿に残すこと、日英の型を対で保つこと。
- 弱みは、利用の実績、チームでの分担、外部の tracker との接続、覚えることの多さである。
- 人の承認、専門の agent、Git 管理、worktree の並行、要件の追跡、多言語を「独自」と書かない。
- 「独自」「確認できず」という評価は、各文書の比較の対象と調べた日の範囲に限る。

移す前の全文: <https://github.com/specdojo/specdojo-specdojo/blob/a2f102164/docs/ja/projects/prj-0001/controls/project-register/pjr-36qg-competitive-landscape-and-release.md>

## 2. 競合の状況

Spec Kit・Kiro・OpenSpec・beads・Gas Town / Gas City の概要（旧 2 章）: <https://github.com/specdojo/specdojo-research/blob/main/docs/ja/competitors/tool-profiles.md>

## 3. SpecDojo との比較

ほかの記録が挙げている節の番号は、次の文書に当たる。

| 移す前の節 | 内容                                                   | 文書                                                                                                         |
| ---------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| 3.1〜3.10  | 考え方・登録簿・使い始めやすさの比較                   | <https://github.com/specdojo/specdojo-research/blob/main/docs/ja/competitors/comparison-2026-09.md>          |
| 3.11〜3.13 | 仕様駆動のツールとの、機能・設計文書・ほかの領域の比較 | <https://github.com/specdojo/specdojo-research/blob/main/docs/ja/competitors/spec-driven-tools-2026-10.md>   |
| 3.14       | BMAD・AI-DLC との比較                                  | <https://github.com/specdojo/specdojo-research/blob/main/docs/ja/competitors/bmad-and-aidlc-2026-10.md>      |
| 3.15       | 長期タスクの実行力の比較                               | <https://github.com/specdojo/specdojo-research/blob/main/docs/ja/competitors/long-running-tasks-2026-11.md>  |
| 3.16       | 外部の分析との突き合わせ                               | <https://github.com/specdojo/specdojo-research/blob/main/docs/ja/competitors/external-analysis-2026-11.md>   |
| 3.17・3.24 | 理解の負債という課題の一般性と、競合の扱い             | <https://github.com/specdojo/specdojo-research/blob/main/docs/ja/competitors/comprehension-debt-2026-11.md>  |
| 3.18〜3.23 | 0.20.0 と競合の最新版の比較                            | <https://github.com/specdojo/specdojo-research/blob/main/docs/ja/competitors/latest-versions-2026-12.md>     |
| 3.25〜3.29 | 実行管理の層を持つ競合との比較                         | <https://github.com/specdojo/specdojo-research/blob/main/docs/ja/competitors/orchestration-layer-2026-12.md> |

## 4. 関連ドキュメント

- [[prj-0001:pjr-0143-vs-code-marketplace]]: Marketplace 公開の手順と発行者 ID の決定。
- [[prj-0001:pjr-gx9d-vscode-extension-consolidation]]: VS Code 拡張の集約方針。
- [[prj-0001:pjr-2w38-sample-quality-observation]]: kata の品質観測。
