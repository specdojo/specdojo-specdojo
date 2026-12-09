---
specdojo:
  id: prj-0001:pjr-ap0p-prj-0002-index-build-missing-register
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-09T14:44:17Z"
  due_on: "2026-12-09"
  completed_at: "2026-12-09T15:09:37Z"
---

# PJR-AP0P prj-0002 の develop で index の生成が prj-0001 の登録簿の一覧の欠けで止まる

## 1. 課題内容

prj-0002 の develop は prj-0001 の文書を持つが、設定の projects に prj-0001 が無いため一覧が作られず、specdojo build の index の段が止まる。exec run の worktree の準備も止まり、prj-0002 の run が流せない

## 2. 入力

- 由来: prj-0002:PJR-RF1S の exec run --register --worktree（2026-12-09）が、worktree の準備の specdojo build で止まった。prj-0001:PJR-S3PZ の作業 13 で行った prj-0002 の移動の後の構成で起きる
- エラー: index build が「Generated project register index is missing or invalid: ja/projects/prj-0001/controls/project-register/generated/pjr-index.md」で exit 1。register build と yaml-pages build は通る
- 原因: specdojo-specdojo の project/prj-0002/develop は prj-0001 の develop から分かれたため docs/ja/projects/prj-0001 の 27,355 ファイルを持つ。prj-0002 の設定の projects は prj-0002 だけで、prj-0001 は `external_projects` のため register build が prj-0001 の一覧を作らない。index の生成（specdojo-cli の src/docs/doc-index.ts）は docs の下の controls/project-register のすべてに generated/pjr-index.md を求め、除外の設定が無い
- 選択肢（prj-0002 の indie の判断、2026-12-09）: B を推す。本体の index の生成を、設定に無い project の登録簿を飛ばすように直す。A（prj-0002 の develop から prj-0001 の文書を外す）は prj-0001 の develop の取り込みの運用に関わるため、採るかは prj-0001 で判断する。prj-0002 の文書 9 件に prj-0001 への wikilink がある。C（prj-0002 の projects に prj-0001 を足す）は分担の決まりに反するため採らない
- 影響: prj-0002 の PJR-RF1S は waiting で、worktree prj-0002-PJR-RF1S を残している。直った版を受け取ったら prj-0002 の側で exec resume する。prj-0002 の PJR-B3W9（親の検証の確かめ）も待つ

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                 |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | specdojo-cli の `src/docs/doc-index.ts` の `assertControlGeneratedIndexes` が、`docs/` の下のすべての `controls/project-register` に `generated/pjr-index.md` を求め、設定の `projects` を見ていない |
| 対応策   | 案 B（利用者の承認、2026-12-09）。設定の `projects` にある project の登録簿だけを検査し、`external_projects` や設定に無い project の登録簿は飛ばす。0.15.1 に含める                                  |
| 依存事項 | 0.15.1 の公開（PJR-W1DB）。prj-0002 の PJR-RF1S・PJR-B3W9 の再開は prj-0002 の側で行う                                                                                                               |
| 完了条件 | 表の下に書く                                                                                                                                                                                         |

完了条件:

- specdojo-cli の `src/docs/doc-index.ts` の `assertControlGeneratedIndexes` が、`.specdojo/specdojo.config.json` の `projects` にある project（`base_path` と `project_register_path` から求めた登録簿のディレクトリ）だけで `generated/pjr-index.md` を求め、`external_projects` の project や設定に無い project の `controls/project-register` は飛ばす。
- 設定が無い・読めないときは、今の動き（`docs/` の下のすべての `controls/project-register` を検査する）を保つ。
- ユニットテストで、設定にある project の一覧が欠けると止まること、設定に無い project の一覧が欠けても止まらないこと、設定が無いときは今の動きのままであることを確かめる。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）が通る。
- 個票の対応結果に、CHANGELOG の 0.15.1 の節の「不具合修正」に書く 1 行の文案を「CHANGELOG に書く事項」として書く。
- prj-0002 の作業ツリーで `specdojo build` が通ることは、取り込みの後にオーケストレーターが確かめる。

## 5. 対応結果

- 解決内容: `cli:src/docs/doc-index.ts` の `assertControlGeneratedIndexes` に第 2 引数 `repoRoot` を足し、`.specdojo/specdojo.config.json` の `projects` から求めた登録簿のディレクトリ（`base_path` と `project_register_path`）だけで `generated/pjr-index.md` を求めるようにした。`external_projects` の project や設定に無い project の登録簿は飛ばす。設定が無い・読めない・登録簿を持つ project が無いときは、従来どおり `docs/` の下のすべてを検査する。`cli:src/docs/index-command.ts` の 2 か所の呼び出しは `repoRoot` を渡す。
- 確認結果: `cli:tests/src/docs/doc-index.test.ts` に、設定にある project の一覧が欠けると止まること、設定に無い project の一覧が欠けても止まらないことを確かめるテストを足した。設定が無い場合は既存のテストが従来の動きを確かめる。`doc-index.test.ts` と `index-command.test.ts` は通った。`typecheck`・`lint-ts`・`test-unit`・`test-integration` は親の検証で確かめる。prj-0002 の作業ツリーでの `specdojo build` は、取り込みの後にオーケストレーターが確かめる。
- 再発防止策: 登録簿の検査を設定の `projects` に合わせたため、他 project の文書を持つ develop でも止まらない。
- CHANGELOG に書く事項: `specdojo index build` が、設定の `projects` に無い project（`external_projects` など）の `controls/project-register` に `generated/pjr-index.md` を求めて止まる不具合を修正した。

オーケストレーターの確かめ（2026-12-10）:

- `src/docs/doc-index.ts` の `assertControlGeneratedIndexes` が、設定の `projects` の登録簿（`getProjectRegisterPath`）だけを検査し、設定が無い・読めないときは全件を検査することを差分で確かめた。呼び出し元は `src/docs/index-command.ts` の 2 か所で、どちらも `repoRoot` を渡す。
- `tests/src/docs/doc-index.test.ts` で、設定にある登録簿の欠けで止まる・設定に無い登録簿は飛ばす（追加の 1 件）と、設定が無いときの全件検査（既存の 1 件）を確かめている。
- 親の検証で cli の `lint-ts`・`typecheck`・`test-unit`・`test-integration`・`validate-schema` が通った。
- 直した CLI を検証用の worktree で組み立て、prj-0002 の作業ツリーで `specdojo build` が通る（index 8,984 件）ことを確かめた。直す前の CLI では同じ作業ツリーで `Generated project register index is missing or invalid` で止まることも確かめた。prj-0001 の作業ツリーでも通る（index 8,830 件）。
- cli の `feature/register-index-configured-projects` を develop へ取り込み（`b88a4a1`）、CHANGELOG の 0.15.1 の節の不具合修正に 1 行を足した（`3a9d5f8`）。0.15.1 で公開する（PJR-W1DB）。
- prj-0002 の作業ツリーは cli の作業版へリンクしているため、prj-0002 の PJR-RF1S・PJR-B3W9 は公開を待たずに再開できる。再開は prj-0002 の側で行う。

## 6. 関連ドキュメント

- `[[prj-0001:pjr-index]]`
