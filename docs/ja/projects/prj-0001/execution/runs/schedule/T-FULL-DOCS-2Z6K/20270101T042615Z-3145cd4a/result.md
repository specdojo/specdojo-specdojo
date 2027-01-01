---
specdojo:
  id: prj-0001:xer-t-full-docs-2z6k-20270101t042615z-3145cd4a
  type: exec-result
  task_id: T-FULL-DOCS-2Z6K
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-2Z6K/20270101T042615Z-3145cd4a/plan.md
  started_at: "2027-01-01T04:26:30.347Z"
  completed_at: "2027-01-01T04:31:55.381Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/040-system-design/sysd-execution-security.md
---

# Edit Result

## 1. 実施内容

- `sysd-execution-security` の指摘のうち F002〜F005・F007・F008 を直した。
- F006（大きさの指標）は一部対応。重複を削って参照に置き換えたが、上限（sample の 2.5 倍）は超えたままで、分冊の判断を申し送る。
- F001 は直していない。実装に照らすと本書の記述が正しく、`sysd-cross-cutting-policy` の側の更新が必要なため申し送る。
- 「未作成」としていた `opd-access-management` への参照は、既存の文書へのリンクに直した。
- runner が実行した検査に失敗はなく、適用対象外の検査は `not_applicable` と判定された。

## 2. 変更ファイル

- `cli:docs/ja/product/040-system-design/sysd-execution-security.md`: 指摘への対応として、重複する記述を仕様や「設計方針・採用理由」、`nfr-security-safety` などへの参照にまとめた（43 行追加、57 行削除）。指摘 F007・F008 を直し、`opd-access-management` への参照をリンクにした。

## 3. 申し送り

- F001（本書は直さない）: `cli:src/exec/agent-protected-config.ts` の `directDependencyRoots` は、作業ツリーの直下の `package.json` が依存に挙げる package も起動の前後で比べるため、本書の記述が正しい。`sysd-cross-cutting-policy` の `scp-SEC-002` の Enforcement は比較の対象を `specdojo`・`@specdojo/*`・`.bin` だけとしており古い。直下の `package.json` の依存を足すか、細目を本書の「保護対象と生成物の比較の細目」への参照に替える。対象外の文書のため変更していない。
- 判断が要る指摘 F006（一部対応）: 仕様と本書の中で重なる記述を参照に置き換えたが、大きさの指標の上限（sample の 2.5 倍）は超えたままである。残る大きな部分は、保護対象の一覧、Git の状態の欄ごとの条件、commit の範囲、要件とテストの対応表で、本書が正本の判断情報のため削らなかった。さらに小さくするには、保護対象の一覧と Git の状態の細目を子設計へ分ける案がある。文書の新設と、`nfr-security-safety`・`sf-execution-guard` などからの参照の変更を伴うため、ARC と PO の判断が要る。
- `nfr-security-safety` の「関連ドキュメント導線」も `opd-access-management` を未作成と書いているが、文書は存在する。リンクへの更新が要る。対象外の文書のため変更していない。
- 削除・統合の記録: 委譲先の一覧は 1 段落にまとめた。先に比べる理由は「設計方針・採用理由」へ寄せ、`core.attributesFile` などの例は `G-05` の行へ移した。並行する run・job の親・順に起動する側の扱い、in-place と job の比べ直しの時点、機構名ごとの記録の内容、保つ制約は、仕様か「設計方針・採用理由」への参照に替えた。実行中に戻せないことと比較の回り込みの対策は、`nfr-security-safety` の「SpecDojo が守らない範囲」への参照に替えた。
- 型の気づき: `specdojo:sysd-rulebook` と `specdojo:sysd-head-office-product-lookup-sample`。大きさの指標の基準が、1 つの照会機能を扱う小さな sample だけのため、14 の守りと 18 の要件の対応を正本として持つ横断の設計では、重複を削っても上限を超える。直し方の案: rulebook に、対応表や一覧の正本を持つ設計の分冊の目安を足すか、規模の近い sample を足す。
- 作業用の `tmp/edit-2z6k.mjs`（未実行）は、削除のコマンドに承認が要るため残した。commit の対象外で、削除してよい。

## 4. 進め方と型の適用

指摘は実装と正本に照らして扱った。F001 は `cli:src/exec/agent-protected-config.ts` の `directDependencyRoots` が、直下の `package.json` が依存に挙げる package も起動の前後で比べるため、本書の記述を残した。次のアクションは `sysd-cross-cutting-policy` の `scp-SEC-002` の更新である。 F002〜F005 と F006 では、重なる記述をまとめた。委譲先の一覧は 1 段落にした。先に比べる理由は「設計方針・採用理由」へ寄せ、`core.attributesFile` などの例は `G-05` の行へ移した。並行する run・job の親・順に起動する側の扱い、in-place と job の比べ直しの時点、機構名ごとの記録の内容、保つ制約は、仕様か「設計方針・採用理由」への参照に替えた。実行中に戻せないことと比較の回り込みの対策は、`nfr-security-safety` の「SpecDojo が守らない範囲」への参照に替えた。 F006 が未解消なのは、残る大きな部分（保護対象の一覧、Git の状態の欄ごとの条件、commit の範囲、要件とテストの対応表）が本書を正本とする判断情報のためである。次のアクションは、保護対象の一覧と Git の状態の細目を子設計へ分けるかどうかの ARC と PO の判断である。 F007 で `G-03` の確認の行に挙げた 2 つのテストのケースは、0.23.3 の commit にあることを executor が確かめた。
