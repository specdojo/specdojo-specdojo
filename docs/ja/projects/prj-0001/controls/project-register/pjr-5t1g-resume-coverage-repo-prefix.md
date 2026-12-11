---
specdojo:
  id: prj-0001:pjr-5t1g-resume-coverage-repo-prefix
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-11T14:19:00Z"
  due_on: "2026-12-12"
  completed_at: "2026-12-11T14:46:16Z"
  conclusion: executor からの再開の確かめで、対応の path を対象の接頭辞でそろえて照らすようにした（cli 95904f6、未 push）
  derived_from:
    - PJR-YYHB
  commit_type: fix
  commit_scope: exec
---

# PJR-5T1G executor からの再開で、プロダクトのリポジトリの対象の対応のパスが接頭辞なしだと一致せずに止まる

## 1. 課題内容

`exec run --register --resume --resume-from executor` の確かめが、プロダクトのリポジトリのファイルを変えた対象を「変わっていない」と判断し、run を `waiting` にする。変わったファイルの一覧（evidence の `changes`）は `cli:docs/...` のように接頭辞つきで持つが、executor が報告する対象ごとの対応（target coverage）の `path` は `docs/...` のように接頭辞なしで書かれることがあり、照らし合わせで一致しない。

## 2. 入力

- 2026-12-11 の PJR-YYHB の 2 回目（--resume --resume-from executor）で起きた。`block_reason` は resumed executor target path is absent from the cumulative worktree diff で、対象は cli:docs/ja/product/090-operations/opr-docs-site-publishing.md、対応の path は docs/ja/product/090-operations/opr-docs-site-publishing.md
- evidence.json の changes は cli:docs/... の形、`target_coverage` の path は docs/... の形だった。比べるのは cli:src/exec/evidence.ts の changedEvidencePaths と、その後の changedPaths.has(path)
- 利用者の判断（2026-12-11）: 次のリリース（0.16.0）に入れる

## 3. 影響範囲

- プロダクトのリポジトリ（`repos`）のファイルを対象に含む項目を、executor から再開したとき。直しが済んでいても止まり、報告のパスに `cli:` を付けるよう指示して再開し直す手間がかかる。
- project のリポジトリだけを対象にする項目には影響しない。

## 4. 対応方針

- executor からの再開の確かめ（`cli:src/exec/evidence.ts` の対象ごとの対応と、変わったファイルの一覧の照らし合わせ）で、プロダクトのリポジトリの対象（`cli:` などの接頭辞つき）の対応の `path` が接頭辞なし（そのリポジトリからの相対のパス）で書かれていても、対象の接頭辞でそろえて一致させる。接頭辞つきで書かれた `path` も今までどおり通す。
- project のリポジトリの対象（接頭辞なし）の扱いは変えない。違うリポジトリのファイルを指す `path`（対象と接頭辞が食い違うもの）は、今までどおり一致させない。
- PJR-YYHB の 2 回目で起きた形（`changes` が `cli:docs/...`、対応の `path` が `docs/...`）を再現するユニットテストを足し、通ることを確かめる。接頭辞つきの `path`・project の対象・接頭辞の食い違いの場合も確かめる。
- `cli:CHANGELOG.md` の `[Unreleased]` の不具合修正に、利用者の目線で 1 行足す。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）が通る。

作業の分担: executor が直してテストと CHANGELOG を足し、オーケストレーターが確かめて cli の develop へ取り込む。

## 5. 対応結果

- `cli:src/exec/evidence.ts` の `validateResumedTargetCoverage` で、対象が `<repo>:` 接頭辞つきで対応の `path` が接頭辞なしのとき、対象の接頭辞を付けて変わったファイルの一覧と照らすようにした。接頭辞つきの `path`・接頭辞なしの対象は従来どおり。別の接頭辞の `path`（例: 対象 `cli:` に `vscode:...`）は一致させない。
- `cli:tests/src/exec/evidence.test.ts` に 4 ケースのユニットテストを足し、`cli:CHANGELOG.md` の `[Unreleased]` の不具合修正に 1 行足した。
- テストの実行は親の検証（`test-unit` など）で確かめる。executor のサンドボックスでは実行していない。

- オーケストレーターの確かめ（2026-12-11 夜）: 差分（`cli:src/exec/evidence.ts` の 8 行、`cli:tests/src/exec/evidence.test.ts` の 39 行、`cli:CHANGELOG.md` の 1 行）を見た。対象の接頭辞（`cli:` など）を、接頭辞の無い対応の `path` に付けてから照らす。接頭辞つきの `path`・project の対象は今までどおり。YYHB の 2 回目の形（対応の `path` が `docs/...`、変わったファイルが `cli:docs/...`）を再現するテストと、接頭辞の食い違う `path` が通らない場合のテストがある。親の検証が通った。cli の develop へ `95904f6` で取り込み、`tests/src/exec/evidence.test.ts` の 19 件が通った（push していない）。

## 6. 関連ドキュメント

- `PJR-YYHB`（発生元）。
