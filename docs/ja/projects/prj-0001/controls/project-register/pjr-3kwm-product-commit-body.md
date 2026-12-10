---
specdojo:
  id: prj-0001:pjr-3kwm-product-commit-body
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-10T11:30:04Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-BNMV
---

# PJR-3KWM プロダクトへの commit の本文に変更の理由を書けるようにする

## 1. 概要

exec run --register がプロダクトのリポジトリへ積む commit は、1 行目が commit_subject_template、本文が Refs: の行だけで、上流へ PR を出すプロジェクトでは利用者が push の前に毎回本文を書き直している。commit の本文に変更の理由を入れられるようにし、上流の PR にそのまま出せる形にする

## 2. 入力

- 依頼（2026-12-10、上流へ PR を出しているプロジェクトから）: commit の本文に変更の理由を入れたい。案は、reporter が result から本文を書く、個票に本文の節を置く、など。上流の PR（<https://github.com/naoji3x/OpenFisca-Japan-specdojo/pull/518>・#519）で毎回起きている
- 利用者の判断（2026-12-10）: Refs: の行を出さない選択は作らない。Refs: は項目とプロダクトの変更を結びつけ、流し直しの数え方（countPriorItemCommits）と追跡が頼っているため残す。本文は上流の読み手に通じる言葉で書き、登録簿の ID は Refs: の行だけに置く
- 利用者の判断（2026-12-10）: 本文の出どころは executor の報告に足す欄とする（変えた中身を一番知っているため）。reporter は機械的な result で省かれることが多く、個票の節は毎回人が書く手間が残るため採らない
- 今の作り: cli:src/exec/register-product-message.ts。関連: PJR-BNMV（プロダクトの commit とブランチの形を選べるようにした）

## 3. 完了条件

- 設定 `repos[].commit_body`（キーの名前は設定の命名に合わせて決めてよい）を足し、プロダクトのリポジトリごとに、`exec run --register` が積む commit に本文を書くかを選べる。省略時は今と同じ（本文は `Refs:` の行だけ）で、既存のプロジェクトの commit は変わらない。
- 本文を書く設定のリポジトリでは、executor の報告に、変えたリポジトリごとの commit の本文（変更の理由と要点）を書く欄を足す。runner はそれを、1 行目（`commit_subject_template`）と `Refs:` の行の間に入れる。executor が本文を書かなかったときは、今と同じ形で commit し、止めない。
- executor への指示に、本文は上流の読み手に通じる言葉で書き、登録簿の ID・個票・plan・result・SpecDojo の内部の用語を本文に含めないことを入れる。本文の言語や書き方の決まりを、リポジトリごとの設定（例: `repos[].commit_body_instructions`）で足せる。
- `Refs: <project-id>:<PJR-XXXX>` の行は、どの設定でも最後に 1 行だけ残す（利用者の判断、2026-12-10）。流し直しの数え方（`countPriorItemCommits`）と追跡は変えない。
- 本文の行の長さ・空行・末尾の扱いを整え、commitlint の body の規則（行の長さなど）を破らない。本文に `Refs:` と同じ形の行があれば取り除く。
- 本文を書く・書かない・executor が書かなかった、の 3 つの場合と、`integration_strategy` の `merge`・`ff`・`branch-only` での commit の形をテストで確かめている。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md` と、プロダクトのリポジトリの運用の文書に、設定と本文の書かれ方を書く。CHANGELOG の Unreleased に足す。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。

## 4. 作業内容

| No  | 作業                                                                   | 担当                  | 状態 | メモ |
| --- | ---------------------------------------------------------------------- | --------------------- | ---- | ---- |
| 1   | 設定のキーと、executor の報告の本文の欄、runner での組み立てを作る     | executor              | open | -    |
| 2   | executor への本文の書き方の指示を足し、テストと文書を足す              | executor              | open | -    |
| 3   | cli の develop へ取り込み、本文を書く設定のリポジトリで run を確かめる | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
