---
specdojo:
  id: prj-0001:xer-t-full-docs-pw95-20261231t172711z-f7333ae9
  type: exec-result
  task_id: T-FULL-DOCS-PW95
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-PW95/20261231T172711Z-f7333ae9/plan.md
  started_at: "2026-12-31T17:27:25.523Z"
  completed_at: "2026-12-31T17:31:06.713Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/090-operations/opr-incident-response.md
---

# Edit Result

## 1. 実施内容

- `opr-incident-response` (運用手順（障害対応）) を、template の章立てで新規に下書きし、Prettier で整形した。
- 本書は `opr-index` の差分で、agent・provider の障害や実行の守りで自動実行が止まったときの手順を扱う。内容は原因の切り分け、利用制限からの復旧、block の解除、再開、破棄で、判断基準は `opd-incident-response` を参照する。
- 未決事項は本書の概要の表に判断者とともに残した。手順の実行・模擬は行っていない。
- runner の検査のうち、`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` は、実行した対象で成功した。変更の種類に当たらない検査は `not_applicable` となった。

## 2. 変更ファイル

- `cli:docs/ja/product/090-operations/opr-incident-response.md`: 障害対応の運用手順を新規に下書きした。自動実行が止まったときの原因の切り分け、利用制限からの復旧、block の解除、再開、破棄の手順を記述した。frontmatter は `status: draft` で、`rulebook` は `specdojo:opr-rulebook`、`based_on` は `opd-incident-response` と `opr-index` である。

## 3. 申し送り

- 未決事項 (判断者は PO、案の整理は OPS): 優先度の条件と応答期限と当番外の扱い、PO への連絡手段、retry・fallback の受入条件、quota で再開時刻が示された場合の扱い、登録簿の run を人が引き取る扱い、保護対象の設定と agent の振り分けの承認者、手元の記録とログの保管期間。
- 手順の実行・模擬は未実施。OPS が利用制限の延期と再開、block の解除、`--force-restart` 前に成果を写す手順を一時のリポジトリで模擬し、確認日・環境・`run_id`・合否を登録簿の項目に残す。
- opr-index の「関連ドキュメント導線」と opd-incident-response の「関連ドキュメント導線」は `opr-incident-response` を「未作成」としている (opd-incident-response では `opr-index` も未作成)。対象外のため直していないので、別の項目でリンクに更新する。sysd-cross-cutting-policy、sysd-critical-flows、sysd-execution-security、nfr-security-safety、nfr-index の「未作成」の記述も同様に見直す。
- 本書作成時点で `rtn-exec-cycle` は `enabled: false` で、`job-exec-resume` を起動する routine はなく、`exec-defaults` に `watch` の設定もない。利用制限で延期されたタスクの再開は手動になる。定期再開を有効にするかは PO が判断する。
- 型の気づき: `specdojo:opr-rulebook` の「本文要件」は分冊にも全章を求めるため、障害対応の分冊ではバックアップ・アカウント・問い合わせが参照か「範囲外」だけの章になる。直し方の案は、分冊では該当しない章を概要の 1 つの表にまとめて省略できるようにすること。また recipe が未宣言である。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイル (個票、plan、result) を変更していない）

## 4. 進め方と型の適用

進め方は draft。参照した型は `opr-rulebook`、`opr-template`、`opr-access-control-sample` で、recipe は未宣言である。根拠は `opr-index`、`opd-incident-response`、exec運用ガイド、実行の見張りガイド、CLI の help、`src/exec/limit.ts`、`exec-defaults.yaml`、routine と job の定義である。`_CONTEXT_:` の指示はなかったため、本文へ反映した元の指示はない。外部調査と提案値の追加はしていない。優先度と引き上げ条件は、`opr-index` と `opd-incident-response` の提案を参照した。未決事項は、本書の概要の表に判断者とともに残した。
