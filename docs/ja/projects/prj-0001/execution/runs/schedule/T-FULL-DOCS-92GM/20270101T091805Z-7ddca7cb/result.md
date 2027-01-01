---
specdojo:
  id: prj-0001:xer-t-full-docs-92gm-20270101t091805z-7ddca7cb
  type: exec-result
  task_id: T-FULL-DOCS-92GM
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-92GM/20270101T091805Z-7ddca7cb/plan.md
  started_at: "2027-01-01T09:18:30.483Z"
  completed_at: "2027-01-01T09:24:22.395Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/080-test-specs/cbt-consistency.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/080-test-specs/cbt-consistency.md` の後方互換（stable の schema・event）の行と手順を直し、major の F003・F007・F008 と、同じ箇所の minor の F002・F006 を解消した。
- major の F012 は、人が決めるまで外せない `_UNDECIDED_` と `_ASSUMPTION_` の印だけが残る指摘のため、直さなかった。
- executor の確認では、今の版の schema でプロジェクトリポジトリの実データを検査し、失敗は 0 件だった（登録簿の event 2360 件、exec の event 4929 件、設定 1 件、索引 1 件）。

## 2. 変更ファイル

- `cli:docs/ja/product/080-test-specs/cbt-consistency.md`: 後方互換（stable の schema・event）の突き合わせの行と手順を直した。プロジェクトリポジトリの実際の event・設定・索引・個票を旧版と新版の schema で検査し、対象が 0 件の場合は未確認とする扱いにした。

## 3. 申し送り

- F004・F005・F009・F010・F011 を含め、直さなかった minor の理由は executor の申し送りに記載のとおり。F001 は成果物カタログの依存の見直しが先に必要。
- 判断が要る指摘 F012: SAC の妥当性、両立性、互換を破る変更を許す判断の担当は `_UNDECIDED_` のまま残した。`_ASSUMPTION_` のとおり、`QE` が案を出し `PO` が決める。
- 直さなかった minor F001: `based_on` に足せるのは `depends_on` の推移閉包にある成果物だけで、宣言された依存は `cbt-policy` と `cbt-contracts` だけである。BAC・SAC・NFR・I/F 仕様を足すには、先に成果物カタログの依存を見直す。CLI コマンドリファレンスは成果物ではなく型の側の文書のため、`based_on` に書けるかも合わせて確かめる。
- 直さなかった minor F004・F005・F009・F010・F011: major と同じ箇所ではなく、このフェーズは残った major だけを直すため変えていない。F009（GitHub CLI・Git CLI の `timeout_action` などの両立性）と F010（終了コードの後方互換）は、確かめ方の追加か担保先の明示が要る。手順を足したため、F005 の文字数は前より増えている。
- 手順の確認の範囲: 今の版の schema でプロジェクトリポジトリの実データを検査した（登録簿の event 2360 件、exec の event 4929 件、設定 1 件、索引 1 件、失敗 0 件）。個票の `lint:fm` が作業ツリーの `docs/specdojo/schemas/v1/` を導入済みの package より先に使うことは、`packages/docs-lint/src/remark-frontmatter-ajv2020.cjs` を読んで確かめ、実際の差し替えは流していない。旧版と新版を入れ替える 2 回の通しの実行もしていない。
- 片付けの残り: 試行用の `tmp/fmtrial/`（ファイル 2 件）をプロジェクトの worktree に残した。削除のコマンドが権限で拒否されたため。commit の対象外で、消してよい。
- 親検証に含まれる `npm run lint:fm` を、プロジェクトリポジトリで 1 回流した（失敗なし）。合否は親 runner の結果を正とする。
- 型の気づき: なし

## 4. 進め方と型の適用

plan のフェーズ指示に従い、残った major を対象にした。minor は同じ箇所を直す F002・F006 に限って扱った。F003・F007・F008 は、後方互換の検査が CLI リポジトリでは exec・登録簿の実データを読まない点への指摘で、検査対象をプロジェクトリポジトリの実データにし、対象 0 件は未確認とする形で解消した。executor は、個票の `lint:fm` が作業ツリーの `docs/specdojo/schemas/v1/` を導入済みの package より先に使うことを `packages/docs-lint/src/remark-frontmatter-ajv2020.cjs` を読んで確かめた。実際の schema の差し替えと、旧版と新版を入れ替える 2 回の通しの実行はしていない。F012 は担当の判断を人に残し、値を作らなかった。型の気づき: なし。
