---
specdojo:
  id: prj-0001:xer-t-full-docs-0yrz-20261231t194949z-098bc755
  type: exec-result
  task_id: T-FULL-DOCS-0YRZ
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-0YRZ/20261231T194949Z-098bc755/plan.md
  started_at: "2026-12-31T19:50:01.760Z"
  completed_at: "2027-01-01T02:48:02.646Z"
  agent: carbon-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/090-operations/opd-access-management.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/090-operations/opd-access-management.md` を `draft` で新規作成しました。
- `opd-index` の「権限・アカウント運用（棚卸し・監査ログ）」の差分として、agent の provider の認証情報、GitHub と公開に使う権限の置き場、付与・剥奪、緊急時の扱い、記録を定めています。
- 提案は `_ASSUMPTION_`、未決事項は `_UNDECIDED_` で示しました。判断が要る事項と確認が要る事項は申し送りに記載しています。

## 2. 変更ファイル

- `cli:docs/ja/product/090-operations/opd-access-management.md`: 運用方針・設計（権限管理）の下書きを新規作成しました。権限の区分と継続、provider の認証情報の置き場、GitHub の保護と検査、付与・剥奪と緊急時の扱い、監査ログと棚卸しを定めています。実行手順は `opr-index` の「アカウント付与・剥奪手順」に従う形で参照しています。

## 3. 申し送り

- 未決事項（判断者 `PO`、案の整理は `OPS`）: 剥奪の期限、棚卸しの頻度、GitHub と npm の管理権限の代わりの人を置くか、agent の実行環境に GitHub の認証を置き続けるか、API key などの失効・再発行の周期、サービス側の操作の記録の写しを取るか。
- 提案の確定が要る（`PO`）: 付与・剥奪の承認者を `PO` とすること、organization の管理と DNS を持つ役割、最小権限の方針、緊急の権限と bypass を設けないこと。
- `OPS` の確認: 分割後の 3 リポジトリで secret scanning と push protection が有効か。`PJR-P318` の確認は分割前の記録である。
- `PJR-CJQM`（PR と承認を必須にする保護）は期限 2026-12-31 を過ぎて open のまま。期限の見直しは `OPS` が扱う。
- 対象外のため直していない古い記述: `opd-index`、`opr-index`、`nfr-security-safety`、`sysd-execution-security` は `opd-access-management` を「未作成」としている。`opr-index` と `sysd-execution-security` は、作成済みの `opr-incident-response` なども未作成としている。次の改訂でリンクと状態を更新する。
- 型の気づき: `specdojo:opd-access-control-sample` は利用者アカウントを持つ業務システムが題材で、provider の認証情報、CI の権限、利用者ログインを持たないツールの書き方の例が無い。rulebook の「差分を持つ章」は補足・具体化・例外の区別を求めるが、差分元がすべて未決のときの扱いが書かれていない。直し方の案: 「差分元が未決の項目は、具体化の提案として `_ASSUMPTION_` を付ける」と記述ガイドに足す。
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T02:44:52.002Z に再開

## 4. 進め方と型の適用

`draft` として、`opd-rulebook` と `opd-access-control-sample` を参照して下書きしました。recipe と template はありません。事実は `nfr-security-safety`、`sysd-execution-security`、`tsd-home-mac-dev-server`、`opr-index`、CI の workflow、`PJR-CJQM`、運用メモから取りました。提案値は `_ASSUMPTION_`、未決事項は `_UNDECIDED_` で区別しています。提案のうち `PO` の確定が要るのは、付与・剥奪の承認者を `PO` とすること、organization の管理と DNS を持つ役割、最小権限の方針、緊急の権限と bypass を設けないことです。外部の調査はしていません。対象成果物内に `_CONTEXT_` の指示はありません。
