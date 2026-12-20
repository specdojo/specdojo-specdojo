---
specdojo:
  id: prj-0001:xer-pjr-kfjb-20261220t003817z-e0966e7b
  type: exec-result
  task_id: PJR-KFJB
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-KFJB/20261220T003817Z-e0966e7b/plan.md
  started_at: "2026-12-20T00:38:35.594Z"
  completed_at: "2026-12-20T00:45:35.439Z"
  agent: sonnet-executor
  block_reason: "parent validation failed: cli:lint-md-changed"
---

# Edit Result

## 1. 実施内容

- 12/20 夜の grade で needs-work だった 6 件のうち、cli の product 文書 4 件（`tsd-docs-site-hosting`・`ifx-index`・`ifx-cmd-github-cli`・`stsd-deliverable`）と `sch-strategy-launch.yaml` を指摘に沿って手直しした。サイズは全件 110% 以内。
- `pm-members.yaml` は保護された設定のため変更していない。直す案は handoff と個票の対応結果に記録した。
- executor の検証は `npx specdojo exec validate --project prj-0001` が通り、Markdown は prettier で整形した。
- runner の検証で cli の `npm run lint:md:changed` が失敗した。`docs/ja/product/020-external-interface-specs/generated/ifx-index.md` の 119 行目で、MD032（リスト前後の空行）違反が出ている。generated 配下は生成された写しなので、正本の `ifx-index.yaml` 側で直す必要があるかもしれない。この点は evidence だけでは判断できない。
- grade のし直しは executor では実行できず、オーケストレーターが統合後に行う。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/schedule/sch-strategy-launch.yaml`: grade の指摘に沿って strategy の記述を手直しした。track は直接編集していない。
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-deliverable.md`: grade の指摘 3 件に沿って記述を手直しし、prettier で整形した。
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-github-cli.yaml`: grade の指摘（17 件）に沿って内容を手直しした。
- `cli:docs/ja/product/020-external-interface-specs/ifx-index.yaml`: grade の指摘（16 件）に沿って内容を手直しした。生成された表示用ページ `generated/ifx-index.md` で lint の MD032 違反が出ている。
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-docs-site-hosting.md`: grade の指摘（23 件）に沿って記述を手直しし、prettier で整形した。可用性の目標値は `_UNDECIDED_` のまま残した。

## 3. 申し送り

- runner の検証で cli の `npm run lint:md:changed` が失敗した（`generated/ifx-index.md:119` の MD032）。生成された写しは直接直さず、正本の `ifx-index.yaml` の記述を直して yaml-pages を作り直す必要がある。
- pm-members.yaml（人の名簿）は保護された設定のため直していない。直す案: 2026-12-20 の grade 結果（85 点・指摘 8）の major と明らかな誤りを直し、minor は言い換え・統合を優先する。具体の差分は利用者の承認を得て保護を外した後に作る。
- sch-track-launch.yaml が sch-strategy-launch.yaml より古い。`specdojo schedule build --track launch --force` で作り直す（track は直接編集しない）。
- 修正後の 5 件の grade し直し（verdict が `pass` になることの確認）はオーケストレーターが統合の後に流す。
- cli で `npm run lint:md`・`npm run lint:fm`・`npm run validate:schema:yaml`、project で `npm run lint:md:changed` は親の検証で実行する。
- tsd-docs-site-hosting の可用性の目標値は `_UNDECIDED_` のまま。利用者の判断が要る。
- 直さなかった minor の指摘は個票の対応結果 5.3 に ID と理由を記録した。
- 適用外の検証: `npm run lint:md:changed`（親の runner が実行する検査のため executor では実行しない）
- 適用外の検証: `npm run lint:md`（親の runner が実行する検査のため executor では実行しない）
- 適用外の検証: `npm run lint:fm`（親の runner が実行する検査のため executor では実行しない）
- 人の確認が必要: `npm run validate:schema:yaml`（親の検証（cli:validate-schema）またはオーケストレーターが cli で実行する）

## 4. 進め方

個票の完了条件と grade の指摘に基づき、保護対象でない 5 件を手直しした。pm-members は保護のため変更せず、案を申し送りに記録した。検証は executor と runner の結果をそのまま採用した。
