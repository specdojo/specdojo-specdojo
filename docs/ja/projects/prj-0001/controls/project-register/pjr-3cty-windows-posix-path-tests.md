---
specdojo:
  id: prj-0001:pjr-3cty-windows-posix-path-tests
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-09T14:38:13Z"
  due_on: "2026-12-09"
  completed_at: "2026-12-09T21:55:00Z"
  conclusion: "Windows で POSIX の絶対パスを前提にしたテスト 7 件を直し、PR #1 の Windows の CI が通った"
  derived_from:
    - PJR-W1DB
---

# PJR-3CTY Windows で POSIX の絶対パスを前提にしたテスト 7 件を直す

## 1. 概要

specdojo-cli の Windows の CI（`Onboarding / windows-git-bash`）で、ユニットテスト 7 件が POSIX の絶対パス（`/work/...`）を前提にしているため失敗する。0.15.1 の公開の PR #1 がこの必須チェックで止まっている。テストを、実行している OS の絶対パスで組み立てる形に直す。

## 2. 入力

- 利用者の判断（2026-12-09）: 案 A（todo を起票して exec run --register で直す）。0.15.1 の公開の PR #1 の必須チェック Onboarding / windows-git-bash が失敗し、publish.mjs が止まった
- 失敗のログ: <https://github.com/specdojo/specdojo-cli/actions/runs/48315910901/job/148345113509>。repo-worktree-paths.test.ts の read-only agent roots の 3 件（claude・copilot・opencode）は 12/8 の 0.15.0 の前から失敗している。record-paths.test.ts の 4 件（maskRecordValue / recordJson の 1 件、registered roots の 3 件）は J6YD で増えた
- 原因の見立て: テストが /work/... の POSIX の絶対パスを登録・期待値にしているが、Windows では実装が resolve でドライブ付き（C:\work\...）に直す。実装は Windows の C:\ の形を扱えており、テストの側の問題と見ている。実装を変える必要が分かったら、変えずに止めて理由を書く

## 3. 完了条件

- `tests/src/grade/repo-worktree-paths.test.ts` の `read-only agent roots` の 3 件（claude・copilot・opencode）が、Windows でも通る形になっている。テストのルートを `resolve` などで OS の絶対パスから作り、期待値も同じ値から組み立てる。claude の `Edit(...)`・copilot の `write(...)`・opencode の `external_directory` のキーの形は、実装（`src/grade` と `src/orchestrator/launch.ts` の該当の関数）が Windows で返す形に合わせる。
- `tests/src/shared/record-paths.test.ts` の 4 件（`maskRecordValue / recordJson` の `replaces paths in nested JSON values and keeps the record valid JSON`、`registered roots` の `keeps <repo> for an in-place run ...`・`marks the task worktree and the product repositories of a task`・`applies the replacement after credential redaction`）が、登録するルートと入力の文字列を同じ OS の絶対パスから作る形になっている。
- 直したテストが、Linux で前と同じ中身を確かめている（期待値の印 `<worktree>`・`<repo>`・`<repo:cli>`・`<specdojo>`・`~` と、置き換えた後の文字列の形は変えない）。
- `src/` の実装は変えない。実装を変えないと Windows で通せないと分かった場合は、変えずに止めて、理由と変更の案を個票の対応結果に書く。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`（cli）が通る。Windows での確かめは、オーケストレーターが push の後の CI（`Onboarding / windows-git-bash`）で行う。

2 回目（2026-12-10、push の後の Windows の CI で 1 件残った）:

- `tests/src/grade/repo-worktree-paths.test.ts` の `allows reading and denies edits for the opencode agent through its config` が Windows でも通る。原因は、ファイル全体の `beforeEach` が一時ディレクトリ（Windows の CI では `C:`）へ `chdir` した後に、テストの中の `resolve("/work/project")` が `C:\work\project` になり、`root`（収集の時点の `D:\work\specdojo-cli`）とドライブが分かれて `edit` の相対パスが作れないこと。`cwd` を `root` と同じドライブから組み立てる（例: `resolve(root, "../project")`）。
- 同じファイルの `read-only agent roots` のほかのテストも、テストの中で `chdir` に左右されるパスを作っていないことを確かめる。`src/` は変えない。

## 4. 作業内容

| No  | 作業                                                                               | 担当                  | 状態 | メモ                     |
| --- | ---------------------------------------------------------------------------------- | --------------------- | ---- | ------------------------ |
| 1   | 失敗した 7 件のテストを、OS の絶対パスから組み立てる形に直す                       | executor              | done | `src/` は変えていない    |
| 2   | Linux で 2 つのテストファイルを流し、前と同じ中身を確かめていることを確かめる      | executor              | done | 2 ファイル 29 件が通った |
| 3   | cli の feature ブランチを develop へ取り込み、push の後に Windows の CI を確かめる | specdojo-orchestrator | done | cli `4be2c33` で通った   |

## 5. 対応結果

- 実施内容: `cli:tests/src/grade/repo-worktree-paths.test.ts` の `read-only agent roots` は、ルートを `resolve` で作り、claude は `claudeRulePath`、copilot・opencode はバックスラッシュを `/` にした形を期待値にした。`cli:tests/src/shared/record-paths.test.ts` の 4 件は、登録するルートと入力を同じ `resolve` の値から作る形にした。
- `src/` は変えていない。置き換えの印と置き換え後の形は変えていない。
- 確認: Linux で 2 ファイル 29 件が通った。Windows の確認は push の後の CI で行う（作業 3）。
- 2 回目: `allows reading and denies edits for the opencode agent through its config` の `cwd` を `resolve(root, "../project")` に変え、`beforeEach` の `chdir` に左右されず `root` と同じドライブから作る形にした。同じ `describe` のほかのテストは `resolve` を `root` の定義（収集時）でしか使わず、`chdir` に左右されるパスはない。`src/` は変えていない。
- Windows の確かめ（作業 3）: cli の develop `4be2c33` の PR #1 の CI で `Onboarding / windows-git-bash` が通った（2026-12-10）。macOS の 1 通りは runner の割り当て待ちで取り消され、流し直して通った。0.15.1 はこの commit を含めて公開した（PJR-W1DB）。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
