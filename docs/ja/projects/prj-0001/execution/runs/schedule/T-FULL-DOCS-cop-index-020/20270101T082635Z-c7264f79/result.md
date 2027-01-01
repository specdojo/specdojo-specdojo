---
specdojo:
  id: prj-0001:xer-t-full-docs-cop-index-020-20270101t082635z-c7264f79
  type: exec-result
  task_id: T-FULL-DOCS-cop-index-020
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-cop-index-020/20270101T082635Z-c7264f79/plan.md
  started_at: "2027-01-01T08:26:50.413Z"
  completed_at: "2027-01-01T08:33:57.990Z"
  agent: sol-executor
  execution: agent
  approach: draft
  targets:
    - prj-0001:cop-index
---

# Edit Result

## 1. 実施内容

- カットオーバー計画の下書きを作成し、切替の作業順序、判定点、切戻し、エスカレーション、周知を記載しました。開催日時や担当者など未決事項は、判断者と確定条件を示しています。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/060-migration-planning/cop-index.md`: カットオーバー計画の下書きを新規作成。必須10章にタイムライン、作業順序、GO1・GO2、切戻し、エスカレーション、周知を記載し、`status` を draft としました。

## 3. 申し送り

- 変更ファイル: docs/ja/projects/prj-0001/060-migration-planning/cop-index.md。必須10章に、タイムライン、作業順序、GO1・GO2、切戻し、エスカレーション、周知を記載し、`status` は draft とした。result は executor の指示に従い編集していない。
- 進め方と型の適用: specdojo:cop-index-rulebook を構造の基準とし、specdojo:cop-index-template を骨組みに、specdojo:cop-index-sample を粒度の参考にした。prj-0001:mip-index・prj-0001:mtp-index・prj-0001:prj-overview を実際に読み、仮想シナリオ、活動停止0分、正本の一斉切替、参加負荷の抑制、人間による判断を反映した。外部調査・実環境の切替・未委任の値の選定は行っていない。対象成果物は未作成で、反映すべき `_CONTEXT_:` 指示はなかった。
- 未決事項: 開催日、分単位の時刻、受け持つ人と代替者、窓口と不通時の連絡方法、証跡の置き場、復旧後の転記期限を `_UNDECIDED_` とした。PM が実測・疎通から具体化し、PO が開始前に確認する。報告開始17:00は移行計画第8章を根拠に相対時刻の基準とし、その他の時間は捏造せず分数の変数で示した。未確定のまま切替を始めない条件を第5章に置いた。
- 先行文書間の確認事項: 作業時間上限の承認時期は移行計画では試行開始前、移行テスト計画では第1回の実測後・第2回前という案になっている。本書では移行計画の期限を参照した。PO が試行前に両文書の期限を整合させる必要がある。
- 未作成文書への接続: データ移行設計、当日手順の分冊、運用切替計画は、カタログにある project 修飾IDをコード表記で参照した。BA・QE は作成後に対応づけと照合を具体化し、分冊作成時は当日固有の手順を移す。OPS は終了報告から集中支援へ引き継ぐ。
- 型の気づき: なし。recipe と併用 rulebook は未宣言だったため、存在する rulebook・template・sample と先行成果物で下書きした。
- カタログ検査は終了コード0。未作成の移行文書5件と、対象外の既存廃止文書への参照について警告が出た。Markdown・frontmatter などの親検証は runner に委ねた。
- 適用外の検証: `npm run validate:history-links`（変更したのは新規の cop-index.md のみで、履歴個票・既存 plan・result は編集していない。）

## 4. 進め方と型の適用

構造は specdojo:cop-index-rulebook に沿い、template を骨組みに、sample を粒度の参考にしました。移行計画、移行テスト計画、プロジェクト概要を確認して内容を整合させました。外部調査や未委任の値の選定は行わず、開催日、時刻、担当者、窓口などは未決事項として判断者と確定条件を記載しました。
