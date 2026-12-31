---
specdojo:
  id: prj-0001:xer-t-full-docs-rnq3-20261231t225021z-735836e7
  type: exec-result
  task_id: T-FULL-DOCS-RNQ3
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-RNQ3/20261231T225021Z-735836e7/plan.md
  started_at: "2026-12-31T22:50:37.548Z"
  completed_at: "2026-12-31T22:54:48.085Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md` の採点指摘を直した。変更はこの 1 ファイルで、`status`・ID・見出し名は変えていない。
- major の F009 は、実装・設計の大きな対応表を短い充足状況の表と参照に置き換えて解消した。
- major の F012 は約 8,650 字（sample の約 1.8 倍）まで減らし、major の上限は下回った。minor の上限 1.5 倍はまだ超えている。
- F004〜F008、F010、F011、F015〜F021 は直した。F001 は判断者の列を加え、根拠が無い欄は `_UNDECIDED_` にした。F013 は実装の詳細を削り、不足と受入への影響だけを残した。
- F002・F003・F014 は判断や起票が要るため申し送る。「一部不足」の条件が残るため、完了条件の設計の充足（DC-003）は未充足のままである。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`: 実装・設計の対応表を短い充足状況の表と参照に置き換え、分量を約 8,650 字に減らした。留保の表には判断者の列を加え、決まっていない欄は `_UNDECIDED_` とした。BAC-08 は評価不能記録を期待結果に加え、充足状況を「一部不足」に改めた。BAC-09 の引き継ぎ先と残す記録は `_UNDECIDED_` とした。判定方法の確認者を追記し、充足状況は日付つきの照合結果で以後の変更は反映しないと明記した。

## 3. 申し送り

- 判断が要る指摘 (F001・F002・F014): 「一部不足」の条件（BAC-02・03・05〜08）を直すか運用で補うかと、その担当 Role code・判断者が決まっていない。文書では `_UNDECIDED_` のままで、DC-003 は未充足。
- 判断が要る指摘 (F003): 同梱 rulebook の変化を検出しない（BAC-02・07）、完了条件の定義がない成果物の扱い（BAC-03）、開始しない設定で評価不能記録が残らない（BAC-08）の 3 件は、登録簿への起票が必要。executor は起票していない。
- BAC-08: `bps-deliverable-evaluation` の E-01 に合わせて評価不能記録を期待結果に加えた。`cli:src/grade/run.ts` は `run.grade_same_agent: stop` のとき例外で止まるだけで記録を残さないため、充足状況を「一部不足」に改めた。review の経路で記録が残るかは照合していない。
- BAC-09: 権限を確認できないときの引き継ぎ先と残す記録は `bps-task-completion` に定めがない。`_UNDECIDED_` として残した。
- F015: 判定方法の確認者は BPS の担当に合わせて、評価のシナリオを QE、完了のシナリオを PM とした。PO の確認を推奨する。
- F021: 充足状況は日付つきの照合結果として扱い、以後の変更は反映しないと明記した。更新の担当を誰にするかは未決。
- F012: sample の 1.5 倍（約 7,100 字）まで減らすには、シナリオや判断に要る制約を削る必要があるため、そこまでは削っていない。
- 型の気づき: `specdojo:bac-rulebook` の「本文要件」は、実装の適合状況（充足の照合結果）を BAC に置くかどうかを定めていない。このため大きな対応表が入り、分量と単一責務の指摘になった。直し方の案: 適合状況は設計側か登録項目に置き、BAC には不足と受入への影響、参照だけを書く、と明記する。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）
- 適用外の検証: `npx specdojo catalog validate --project prj-0001`（変更は `cli` リポジトリの成果物 1 件だけで、`docs/ja/projects/` 配下を変更していない）

## 4. 進め方と型の適用

grade の finding を対象に、既存の成果物を磨き込んだ。解消できなかった指摘と理由は次のとおり。F001・F002・F014 は、「一部不足」の条件を直すか運用で補うか、およびその担当・判断者が決まっていないため、`_UNDECIDED_` として残した。F003 は登録簿への起票が必要で、executor は起票していない。F012 は、minor の上限まで減らすにはシナリオや判断に要る制約を削る必要があるため、そこまでは削っていない。F021 は照合結果の扱いを明記したが、更新の担当は未決である。BAC-08 の修正は `bps-deliverable-evaluation` の E-01 に合わせた。根拠が定められていない事項（BAC-09 の引き継ぎ先と残す記録）は具体化せず、論点として残した。型については、`specdojo:bac-rulebook` の「本文要件」が実装の適合状況を BAC に置くかを定めていないという気づきがある。型は変更せず、直し方の案を申し送りに残した。
