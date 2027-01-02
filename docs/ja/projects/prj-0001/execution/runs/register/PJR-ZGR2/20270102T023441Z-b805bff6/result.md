---
specdojo:
  id: prj-0001:xer-pjr-zgr2-20270102t023441z-b805bff6
  type: exec-result
  task_id: PJR-ZGR2
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ZGR2/20270102T023441Z-b805bff6/plan.md
  started_at: "2027-01-02T02:36:18.589Z"
  completed_at: "2027-01-02T02:42:34.829Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-docs"
---

# Edit Result

## 1. 実施内容

- `nfr-sec-ex-001` を 2027-03-31 までの期限付きの例外とする決定を、要件・受入条件・索引・テスト方針・契約一覧・設計・仕様に反映した。`SAC-SEC-04` は不合格のまま例外として扱い、期限の内に限り公開の必須の条件を満たしたとみなす。
- exec 設定ガイド（日本語・英語）に、無人で動かすときの推奨の環境の案内を足した。実機で通しての試しが済んでいないことを明記し、見本の設定ファイルは含めていない。
- 親検証の `cli` の `npm run test:docs` は失敗した（テスト 660 件中 1 件）。`tests/docs/specdojo/english-docs-japanese.test.ts` が、`docs/en/specdojo/guides/exec-config-guide.md` の 1010 行目に日本語（章名の “例外運用”）があることを検出した。
- ほかに実行された親検証（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema`）は成功した。型検査・単体テスト・結合テストなどは、該当する変更がないため非適用となった。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 親検証の安全性の例外の期限設定と、推奨の環境の案内追加に伴って更新した。追記した文面は evidence に示されていない。
- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 英語版に、無人で動かすときの推奨の環境の案内を足した。実機で通して試していないことを明記し、`source_hash` は整形後の日本語版の SHA-256 と一致する。1010 行目に残る日本語の章名が `test:docs` の失敗の原因になっている。
- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-execution-guard.md`: 例外の期限を 2027-03-31 とする決定を仕様に反映し、「期限は未決」としていた記述をそろえた。
- `cli:docs/ja/product/040-system-design/sysd-execution-security.md`: 例外の期限を 2027-03-31 とする決定を設計に反映し、「期限は未決」としていた記述をそろえた。
- `cli:docs/ja/product/060-non-functional-requirements/nfr-index.md`: `nfr-sec-ex-001` を期限付きの例外とする決定を索引に反映した。
- `cli:docs/ja/product/060-non-functional-requirements/nfr-security-safety.md`: 例外の期限（2027-03-31）、承認の記録、代わりの守り、期限を過ぎた後の扱いを要件に書いた。
- `cli:docs/ja/product/070-system-acceptance-criteria/sac-security-safety.md`: 受入条件は不合格のまま例外として記録し、期限の内だけ公開の必須の条件を満たしたとみなす扱いを反映した。
- `cli:docs/ja/product/080-test-specs/cbt-contracts.md`: 例外の期限の決定を契約一覧に反映し、「期限は未決」としていた記述をそろえた。
- `cli:docs/ja/product/080-test-specs/cbt-policy.md`: 例外の期限の決定を反映した。例外の承認の記録として、登録簿の `decision` に加え、`PO` の回答と承認を記した `question` も認める形に広げた。
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 「無人で動かすときの推奨の環境」を足した。agent を動かすコンテナと親検証をやり直すコンテナを分け、フォルダ・認証情報・通信を絞る環境の案内で、実機で通して試していないことを明記した。

## 3. 申し送り

- `cli` の `npm run test:docs` が失敗している。`docs/en/specdojo/guides/exec-config-guide.md` の 1010 行目の日本語の扱いを直し、再検証する必要がある。詳細は `parent-validation-attempt-1-cli_test-docs.log` を参照する。
- 推奨の環境の実機の試しは PJR-MTKX に残る。結果を見て、`PO` が 2027-03-31 までに隔離しての検証の形を決める。期限を過ぎたら例外として扱わない。
- 推奨の環境を用意するまで、このリポジトリの無人の実行では代わりの守りがそろっていない（今の devcontainer は認証を同じ環境に持つ）。用意する時期か、コードを実行する検査を親検証から外すかを `PO` が決める。
- `cbt-policy` は例外の記録を登録簿の `decision` に残す定めだった。承認の記録が `question` の PJR-R1YT のため、`PO` の回答と承認を記した `question` も認める形に広げた。別に `decision` を起票する運用がよければ、この 1 文を戻す。
- 該当する箇所だけを読んで変えなかった文書: `pm-quality-management-plan`、`prj-success-criteria-and-acceptance-criteria`、`sac-integrity`、`nfr-integrity`、`opd-access-management`。理由は個票の対応結果に書いた。
- 作業用の `tmp/zgr2-edit.py` は、実行も削除も許可されなかったため未使用のまま残っている。`tmp/` は commit の対象外で、worktree の削除とともに消える。

## 4. 進め方

期限付きの例外の決定を要件・受入条件と、期限を未決としていた関連文書に反映してそろえた。代わりの守りとして exec 設定ガイドに隔離した環境の案内を足し、実機の試しが済んでいないため、見本の設定ファイルは置かず未検証であることを明記した。
