---
specdojo:
  id: prj-0001:xer-pjr-5vss-20261227t043322z-4d17cd86
  type: exec-result
  task_id: PJR-5VSS
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-5VSS/20261227T043322Z-4d17cd86/plan.md
  started_at: "2026-12-27T04:33:31.218Z"
  completed_at: "2026-12-27T04:50:45.294Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-unit"
---

# Edit Result

## 1. 実施内容

- executor が報告の `commit_subjects` に書いた変更の要約を、プロダクトの commit の 1 行目の `{title}` に使うようにした。使えない案は理由を記録し、項目の題名に戻す。
- 設定 `repos[].commit_subject_source` を追加した。既定は `change` で、`item` にすると今までの形になる。テスト、schema、日英の文書も足し、個票の対応結果を記入した。
- 親 runner の検証では、`cli` の `npm run test:unit`（全件実行）が失敗した。出力の抜粋では、`tests/tools/check-japanese-literals.test.ts` の失敗に `src/exec/product-commit-subject.ts` の 122 行目と 160 行目の文字列が挙がっている。
- 同じ `cli` の `typecheck`、`lint:ts`（エラー 0 件、警告 57 件）、`test:integration`、`test:docs`、`validate:schema` は通った。executor が実行した変更範囲の 11 ファイル 357 件のテストも通った。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/branch-workflow-guide.md`: commit の題名の付け方の変更に合わせて、英語のブランチ運用ガイドを更新した。
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 設定 `repos[].commit_subject_source` の追加に合わせて、英語の設定リファレンスを更新した。
- `cli:docs/ja/product/020-external-interface-specs/ifx-file-agent-evidence.yaml`: 変更の要約を報告する `commit_subjects` に関わる、agent evidence のインターフェース仕様を更新した。
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: commit の題名の付け方の変更に合わせて、日本語のブランチ運用ガイドを更新した。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 設定 `repos[].commit_subject_source` の追加に合わせて、日本語の設定リファレンスを更新した。
- `cli:docs/specdojo/schemas/v1/exec-evidence.schema.yaml`: 変更の要約の報告に合わせて、executor evidence の schema を更新した。
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 設定 `repos[].commit_subject_source` に合わせて、設定の schema を更新した。
- `cli:src/exec/evidence.ts`: 報告の `commit_subjects` を扱うための、evidence 処理の変更。
- `cli:src/exec/pipeline-state.ts`: 題名を変更の要約から付ける対応に伴う、pipeline の状態の処理の変更。
- `cli:src/exec/register-product-message.ts`: プロダクトの commit の `{title}` に変更の要約を使う対応に伴う、commit メッセージの組み立ての変更。
- `cli:src/exec/repo-integration.ts`: 題名を変更の要約から付ける対応に伴う、リポジトリ統合の処理の変更。
- `cli:src/exec/run/agent-pipeline.ts`: 題名を変更の要約から付ける対応に伴う、agent pipeline の変更。
- `cli:src/exec/run/mode-shared.ts`: 題名を変更の要約から付ける対応に伴う、実行モード共通処理の変更。
- `cli:src/exec/run/register-finalize.ts`: 題名を変更の要約から付ける対応に伴う、登録簿 run の仕上げ処理の変更。
- `cli:src/exec/run/register-resume.ts`: 題名を変更の要約から付ける対応に伴う、登録簿 run の再開処理の変更。
- `cli:src/exec/run/register-worktree.ts`: 題名を変更の要約から付ける対応に伴う、登録簿 run の worktree 処理の変更。
- `cli:src/shared/specdojo-config.ts`: 設定 `repos[].commit_subject_source`（既定 `change`、`item` で今までの形）を扱う変更。
- `cli:tests/docs/specdojo/schemas/specdojo-config-schema.test.ts`: 設定の schema の変更に対応するテストを更新した。
- `cli:tests/src/exec/evidence.test.ts`: evidence の処理の変更に対応するテストを更新した。
- `cli:tests/src/exec/register-pipeline-e2e-fixture.ts`: 登録簿 pipeline の E2E テストで使う fixture を更新した。
- `cli:tests/src/shared/specdojo-config-repos.test.ts`: `repos` の設定の変更に対応するテストを更新した。
- `cli:src/exec/product-commit-subject.ts`: 変更の要約からプロダクトの commit の題名を決める処理の新規ファイル。runner の `test:unit` の日本語文字列の検査で、このファイルの 122 行目と 160 行目が挙がっている。
- `cli:tests/src/exec/product-commit-subject.test.ts`: commit の題名を決める処理の新規テスト。
- `cli:tests/src/exec/register-commit-subject.integration.test.ts`: 登録簿 run の commit の題名を確かめる、新規の結合テスト。
- `cli:tests/src/exec/register-pipeline-e2e-commit-subject.integration.test.ts`: pipeline を通した commit の題名を確かめる、新規の E2E 結合テスト。

## 3. 申し送り

- 親 runner の `cli` の `npm run test:unit` が失敗しているため、対応が必要である。出力の抜粋では `tests/tools/check-japanese-literals.test.ts` が失敗し、`src/exec/product-commit-subject.ts` の 122 行目と 160 行目が挙がっている。全文は run の `parent-validation-attempt-1-cli_test-unit.log` で確認できる。
- 0.22.0 の CHANGELOG への転記が残っている。区分・文案・移行の注意は、個票の対応結果の「CHANGELOG に書く事項」にある。
- 設定を書いていない既存のリポジトリは、更新の後の run から commit の題名が変わる。以前の形に戻す設定を入れているリポジトリも、題名を保つには `"commit_subject_source": "item"` を足す必要がある。
- 内部の用語の検査は `SpecDojo` や `plan.md` など明らかなものに限った。「登録簿」「個票」「ticket」「plan」はプロダクト自身の言葉でもあるため、指示の文で避けるよう求めるだけにした。
- 実際の agent が書く題名の質は確かめていない。0.22.0 の前に、実際の run の commit を見て確かめるとよい。
- worktree の `tmp/patch.py` は、使わなかった作業用のファイルを空にしたもの。削除の許可がなく残っている。`tmp/` 配下のため commit には入らない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` script がない。）

## 4. 進め方

executor が報告する変更の要約を題名の案として使い、使えない場合は項目の題名に戻す形にした。以前の形は設定 `repos[].commit_subject_source` の `item` で選べる。
