---
specdojo:
  id: prj-0001:xer-t-full-docs-gtx5-20270101t041040z-c2e41bd3
  type: exec-result
  task_id: T-FULL-DOCS-GTX5
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-GTX5/20270101T041040Z-c2e41bd3/plan.md
  started_at: "2027-01-01T04:11:00.180Z"
  completed_at: "2027-01-01T04:16:23.235Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/070-system-acceptance-criteria/sac-integrity.md
---

# Edit Result

## 1. 実施内容

- `sac-integrity.md` の採点指摘を直した。F002・F004・F007 は解消し、F001・F005・F006 は一部の対応にとどまる。
- F008（参照切れを全件数える手段がない）は未解決の `_TODO_` として残した。F003 は他の文書の更新が必要なため申し送る。F006 の照合元は `QE` が決める未決事項のため決めていない。
- 整形の確認（prettier）は通った。親 runner の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` も通った。

## 2. 変更ファイル

- `cli:docs/ja/product/070-system-acceptance-criteria/sac-integrity.md`: `SAC-INT-06` に、復旧中の付け替えを別に数えて残る間は判定を保留する条件を足した。`SAC-INT-02` の判定方法には未統合の変更が残ることの確認を足し、`SAC-INT-07` の操作には照合元が未決であることを書いた。末尾の段落は `AC-04` の再掲を削って判断の期限を足し、除外条件の列挙などの重複は参照に置き換えた。

## 3. 申し送り

- 進め方と型の適用: rulebook・recipe・sample (sac) と nfr-integrity、成功基準と受入条件、プロジェクト概要を読み、既存の章構成を保って指摘箇所だけを直した。cbt-contracts は plan の宣言外だが、本書の「未作成・行がない」記述の現状確認のために読み、nfr-int の行がないことを確かめた。template は読んでいない。
- F002: nfr-int-006 に合わせ、SAC-INT-06 の対応表・期待結果・判定方法に、復旧中の付け替えを別に数え、残る間は判定を保留して合格にしないことを足した。
- F007: SAC-INT-02 の判定方法に、期待結果が求める「未統合の変更が残る」の確認を足し、失われた変更があれば不合格とした。
- F004: 末尾の段落から AC-04 の再掲を削り、未確認の条件の記録は「受入条件」の共通の扱いにまとめた。
- F001 (一部): 期限を末尾の段落に書いた。SAC-INT-05 と SAC-INT-08 の不足は nfr-integrity の「次のリリース前の判定まで」を根拠にした。GO の条件にするかの「初期公開の GO / Not GO の判定前」は論理上の順序から書いたもので、PO の確認が要る。基準値の承認、SAC-INT-07 の照合元、契約一覧の行の期限は根拠がなく、定めていない。
- 判断が要る指摘 F006: タスクの状態の変更を何から拾って実行 event と照合するかは QE が決める未決事項 `(_UNDECIDED_)` のため、決めていない。SAC-INT-07 の操作には未決であることだけを書いた。nfr-integrity の nfr-int-007 の測定手段にも照合元の記述がないので、決めたら両方に反映する。
- F005 (一部): 除外条件の列挙、暫定値の再掲、改ざんに数えない操作の列挙を参照に置き換えた。指摘への対応で追記もあり、分量の上限 (sample の 1.5 倍) を下回る見込みはない。8 条件それぞれに必須の 4 小見出しがあり、残りは判定に要る内容。
- F008: 参照切れを全件数える手段の `_TODO_` は DEV の対応が済むまで残す。
- F003: 相手側の更新が必要。cli:docs/ja/product/070-system-acceptance-criteria/sac-reliability.md の対象外の記述が sac-integrity を「未作成」としたままなので、sac-integrity だけ作成済みに直す (sac-availability は今回確かめていない)。
- 型の気づき: 文書 ID specdojo:sac-sample (大きさの指標の基準)。sample は受入条件が 4 件で、条件が 8 件ある本書は、必須の小見出し構成だけで 1.5 倍を超えやすい。直し方の案: 大きさの指標を受入条件 1 件あたりで比べるか、件数に応じて上限を補正することを採点側の決まりに加える。

## 4. 進め方と型の適用

rulebook・recipe・sample（sac）、`nfr-integrity`、成功基準と受入条件、プロジェクト概要を読み、既存の章構成を保って指摘箇所だけを直した。template は読んでいない。plan で宣言されていない `cbt-contracts` は、本書の「行がない」という記述の現状確認のために読み、`nfr-int` の行がないことを確かめた。 指摘ごとの扱いは次のとおり。 - F001（一部）: 期限を末尾の段落に書いた。`SAC-INT-05` と `SAC-INT-08` の不足の期限は `nfr-integrity` の記述を根拠にした。GO の条件にするかの期限は論理上の順序から書いたもので、`PO` の確認が要る。ほかの論点の期限は根拠がないため定めていない。 - F002: `nfr-int-006` に合わせて、`SAC-INT-06` の対応表・期待結果・判定方法を直した。 - F004: 末尾の段落の `AC-04` の再掲を削った。 - F005（一部）: 除外条件の列挙、暫定値の再掲、改ざんに数えない操作の列挙を参照に置き換えた。指摘への対応で追記もあり、分量の上限を下回る見込みはない。 - F006（判断が要る指摘）: 照合元は `_UNDECIDED_` の未決事項のため決めていない。`QE` が決めたら、本書と `nfr-integrity` の `nfr-int-007` の両方に反映する。 - F007: `SAC-INT-02` の判定方法に、未統合の変更が失われた場合は不合格とする境界を足した。 - F008: `DEV` の対応が済むまで `_TODO_` を残す。 - F003: 相手側の `sac-reliability` の更新が必要である。
