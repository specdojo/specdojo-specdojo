---
specdojo:
  id: prj-0001:xer-pjr-gahe-20261226t141914z-0cbf3aeb
  type: exec-result
  task_id: PJR-GAHE
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GAHE/20261226T141914Z-0cbf3aeb/plan.md
  started_at: "2026-12-26T14:19:26.265Z"
  completed_at: "2026-12-26T14:33:03.500Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 重い指摘（major）9 件のうち 8 件を直し、文書を分ける提案 1 件は案とお勧めを個票に書いた。語の定義の正本を philosophy へ移し、テスト文書の標準のケースの正本を各 rulebook に合わせてテストコードとし、計画と結果のガイドの移行と指定の解決を独立した章にした。参照と英訳 7 文書もそろえた。変更ファイルは cli の docs/ja と docs/en の specdojo-overview-guide・plan-result-lifecycle-guide・specdojo-philosophy・waza-guide・ryu-guide・kata-guide・practice-system-composition-guide、cli の docs/ja の test-document-scope-standard・tsp-index-rulebook・gl-common.yaml・gl-kata.yaml、個票。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/kata-guide.md`: 変更
- `cli:docs/en/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/en/specdojo/guides/practice-system-composition-guide.md`: 変更
- `cli:docs/en/specdojo/guides/ryu-guide.md`: 変更
- `cli:docs/en/specdojo/guides/specdojo-overview-guide.md`: 変更
- `cli:docs/en/specdojo/guides/waza-guide.md`: 変更
- `cli:docs/en/specdojo/philosophy/specdojo-philosophy.md`: 変更
- `cli:docs/ja/product/010-business-specs/060-glossary/gl-common.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/060-glossary/gl-kata.yaml`: 変更
- `cli:docs/ja/specdojo/guides/kata-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/practice-system-composition-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/ryu-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/specdojo-overview-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/waza-guide.md`: 変更
- `cli:docs/ja/specdojo/philosophy/specdojo-philosophy.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/tsp-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/standards/test-document-scope-standard.md`: 変更

## 3. 申し送り

- 分割の案: 計画と結果のガイドの「既存記録の移行」の章を移行のガイドに分けるかを決める。お勧めは分ける案で、次に移行の手順を変えるときに合わせるのがよい。索引・文書サイトの目次・ほかの文書からの参照の張り替えが要る。
- テスト文書の標準の廃止時期（軽い指摘 F010）を決める。お勧めは、旧試験の型の rulebook を廃止するときに合わせて廃止する案。
- CHANGELOG に書く事項: (1) 型・型の適用・技・流の語の定義の正本を「SpecDojo の考え方」の「三つの概念と役割」へ移した。(2) plan/resultライフサイクルガイドで「deliverable指定の解決」と「既存記録の移行」を独立した章にした（章番号が変わった）。(3) 非推奨のテストドキュメントスコープ定義標準で、ケースの正本の置き場をテストコードとした。
- 残した軽い指摘: 概要ガイドの F001〜F003・F007・F008・F011・F012・F014、テスト文書の標準の F010、計画と結果のガイドの F001〜F003・F006〜F008・F010・F011。
- 英訳の構造の検査（translation-structure）は権限の都合で executor から実行できなかった。同じ検査を含む親の npm run test:docs（cli）の結果で確かめる。
- 用語集の表示のページ generated/gl-kata.md と generated/gl-common.md は作り直していない。gl-kata.md は前の出典のまま残っているため、必要なら yaml-pages で作り直す。
- 作業用の tmp/gahe/edit.mjs は削除が許可されず残っている（未実行で、commit の対象外）。
- 採点し直しはオーケストレーターが行う。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script が無いため）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-GAHE` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-GAHE` | `cli`      | `feature/next-1226` | `exec/prj-0001-PJR-GAHE` | merged    | not applicable | `de4b67bf02351173d297a33dfbe20c8c9d589ecd` | 2026-12-26T14:33:52.640Z |
| `prj-0001:PJR-GAHE` | `vscode`   | `develop`           | `exec/prj-0001-PJR-GAHE` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T14:33:52.640Z |

<!-- markdownlint-enable MD013 -->
