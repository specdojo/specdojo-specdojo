---
specdojo:
  id: prj-0001:pjr-j6yd-run-records-no-absolute-paths
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-08T22:49:57Z"
  due_on: "2026-12-17"
  block_reason: "integrate failed: uncommitted=1; log=docs/ja/projects/prj-0001/execution/runs/register/PJR-J6YD/20261209T103851Z-0cf0f349/integrate.log; files=docs/ja/projects/prj-0001/execution/runs/register/PJR-J6YD/20261209T103851Z-0cf0f349/plan.md"
---

# PJR-J6YD 実行記録に絶対パスを残さない

## 1. 概要

runner が `execution/` の下へ書く実行記録（`evidence.json`・各ログ・`job-run.json`・`exec/trials` など）に、worktree や cwd の絶対パスが残り、PC やフォルダ名が git に入る。主な経路は、親の検証のツールの出力、runner が JSON の値として書くパス、agent の出力である。今後の記録では、書く前にパスを印へ置き換え、読み戻す値は読むときに解決する。既存の記録は直さない。

## 2. 入力

- 2026-12-09 時点で prj-0001 の commit 済みの実行記録の約 3,800 ファイルに /workspaces/... の絶対パスがある。主に evidence.json（約 2,800）、executor.log、parent-validation の log、job-run.json、exec/events、exec/trials、watch/diagnoses。項目は `limit_worktree`・worktree・cwd など
- 利用者の方針: devcontainer では絶対パスでも問題ないため既存の記録は直さない。今後の記録で発生しないようにすればよい
- PJR-D209（worktree の npm link と C9ST のパスの直し）とは別の項目として扱う

## 3. 完了条件

- runner が `execution/` の下へ書く実行記録（`evidence*.json`・`executor*.log`・`reporter*.log`・`parent-validation-*.log`・`step-*.log`・`job-run.json`・`exec/events`・`exec/trials`・`watch/diagnoses` など）に、その PC の絶対パスを書かない。書く前に次の置き換えを通す。
  - task worktree のルートは `<worktree>`、本体の作業ツリーのルートは `<repo>`、`repos` の各リポジトリとその worktree は `<repo:<name>>`、実行中の SpecDojo のパッケージのルートは `<specdojo>`、利用者のホームは `~` とする。印の綴りは executor が決め、理由を個票の対応結果に書く。
  - 置き換えは、ツールの出力（親の検証の lint・vitest・schema 検査の出力など）と agent の出力の文中のパス、JSON の値（`worktree`・`cwd`・`command` など）の両方に効く。
- runner が記録から読み戻す値（`limit_worktree` など、再開や片付けで場所を引く値）は、印のまま保存し、読むときに今の PC のパスへ解決する。既存の記録の絶対パスも今までどおり読める。
- 既存の記録は書き換えない。devcontainer の中かどうかで振る舞いを分けない。
- 人や agent が書く plan・result・個票の本文は置き換えの対象にしない。runner が生成する plan の文面に絶対パスを入れない。
- 単体テストで、置き換え（worktree・本体・`repos`・パッケージ・ホーム、Windows の区切りと大文字小文字）、読み戻し（印と既存の絶対パスの両方）、置き換え後も記録の JSON が壊れないことを確かめる。
- 実行記録の置き場と形を説明するガイドに、記録のパスの印を書く。
- 型検査・lint・単体テストを作業の中で流し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作って区分と行の文案を書く（prj-0001 の運用メモの決まり）。
- 統合の後、オーケストレーターが dist を作り直し、specdojo-specdojo から `--worktree` の run を 1 件流して、その run が commit した実行記録に `/workspaces/` などの絶対パスが無いことを `git grep` で確かめる。

## 4. 作業内容

| No  | 作業                                                                       | 担当                  | 状態 | メモ |
| --- | -------------------------------------------------------------------------- | --------------------- | ---- | ---- |
| 1   | 実行記録を書く箇所を洗い出し、書く前の置き換えを 1 か所に集める            | executor              | open | -    |
| 2   | 読み戻す値（`limit_worktree` など）を印で保存し、読むときに解決する        | executor              | open | -    |
| 3   | 単体テストとガイドを直す                                                   | executor              | open | -    |
| 4   | 統合の後に worktree の run を 1 件流し、記録に絶対パスが無いことを確かめる | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
