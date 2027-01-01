---
specdojo:
  id: prj-0001:xer-t-full-docs-imp-business-020-20270101t060338z-57d81214
  type: exec-result
  task_id: T-FULL-DOCS-imp-business-020
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-imp-business-020/20270101T060338Z-57d81214/plan.md
  started_at: "2027-01-01T06:03:52.395Z"
  completed_at: "2027-01-01T06:20:15.440Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - prj-0001:imp-business
---

# Edit Result

## 1. 実施内容

- 影響調査（業務）の下書き `docs/ja/projects/prj-0001/050-impact-analysis/imp-business.md` を新規に作成した。
- 8 業務の変更要否・影響度（高 5、中 3、低 0）・対応方針（実施 6、代替 2）を整理し、技術と契約一覧への波及、対応項目 8 件、未解決事項 6 件を記載した。
- 対応方針は BA の提案であり、PO は未承認である。
- executor の整形・Markdown 検査・カタログ検証は成功した。カタログ検証はエラー 0 件で、廃止済み文書への参照について既存の警告だけが出た。runner の検査も、適用対象はすべて成功した。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/050-impact-analysis/imp-business.md`: template を骨組みにして新規作成した。ソーシャルハックデー中心の開発へ SpecDojo を導入する際の、業務ごとの変更要否・影響度・対応方針、技術と契約一覧への波及、対応項目、未解決事項を記載した。

## 3. 申し送り

- 進め方と型の適用: template を骨組みに、rulebook の 6 章と必須の列に従った。対象成果物に人の文脈（`_CONTEXT_`）の記入は無く、外部調査は行っていない。変更前は `prj-0001:cdfd-jibungoto-planet`、変更後は `cdfd-overview`（下書き）と `specdojo:civic-tech-starter-guide`（下書き）、範囲は `prj-0001:prj-scope`、成功条件は `prj-0001:prj-success-criteria-and-acceptance-criteria`、仮想シナリオの扱いは PJR-1F46 とカタログの注記を根拠にした。
- BA の提案として書いた判断: 影響度の尺度と判定、着手の順、対応方針（リサーチと検証は代替）、再評価の条件。PO の承認が要る。承認後、代替 2 件の理由を登録簿の decision に記録する。
- 未起票の未解決事項 5 件（導入先で決める人、作業時間と現金支出の上限、記録の正本を切り替える時点、公開を認める基準、変更前の非公開の記録を当事者に聞くか）は、`question` として起票するかを PM が判断し、起票したら転記先の列に ID を書く。
- 対応方針の期限は、暦の期日の根拠が無いため `_ASSUMPTION_` として変更前の流れの節目で示した。`mip-index` の作成時に PM が日付の扱いを決める。
- 契約一覧への申し送り: `cbt-contracts` で未仕分けの `bac-init` と `bac-register-lifecycle` を、導入の入口を支える受入条件として優先して仕分けるかを BA と QE が決める。`imp-data`・`imp-interface`・`imp-operations` は未作成のため、ID だけを参照した。
- 型の気づき 1: `specdojo:imp-business-rulebook` の「推奨 Frontmatter 項目」は、個票が無いときに `based_on` へプロジェクト定義の文書（例: `prj-scope`）を書き、先に `depends_on` へ加えるよう求める。今のカタログの `imp-business` の `depends_on` は `cdfd-jibungoto-planet` だけで、作成タスクからは変えられない。今回は `based_on` を `cdfd-jibungoto-planet` とし、`prj-scope` は本文で参照した。直し方の案: カタログの雛形の `imp-business` の `depends_on` に `prj-scope` を初めから入れるか、現状の文書を根拠にしてよいと rulebook に書く。
- 型の気づき 2: `specdojo:imp-business-rulebook` の「対応方針」「未解決事項」は期限と登録項目 ID を必須の列とするが、仮想のシナリオや日程の決まる前の導入で、日付も個票も無い場合の書き方が無い。直し方の案: 節目での期限と「未起票（種別）」の書き方を許すことと、日付へ置き換える時点を書く。
- 型の気づき 3: `specdojo:imp-business-rulebook` と `specdojo:imp-business-sample` は個別の変更要求が前提で、プロジェクト全体の導入の完成例が無い。技術と契約一覧への波及を置く場所も備考の列だけで、業務が多いとセルが長くなる。直し方の案: 全体の導入の sample を足し、「影響詳細一覧」の下に波及の小さな表を任意で置けるようにする。
- 適用外の検証: `npm run validate:history-links`（個票・plan・result などの履歴蓄積ファイルを変更していない）

## 4. 進め方と型の適用

対象成果物には人が記入した文脈（`_CONTEXT_`）が無いため、反映した元の指示は無い。外部調査は行っていない。template を骨組みにし、`specdojo:imp-business-rulebook` の 6 章と必須の列に従った。recipe は plan 上 `_MISSING_` である。 根拠は次のとおり。変更前の進め方は `prj-0001:cdfd-jibungoto-planet`、変更後は下書きの `cdfd-overview` と `specdojo:civic-tech-starter-guide`、範囲は `prj-0001:prj-scope`、成功条件は `prj-0001:prj-success-criteria-and-acceptance-criteria`、仮想シナリオの扱いは PJR-1F46 とカタログの注記である。 BA の提案として、影響度の尺度と判定、着手の順、対応方針（リサーチと検証は代替）、再評価の条件を記載した。いずれも PO の承認が必要である。対応方針の期限は暦の期日の根拠が無いため、`_ASSUMPTION_` として変更前の流れの節目で示した。 未決事項として、導入先で決める人、作業時間と現金支出の上限、記録の正本を切り替える時点、公開を認める基準、変更前の非公開の記録を当事者に聞くかなどを残した。
