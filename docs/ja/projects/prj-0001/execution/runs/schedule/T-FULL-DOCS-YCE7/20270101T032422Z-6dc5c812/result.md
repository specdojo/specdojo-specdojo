---
specdojo:
  id: prj-0001:xer-t-full-docs-yce7-20270101t032422z-6dc5c812
  type: exec-result
  task_id: T-FULL-DOCS-YCE7
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-YCE7/20270101T032422Z-6dc5c812/plan.md
  started_at: "2027-01-01T03:24:38.278Z"
  completed_at: "2027-01-01T03:31:28.878Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/ccd-project-planning.md
---

# Edit Result

## 1. 実施内容

- 概念クラス図（プロジェクトの立上と計画）の採点指摘を直しました。F012（分量の指標）は一部の削減にとどまり、ほかの指摘は反映しました。判断が要る指摘はありません。
- マイルストーンと担当ロールの関連の追加、作成済みの辞書との照合、未解決事項の書き直しを行いました。
- runner の検証では、`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` が成功しました。変更種別の条件に合わない検査は非適用です。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/ccd-project-planning.md`: 次の修正を行いました。 - F001・F015: マイルストーンと担当ロールの関連（`0..*` 対 `0..1`）を図と関連表に追加しました。 - F002: プロジェクトマイルストーン計画を図に置かない理由を対象外に明記しました。 - F003〜F006・F010・F014・F018: `depends_on` の辞書を wikilink にして照合し、`based_on` に追加しました。未作成・未照合とする記述は削除しました。 - F005・F013: スケジュール戦略の主キーを辞書と schema に合わせて文書識別子（`id`）にしました。トラックとの対応は多重度を変えずに残しました。 - F007: 標準の8ロールの扱いを辞書に合わせました。 - F008・F009・F019・F020: 未解決事項を書き直して列見出しを改め、先行依存の循環の未照合は登録項目の分に絞りました。 - F016: 成果物定義の依存の自己参照・循環が未決であることを記しました。 - F011・F017・F021: 言い直しを削り、章番号の参照を章タイトルに置き換え、用語をそろえました。

## 3. 申し送り

- F012（分量の指標）: 言い直しと経過の記述は削ったが、指摘で求められた関連・辞書対応・未決事項を足したため、sample の 1.5 倍以内にはなっていない見込み。関連の網羅は rulebook の必須要件なので、これ以上は削っていない。
- 型の気づき: `specdojo:ccd-sample`（分量の指標の基準）。sample は関連が3件で、本書は20件超ある。rulebook は全関連を表で網羅することを求めるため、sample との文字数比では大きな図が必ず超過する。直し方の案は、関連の件数やエンティティ数で分量の基準を補正すること。
- 参考（対象外の文書のため変更していない）: `cli:docs/ja/product/010-business-specs/020-data-model/bdd-operations-config.yaml` の冒頭コメントは `bdd-project-config` を「未作成」としているが、同辞書は作成済み。
- 適用外の検証: `specdojo catalog validate`（`docs/ja/projects/` 配下の成果物は変更していない）
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルは変更していない）

## 4. 進め方と型の適用

章構成と記法は rulebook を基準とし、sample は形式の参考だけにしました。recipe は `not-needed` です。 指摘は辞書と schema に照らして直しました。マイルストーンの担当ロールは、schema の `owner` が任意であるため `0..1` としました。 F012 は未解消です。言い直しと経過の記述は削りましたが、指摘で求められた関連・辞書対応・未決事項を足したため、sample の 1.5 倍以内にはなっていない見込みです。関連の網羅は rulebook の必須要件のため、これ以上は削っていません。次のアクションは、型の気づきとして申し送った分量の基準の補正の検討です。
