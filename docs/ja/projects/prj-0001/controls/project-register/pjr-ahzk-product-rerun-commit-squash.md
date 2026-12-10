---
specdojo:
  id: prj-0001:pjr-ahzk-product-rerun-commit-squash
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
  registered_at: "2026-12-10T11:30:22Z"
  due_on: "2026-12-17"
  block_reason: "parent validation failed: cli:test-unit"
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

| No  | 作業                                                                | 担当                  | 状態 | メモ                |
| --- | ------------------------------------------------------------------- | --------------------- | ---- | ------------------- |
| 1   | 設定のキーと、`fixup!` の 1 行目の組み立てを作る                    | executor              | open | PJR-3KWM の後に流す |
| 2   | 実際のリポジトリで畳めることのテストと、文書を足す                  | executor              | open | -                   |
| 3   | cli の develop へ取り込み、流し直しで `fixup!` になることを確かめる | specdojo-orchestrator | open | -                   |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
