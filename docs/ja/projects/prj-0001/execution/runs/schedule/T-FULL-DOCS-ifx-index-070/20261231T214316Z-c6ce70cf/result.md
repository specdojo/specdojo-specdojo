---
specdojo:
  id: prj-0001:xer-t-full-docs-ifx-index-070-20261231t214316z-c6ce70cf
  type: exec-result
  task_id: T-FULL-DOCS-ifx-index-070
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-ifx-index-070/20261231T214316Z-c6ce70cf/plan.md
  started_at: "2026-12-31T21:43:29.349Z"
  completed_at: "2026-12-31T21:47:14.494Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/020-external-interface-specs/ifx-index.yaml
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/020-external-interface-specs/ifx-index.yaml` に採点（grade）の指摘を反映した。中心は GitHub 連携の記述の訂正で、SpecDojo による検査待ち（読み取り）と人による書き込みを分けて記述した。
- 判断が要る事項は残っている。未決や確認作業の追跡先（F003〜F007）は、項目や作業がないことを明記するにとどめた。外部結合テストの期待結果を確認した記録先と合格の状態（F019）は `_TODO_` とした。F012 は他の文書への指摘のため直していない。
- executor は schema 検査と Prettier の書式確認の成功を報告した。runner が実行した適用対象の `lint:md:changed`、`lint:fm:changed`、`validate:schema` も成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/020-external-interface-specs/ifx-index.yaml`: GitHub 連携の `source`、`timing`、`error_handling`、保留条件を、SpecDojo の検査待ちと人の書き込みに分けて修正した（F001、F008、F009、F013、F016〜F018、F020）。詳細仕様の状態（F002）と、追跡項目・作業がないこと（F003〜F007、F011）を明記した。evidence ファイルは対象外と明示し（F010）、代替の AI Agent への切り替え（F014）を反映した。重複の整理（F015）、`_ASSUMPTION_` と解消条件の追加（F021）、表現・表記の修正（F022、F024）、全連携にかかる条件の冒頭への移動（F023）も行った。F019 の記録先と合格の状態は `_TODO_` とした。

## 3. 申し送り

- 判断が要る指摘(F003・F004・F007): Git/GitHub の未決や確認の作業を、誰がいつ起票し、どこへ報告するかが決まっていない。PM が登録簿または Schedule の項目を起票するか判断し、起票後に ifx-index のコメントを実在する参照へ付け替える。AI provider CLI のタイムアウト・並列数・再試行回数の未決にも、今後追う項目がない(F005・F006)
- 判断が要る指摘(F019): 外部結合テストの期待結果を確認した記録の置き場と、合格とする状態が未定。QE・PM が決めて ifx-index の `_TODO_` を解消する
- F012: ifx-cmd-github-cli の冒頭コメントは PR 作成などの未決の追跡を完了済みの PJR-CJMN としている。進める登録簿の項目がないことに記述をそろえる(本タスクでは他の文書を変更していない)
- GitHub 連携は、SpecDojo の検査待ちと人の書き込みで発生条件と失敗の扱いが違う。rulebook の『別要素にする』基準では分割の候補だが、連携名の変更と範囲の構成変更を避けて1要素のままにした。分割するかは ARC が判断する
- 型の気づき: なし

## 4. 進め方と型の適用

fully-guided で進めた。rulebook、recipe、sample を読み、既存の章構成と記述を基準に最小限の修正とした。sample の値は転記していない。 GitHub 連携の訂正は、実装（`src/git/github-checks.ts`、`src/git/guarded-push.ts`）と `ifx-cmd-github-cli` に照らして行った。 参照したのは、対象成果物、型、詳細仕様（`ifx-cmd-ai-provider-cli`、git-cli と github-cli の詳細仕様）、指摘の照合先（`ifx-file-agent-evidence`、上記の実装 2 ファイル、grade の結果、登録簿の該当行、`exec-config-guide` の該当行）である。このうち照合先などには、plan が宣言した参照範囲に含まれないものがある。 未解消の指摘と次のアクションは次のとおり。F003、F004、F007 は、PM が登録簿または Schedule の項目を起票するか判断し、起票後に対象成果物のコメントを実在する参照へ付け替える。F005、F006 の未決には、今後追う項目がない。F019 は、記録の置き場と合格の状態を QE と PM が決めて `_TODO_` を解消する。F012 は `ifx-cmd-github-cli` 側の記述をそろえる指摘であり、本タスクでは他の文書を変更していない。
