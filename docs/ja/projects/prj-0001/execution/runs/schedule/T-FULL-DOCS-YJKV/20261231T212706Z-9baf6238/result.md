---
specdojo:
  id: prj-0001:xer-t-full-docs-yjkv-20261231t212706z-9baf6238
  type: exec-result
  task_id: T-FULL-DOCS-YJKV
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-YJKV/20261231T212706Z-9baf6238/plan.md
  started_at: "2026-12-31T21:27:25.377Z"
  completed_at: "2026-12-31T21:32:55.037Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-deprecation.md
---

# Edit Result

## 1. 実施内容

- 業務受入条件（非推奨化・保管）の下書き `cli:docs/ja/product/050-business-acceptance-criteria/bac-deprecation.md` を新規作成した（`status: draft`）。
- シナリオは BAC-01〜BAC-06 の 6 件で、後継のない廃止、置換、非推奨化の停止、保管、移動前の停止、移動後のカタログ更新失敗を扱う。
- 実装との対応は `src/deliverable/trash.ts` などの実装とテストの記述を読んで照合した。`trash.integration.test.ts` などのテストは実行していない。
- runner が実行した検査のうち、適用対象の lint と `validate:schema` は passed だった。`lint:md:changed` の `cli` 側は 1 ファイル、警告 0 件だった。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-deprecation.md`: 非推奨化の判断から保管庫への移動と成果物カタログの更新までが業務として成立することを確認する受入条件を新規作成した。シナリオ BAC-01〜BAC-06、共通前提の短い実装対応表、未決事項を含み、`status` は `draft`。恒久的な削除、保管期限、復元、非推奨化の取消しは将来の別の受入対象とした。

## 3. 申し送り

- 進め方と型の適用: 任された範囲は bac-rulebook / recipe / template に沿う下書きで、外部の情報は使わず、提案値は選んでいない。根拠は `bps-deprecation-process`・`bps-deprecation-storage`・`prj-0001:prj-success-criteria-and-acceptance-criteria` (AC-01・AC-02) で、補助に `br-deprecation-route-selection`・`cdfd-deprecation`・`stsd-deliverable`・`src/deliverable/trash.ts`・`src/deliverable/deliverable.ts`・`trash.integration.test.ts` を読んだ。`src/grade/target-discovery.ts` と `src/catalog/plan.ts` は該当行の検索で確認した。`_CONTEXT_` の指示はなかった。
- 未決（PO・ARC）: `deprecated` でない文書の保管を止めるか警告で続けるかが、BPS の `E-03` と、CDFD の `E-13-07`・実装とで一致しない。BAC-05 ではこの経路の受入を保留した。
- 未決（PO・ARC）: 別リポジトリ（`&lt;repo&gt;:` 付き `path`）の文書の保管手順が `bps-deprecation-storage` にない。実装は移動を拒否し、CDFD の `E-13-05` は担当がそのリポジトリで移すとする。このプロジェクトのカタログはリポジトリ修飾の `path` を使うため、BPS への追記を検討する。
- その他の未決: `draft` の後継なし廃止（PO・PM）、既存文書への吸収（PO・ARC）、移動後の更新失敗の自動戻し（ARC・PO）。対応する登録項目は確認できておらず、起票の要否を判断する。
- 食い違いの気づき: `bps-deprecation-process` は `br-deprecation-route-selection` を未作成と記すが、BR は draft で存在する。BPS 側の更新が必要。
- 実装の気づき（ARC）: `deliverable trash` は非推奨化の承認を確認せず、状態が `deprecated` でなくても警告だけで移す。文書の有無と保管先の重複は `--dry-run` では検出されず、移動後のカタログ保存の失敗は戻さない。
- 型の気づき: `specdojo:bac-template` の判定方法の表にはケース表と別に停止・再開の行を書く欄の案内がない程度で、下書きに支障はなかった。`specdojo:bac-rulebook` には実装との対応を書く場所の定めがなく、下流の ARC の狙いに応えるため共通前提に短い対応表を置いた。直し方の案: rulebook の「本文要件」に、任意の実装対応表の扱いを一文足す。

## 4. 進め方と型の適用

任された範囲は `specdojo:bac-rulebook`、recipe、template に沿う下書きで、外部の情報は使わず、提案値は選んでいない。主な根拠は `bps-deprecation-process`、`bps-deprecation-storage`、`prj-0001:prj-success-criteria-and-acceptance-criteria`（AC-01・AC-02）である。補助として `br-deprecation-route-selection`、`cdfd-deprecation`、`stsd-deliverable`、`src/deliverable/trash.ts`、`src/deliverable/deliverable.ts`、`trash.integration.test.ts` を読み、`src/grade/target-discovery.ts` と `src/catalog/plan.ts` は該当行の検索で確認した。`_CONTEXT_` の指示はなかった。根拠が食い違う点や定めがない点は、本文で未決または保留として扱った。内容は申し送りに記録した。
