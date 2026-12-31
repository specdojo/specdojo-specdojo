---
specdojo:
  id: prj-0001:xer-pjr-paa8-20261231t143918z-51ca0d13
  type: exec-result
  task_id: PJR-PAA8
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-PAA8/20261231T143918Z-51ca0d13/plan.md
  started_at: "2026-12-31T14:39:26.309Z"
  completed_at: "2026-12-31T14:55:31.635Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- リポジトリの値の付いた `Refs:` を、再実行の回数・commit の言語の判定・統合の確かめ・`register log` / `show`・文書の履歴で、今の 2 つの形と同じように読めるようにした。書く形と設定のキーは変えていない。テストは追加したが executor は流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:src/docs/doc-history.ts`: 変更
- `cli:src/exec/product-commit-language.ts`: 変更
- `cli:src/exec/product-commit-subject.ts`: 変更
- `cli:src/exec/register-product-message.ts`: 変更
- `cli:src/exec/run/register-finalize.ts`: 変更
- `cli:src/exec/run/register-resume.ts`: 変更
- `cli:src/exec/run/register-worktree.ts`: 変更
- `cli:src/exec/worktree-ops-merge.ts`: 変更
- `cli:src/register/log.ts`: 変更
- `cli:src/register/show-command.ts`: 変更
- `cli:src/register/show.ts`: 変更
- `cli:tests/src/docs/doc-history.integration.test.ts`: 変更
- `cli:tests/src/exec/worktree-linear-integration.integration.test.ts`: 変更
- `cli:tests/src/register/log.test.ts`: 変更
- `cli:tests/src/register/show.integration.test.ts`: 変更
- `cli:tests/src/shared/specdojo-config.test.ts`: 変更
- `cli:src/shared/commit-refs.ts`: 追加
- `cli:tests/src/shared/commit-refs.integration.test.ts`: 追加
- `cli:tests/src/shared/commit-refs.test.ts`: 追加

## 3. 申し送り

- 自分の値を知らない版での扱い: プロジェクトリポジトリの全ブランチ（リモート追跡を含む）にある、値の付いた最も新しい記帳の commit から自分の値を知る。無ければ、値の付いた `Refs:` はどれも自分の項目として数えない。全部を数えると別のリポジトリの commit を誤って数え、全部を数えないと 0.25.0 との混在で再実行の回数がずれるため。統合した commit の確かめだけは、exec ブランチの先端の SHA の一致でリポジトリが決まるので、値が自分のものかを問わない。
- 残る制約: 0.25.0 の利用者の記帳を取り込んでいない手元では、その値の付いた commit を数えない。履歴ごと複製したリポジトリでは、自分の値で記帳するまで複製元の値を自分のものとみなす。
- `CHANGELOG.md` の文案（「変更」）: commit の `Refs:` を、リポジトリの値の付いた形（`Refs: a1b2c3/prj-0001:PJR-XXXX`）でも読めるようにしました。次の版から書く形で、この版は今までの形で書きます。版が混在しても再実行の回数と統合の形が変わらないよう、同じプロジェクトを使う全員が、次の版より先にこの版へ上げてください。プロダクトの commit の再実行の数え方は、`Refs: PJR-XXXX`（project ID なし）の commit も数えるようになりました（PJR-PAA8）。
- 0.25.0 で設定に値のキーを足したら、`ownRepositoryCheck` は記帳からの推定より設定の値を優先する。複数リポジトリの運用ガイドの検索の例と、commit の文の skill も 0.25.0 で直す。
- `cli:tmp/refs-check.ts` は、削除に承認が要るため空の内容で残した。Git の管理外で commit には入らない。不要なら手で消す。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-PAA8` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                | exec branch                       | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------- | --------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-PAA8` | `cli`      | `feature/refs-repository-value-b` | `feature/refs-repository-id-read` | merged    | not applicable | `10f245f14a95a4a27e56ab17c133283b07965ec1` | 2026-12-31T14:56:19.717Z |
| `prj-0001:PJR-PAA8` | `vscode`   | `develop`                         | `feature/refs-repository-id-read` | unchanged | not applicable | not applicable (no changes)                | 2026-12-31T14:56:19.717Z |

<!-- markdownlint-enable MD013 -->
