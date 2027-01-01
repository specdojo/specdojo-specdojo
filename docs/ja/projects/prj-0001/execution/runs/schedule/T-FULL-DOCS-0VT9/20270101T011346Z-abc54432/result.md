---
specdojo:
  id: prj-0001:xer-t-full-docs-0vt9-20270101t011346z-abc54432
  type: exec-result
  task_id: T-FULL-DOCS-0VT9
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-0VT9/20270101T011346Z-abc54432/plan.md
  started_at: "2027-01-01T01:14:01.438Z"
  completed_at: "2027-01-01T01:26:20.084Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/bdd-deliverables-catalog.yaml
---

# Edit Result

## 1. 実施内容

- 成果物カタログの業務データ辞書 `bdd-deliverables-catalog.yaml` を draft で新規作成した。成果物カタログと成果物定義の 2 エンティティを `dct.schema.yaml` の参照型として定義し、業務上の意味と `catalog validate` の検査の扱いを記述した。
- executor の確認では、対象ファイルの整形チェックと `bdd.schema.yaml` による schema 検証が通った。runner の検査のうち、適用された `lint:md:changed`、`lint:fm:changed`、`validate:schema` は成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-deliverables-catalog.yaml`: 新規作成（draft）。成果物カタログと成果物定義の 2 エンティティを `dct.schema.yaml` の参照型として定義した。業務上の意味と `catalog validate` の検査の扱いを記述し、`depends_on` の自己参照・循環を拒否するかは `_UNDECIDED_`（ARC が決める）とした。

## 3. 申し送り

- 進め方と型の適用: draft。bdd-rulebook と同 template の正本参照の形を使い、sample は粒度の参考にした（recipe は not-needed）。根拠は dct.schema.yaml、cli の src/catalog/（catalog.ts、build.ts、build-references.ts）、src/shared/catalog-paths.ts、dct-rulebook、ccd-project-planning、用語集。外部調査と提案値の選定はない。`_CONTEXT_` の指示はなかった。
- 未決事項（`_UNDECIDED_`、ARC）: 成果物定義の `depends_on` の自己参照・循環を検査で拒否するか。catalog validate は検査していない。
- 実装と rulebook の差: dct-rulebook は別ドメイン間の `local_id` 重複を禁止するが、catalog validate は警告にとどめる。`depends_on` の参照先が無い場合も警告だけである。辞書には現在の動作と rulebook の禁止の両方を書いた。エラーにするかは別の判断が要る。
- 次の行動: ccd-project-planning の「参照業務データ辞書」と「未解決事項」は、bdd-deliverables-catalog を未作成としている。作成済みになったので、BA がリンク化と主キーの照合を反映する（本タスクの対象外のため未編集）。キーは CCD の記述（カタログは project 修飾の id、成果物定義は project と `local_id` の組）に合わせた。
- 用語の食い違い: 用語集の tm-deliverable-kind は「成果物種別」を kind の名称とするが、bdd-deliverable は type の論理名にも「成果物種別」を使っている。本辞書は用語集に合わせた。bdd-deliverable 側の名称の見直しを BA が判断する。
- 型の気づき: specdojo:bdd-rulebook「entities の構成」。`key_fields` が全エンティティで必須のため、識別子の無い構成要素（成果物グループ、完了条件）をエンティティにできない。親の fields の注釈で扱った。直し方の案: 識別子を持たない値の扱いを rulebook に書く。
- 型の気づき: specdojo:bdd-rulebook「業務要件と参照整合の手動照合」。参照型のキーは正本の実在項目に対応させる条件だが、親から引き継ぐキー（成果物定義の `project_id` は dct.schema.yaml の DeliverableItem ではなくルートにある）の扱いが無い。fields の説明で引き継ぎを明記した。直し方の案: 親から引き継ぐキーを認め、説明に引き継ぎ元を書くと定める。
- 適用外の検証: `npx specdojo catalog validate`（docs/ja/projects/ 配下の変更がなく、変更は cli の成果物 1 件だけである）

## 4. 進め方と型の適用

進め方は draft。構造と正本参照の形は `bdd-rulebook` と同 template を使い、sample は粒度の参考にした（recipe は不要とした）。根拠は `dct.schema.yaml`、cli の `src/catalog/`（`catalog.ts`、`build.ts`、`build-references.ts`）、`src/shared/catalog-paths.ts`、`dct-rulebook`、`ccd-project-planning`、用語集。外部調査と提案値の選定はなく、`_CONTEXT_` の指示もなかった。未決事項は、成果物定義の `depends_on` の自己参照・循環を検査で拒否するか（ARC が決める。`catalog validate` は現在検査していない）。
