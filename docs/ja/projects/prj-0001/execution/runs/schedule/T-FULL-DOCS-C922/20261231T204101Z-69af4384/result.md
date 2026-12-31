---
specdojo:
  id: prj-0001:xer-t-full-docs-c922-20261231t204101z-69af4384
  type: exec-result
  task_id: T-FULL-DOCS-C922
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-C922/20261231T204101Z-69af4384/plan.md
  started_at: "2026-12-31T20:41:14.631Z"
  completed_at: "2026-12-31T20:49:43.486Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/040-system-design/sysd-execution-security.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/040-system-design/sysd-execution-security.md` について、採点の指摘 19 件（F001〜F019）に対応しました。F003 は本書が実装と一致するため変えていません。F011 は分量を減らしましたが、大きさの上限をまだ超えています。
- 重複と正本の再掲の整理、検証の表の補強、Git の細目の小見出し分けと文体の統一を行いました。本文は空白を除いて約 3.9 万字から約 2.9 万字になりました。
- executor の `prettier` と `markdownlint` は成功しました。親の検証は、適用された `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` がすべて成功しました。

## 2. 変更ファイル

- `cli:docs/ja/product/040-system-design/sysd-execution-security.md`: F004〜F010 の重複と正本の再掲を 1 か所にまとめるか参照に置き換え、登録簿の edit の判定は「commit の範囲の決め方」を正本にしました。F002 の検知できない変更は、個別の経路から種類の記述に改めました。F013・F014 として `G-01`・`G-07`・worktree の commit の行を足し、制約ごとにテストのケース名と合格の条件を書きました。F016〜F018 として Git の細目を 6 つの小見出しに分け、文体と空白をそろえました。F001・F015・F019 として例外の判断の参照先、止めた記録の 5 機構、照合した版を書き、F012 の `SPECDOJO_PROJECT` の説明を外しました。指摘の外では、作成済みの `cbt-contracts` と `opr-incident-response` を「未作成」とする記述をリンクに直しました。

## 3. 申し送り

- F003（ほかの文書の更新が要る）: `sysd-cross-cutting-policy` の `scp-SEC-002` の Enforcement は、`node_modules/**` の比較の対象を `specdojo`・`@specdojo/*`・`.bin` だけとしている。実装 `src/exec/agent-protected-config.ts` の `directDependencyRoots` は、作業ツリーの直下の `package.json` が依存に挙げる package も比べており、本書の記述が正しい。直し方の案: Enforcement に「と、起動の前に直下の `package.json` が依存に挙げていた package」を足すか、対象の細目を本書への参照に置き換える。
- 判断が要る指摘（F011 の残り）: 本文は空白を除いて約 2.9 万字で、sample の約 5.5 倍に当たり、大きさの上限をまだ超える。残りの多くは、仕様・要件・設定ガイドが本書を正本と指す保護対象の一覧、Git の状態の比較の表、commit の範囲の表と、要件 18 件の対応表・検証の表である。さらに減らすには、保護対象の一覧を実装の定義への参照だけにするか、細目を子設計へ分冊するかの判断が要る。どちらも、本書の章を参照する文書の直しを伴う。
- F012 の移し先: Vitest の共通の setup が、シェルから継いだ `SPECDOJO_PROJECT` を除くことの説明を本書から外した。元の内容は、テストの worker と子のプロセスが fixture の設定から project を解決できるようにするためで、project の選択を検証するテストが setup の後に設定する値は有効、というものである。必要なら `cbt-policy` などのテスト設計の側に置く。
- 文書間の食い違い: `nfr-security-safety` の「例外運用」は、残る弱点の個別の経路を「非公開の報告と設計の文書で扱う」とするが、本書は「非公開の報告で扱う」としている。公開される設計に個別の経路を書かない方針に合わせるなら、要件の文から「と設計の文書」を外す案がある。
- 関連する古い記述: `nfr-security-safety` の「関連ドキュメント導線」と本書は `opd-access-management` を未作成として示している。`cbt-contracts` の未決事項にある、本書の「未作成」の記述は今回直したため、該当の行から本書を外せる。
- 文書 `prj-0001:pjr-mtkx-isolated-test-execution-design` は状態が review で、推奨の実行環境を先に整える方向に改めている。例外 `nfr-sec-ex-001` の失効日の判断のときに、`nfr-security-safety` の「例外運用」の代替統制の書き方が今の方向と合うかを PO が確かめる。
- 型の気づき: `specdojo:sysd-rulebook`。推奨の sample `specdojo:sysd-head-office-product-lookup-sample` は、1 つの操作の設計で約 5 千字であり、複数の守りと要件・テスト・コードの対応表を正本として持つ横断的な設計では、大きさの指標が常に major になる。直し方の案: 対応表や固定の一覧を正本として持つ設計の扱い（分冊の条件、または実装の定義を正本とする参照の書き方）を、rulebook の「本文要件」か「記述ガイド」に足す。
- 型の気づき: `specdojo:sysd-rulebook` の「検証観点・関連文書」は、確認方法・手順・期待結果を求めるが、テストをファイル名までで示すかケース名まで示すかを定めていない。今回は、ファイル名だけでは対応するケースの欠けを見分けられないという指摘（F014）を受けた。直し方の案: 自動テストで確かめる制約は、ケース名か describe 名まで示すことを書く。
- 適用外の検証: `specdojo catalog validate`（成果物の変更は cli リポジトリの docs/ja/product/ だけで、docs/ja/projects/ に及ばない）

## 4. 進め方と型の適用

採点の指摘ごとに、該当する記述を直しました。重複と正本の再掲（F004〜F010）は、1 か所にまとめるか参照に置き換えました。 F003 は、実装 `src/exec/agent-protected-config.ts` の `directDependencyRoots` が、直下の `package.json` が依存に挙げる package も比較しているため、本書の記述を保ちました。次のアクションは、`sysd-cross-cutting-policy` の `scp-SEC-002` の更新です。 F011 は未解消の分が残ります。本文は約 2.9 万字で sample の約 5.5 倍です。さらに減らすには、保護対象の一覧を実装の定義への参照だけにするか、細目を子設計へ分冊するかの判断が必要です。 型については、`specdojo:sysd-rulebook` に関する気づきが 2 件あり、型は変えずに申し送ります。
