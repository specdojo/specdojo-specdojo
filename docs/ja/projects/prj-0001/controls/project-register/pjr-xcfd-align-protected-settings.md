---
specdojo:
  id: prj-0001:pjr-xcfd-align-protected-settings
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T03:30:13Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T04:30:32Z"
  conclusion: 検査・hook・権限の設定を今の置き場と英語の置き場に合わせ、メンバー名簿の言い直しをまとめた
  derived_from:
    - PJR-GVMG
  commit_type: chore
  commit_scope: config
---

# PJR-XCFD 検査と hook と権限の設定を、今の置き場と英語の置き場に合わせる

## 1. 概要

job の記録の検査・英語の文書のテスト・commit の警告・docs/ja/projects の固定・人の名簿の言い直しの 5 件を直す

## 2. 入力

- indie が 2026-12-25 に、保護された設定の案 A〜E を直して手元の `develop` に入れることを承認した。push は含まない。
- 保護された設定のため、agent には流さず、オーケストレーターが feature ブランチで直す。

## 3. 完了条件

- A: このリポジトリの `package.json` に、`execution/runs/job/` 配下の `job-run.json` を schema で検査する `validate:schema:job-run` があり、今の記録がすべて合格し、壊した記録では失敗する。cli の `validate:schema:job-run` は外れていて、`npm run validate:schema` が通る。
- B: `exec-defaults.yaml` の `test-docs` の対象に `docs/en/specdojo/**` があり、`npm run test:docs` で `english-docs-japanese.test.ts` が流れる。
- C: cli の `lefthook.yml` の Markdown の検査で `active-content` が流れ、警告が出ても commit は止まらない。
- D: cli の `lefthook.yml` と、配布する claude・opencode の設定のひな形の `docs/ja/projects/` が `docs/*/projects/` になり、`docs/ja` と `docs/en` の両方に当たる。`prj-0000` だけを指す統括のひな形は変えない。
- E: `pm-members.yaml` の同じ決まりが 1 か所にまとまり、決まりの内容は減っていない。`status` は変えず、schema の検査が通る。
- 全件のテストが通る。`cdsd-execution` の job run の検査の説明を、変えた後の内容に合わせる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | -    |

## 5. 対応結果

対話型オーケストレーターが、`start` を経ずに直接直した。

| 案  | 直した所                                                                                                                                                            | 確かめたこと                                                                                                 |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| A   | このリポジトリの `package.json` に `validate:schema:job-run` を足し、cli の `package.json` から外した。`cdsd-execution` の説明も合わせた                            | 今の記録 131 件が合格した。`run_id` を欠いた記録では終了コード 1 になった。cli の `validate:schema` は通った |
| B   | `.specdojo/exec-defaults.yaml` の `test-docs` に `docs/en/specdojo/**` を足し、cli の `vitest.docs.config.ts` に `english-docs-japanese.test.ts` を足した           | 文書のテスト 610 件が合格した                                                                                |
| C   | cli の `lefthook.yml` の Markdown の検査に `active-content` を足した                                                                                                | 警告が 2 件出ても終了コードは 0 だった。実際の commit の hook でも流れた                                     |
| D   | cli の `lefthook.yml` の 3 か所と、配布する claude・opencode のひな形を `docs/*/projects/` にした。cli で使っている claude・opencode の agent の定義 4 件も合わせた | `docs/ja/projects` と `docs/en/projects` のどちらのファイルでも、3 つの検査が始まった                        |
| E   | `pm-members.yaml` の、owner の規則・公開しない情報・agent の定義の置き場の言い直しをまとめた                                                                        | schema の検査に合格した。決まりの内容は減っていない                                                          |

### 残課題

- job の記録は Git の管理外で、実行した作業ツリーにだけある。A の検査は手で流すもので、CI では使えない。
- cli の `validate:schema:grade-pipeline` と `validate:schema:pipeline-state` も、cli に記録が無いため 0 件で合格する。扱いは決めていない。
- このリポジトリが使う claude・opencode の設定の写しは、次の版への更新で入る。

## 6. 関連ドキュメント

- 元の指摘: [[prj-0001:pjr-gvmg-tza8-triage-docs]]
