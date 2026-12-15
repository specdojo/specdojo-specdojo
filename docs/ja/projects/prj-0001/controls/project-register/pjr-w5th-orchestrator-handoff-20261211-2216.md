---
specdojo:
  id: prj-0001:pjr-w5th-orchestrator-handoff-20261211-2216
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: handoff
  item_status: done
  priority: medium
  registered_at: "2026-12-11T22:16:06Z"
  due_on: null
  completed_at: "2026-12-15T14:09:24Z"
  conclusion: 12/15 のセッションで内容は引き継ぎ済み。新しい handoff に置き換える
---

# PJR-W5TH オーケストレーターの引き継ぎ（2026-12-11 22:16 UTC）

## 1. 引き継ぎ元と先

- 元: `specdojo-specdojo` の Claude Code（Opus 5.5）の対話型オーケストレーター（2026-12-11 の昼から 12-12 の未明）。
- 先: 次のオーケストレーターのセッション（LLM は問わない）。受け取ったら、受け取った主体を `--by` にして close する。

## 2. 有効な承認の範囲

- push は `guarded-push` だけで、送るたびに `--dry-run` で範囲を示して利用者の承認を得る。`site/next` への push は J0WP の設定の反映（リリースの後）まで利用者が行う。
- 12-11 夜の利用者の指示「リリース前に加えて。期限は明日。後は自律的に極力先まで」の範囲（cli の develop への手元の取り込み・全件のテスト・完了条件を確かめたものの close）は使い終わった。リリース（`publish.mjs`・タグ）・push・保護された設定・GitHub の設定は承認が要る。

## 3. 進行中

- review の項目:
  - [[prj-0001:pjr-5tzs-kata-presets-by-scale|PJR-5TZS]] 規模別の kata の組を用意する
  - [[prj-0001:pjr-6xyd-oss-outreach-plan|PJR-6XYD]] v0.10.0 の後の普及の計画を作る
  - [[prj-0001:pjr-aqje-civic-guide-glossary|PJR-AQJE]] シビックテック入門ガイドに用語の説明とリンクを足す
  - [[prj-0001:pjr-j0wp-guarded-push-preview-branch|PJR-J0WP]] guarded-push でプロダクトの統合ブランチを開発中の版の公開ブランチへ送れるようにする
  - [[prj-0001:pjr-r6xc-overview-guide-refresh-against-philosophy|PJR-R6XC]] 全体概要ガイドの SpecDojo Unit と基本的な流れを今の仕組みに合わせ、philosophy と突き合わせる
  - [[prj-0001:pjr-v681-bes-task-ready-selected-refine-grade|PJR-V681]] 代表の bes-task-ready-selected を、grade の指摘で磨き込む
  - [[prj-0001:pjr-vehx-sf-index-rework-grade-findings|PJR-VEHX]] sf-index を grade の指摘で手直しする（P-06 の境界のずれとテスト対象との照合）
  - [[prj-0001:pjr-x1rw-bes-index-rework-grade-findings|PJR-X1RW]] bes-index を grade の指摘で手直しする（イベントからのテストの網羅）
  - [[prj-0001:pjr-y2x4-sysd-critical-flows-conformance|PJR-Y2X4]] 重要フローの実装・運用への適合を確かめる（sysd-critical-flows の CF-U02〜04）
  - [[prj-0001:pjr-yyhb-docs-site-sidebar-without-register-items|PJR-YYHB]] projects.specdojo.org のサイドバーから個票を 1 件ずつ並べるのをやめ、登録簿の一覧の入口だけにする

## 4. 判断待ち

- [[prj-0001:pjr-16ny-routine-sync-migration-conflict|PJR-16NY]]: routine の同期への移行で、手で commit した routine の記録が `register branch-merge`（add/add）と `branch-guard --range` を止めている。解くまでは、project の develop の push と routine のブランチの取り込みが通らない見込み。推奨は A（cli で直す）。
- PJR-YYHB の close するかどうか（「注意点」を参照）。

## 5. 注意点

- 12-11 にしたこと（要点）: 56GF（projects.specdojo.org の公開、Cloudflare は DNS only）・2TQS（docs.specdojo.org を製品の文書だけに、LP を製品として取り込み）・PH4E・5P8Q（`register update --work-row`・`--work-add`・`--append-file`）・M53W（skill・本文・CHANGELOG・update の判定）・5T1G・QKGN・XZZM（routine の同期ブランチと実行の取り合い）を close。KCVA（docs-site の公開版への切り替え）を起票。
- 次のリリースの準備は整っている: specdojo 0.16.0・`@specdojo/docs-site` 0.11.0 の案。cli の develop（`1265226`）で dist・型・ESLint（エラー 0）・ユニット 5,791 件・結合 845 件が通った。CHANGELOG の Unreleased は M53W と YYHB の分まで足してある。
- 未 push（2026-12-12 未明）: cli の develop `33d7bd6..1265226`（14 件）、project の develop `306dada8..` の記帳（60 件あまり）。
- YYHB は review のまま: 成果物は約 43 MB（gzip）で目安を満たしたが、個票のページは約 200 KB で 100 KB の目安に届かない。サイドバーの残りは grade の結果 139 本・夜の報告 26 本など。close するか、同じ扱いを grade の結果と報告にも広げる項目を起こすかを利用者が決める。cli の develop には取り込み済み。
- QKGN の対応結果 5.2 に、成果物カタログの `evidence_refs` の参照先の案が 2 件ある（反映は利用者の判断）。
- XZZM の範囲の外の `runs/job/`（in-place の Job の実行記録）は、今も作業ツリーに残る。扱いは別の項目で決める。sync/routine を使い始めるまでは、routine の記録をオーケストレーターが手で commit している（`8ef46433`・`ffa84fa2`）。
- projects.specdojo.org の配置は、待ち時間を 30 分に延ばした（`12939608`）。12-11 に GitHub の同期が 10 分を超えて 3 回打ち切られた。
- リリースの後にすること: J0WP の設定の反映、KCVA、lockfile の更新、stable の docs.specdojo.org の確かめ。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
