---
specdojo:
  id: prj-0001:pjr-4qft-project-from-branch
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-31T07:32:39Z"
  completed_at: "2026-12-31T08:06:18Z"
  conclusion: --project と SPECDOJO_PROJECT を省いたとき、今のブランチの名前から project を選ぶようにした。0.24.0 に入れる
  derived_from:
    - PJR-T9Q7
---

# PJR-4QFT --project を省いたとき、今のブランチの名前から project を選ぶ

## 1. 概要

作業ツリーごとに current_project を直す手間と、指定し忘れて別の project を触る事故をなくす

## 2. 入力

- PJR-T9Q7 の「決定」と「設計の案」に従う。0.24.0 に入れる

## 3. 完了条件

- `--project` を省いたとき、対象の project を `--project`、`SPECDOJO_PROJECT`、今のブランチの名前、`current_project`、`projects` の先頭の順で選ぶ。
- ブランチの名前は、設定した `integration_branch` との一致を先に見る。次に `project/<project-id>/`・`feature/<project-id>/`・`exec/<project-id>-` で始まる形を見る。設定に宣言した project の ID だけを当て、`prj-0001` と `prj-00010` のような前方の一致で取り違えない。
- 2 つ以上の project が同じ `integration_branch` を使うとき（`develop` 1 本の構成）は、ブランチからは決めず、`current_project` へ進む。
- detached HEAD、Git のリポジトリでない場所、commit の無いブランチ、宣言の無い ID では、エラーにせず `current_project` へ進む。
- 選ぶ処理は 1 か所にまとまっていて、`--project` を受けるすべてのコマンドが同じ順で選ぶ。別の選び方をしている箇所が残っていれば、理由を個票に書く。
- 別のリポジトリや別の作業ツリーを読む処理では、呼び出し元ではなく、読む先のブランチで判定する。
- 今と対象が変わる利用者が気づけるよう、変更履歴の文案に「移行の注意」がある。
- 設定リファレンスの解決の順序の説明が、実装と合っている。
- 既存のリポジトリは、設定を変えずに今の形のまま動く。
- ガイドとリファレンスは、日本語版と英語版の両方を直す。
- 保護された設定（`.agents/`・`.claude/`・`.specdojo/`・`package.json` など）は変えない。変更が要るときは、文案を個票の対応結果と報告の `handoff` に書く。
- 足した動きの単体テストと、必要な結合テストがある。全件のテストは親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。
- 迷った点は executor が決め、内容と理由を個票の対応結果に書く。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                             | 担当 | 状態 | メモ                                                 |
| --- | ---------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------- |
| 1   | project を選ぶ処理を 1 か所にまとめ、ブランチの名前の段を足す    | DEV  | done | `cli/src/shared/project-selection.ts`                |
| 2   | `--project` を受けるコマンドを、まとめた処理へ置き換える         | DEV  | done | 独自の順の写しをなくし、読む先の作業ツリーを必ず渡す |
| 3   | 単体テストと、実物の Git を使う結合テストを足す                  | DEV  | done | テストの実行は親の検証で確かめる                     |
| 4   | 設定リファレンス・コマンドリファレンス・ガイドを日英の両方で直す | DEV  | done | 英語版の翻訳元の版も合わせた                         |
| 5   | 変更履歴と、保護された設定の文案を書く                           | DEV  | done | 「対応結果」に記載                                   |

## 5. 対応結果

### 5.1. 実施内容

- `--project` を省いたとき、`SPECDOJO_PROJECT` と `current_project` の間で、今のブランチの名前から project を選ぶようにした。
- 選ぶ処理は `cli/src/shared/project-selection.ts` だけに置いた。読む先の作業ツリーを必須の引数にし、呼び出し元の場所で判定してしまう書き方をできなくした。
- `catalog`・`deliverable`・`schedule`・`build`・`dashboard`・`register`・`job`・`grade`・`kata`・`trace`・`watch`・`exec`・`routine`・`playbook`・`notice apply`・`config scaffold`・`orchestrator`・`git`・`init` の再実行・記録の移行の道具・`tools/grade` を、この処理へ置き換えた。
- 置き換えの途中で、`exec worktree` の 1 か所が `current_project` で決まった project を空の ID として渡していたため、決まった ID を渡すように直した。

### 5.2. 決めたことと理由

- ブランチは Git を起動せず、`.git` のファイルから読む。1 つの文書の解決で何百回も選ぶことがあるため。参照を reftable の形で持つリポジトリだけは、Git に聞く。
- `integration_branch` の一致は、省略時の値（`project/<project-id>/develop`）も含めて比べる。2 つ以上が一致したときは、名前の先頭の形も見ずに `current_project` へ進む。
- 名前の先頭の形に複数の ID が当てはまるとき（`app` と `app-web` の `exec/app-web-...`）は、長い ID を選ぶ。`exec/<project-id>-` は ID の終わりが決まっていないため。
- `register` で「今の作業ツリーの project」を判定する処理は、ブランチ・`current_project`・先頭の順で決め、`SPECDOJO_PROJECT` を見ない。環境変数に従うと、別の project の作業ツリーへ直接書くことを許してしまうため。
- `orchestrator launch` が設定を主の作業ツリーから読むときも、起動した場所のブランチで選ぶ。起動した後に打つコマンドと対象をそろえるため。
- `init` の再実行も、ほかのコマンドと同じく `SPECDOJO_PROJECT` とブランチを見る。`current_project` が宣言に無いときに先頭へ進む動きは残した。
- `SPECDOJO_SCHEDULE_PATH` と `SPECDOJO_EXECUTION_PATH` の直接の指定は、これまでどおり `--project` の次に見る。project を選ぶのではなく、パスを直接決める指定のため。

### 5.3. 別の選び方が残る箇所と理由

- `init --devcontainer` などが作る Dev Container の作業ツリーの置き場と時間帯（`cli/src/devcontainer/scaffold.ts`・`cli/src/shared/host-time-zone.ts`）は、`current_project` のまま。リポジトリに 1 つのファイルの中身が、ブランチを切り替えるたびに変わらないようにするため。
- `repos` の参照の解決（`cli/src/shared/repo-resolver.ts`）は、指定が無ければ全 project の宣言を見る。1 つを選ぶ処理ではないため。
- `notice list`・`config show`・`git --all-projects` など、省略時に全 project を対象にするものと、`--project` が必須のものは変えない。
- `deliverable scaffold` は、カタログの置き場所から ID を導く段を残す。置き場所そのものを共通の処理で選ぶため、結果は変わらない。
- VS Code 拡張の、同じ名前のリポジトリの表示の優先は `current_project` のまま。`--project` を受けるコマンドではないため。

### 5.4. CHANGELOG に書く事項

区分「移行の注意」:

- `--project` と `SPECDOJO_PROJECT` を省いたとき、`current_project` より先に、今のブランチの名前から project を選ぶようになりました。設定に project が 2 つ以上あり、`current_project` と違う project のブランチ（その project の `integration_branch`、または `project/<project-id>/`・`feature/<project-id>/`・`exec/<project-id>-` で始まるブランチ）で作業しているときは、対象がブランチの project に変わります。cron・CI・スクリプトなどで対象を固定するときは、`--project` か `SPECDOJO_PROJECT` を指定してください。project が 1 つの設定、複数の project が 1 本の統合ブランチを共有しているときのその統合ブランチ、detached HEAD では、対象は変わりません。設定の変更は要りません（PJR-4QFT）。

区分「変更」:

- `--project` を省いたときの対象の project を、すべてのコマンドで `SPECDOJO_PROJECT`、今のブランチの名前、`current_project`、`projects` の先頭の順に選ぶようにしました。project ごとの作業ツリーで `current_project` を書き換える必要がなくなります。別の作業ツリーの設定を読むコマンドは、読む先のブランチで選びます（PJR-4QFT）。
- 既にある設定での `init` と `config init --project` も、`--project` を省くと `SPECDOJO_PROJECT` と今のブランチの名前を見るようにしました（PJR-4QFT）。

### 5.5. 保護された設定の文案

`cli/.agents/specdojo-orchestrator.agent.md` の「プロジェクトの解決順序」を次のように直す。そこから作る写し（各 provider の本文と template）も合わせて作り直す。

```markdown
対象 project は次の順で解決される。project のブランチで作業していれば、その project が選ばれる。会話で対象が特定できない場合は利用者に確認する。

1. `--project <id>`
2. 環境変数 `SPECDOJO_PROJECT`
3. 今のブランチの名前（`integration_branch` との一致、または `project/<id>/`・`feature/<id>/`・`exec/<id>-` で始まる名前。複数の project が共有する統合ブランチからは決めない）
4. `specdojo.config.json` の `current_project`
5. `projects` に定義された先頭 project
```

### 5.6. 残課題

- 上の「保護された設定の文案」の反映。反映するまで、オーケストレーターの本文は古い順序の説明のままになる。
- 単体テスト・結合テストは書いただけで、executor は流していない。親の検証で確かめる。

### 5.7. オーケストレーターの確かめ（2026-12-31）

- 差分を読み、選ぶ処理が 1 か所にあること、残した箇所の理由が妥当なことを確かめた。
- `cli` の `develop` に取り込み（作業ブランチは `feature/select-project-by-branch`）、関係するテスト 1,674 件が通った。
- 2 つの project を宣言した一時のリポジトリで、`main`・detached HEAD・似た名前の ID（`prj-00020`）では `current_project`、`project/`・`feature/`・`exec/` のブランチではその project、環境変数があればそれが選ばれた。
- 実際の prj-0001・prj-0004・prj-0005 の作業ツリーでも、それぞれの project が選ばれた。
- オーケストレーター本文の文案（保護された設定）は、導入の流れの文案と一緒に PJR-SQMZ で反映する。0.24.0 に入れる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-t9q7-onboarding-with-and-without-coordinator]]: 根拠になる決定と設計の案
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]: 解決の順序の正本
- [[specdojo:waza-guide|技の全体ガイド]]: 解決の順序の説明
