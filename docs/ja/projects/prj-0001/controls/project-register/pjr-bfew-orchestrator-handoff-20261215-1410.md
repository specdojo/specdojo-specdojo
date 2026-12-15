---
specdojo:
  id: prj-0001:pjr-bfew-orchestrator-handoff-20261215-1410
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: handoff
  item_status: done
  priority: medium
  registered_at: "2026-12-15T14:10:03Z"
  due_on: null
  completed_at: "2026-12-15T14:34:59Z"
  conclusion: 新しいセッションのオーケストレーターが受け取り、CBT・nfr の grade の残りから再開する
---

# PJR-BFEW オーケストレーターの引き継ぎ（2026-12-15 14:10 UTC）

## 1. 引き継ぎ元と先

2026-12-15 の Claude Code（Opus 5.5）の対話のオーケストレーターのセッションから、利用者（indie）がリセットした後の新しいセッションのオーケストレーターへ引き継ぐ。

## 2. 有効な承認の範囲

- 利用者が「推奨で」「お願いします」と言った範囲は、起票 → 実行 → 確かめ → close → 手元の `--no-ff` の取り込みまで進めてよい。push・リリース・外部の設定・保護された設定・履歴の書き換え・好みの判断は、その都度聞く。
- prj-0002 の作業はしない。
- agy は SpecDojo の run に使ってよい（PJR-HB6X・PJR-X0TD。運用メモの「agent の使い分けと癖」を 12/15 に直した）。同時に 1 本まで。利用者は claude・codex・agy を混ぜて使うことを望んでいる。

## 3. 進行中

- 流している列（`exec queue`）:
  - `20261214-cbt-terms`（stopped、1/2、止まった段: 1、理由: step 1 failed: exit code 1）
  - `cbt-sched-a`（stopped、2/10、止まった段: 2、理由: step 2 failed: exit code 1）
- review の項目:
  - [[prj-0001:pjr-592z-nfr-kata-rubric-v3|PJR-592Z]] nfr の型を grade（rubric v3）の major の指摘で手直しする
  - [[prj-0001:pjr-5tzs-kata-presets-by-scale|PJR-5TZS]] 規模別の kata の組を用意する
  - [[prj-0001:pjr-6xyd-oss-outreach-plan|PJR-6XYD]] v0.10.0 の後の普及の計画を作る
  - [[prj-0001:pjr-aqje-civic-guide-glossary|PJR-AQJE]] シビックテック入門ガイドに用語の説明とリンクを足す
  - [[prj-0001:pjr-r6xc-overview-guide-refresh-against-philosophy|PJR-R6XC]] 全体概要ガイドの SpecDojo Unit と基本的な流れを今の仕組みに合わせ、philosophy と突き合わせる
  - [[prj-0001:pjr-v681-bes-task-ready-selected-refine-grade|PJR-V681]] 代表の bes-task-ready-selected を、grade の指摘で磨き込む
  - [[prj-0001:pjr-y2x4-sysd-critical-flows-conformance|PJR-Y2X4]] 重要フローの実装・運用への適合を確かめる（sysd-critical-flows の CF-U02〜04）

## 4. 判断待ち

- 開いている question:
  - [[prj-0001:pjr-mxqb-gui-wireframe-design-rules|PJR-MXQB]] GUI のワイヤーフレームとデザインのルールをどの型で定めるか
  - [[prj-0001:pjr-pst5-docs-site-auth-and-delivery|PJR-PST5]] 文書サイトの閲覧の認証と配信（構築環境・配信先・公開範囲）をどうするか

## 5. 注意点

- 0.18.0 を公開した（PJR-B4BP）。統括オーケストレーター・`orchestrator attach`・`register changes`・Contract-Based Testing の型を含む。
- 残っている作業（優先の順）:
  1. CBT・nfr の型の grade の残り（26 文書のうち 15 文書が済み）。同じ run-id で再開する: `npx specdojo grade run --target kata --run-id kata-cbt-k-and-592z-grade --project prj-0001 --in-place --commit --if-busy wait`（選んだ文書は run-id に残っている。足りなければ `tmp/orchestrator/runs/grade-cbt-final.sh` の `--path` を使う）。済んだ結果の needs-work と、PJR-592Z（review のまま）の close の判断もここで行う。
  2. PJR-M6VJ（test-docs の CBT 向けの派生レポートの段 1、hard）。`--executor-by agy-opus-executor --fallback-executor-by opus-executor` で流す予定だった。
  3. PJR-NBS8（grade の並列化、hard）。利用者は claude 3・codex 1・agy 2 で並べたい（agy は上限 1 に注意）。
  4. PJR-DAD0 の残り（codex・opencode での attach、tmux、Mac・Windows の実際の端末でのキー操作と大きさの変更）。claude では確かめ済み。
- `cbt-test-code` の rulebook が 6,485 字で 5,000 字を超えている（PJR-6RTB の対応結果）。grade の結果を見て分けるかを決める。
- 作業用の worktree が残っている: `worktrees/cli-release-0.18.0`（`feature/prj-0001/release-v0.18.0`、取り込み済み）、`worktrees/prj-playbook-agy`（取り込み済み）、`worktrees/cli-feature-coordinator`（develop へ取り込み済み）。片付けてよい。
- 間違えやすい点: `--depends-on` の先が review のままだと run が始まらない。同じ `docs/ja/specdojo` の範囲の run は並べると scope で止まる。grade は project ごとに 1 本ずつで、in-place の grade の最中は index に結果が載ったままになり、`register branch-merge` と統合を止める。

## 6. 関連ドキュメント

- [[prj-0001:pjr-b4bp-release-v0-18-0|PJR-B4BP]]（0.18.0 のリリース）
- [[prj-0001:pjr-m6vj-test-docs-cbt-stage1|PJR-M6VJ]]・[[prj-0001:pjr-nbs8-grade-parallel-graders|PJR-NBS8]]・[[prj-0001:pjr-dad0-attach-e2e-check|PJR-DAD0]]・[[prj-0001:pjr-592z-nfr-kata-rubric-v3|PJR-592Z]]
- [[prj-0001:pjr-cmz2-cbt-gap-analysis|PJR-CMZ2]]（旧試験の型と CBT の突き合わせ）・[[prj-0001:pjr-6frm-test-docs-cbt-report-design|PJR-6FRM]]（派生レポートの設計）
