---
specdojo:
  id: prj-0001:pjr-ahzk-product-rerun-commit-squash
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-10T11:30:22Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-10T12:57:52Z"
  conclusion: "repos[].rerun_commit: fixup で、流し直しのプロダクトの commit を fixup! にし、rebase --autosquash で畳めるようにした"
  derived_from:
    - PJR-BNMV
  depends_on:
    - PJR-3KWM
---

# PJR-AHZK 流し直したときのプロダクトへの commit を PR の前に畳める形にする

## 1. 概要

review の項目を流し直すと、プロダクトのリポジトリに「(run N)」の commit が積み重なり、利用者が PR の前に squash している。統合先がまだ公開されていなければ前の commit に畳み、公開済みなら fixup! の commit にして rebase --autosquash で畳めるようにするなど、流し直しの commit の形を選べるようにする

## 2. 入力

- 依頼（2026-12-10、上流へ PR を出しているプロジェクトから）: 統合先が未公開なら前の commit に畳む、公開済みなら fixup! の commit にして rebase --autosquash で畳める、などの選択肢がほしい。上流の PR（<https://github.com/naoji3x/OpenFisca-Japan-specdojo/pull/518>・#519）で毎回起きている
- 利用者の判断（2026-12-10）: fixup だけを入れ、前の commit に畳む amend は作らない。merge の統合では先端が merge commit で効く場面が少なく、公開済みかの誤判断で履歴を壊す危険があるため。必要になれば後で足す。Refs: の行は残す
- 今の作り: cli:src/exec/register-product-message.ts の runSuffix と countPriorItemCommits が、同じ Refs: の前の commit を数えて「(run N)」を付ける。関連: PJR-BNMV。PJR-3KWM の本文の欄の後に流す

## 3. 完了条件

- 設定 `repos[].rerun_commit`（キーの名前は設定の命名に合わせて決めてよい）を足し、プロダクトのリポジトリごとに、同じ項目を流し直したときの commit の形を選べる。省略時は今と同じ（新しい commit に「(run N)」を付ける）。値は今の形と `fixup` の 2 つとし、前の commit に畳む（履歴を書き換える）形は作らない（利用者の判断、2026-12-10）。
- `fixup`: 流し直しの commit の 1 行目を `fixup! <同じ項目の最初の commit の 1 行目>` にし、`git rebase -i --autosquash` で最初の commit に畳める形にする。統合先の履歴は書き換えない。`Refs:` の行は残す。同じ項目の最初の commit が見つからないときは、今の形で commit し、理由を run の記録に残す。
- 流し直しの数え方（`countPriorItemCommits`）と追跡（`Refs:`）が、どちらの形でも同じ項目を数え、たどれる。PJR-3KWM の本文（ある場合）は `fixup!` の commit にも入り、畳んだ後の commit の本文にも残る。
- 2 つの形と、最初の commit が見つからない場合を、実際のリポジトリを使うテストで確かめている。`integration_strategy` の `merge`・`ff`・`branch-only` との組み合わせで、`rebase --autosquash` で畳めること（`merge` では統合先の merge commit を越えて畳めるか、畳めないならその扱い）を確かめ、結果を対応結果に書く。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md` と、プロダクトのリポジトリの運用の文書に、設定と、PR の前に `rebase --autosquash` で畳む手順を書く。CHANGELOG の Unreleased に足す。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。

## 4. 作業内容

| No  | 作業                                                                | 担当                  | 状態 | メモ                                                                                                                                                                |
| --- | ------------------------------------------------------------------- | --------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 設定のキーと、`fixup!` の 1 行目の組み立てを作る                    | executor              | done | `repos[].rerun_commit`（`numbered` / `fixup`）を足した                                                                                                              |
| 2   | 実際のリポジトリで畳めることのテストと、文書を足す                  | executor              | done | `register-rerun-commit.integration.test.ts` と設定の参照・ブランチ運用ガイド・CHANGELOG                                                                             |
| 3   | cli の develop へ取り込み、流し直しで `fixup!` になることを確かめる | specdojo-orchestrator | open | 取り込みは済み（cli `4e1f5ea`）。設定を使うリポジトリでの実際の流し直しは、そのプロジェクトが流したときに確かめる（結合テストで ff・merge・branch-only を確かめた） |

## 5. 対応結果

- 設定: `repos[].rerun_commit` を足した。値は `numbered`（既定。今と同じく `(run N)` を付ける）と `fixup` の 2 つで、amend の形は作らない。型・キー・読み込み時の検査（`cli:src/shared/specdojo-config.ts`）と JSON Schema（`cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`）に入れた。
- 組み立て（`cli:src/exec/register-product-message.ts`）: `firstItemCommitSubject` が同じ `Refs:` を持つ merge でない commit のうち 1 行目が `fixup!` で始まらない最も古いものの 1 行目を返し、`planRerunCommit`・`resolveRerunCommitPlan` が形を決める。`registerProductMessage` の `fixupOf` で 1 行目を `fixup! <最初の commit の 1 行目>` にする。autosquash の一致のため 100 文字を超えても切り詰めない。本文（PJR-3KWM）と `Refs:` の行は今と同じく入る。数え方は `countPriorItemCommits` のままで、`fixup!` の commit も同じ項目として数える。
- 最初の commit が見つからないとき（`fixup!` の commit だけが残る場合）は `(run N)` の形で commit し、理由を標準出力と run の `integrate.log` に書く（`cli:src/exec/run/register-worktree.ts`）。
- 実際のリポジトリのテスト（`cli:tests/src/exec/register-rerun-commit.integration.test.ts`）の結果:
  - 省略時は `(run 2)` の形のまま。
  - `ff`・`merge` とも、3 回の統合（1 回目と `fixup!` 2 回）の後、PR 用のブランチで `git rebase -i --autosquash <base>` を実行すると 1 つの commit に畳め、tree は統合先の先端と一致し、メッセージは最初の commit の 1 行目・本文・`Refs:` になる。`merge` では `--rebase-merges` を付けない rebase が merge commit を除いて直線に並べ直すため、merge commit を越えて畳める。統合先（`develop`）は書き換わらない。
  - `branch-only`: 保持した作業ブランチの上で再開した commit は `fixup!` になり畳める。保持したブランチを統合先へ入れずに統合先から新しく流すと、前の commit が見えず 1 回目の形になる。
  - 最初の commit がないときは理由付きで `(run 2)` の形に戻る。
  - テストの `git` の補助関数は、ほかのテストと同じく `gitEnvironment()` の環境に `GIT_SEQUENCE_EDITOR` と `GIT_EDITOR` だけを足して起動する（1 回目は `process.env` から起動し、`cli:tests/src/shared/git-environment-isolation.test.ts` で落ちたため直した）。
- 本文の扱い: git の autosquash の `fixup` は畳まれる側のメッセージだけを残す。畳んだ後の commit に残るのは最初の commit の本文と `Refs:` の行で、`fixup!` の commit 自身の本文は残らない（`fixup!` の commit には入る）。完了条件の「畳んだ後の commit の本文にも残る」をこの意味と解釈した。`fixup!` 側の本文も残すには `squash!`（畳むときに編集が要る）か `amend!` が要り、利用者の判断（fixup だけ）の外になるため作っていない。
- 文書: `cli:docs/ja/specdojo/references/specdojo-config-reference.md` の「`repos`のキー」に設定・統合方式ごとの扱い・畳む手順を、`cli:docs/ja/specdojo/guides/branch-workflow-guide.md` の「merge の方式と `Refs:` による追跡」に運用の要点を書き、`cli:CHANGELOG.md` の Unreleased に足した。
- 単体テスト: `cli:tests/src/exec/register-product-message.test.ts`・`cli:tests/src/shared/specdojo-config-repos.test.ts`・`cli:tests/docs/specdojo/schemas/specdojo-config-schema.test.ts` に足した。
- 残り: 作業内容の 3（cli の develop への取り込みと、実際の流し直しで `fixup!` になることの確認）はオーケストレーターが行う。

- オーケストレーターの確かめ（2026-12-10）: 1 回目の run は親の検証の `cli:test-unit` で、新しい結合テストの git の補助関数が `gitEnvironment()` を使っていないため `git-environment-isolation.test.ts` に落ち、指示を足して executor から再開して直した。`firstItemCommitSubject`・`planRerunCommit`、統合での `fixup!` の 1 行目と記録への下がる理由の書き込みをコードで確かめた。親の検証が通り、cli の develop へ取り込んで dist を作り直し、型の検査と関係するユニットテスト 58 件が通った。畳んだ後に残る本文は最初の commit の本文だけになる（git の `fixup` の動き）ことを利用者に伝える。

## 6. 関連ドキュメント

- [[specdojo:specdojo-config-reference]]: 設定 `repos[].rerun_commit` と畳む手順の正本。
- [[specdojo:branch-workflow-guide]]: プロダクトのリポジトリの運用での使い方。
- 関連項目: PJR-BNMV（派生元）、PJR-3KWM（commit の本文）。
