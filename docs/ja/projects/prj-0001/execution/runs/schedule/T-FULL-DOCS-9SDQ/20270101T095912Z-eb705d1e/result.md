---
specdojo:
  id: prj-0001:xer-t-full-docs-9sdq-20270101t095912z-eb705d1e
  type: exec-result
  task_id: T-FULL-DOCS-9SDQ
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-9SDQ/20270101T095912Z-eb705d1e/plan.md
  started_at: "2027-01-01T09:59:24.969Z"
  completed_at: "2027-01-01T10:09:28.273Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/040-system-design/sysd-critical-flows.md
---

# Edit Result

## 1. 実施内容

- `sysd-critical-flows.md` を更新した。executor の報告では、F001〜F004 と F006〜F011 を反映した。
- F005（major）は重複と再掲を削った。指標の対象となる節の割合は、32% から約 29%（3,420 / 11,879 字）になった。major の上限 30% は下回るが、minor の上限 20% は超えたままである。この値はシェルによる概算で、正式な値は次の採点で確かめる。
- F012（major）の `flow_id` に関する `_TODO_` は、人の判断待ちのため CF-U05 に結んだまま残した。
- executor は対象文書の整形と markdownlint を実行して成功した（指摘 0 件）。親 runner が適用した検査もすべて成功し、適用外の検査は `not_applicable` と記録された。

## 2. 変更ファイル

- `cli:docs/ja/product/040-system-design/sysd-critical-flows.md`: 最大5件の管理方針、管理記録への引渡しの表、中断後の残存状態と再開条件を追加した。テストのパスは契約一覧への参照に置き換えた。重複と再掲は削除・統合した。5.1 の運用の列の CF-U 番号を削り、5.3 の記録種別と登録先は 4.2 の表へまとめた。CF-U03 の quota の説明は scf-005 の「失敗・再開」へ寄せ、CF-U04 の 5.2 の表と重なる記述は削った。

## 3. 申し送り

- 判断が要る指摘（F012）: `flow_id` の保存先と、既存 ID による代替の可否は PO の採否が要る。`_TODO_` は CF-U05 に結んだまま残した。次の操作: OPS／ARC が記録方式を整理し、PO が判断する。
- 判断が要る指摘: quota で再開時刻がある場合、`src/exec/limit.ts` の `normalizeAgentLimit` は `auto_resume` を true にし、AC-05 と異なる。AC-05 は設計要求として残し、CF-U03 で PO が実装と方針のどちらを改めるかを判断する。exec運用ガイドの「レートリミット対応」の表も `quota_exhausted` を「自動再開せず」としており、実装と食い違う。PO の判断の後に合わせる。
- 判断が要る点（採点の指摘外）: AC-01 は作成者以外の承認を必須とするが、`specdojo:git-branching-standard` の「単独運用でのmainへの昇格」は、独立した承認者がいない間は本人の確認での昇格を認める。例外の範囲を変えることになるため本文は直していない。AC-01 と V-01 に単独運用の例外を書くかを PO が決める。
- F005 の補足: 指標が数えるのは 3.1（見出しに「承認」を含む、730 字）、5.1（1,737 字）、5.3（953 字）で、5.2 は型の template に同じ見出しがあるため数えない。割合は指標の実装と同じ数え方をシェルで概算した値で、正式な値は次の採点で確かめる。残りは rulebook が求める変更影響と未決事項の記述、および重要フローそのものである。
- 型の適用: rulebook の本文要件に合わせ、最大5件の管理方針、管理記録への引渡しの表、中断後の残存状態と再開条件を足した。recipe の「テストの手順は写さず所在への参照に置き換える」に従い、テストのパスを契約一覧への参照に替えた。sample は表の形だけを参照した。
- 根拠として読んだ宣言外の文書: `cbt-contracts`、`opr-incident-response`、`specdojo:exec-operation-guide`、`specdojo:git-branching-standard`、`specdojo:branch-workflow-guide`、`specdojo:register-operation-guide`、`prj-0001:pjr-y2x4-sysd-critical-flows-conformance`。対象文書の参照先や指摘の突き合わせ先で、フェーズの指示が相手の文書と実装を読むことを求めるため読んだ。
- 削除・統合の記録: 5.1 の運用の列の CF-U の番号は、5.3 の対象の列から引けるため削った。5.3 の記録種別と登録先は 4.2 の表へまとめた。CF-U03 の quota の説明は scf-005 の「失敗・再開」へ寄せた。CF-U04 の「V-03 は契約一覧に該当行がない」は 5.2 の表と重なるため削った。
- 型の気づき: `specdojo:sysd-critical-flows-template` の「正本と変更影響」「未決事項と後続作業」は rulebook が必須とする節だが、大きさの指標（`cli:src/grade/size-metrics.ts` の `DOCUMENT_OPERATIONS_RE`）は文書の運用の章として数える。「PRによる留保事項承認とmain昇格」のように、フロー名に「承認」を含む本体の節も数える。直し方の案: この型の必須の節とフロー詳細の配下を集計から外す。
- 型の気づき: `specdojo:sysd-critical-flows-sample` の検証の表は手動の確認だけで、自動テストの参照を `cbt-contracts` に任せる書き方の例がない。直し方の案: 契約一覧の行を参照し、一覧にないテストだけを書く例を sample に 1 行足す。
- 作業用の `tmp/edit.py` と `tmp/measure.py` が project の worktree の `tmp/` に残っている。Python の実行と削除は許可されず、どちらも実行していない。`tmp/` は commit の対象外である。

## 4. 進め方と型の適用

rulebook の本文要件に合わせて、最大5件の管理方針、管理記録への引渡しの表、中断後の残存状態と再開条件を補った。recipe の「テストの手順は写さず所在への参照に置き換える」に従い、テストのパスを契約一覧への参照に替えた。sample は表の形だけを参照した。 指摘の突き合わせ先を確かめるため、plan の宣言外の文書も読んだ（文書名は申し送りに記載）。 削除・統合の根拠は重複と再掲の解消で、5.1 の CF-U 番号は 5.3 の対象の列から引ける。 未解消の点は次のとおりである。F012 は `flow_id` の保存先と既存 ID による代替の可否に PO の採否が要るため残した。次の操作は、OPS／ARC が記録方式を整理し、PO が判断することである。F005 は major の上限を下回ったと概算しているが、minor の上限は超えたままで、次の採点で確かめる。
