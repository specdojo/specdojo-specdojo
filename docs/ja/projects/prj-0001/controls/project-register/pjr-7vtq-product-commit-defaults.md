---
specdojo:
  id: prj-0001:pjr-7vtq-product-commit-defaults
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-26T23:51:11Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-27T00:37:25Z"
  conclusion: プロダクトの作業ブランチ・commit・merge の既定を、一般的な形に変えた
  derived_from:
    - PJR-QFTZ
---

# PJR-7VTQ プロダクトの commit・merge・ブランチ名の既定を一般的な形に変える

## 1. 概要

プロダクトのリポジトリの commit・merge・作業ブランチの名前の既定を、設定が無くても一般的な形になる値へ変える（PJR-QFTZ の案 A）。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- プロダクトのリポジトリの設定が無いときの既定が次になる: `branch_template` は `feature/{topic}`、`commit_subject_template` は `{type}({scope}): {title}`（範囲がなければ括弧ごと省く）、`merge_message_template` は `Merge branch '{branch}' into {target}`、`commit_body` は `true`。設定に書いた値は今までどおり優先する。
- 末尾の `Refs:` は常に付ける。SpecDojo 自身の記帳の commit と、プロジェクトリポジトリの作業ブランチ・commit の形は変えない。
- 版を上げる前に始まった run の再開では、記録済みのブランチ名を使い続ける。新しい既定の名前が手で作ったブランチと重なるときは、作業を始める前に、直し方を示して止まる。どちらもテストがある。
- `topic` や `type` が無い項目、schedule のタスク、Job でも、空や不正なブランチ名・題にならない。
- 設定リファレンスと関係するガイド・標準（日英）の既定の説明が実装と合い、元の形へ戻す設定の値がそのまま写せる形で載っている。スキーマの既定値の説明も合う。
- 対応結果の「CHANGELOG に書く事項」に、変更の文案と、元の形へ戻す設定を含む移行の注意の文案を書いてある。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                                                                                        |
| --- | ------------------------------------ | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | done | 既定は `cli:src/exec/product-branches.ts`・`cli:src/exec/task-repos.ts`・`cli:src/exec/register-product-message.ts` の 3 か所で決まっていた |
| 2   | 直してテストを足す                   | DEV  | done | 既定値・再開・重なり・空の topic や題のテストを足し、既存の期待値を新しい既定に合わせた                                                     |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 変えた範囲の型検査・単体・結合・スキーマのテストと整形を流した。全件のテストと lint は親の検証で確かめる                                    |

## 5. 対応結果

### 5.1. 実施内容

プロダクトのリポジトリ（`repos[]`）に書式の設定が無いときの既定を、PJR-QFTZ の案 A の 4 つの値に変えた。設定に書いた値は今までどおり優先する。

| 設定                      | 新しい既定                              | 以前の既定                     |
| ------------------------- | --------------------------------------- | ------------------------------ |
| `branch_template`         | `feature/{topic}`                       | `exec/{project}-{id}`          |
| `commit_subject_template` | `{type}({scope}): {title}`              | `exec(register {id}): {title}` |
| `merge_message_template`  | `Merge branch '{branch}' into {target}` | `exec(register {id}): {title}` |
| `commit_body`             | `true`                                  | `false`                        |

- 末尾の `Refs:` は常に付く。プロジェクトリポジトリの作業ブランチ（`exec/<project-id>-<ID>`）と、SpecDojo の記帳の commit（`exec(register <ID>): …`）は変えていない。
- 再開では記録済みのブランチ名を使い続ける。記録の無い古い run も、残っている `exec/...` のブランチを使い続ける（`productBranchForTask` が記録に加えて旧名のブランチも探すようにした）。
- 新しい既定の名前が手で作ったブランチと重なるときは、register の start と worktree の作成より前に止まる。メッセージは topic の変更・`exec run --branch <repo>=<name>`・`repos[].branch_template` の 3 つの直し方を示す。
- 既定の `feature/{topic}` に限り、topic のうちブランチ名に使えない文字を `-` に置き換え、空になるときは小文字の ID、それも空なら `task` を使う。タイトルが空の項目は、題と `{title}` に項目の ID を使う。type は既定対応に無ければ `chore` になる（既存の動き）。schedule のタスクは task ID の小文字が topic になる（例: `feature/t-doc-010`）。Job の子の項目は register の経路を通るため、個票の topic を使う。
- `commit_body` の既定が `true` になったため、`commit_body_instructions` は `commit_body` を書かなくても指定できる。`commit_body: false` と一緒には指定できない（設定の検証とスキーマの両方）。
- `project move --check` の `exec-worktrees` は、プロダクトのブランチを runner の記録（その project の項目のもの）からも拾う。既定の名前が project 名を含まなくなったためである。

### 5.2. 変更したファイル

実装（`cli`）:

- `cli:src/shared/branch-template.ts`: `DEFAULT_PRODUCT_BRANCH_TEMPLATE` と、既定の topic を有効な名前にする `defaultBranchTopic` を足した。
- `cli:src/exec/product-branches.ts`・`cli:src/exec/task-repos.ts`: 設定が無いときに `feature/{topic}` を使う。再開では旧名のブランチも引き継ぐ。本文の指示は `commit_body: false` 以外のリポジトリに出す。
- `cli:src/exec/register-product-message.ts`: commit と merge の題の既定、本文の既定、空のタイトルの扱い。
- `cli:src/exec/product-branch-records.ts`: 名前が重なったときのメッセージに `repos[].branch_template` を足した。
- `cli:src/shared/specdojo-config.ts`: `commit_body_instructions` の検証と、型の説明。
- `cli:src/project/move-check.ts`: プロダクトのブランチを記録からも拾う。
- `cli:src/exec/run/register-finalize.ts`: コメントだけ。

スキーマと文書（`cli`）:

- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 4 つの既定値と説明、`commit_body_instructions` の条件。
- `cli:docs/specdojo/schemas/v1/exec-evidence.schema.yaml`・`cli:docs/ja/product/020-external-interface-specs/ifx-file-agent-evidence.yaml`: `commit_bodies` を使う条件の説明。
- 日本語と英語の両方: `specdojo-config-reference.md`（既定の表・元の形へ戻す設定・名前の決まり）、`command-reference-exec.md`、`command-reference-setup.md`、`multi-repository-guide.md`、`branch-workflow-guide.md`、`project-move-guide.md`、`git-branching-standard.md`。英語版は翻訳元のハッシュと日付を更新した。

テスト（`cli`）:

- `cli:tests/src/exec/register-product-message.test.ts`: 既定の題、元の形へ戻す設定、空のタイトルと未知の type、本文の既定。
- `cli:tests/src/exec/task-repos.integration.test.ts`: 版上げ前の run の再開（記録あり・記録なし）、既定の名前が空や不正にならないこと、手で作ったブランチと重なったときに作業の前に止まること。
- `cli:tests/src/project/move-check.integration.test.ts`: 記録からその project のブランチだけを拾うこと。
- 既定の変更に合わせて期待値を直したもの: `task-repos.test.ts`、`specdojo-config-repos.test.ts`、`specdojo-config-schema.test.ts`、`register-pipeline-e2e-fixture.ts`、`register-pipeline-e2e-repos.integration.test.ts`、`register-pipeline-e2e-commit-body.integration.test.ts`、`register-pipeline-e2e-recovery.integration.test.ts`、`pipeline-e2e-resume-repos.integration.test.ts`。

### 5.3. CHANGELOG に書く事項

変更履歴のファイルは変えていない。次の文案を `cli:CHANGELOG.md` の `[Unreleased]` に足す。

「変更」の文案:

```markdown
- プロダクトのリポジトリ（`repos`）に書式の設定が無いときの既定を、一般的な形に変えました。作業ブランチは `feature/{topic}`、commit の 1 行目は `{type}({scope}): {title}`（scope が無ければ括弧ごと省く。例: `feat: 機能追加`）、merge commit は `Merge branch '{branch}' into {target}` になり、executor が報告した変更の理由が commit の本文に入ります（`commit_body` の既定が `true`）。末尾の `Refs:` はこれまでどおり付きます。設定に書いた値、SpecDojo の記帳の commit、プロジェクトリポジトリの作業ブランチ（`exec/<project-id>-<ID>`）は変わりません。`commit_body_instructions` は `commit_body` を書かなくても指定できます。`project move --check` は、プロダクトの作業ブランチを runner の記録からも拾います（PJR-7VTQ）。
```

「移行の注意」の文案:

````markdown
- `repos` に `branch_template`・`commit_subject_template`・`merge_message_template`・`commit_body` を書いていないプロダクトのリポジトリでは、更新の後の run から、作業ブランチ・commit・merge commit の形が変わります。以前の形（`exec/<project-id>-<ID>` と `exec(register <ID>): <タイトル>`、本文なし）を保つ場合は、`repos` の要素に次の 4 つを足してください。

  ```json
  {
    "branch_template": "exec/{project}-{id}",
    "commit_subject_template": "exec(register {id}): {title}",
    "merge_message_template": "exec(register {id}): {title}",
    "commit_body": false
  }
  ```

  更新の前に始めた run は、再開しても同じ作業ブランチ（`exec/...`）を使い続けます。新しい既定の `feature/<topic>` が、手で作ったブランチと同じ名前になると、run は作業を始める前に止まります。個票の topic を変えるか、`exec run --branch <repo>=<name>` か `branch_template` で名前を変えてください。作業ブランチの名前で CI・ブランチ保護・片付けのスクリプトを分けている場合（`exec/*` を対象にしている場合）は、対象を見直してください（PJR-7VTQ）。
````

### 5.4. 迷った点と選んだ理由

- topic の置き換えは既定の `feature/{topic}` だけにした。設定した `branch_template` は、不正な名前で止まり自動で直さない今の動き（設定リファレンスに明記）を保つためである。
- schedule のタスクがプロダクトへ積む commit の題（`exec(<task-id>): <名前>`）は変えていない。題と merge のテンプレートは register の exec だけに適用する設定で、PJR-QFTZ の対象も `exec run --register` の commit である。作業ブランチ名は schedule のタスクにも `branch_template` が適用されるため、既定も `feature/<task-id の小文字>` になる。
- `commit_body_instructions` に `commit_body: true` を求める検証は、既定が `true` になると意味を失うため、`false` との併用だけを拒む形に変えた。
- クイックスタートガイドとユースケースガイドは、設定を明示して書く例であり既定の説明ではないため、変えていない。値は新しい既定と同じである。
- 英語版の翻訳元のハッシュは、整形後の日本語版から計算して更新した。この環境ではプロダクトのリポジトリで git を使えず、変更前のハッシュが日本語版と合っていたかは確かめていない。

### 5.5. 検証

- `npx tsc -b --noEmit`（`cli`）: 成功。
- 単体: `register-product-message.test.ts`・`task-repos.test.ts`・`specdojo-config-repos.test.ts`・`move-check.test.ts`・`tests/src/docs` の 17 ファイル 377 件が成功。
- スキーマ: `specdojo-config-schema.test.ts` の 76 件が成功。
- 結合: `tests/src/exec` と `tests/src/project` の 71 ファイル 635 件が成功。その後に足した `move-check.integration.test.ts` の 3 件も成功。
- 変えた TypeScript・YAML・Markdown に `npx prettier --write` を流した。
- 全件のテストと lint は親の検証で確かめる。

### 5.6. 残課題と申し送り

- `cli:CHANGELOG.md` へ「CHANGELOG に書く事項」の文案を足す（この項目では変えない決まりのため）。
- prj-0001 の `cli`・`vscode` と prj-0002 の未設定のリポジトリは、この版を使い始めた run から新しい形になる。保護された設定は変えていない。以前の形を保つ場合は、上の 4 つの設定を足す。
- オーケストレーターがプロダクトに手で切る `feature/<topic>` と、個票の topic が同じ名前だと、run は開始前に止まる。統合先に使うブランチの名前を topic と変えるか、`--branch` を使う。
- `guarded-push --repo` は `feature/<topic>` を送れるため、`branch-only` で残した既定の作業ブランチも送れる範囲に入る。以前の `exec/*` は送れなかった。送る範囲を変えるかは、この項目では決めていない。
- `specdojo-onboarding` の skill がリポジトリを足す手順に書式の設定が無い点（PJR-QFTZ の入力）は、既定が一般的な形になったため、手順の変更は要らない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-qftz-product-message-defaults]]: 既定を変える決定（案 A）
- [[specdojo:specdojo-config-reference]]: 既定値と、元の形へ戻す設定の正本
- [[specdojo:git-branching-standard]]: プロダクトの作業ブランチの名前
