---
specdojo:
  id: prj-0001:pjr-vc41-orchestrator-handoff-20261208-split
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: handoff
  item_status: done
  priority: medium
  registered_at: "2026-12-08T13:41:39Z"
  due_on: null
  completed_at: "2026-12-08T14:13:05Z"
  conclusion: 受け取った。specdojo-specdojo の新しい Dev Container のセッションで、承認の範囲・進行中・判断待ち・S3PZ の残りを引き継ぐ
---

# PJR-VC41 オーケストレーターの引き継ぎ（2026-12-08 分割の後）

## 1. 引き継ぎ元と先

- 元: 旧リポジトリ（`specdojo/specdojo`）の Dev Container で動いていた Claude Code（Opus 5.5）のオーケストレーターのセッション。2026-12-08 に PJR-S3PZ の分割を進め、新しい 3 つのリポジトリと v0.15.0 の公開まで行った。
- 先: `specdojo-specdojo` を開いた新しい Dev Container で立ち上げる、オーケストレーターのセッション。

## 2. 有効な承認の範囲

- push は `guarded-push` でだけ行う。範囲は `project/prj-0001/develop`（この `specdojo-specdojo`）と、`--repo cli` での `specdojo-cli` の `develop`。送るたびに `--dry-run` で範囲を示し、利用者の承認を得る（2026-12-08 に利用者が `--repo cli` の push を承認）。
- 旧リポジトリ（`specdojo/specdojo`）は凍結点 `16629f3c48` のまま残し、commit も push もしない。旧側の cron は止めたまま（`/etc/cron.d/specdojo-routine.paused-for-split`）。
- agent の使い方: claude は 3 本まで、agy は 1 本まで並べてよい。codex も使ってよい（週の枠が尽きたら利用者がリセットする。系統に意味のある run は `--on-rate-limit stop`）。Fable（`fable-executor`）は名前を指定して使う。
- PJR-S3PZ の残りのうち、利用者の作業（ブランチの保護・Marketplace・旧 URL の転送・旧リポジトリの archive）は、利用者に聞いてから進める。

## 3. 進行中

- review の項目:
  - [[prj-0001:pjr-5tzs-kata-presets-by-scale|PJR-5TZS]] 規模別の kata の組を用意する
  - [[prj-0001:pjr-6xyd-oss-outreach-plan|PJR-6XYD]] v0.10.0 の後の普及の計画を作る
  - [[prj-0001:pjr-aqje-civic-guide-glossary|PJR-AQJE]] シビックテック入門ガイドに用語の説明とリンクを足す
  - [[prj-0001:pjr-r6xc-overview-guide-refresh-against-philosophy|PJR-R6XC]] 全体概要ガイドの SpecDojo Unit と基本的な流れを今の仕組みに合わせ、philosophy と突き合わせる
  - [[prj-0001:pjr-v681-bes-task-ready-selected-refine-grade|PJR-V681]] 代表の bes-task-ready-selected を、grade の指摘で磨き込む
  - [[prj-0001:pjr-vehx-sf-index-rework-grade-findings|PJR-VEHX]] sf-index を grade の指摘で手直しする（P-06 の境界のずれとテスト対象との照合）
  - [[prj-0001:pjr-x1rw-bes-index-rework-grade-findings|PJR-X1RW]] bes-index を grade の指摘で手直しする（イベントからのテストの網羅）
  - [[prj-0001:pjr-y2x4-sysd-critical-flows-conformance|PJR-Y2X4]] 重要フローの実装・運用への適合を確かめる（sysd-critical-flows の CF-U02〜04）

## 4. 判断待ち

- 開いている question:
  - [[prj-0001:pjr-mxqb-gui-wireframe-design-rules|PJR-MXQB]] GUI のワイヤーフレームとデザインのルールをどの型で定めるか
  - [[prj-0001:pjr-pst5-docs-site-auth-and-delivery|PJR-PST5]] 文書サイトの閲覧の認証と配信（構築環境・配信先・公開範囲）をどうするか

## 5. 注意点

- PJR-S3PZ の残り: 作業 8（Dev Container の作り直しと claude の信頼の後の確かめ）、9（新しい環境で記帳・`exec run`・`grade run` を 1 回ずつ）、10（新しい cron・運用メモ・オーケストレーターのメモの写し）、13（prj-0002 が加わる日）、20（旧 `specdojo.github.io/specdojo/` の転送のページ）、24（ブランチの保護・Marketplace）。戻し方は S3PZ の対応結果 5.1〜5.3。
- PJR-4FZY に足すもの: S3PZ の対応結果 5.4 の 4 件（`specdojo-docs-lint changed` が commit の無いリポジトリで止まる、見張りが複数行の JSON を 1 行ずつ読む、Job の checkpoint の seed の置き場と名前、拡張の親の検証）と、register の event の 1 行目の schema のパスが新しいリポジトリでは切れていること。
- オーケストレーターのメモ（`~/.claude/projects/-workspaces-specdojo-workspace-specdojo/memory/`）は作業ディレクトリのパスに結び付いていて、新しいパスでは読まれない。作業 10 で `-workspaces-specdojo-workspace-specdojo-specdojo` の下へ写す。
- 下書きの置き場（`/workspaces/specdojo-workspace/staging*`）と、旧リポジトリの `tmp/orchestrator/`（下書きを作った `draft/make_drafts.py` を含む）は、戻す期限（移してから 2 週間）を過ぎたら片付ける。
- 新しいリポジトリでは、`specdojo-cli` の `develop` に CI の直し（Node 24・mermaid の版）まで入っている。`specdojo-vscode` に dependabot の PR（actions の版）が来ている。

## 6. 関連ドキュメント

- [[prj-0001:pjr-s3pz-move-to-split-repos|PJR-S3PZ]]（移す作業。作業表・戻し方・移した結果）
- [[prj-0001:pjr-4kje-draft-audit-results|PJR-4KJE]]（移す前の下書きの監査の結果）
- [[prj-0001:pjr-4fzy-post-split-audit-cleanup|PJR-4FZY]]（移した後に直すもの）
