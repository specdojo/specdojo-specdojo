---
specdojo:
  id: prj-0001:xer-t-full-docs-ecs5-20261231t175019z-cb665e93
  type: exec-result
  task_id: T-FULL-DOCS-ECS5
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-ECS5/20261231T175019Z-cb665e93/plan.md
  started_at: "2026-12-31T17:50:33.301Z"
  completed_at: "2026-12-31T23:37:54.818Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/060-non-functional-requirements/nfr-integrity.md
---

# Edit Result

## 1. 実施内容

- 非機能要件（完全性）の下書き `cli:docs/ja/product/060-non-functional-requirements/nfr-integrity.md` を template から新規に作成した。`status` は `draft` のままである。
- 要件 `nfr-int-001`〜`nfr-int-008`、整合性境界 4 組と更新が途中で失敗したときに保つ状態、監査証跡の必須項目と保持期間、測定・判定の方法、関連文書への導線を記述した。
- 基準値（0 件・0%）は提案であり、PO の承認待ちである。
- `nfr-int-008`（改ざんの検知）は今の検査だけでは満たせない見込み、`nfr-int-005`（参照切れ）の今の件数は未計測であることを本文に明記した。
- executor が対象ファイルに流した prettier と markdownlint、および `catalog validate` は成功した。runner が実行した適用対象の検査も成功し、適用対象外の検査は `not_applicable` である。

## 2. 変更ファイル

- `cli:docs/ja/product/060-non-functional-requirements/nfr-integrity.md`: 完全性要件の下書きを新規作成した。要件 `nfr-int-001`〜`nfr-int-008`、整合性境界と途中失敗時に保つ状態、監査証跡の必須項目と保持期間、測定・判定の方法、関連文書への導線を記述した。

## 3. 申し送り

- PO の判断: `nfr-int-001`〜`nfr-int-008` の基準値（0 件・0%）は本書の提案（`_ASSUMPTION_`）。選定理由は、1 件の違反でも担当者が誤った状態か理由を前提にするため。承認か修正を求める。
- PO の判断: プロジェクトが終わった後の監査証跡の保持期間は `_UNDECIDED_`。存続期間中は削除しないことの根拠は `sld-specdojo` の「保管場所一覧」。`opr-index` の証跡の保管期間（リポジトリの履歴と同じ）とも矛盾しない。
- ARC が案を出し PO が決める: `nfr-int-008`（改ざんの検知）は今の検査だけでは満たせない見込み。根拠は実装の読み取りで、試験はしていない。`src/register/events.ts` の `validateRegisterEventLog` は状態と event の連鎖だけを照合し、担当などの項目や、形を保った理由・主体の書き換えを照合しない。`src/exec/event-records.ts` は実行 event の形と置き場だけを調べる。過去の内容と比べる検査を足すか、監査レビューで代えるかを決める。
- DEV の作業: `nfr-int-005`（参照切れ）は、全文書の件数をまとめて数えるコマンドがなく、今の件数は未計測。また `index replace` は、表の中で区切りを `\|` と書いた参照を、実在しても未解決と示す（`src/docs/doc-index.ts` の参照の正規表現が `\|` を扱わない。本タスクで実際に確認した）。
- 他文書の追従（本タスクの対象外で未変更）: `nfr-index` の分冊一覧の完全性の行を「未作成」から draft へ直し、カテゴリ一覧の目的・代表指標と、導線の表の検証・運用・判断記録を本書に合わせる。`cbt-contracts` の「サービスの品質」と要求の母集団に `nfr-int-001`〜`nfr-int-008` を足す。`cbt-policy` の「未作成」の記述も直す。`sac-integrity` は未作成。
- 気づいた食い違い（未変更）: `sld-specdojo` は `execution/runs/` を「削除不可」とするが、`exec records prune`（PJR-N2Q8）は閉じた項目の記録を作業ツリーと Git の追跡から外せる。本書は、Git の履歴から読めるため欠落に数えないとした。`sld-specdojo` へ例外を足すかを ARC が確認する。
- 気づいた食い違い（未変更）: `nfr-index` は `cbt-contracts`・`cbt-policy` を、`nfr-security-safety` は `cbt-contracts`・`opr-incident-response` を未作成と書くが、いずれも実在する。`opd-index` も分冊の多くを未作成と書いている。
- `based_on` は空にした。保持期間の根拠は `sld-specdojo` だが、カタログの `depends_on`（`nfr-index`・`prj-comparison-of-alternatives`）に無い。`based_on` に書くなら、先にカタログの `depends_on` へ足すかを PM・ARC が決める。
- 型の気づき: `specdojo:nfr-integrity-rulebook` と `specdojo:nfr-integrity-template` の整合性境界の表は 2 列で、更新が途中で失敗したときに保つ状態を書く場所がない。完了条件の「トランザクション境界の制約として参照できること」を満たすため、本書では 3 列目「更新が途中で失敗したとき」を足した。直し方の案: template の表に任意の列として足し、rulebook の「適用範囲・前提条件」に書く内容として挙げる。
- 型の気づき: `specdojo:nfr-integrity-rulebook` は、今の実装で満たせない要件や、測定手段がまだない要件の書き場所を定めていない（機密性・安全性には「例外運用」がある）。本書では「測定・検証方法」に「検知の不足」として書いた。直し方の案: 「測定・検証方法」の記述ガイドに、手段の不足と決まるまでの判定の扱いを書く、と足す。
- 進め方の記録: 成果物に `_CONTEXT_` の指示は無く、外部の調査は行っていない。根拠はリポジトリ内の設計文書・実装・登録簿だけである。

## 4. 進め方と型の適用

`draft` の進め方で、template を骨組みに新規の下書きを作成した。成果物に `_CONTEXT_` の指示は無く、外部の調査は行っていない。根拠はリポジトリ内の設計文書・実装・登録簿だけである。基準値（0 件・0%）は提案（`_ASSUMPTION_`）とし、選定理由は、1 件の違反でも担当者が誤った状態か理由を前提にするためである。プロジェクトが終わった後の監査証跡の保持期間は `_UNDECIDED_` とした。存続期間中は削除しないことの根拠は `sld-specdojo` の「保管場所一覧」であり、同書は本成果物の `depends_on` に含まれないため、`based_on` は空にした。型からの逸脱として、整合性境界の表に 3 列目「更新が途中で失敗したとき」を足した。完了条件の、トランザクション境界の制約として参照できることを満たすためである。
