---
specdojo:
  id: prj-0001:xer-t-full-docs-edx1-20261231t195420z-5f44b2f1
  type: exec-result
  task_id: T-FULL-DOCS-EDX1
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-EDX1/20261231T195420Z-5f44b2f1/plan.md
  started_at: "2026-12-31T19:54:33.447Z"
  completed_at: "2026-12-31T20:01:42.215Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/070-system-acceptance-criteria/sac-maintainability.md
---

# Edit Result

## 1. 実施内容

- システム受入条件（保守性）`sac-maintainability` の下書きを新規作成した。
- 受入条件は `SAC-MNT-01`〜`SAC-MNT-03` と `SAC-MNT-05`〜`SAC-MNT-07` の6件。`nfr-mnt-004` は基準が未決のため、受入条件を置かず対象外にした。
- 仮置きの時間の閾値は、PO が承認するまで公開の条件に使わない。
- 適用対象の親 runner の検査（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema`）は passed。

## 2. 変更ファイル

- `cli:docs/ja/product/070-system-acceptance-criteria/sac-maintainability.md`: 新規作成。`nfr-maintainability` を基準に、保守性の受入条件（障害の切り分けと切り戻し、不具合修正を利用者へ届けること、記録からの追跡、変更の影響が機能の境界を越えないこと）を定義した。未決事項は `_TODO_` / `_UNDECIDED_` として示し、表に決める役割の列を加えた。

## 3. 申し送り

- 進め方と型の適用: 任された範囲は下書きの作成。sac の rulebook・recipe・template を骨組みにし、sample と隣の sac-security-safety を粒度の参考にした。根拠は nfr-maintainability、成功基準と受入条件の AC-04、opr-index、sysd-cross-cutting-policy の scp-MOD-001。外部調査と新しい提案値はない。成果物内の `_CONTEXT_` はなかった。
- 解釈（確認を求める）: 受入前の合否の置き方は要件の「測定・検証方法」から具体化した。SAC-MNT-05 の受入前に段ごとの停止を起こすケース（C1〜C5）と、SAC-MNT-02 の「設定の内容が変更前と一致」は要件に明文がないため、QE と PO がレビューで確かめる。
- PO の決定待ち: 切り分け24時間・切り戻し24時間・公開7日の採否、P1 の MTTR の上限、経過時間か運用時間帯か、P1・P2 の区分、本書の合否を初期公開の GO / Not GO に含めるか。
- PO の決定待ち: job の実行の記録（`docs/**/execution/runs/job/`）は .gitignore の対象のため、nfr-mnt-005 の「Git で管理する記録」に job の停止を含めるかが決まっていない。要件側にも追記が要る。
- OPS: opr-index の障害対応手順に、切り分けを終えた時刻と原因の範囲、切り戻しを決めた時刻を issue に書く手順を足す。PM: パッチに入れると決めた版を個票に書く決まりを足す。
- QE: cbt-contracts の「サービスの品質」に SAC-MNT と nfr-mnt の行がない。nfr-mnt-004 の行は基準が決まってから足す。
- 隣の文書の古い記述（本タスクでは直していない）: nfr-index は nfr-maintainability を未作成としている。nfr-maintainability は sac-maintainability を未作成としている。opr-index は opr-incident-response などを未作成としているが、ファイルは存在する。
- 型の気づき: specdojo:sac-rulebook の「本文要件」と specdojo:sac-recipe の「全体の作成手順」は、受入前に判定する条件と公開後に継続して集計する条件（暦月ごと・版ごと、対象0件の扱い）の書き分けを定めていない。運用系の非機能要件では出口条件がぼやける。直し方の案: rulebook の受入条件の章に、判定の時機（受入前・公開後）と対象0件の扱いを書く指針を足す。
- 型の気づき: specdojo:sac-template の「メモ / 将来課題」の表には決める役割の列がなく、未決事項を誰が決めるかを示せない。直し方の案: 任意の列として「決める役割」を足す。本書では列を足した。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイル（plan / result / 個票）を変更していない）

## 4. 進め方と型の適用

任された範囲は下書きの作成。sac の rulebook・recipe・template を骨組みにし、sample と隣の sac-security-safety を粒度の参考にした。根拠は `nfr-maintainability`、成功基準と受入条件の `AC-04`、opr-index、sysd-cross-cutting-policy の `scp-MOD-001`。外部調査と新しい提案値はなく、成果物内の `_CONTEXT_` もなかった。受入前の合否の置き方は、要件の「測定・検証方法」から具体化した。未決事項と解釈の確認点は、申し送りに記載のとおり。
