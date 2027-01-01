---
specdojo:
  id: prj-0001:xer-t-full-docs-7cg7-20261231t202104z-1796812e
  type: exec-result
  task_id: T-FULL-DOCS-7CG7
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-7CG7/20261231T202104Z-1796812e/plan.md
  started_at: "2026-12-31T20:21:17.257Z"
  completed_at: "2027-01-01T03:09:28.511Z"
  agent: carbon-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/bdd-project-config.yaml
---

# Edit Result

## 1. 実施内容

- 業務データ辞書（プロジェクト構成）`cli:docs/ja/product/010-business-specs/020-data-model/bdd-project-config.yaml` を新規の下書きとして作成した。`status` は `draft`。
- エンティティは、リポジトリ共通設定、プロジェクト設定、同期設定、プロダクトリポジトリ宣言、外部プロジェクト参照、参照ディレクトリ、実行設定、ローカル設定の 8 件。
- executor の確認では、BDD の schema 検査と Prettier の確認が通り、rulebook の手動照合でも列挙値と用語 ID の整合を確かめた。runner が実行した `lint:md:changed`、`lint:fm:changed`、`validate:schema` は成功し、対象外の検査は非適用だった。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-project-config.yaml`: プロジェクト構成（`specdojo.config.json` など）のエンティティと属性を定義する下書きを新規作成した。共通設定の 7 エンティティは `specdojo-config.schema.yaml` を `schema_ref` で参照し、型と制約は再掲していない。schema の無いローカル設定はスタンドアロン定義とした。

## 3. 申し送り

- 進め方と型の適用: `draft` として template を骨組みにした。構造は `specdojo:bdd-rulebook`、粒度は `specdojo:bdd-sample` に合わせた。着手時点で対象ファイルは無かった。`_CONTEXT_` の指示と grade の finding は無く、外部調査と提案値の選定もしていない。recipe はカタログと rulebook で不要とされている。
- 定義の形: 共通設定の 7 エンティティは `specdojo-config.schema.yaml` を `schema_ref` で参照し、型と制約は再掲していない。ローカル設定は schema が無いためスタンドアロン定義とした。
- 事実の出どころ: `cli:src/shared/specdojo-config.ts`、同じディレクトリの `local-config.ts`・`project-selection.ts`・`specdojo-project-paths.ts`・`reference-directories.ts`・`coordinator-config.ts`・`worktree-base.ts`、`specdojo-config.schema.yaml`、用語集 `gl-setup.yaml`、`ccd-project-planning`。プロジェクトの文脈は `prj-0001:prj-overview`。
- 範囲の判断: 名簿・実行既定値・権限設定の中身と worktree・branch の実体は対象外とし、隣接の辞書に委ねた。`specdojo.local.config.json` は設定の上書きとして範囲に含めた。この境界の承認は PO の確認が必要。
- 実装の観察（乖離の記録のみ、実装は変えていない）: `run.worktree_base` の未指定時の既定は `../worktrees` だが、`init` と `project add` は `../&lt;リポジトリ名&gt;-worktrees` を書き込む。また schema と `loadConfig` はトップレベルと project の未知のキーを拒まないため、綴りの誤りが検出されない可能性がある。拒むかどうかは ARC と DEV の判断。
- 隣接文書の追従: `ccd-project-planning` の「参照業務データ辞書」と「未解決事項」は `bdd-project-config` を未作成としている。後続の作業で、主キー（project の識別子）との照合結果を反映する。本タスクでは編集していない。
- 型の気づき: `specdojo:bdd-rulebook` の「entities の構成」と `bdd.schema.yaml` は `key_fields` を必須とするが、設定ファイルのようにリポジトリに 1 つだけの管理単位には識別子が無い。今回は `version` をキーの欄に置き、説明に理由を書いた。直し方の案: 単一の管理単位では `key_fields` の省略を許すか、書き方を定める。
- 型の気づき: `specdojo:bdd-rulebook` の「fields の構成」の `type` には、オブジェクト・配列を表す値が無い。スタンドアロン定義で入れ子の設定（ローカル設定の `projects` など）を項目にできず、説明文に書いた。直し方の案: `object`・`array` を追加するか、入れ子は別エンティティに分けると明記する。
- 適用外の検証: `npm run validate:catalog`（executor の成果物の変更は cli リポジトリの docs だけで、`docs/ja/projects/` 配下は変更していない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T03:06:15.066Z に再開

## 4. 進め方と型の適用

`draft` として template を骨組みにし、構造は `specdojo:bdd-rulebook`、粒度は `specdojo:bdd-sample` に合わせた。recipe は、カタログと rulebook で不要とされている。事実は `cli:src/shared/specdojo-config.ts` ほかの関連する実装、`specdojo-config.schema.yaml`、用語集 `gl-setup.yaml`、`ccd-project-planning` から取り、プロジェクトの文脈には `prj-0001:prj-overview` を用いた。`_CONTEXT_` の指示と grade の finding は無く、外部調査と提案値の選定はしていない。名簿・実行既定値・権限設定の中身と worktree・branch の実体は対象外とし、隣接の辞書に委ねた。`specdojo.local.config.json` は設定の上書きとして範囲に含めた。
