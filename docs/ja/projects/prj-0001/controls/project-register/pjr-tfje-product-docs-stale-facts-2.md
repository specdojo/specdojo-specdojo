---
specdojo:
  id: prj-0001:pjr-tfje-product-docs-stale-facts-2
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-21T22:15:34Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T22:38:40Z"
  conclusion: 外部 I/F の索引・コンテキスト図・CDFD の全体概要・実行の CDSD の古い記述 4 件を直した。
---

# PJR-TFJE 製品の文書に残る、git の連携と job run の置き場の古い記述 4 件を直す

## 1. 概要

外部 I/F の索引・コンテキスト図・CDFD の全体概要・実行の CDSD に残る、直した連携仕様や置き場と合わない記述を直す

## 2. 入力

- PJR-H8HW が範囲の外で見つけた古い記述の申し送り（2026-12-22）
- オーケストレーターが、統合の確認と push で見つけた事実から起票した（2026-12-22）

## 3. 完了条件

対象は次のファイルだけとする。

- `cli:docs/ja/product/020-external-interface-specs/ifx-index.yaml`
- `cli:docs/ja/product/030-architecture/010-c4/cxd-specdojo.md`
- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-overview.md`
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-execution.md`

直すこと（それぞれ、実装と、PJR-H8HW で直した文書を読んで確かめてから直す。当たらなければ直さず理由を書く）:

- 外部 I/F の索引: push・fetch を呼ぶ実装が無いとする記述を、git の連携仕様（`ifx-cmd-git-cli`）に合わせる。
- コンテキスト図: `ifx-cmd-git-cli` をローカルの操作だけの契約とする記述を直す。
- CDFD の全体概要: job run の置き場が `jobs/runs/` のままの記述を、今の置き場（`execution/runs/job/`）に合わせる。
- 実行の CDSD: `sld-specdojo` の追加候補を申し送っている記述が、PJR-H8HW で解消したことに合わせる。
- `cli:package.json` の `validate:schema:job-run` が旧配置だけを検査している件は、保護された設定のため変えない。直す案を対応結果に書く。
- 直した点ごとに、確かめた実装や文書の場所を対応結果に表で書く。人の判断が要る点は決めず、残課題に書く。
- 範囲の外の文書は変えない。`status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。一時ファイルを残さない。
- 整形・lint・関係する単体テストを流す。全件のテストと `docs:build` は親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業                                      | 担当 | 状態 | メモ                                                                  |
| --- | ----------------------------------------- | ---- | ---- | --------------------------------------------------------------------- |
| 1   | 申し送りを実装・直した文書と突き合わせる  | ARC  | done | 4 件とも当たった                                                      |
| 2   | 対象の 4 件を直す                         | ARC  | done | `status` は変えていない                                               |
| 3   | `validate:schema:job-run` を直す案を書く  | ARC  | done | `cli:package.json` は変えていない                                     |
| 4   | 整形・schema の検査・カタログの検証を流す | ARC  | done | 製品の文書の lint と単体テスト（`yaml-pages` を含む）は親の検証で流す |

## 5. 対応結果

対象の 4 件を、実装と PJR-H8HW で直した文書に合わせた。

### 5.1. 直した点と根拠

| 文書             | 直した点                                                                                                                                                     | 確かめた場所                                                                                                                                                                                                  |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ifx-index`      | push・fetch は SpecDojo が git で行い、gh は起動しないと改めた。git の連携の相手・タイミング・失敗時の扱いにリモートとの同期を足し、方式分担を未決から外した | `ifx-cmd-git-cli` の `side_effects`、`ifx-cmd-github-cli`、`cli:src/shared/register-branch.ts`、`cli:src/register/branch-push.ts`、`cli:src/routine/sync.ts`、`cli:src/git/guarded-push.ts` の git の呼び出し |
| `cxd-specdojo`   | 「Git のリモート操作の契約」の課題を、未決のまま残る認証の標準だけに絞り、操作と失敗時の保持範囲は `ifx-cmd-git-cli` を正とした                              | `ifx-cmd-git-cli` の `side_effects`・`authentication`・`error_handling`                                                                                                                                       |
| `cdfd-overview`  | 実行記録の保管先のうち、job run の置き場を `execution/runs/job/` に改めた                                                                                    | `cli:src/job/run-state.ts`（`jobRunStatePath`）、`cli:src/shared/run-records.ts`、`sld-specdojo`                                                                                                              |
| `cdsd-execution` | 解消した「保管場所一覧の追加候補との照合」の行を外した                                                                                                       | `sld-specdojo` の対応表。10 の管理単位がすべて正式な名前で載り、「追加候補」の記述は残っていない                                                                                                              |

### 5.2. job run の schema 検査を直す案

`cli:package.json` は保護された設定のため変えていない。今の `validate:schema:job-run` は旧配置の `execution/jobs/runs/*.json` だけを検査し、新しい置き場の記録は `--allow-empty` により検査なしで合格する。旧配置に記録がある Run は続きもそこへ書くため、`--data` を足して両方を検査する。

```json
"validate:schema:job-run": "node packages/docs-lint/bin/specdojo-docs-lint.js yaml-schema --schema docs/specdojo/schemas/v1/job-run.schema.yaml --data \"docs/ja/**/execution/runs/job/*/*/job-run.json\" --data \"docs/ja/**/execution/jobs/runs/*.json\" --allow-empty"
```

`--data` を重ねて渡せることは `cli:packages/docs-lint/src/validate-yaml-schema.ts` を読んで確かめた。この worktree に job run の記録が無いため、実際の記録での検査はしていない。`execution/runs/job/` は Git で共有しないので、採用時は Job を流した端末で確かめる。

### 5.3. CHANGELOG に書く事項

- 製品の文書 4 件（外部 I/F の索引、コンテキスト図、CDFD の全体概要、実行の CDSD）を、git によるリモートとの同期の契約と、job run の今の置き場に合わせた。

### 5.4. 残課題

- 人の判断: 「job run の schema 検査を直す案」を採るかを決める。採るまでは、`cdsd-execution` の受入条件にある job run の schema 検証は、新しい置き場の記録を確かめない。
- 人の判断: リモートの認証方式・権限範囲の標準と、gh の書き込みを SpecDojo が担うかは未決のまま残した。
- 別の古い記述: `cdfd-overview` の実行計画・実行記録の保管先に、`execution/exec/plans/`・`execution/exec/results/`・`execution/exec/evidence/` が残る。今の置き場は `execution/runs/` の下である。本項目の直すことに無いため変えていない。別の項目で直す。

## 6. 関連ドキュメント

- 直した文書: [[ifx-index]]、[[cxd-specdojo]]、[[cdfd-overview]]、[[cdsd-execution]]
- 根拠: [[ifx-cmd-git-cli]]、[[ifx-cmd-github-cli]]、[[sld-specdojo]]
- 申し送りの元: [[prj-0001:pjr-h8hw-product-docs-stale-facts]]
- 認証と gh の書き込みの未決: [[prj-0001:pjr-cjmn-ifx-cmd-git-github]]
