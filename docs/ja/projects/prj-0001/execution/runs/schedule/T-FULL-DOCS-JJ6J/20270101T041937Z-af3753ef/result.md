---
specdojo:
  id: prj-0001:xer-t-full-docs-jj6j-20270101t041937z-af3753ef
  type: exec-result
  task_id: T-FULL-DOCS-JJ6J
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-JJ6J/20270101T041937Z-af3753ef/plan.md
  started_at: "2027-01-01T04:19:49.919Z"
  completed_at: "2027-01-01T04:23:09.007Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/090-operations/opd-access-management.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/090-operations/opd-access-management.md` の採点指摘のうち、minor の F001〜F006 を直した。
- major の F007（本文に残る `_ASSUMPTION_` などの未解決事項）は、`PO` の確定や GitHub の設定の確認が要るため直さず、判断が要る指摘として申し送る。
- `status` は `draft` のまま。親 runner の検証のうち適用されたものはすべて passed で、適用外の検査は `not_applicable`。

## 2. 変更ファイル

- `cli:docs/ja/product/090-operations/opd-access-management.md`: 指摘 F001〜F006 に対応した。サービス上の操作記録の写しの扱いを未決事項の暫定とそろえ（暫定は写しを取らない）、secret scanning の確認時期を示した。nfr-security-safety と重複する executor・reporter の push 禁止と `main`・タグの push 禁止は削り、運用固有の差分を残した。棚卸しの暫定の扱いに、変更がなくても月 1 回は全サービスを照らす旨を足した。`PO` に連絡がつかない場合に漏えいの疑いの認証を誰が止めるかを未決事項に足した。表示名の指摘（F005）にも対応した。

## 3. 申し送り

- 対応状況: F001〜F006 は修正済みで、未解消は F007 のみ。F007 の次のアクションは `OPS` が案を整理し、`PO` が確定すること。
- 判断が要る指摘 F007: 本文の `_ASSUMPTION_`（organization の管理者、書き込みの最小権限、DNS の担当、承認者を PO とする、secret scanning の現状など）は PO の確定か GitHub の設定の確認が要るため残した。次の対応: OPS が案を整理し PO が確定する。
- F004 の提案（PO の確認が必要）: 棚卸しの暫定の扱いに「変更がなくても月 1 回は全サービスを照らす」を足した。周期は opd-index の定期運用方針の暫定の月次点検に合わせた。opd-index の権限の表は「当面は付与・剥奪のたび」のままで、本書はそれへの追加になる。
- F006 の判断事項: PO に連絡がつかないときに漏えいの疑いの認証を誰が止めるかを未決事項に足した。暫定は、端末や volume の喪失の行にある「本人が先に失効させる」を漏えいの疑い全般へ広げた提案で、PO の確認が必要。OPS への失効の権限は足していない。
- F001 の暫定の扱いは、既存の本文の「各サービスの保持に従う」に合わせ「写しを取らない」とした。
- F002 の確認の時期は、同じ節のサーバー側の保護の時期（複数人で運用する前）に合わせた。
- F003: executor と reporter の push 禁止、main とタグの push 禁止は nfr-security-safety の「主体ごとの権限」を正本として本書から削った。guarded-push の限定、送るたびの承認、同期専用ブランチの扱いは残した。
- 進め方と型の適用: opd-rulebook を基準にした。recipe は無く、sample は形式の参照に限り値は転記していない。指摘の確認のため、`based_on` の opd-index のほか nfr-security-safety と sysd-execution-security の見出し、表示名の使われ方を読み取りで参照した。
- 対象外の気づき: nfr-security-safety の「関連ドキュメント導線」は opd-access-management を「未作成」と書いている。別の作業でリンクに直す。
- 型の気づき: なし

## 4. 進め方と型の適用

`opd-rulebook` を構造面の基準にした。recipe は無く、sample は形式の参照に限り、値は転記していない。指摘の確認のため、`based_on` の opd-index に加えて nfr-security-safety と sysd-execution-security の見出しと表示名の使われ方を読み取りで参照した。指摘の扱いは次のとおり。F001 は暫定の扱いを既存の本文の「各サービスの保持に従う」に合わせ、写しを取らないとした。F002 の確認時期は、同じ節のサーバー側の保護の時期（複数人で運用する前）に合わせた。F003 は重複する push 禁止を nfr-security-safety の「主体ごとの権限」を正本として削り、`guarded-push` の限定、送るたびの承認、同期専用ブランチの扱いは残した。F004 の月 1 回の周期は opd-index の定期運用方針の暫定の月次点検に合わせた。F006 は暫定の扱いを提案し、未決事項に足した。F007 は決まりの意味や事実確認に関わるため直していない。
