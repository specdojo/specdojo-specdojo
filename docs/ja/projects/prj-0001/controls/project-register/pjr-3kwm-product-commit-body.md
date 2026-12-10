---
specdojo:
  id: prj-0001:pjr-3kwm-product-commit-body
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
  registered_at: "2026-12-10T11:30:04Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-10T12:04:43Z"
  conclusion: "repos[].commit_body で、executor が報告に書いた本文を commit の 1 行目と Refs: の間に入れられるようにした"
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

| No  | 作業                                                                   | 担当                  | 状態 | メモ                                                                                                                                                     |
| --- | ---------------------------------------------------------------------- | --------------------- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 設定のキーと、executor の報告の本文の欄、runner での組み立てを作る     | executor              | done | `repos[].commit_body`・`repos[].commit_body_instructions`、報告の `commit_bodies`、統合時の本文の差し込み                                                |
| 2   | executor への本文の書き方の指示を足し、テストと文書を足す              | executor              | done | 単体テスト・E2E・設定リファレンス・ブランチ運用ガイド・CHANGELOG。テストの実行は親の検証で行う                                                           |
| 3   | cli の develop へ取り込み、本文を書く設定のリポジトリで run を確かめる | specdojo-orchestrator | open | 取り込みは済み（cli `cf22744`）。本文を書く設定のリポジトリでの実際の run は、設定を使うプロジェクトが流したときに確かめる（完了条件はテストで確かめた） |

## 5. 対応結果

実施内容（変更はすべて cli リポジトリ）:

- 設定: `repos[].commit_body`（真偽値、既定 `false`）と `repos[].commit_body_instructions`（`commit_body: true` のときだけ、4000 文字まで）を足した。型・読み込み時の検査（`cli:src/shared/specdojo-config.ts`）と schema（`cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`）の両方で検査する。省略時は従来どおり本文が `Refs:` の行だけになる。
- executor の報告: `commit_bodies`（`{"repo":"<name>","body":"<本文>"}` の配列）を足した。壊れた項目は落とし、同じリポジトリは最後の本文を使う（`cli:src/exec/evidence.ts`、`cli:docs/specdojo/schemas/v1/exec-evidence.schema.yaml`）。
- executor への指示: `commit_body` のリポジトリがあるときだけ、プロンプトに「Product commit bodies」の節を足す（`cli:src/exec/task-repos.ts`）。上流の読み手に通じる言葉で書くこと、登録簿の ID・個票・plan・result・SpecDojo の内部の用語と `Refs:` の行を書かないこと、1 行 100 文字までを求め、`commit_body_instructions` をリポジトリごとに足す。register の worktree 実行と executor の再開の両方で渡す（`cli:src/exec/run/register-worktree.ts`、`cli:src/exec/run/register-resume.ts`、`cli:src/exec/run/agent-pipeline.ts`）。
- runner での組み立て: 統合時に executor の evidence から本文を読み（`cli:src/exec/pipeline-state.ts` の `recordedRunCommitBodies`）、`commit_body` のリポジトリの commit だけ 1 行目と `Refs:` の行の間に入れる（`cli:src/exec/register-product-message.ts`）。本文の `Refs:` で始まる行の除去、行末の空白・連続する空行の整理、100 文字での折り返し（空白の位置を優先、日本語は文字数で、サロゲートペアを割らない、箇条書きの続きは字下げ）を行う。merge commit には入れない。本文が無い・空のときは従来の形で commit し、止めない。`Refs: <project-id>:<PJR-XXXX>` は最後に 1 行だけ残り、`countPriorItemCommits` と追跡は変えていない。
- テスト: `cli:tests/src/exec/register-product-message.test.ts`（本文あり・設定なし・書かなかった・merge・`Refs:` の除去・折り返し）、`cli:tests/src/exec/evidence.test.ts`、`cli:tests/src/exec/task-repos.test.ts`、`cli:tests/src/shared/specdojo-config-repos.test.ts`、`cli:tests/docs/specdojo/schemas/specdojo-config-schema.test.ts`、E2E の `cli:tests/src/exec/register-pipeline-e2e-commit-body.integration.test.ts`（`merge`・`ff`・`branch-only` で本文あり、executor が書かなかった場合、設定しない場合）。
- 文書: `cli:docs/ja/specdojo/references/specdojo-config-reference.md`（キーの表と本文の書かれ方）、`cli:docs/ja/specdojo/guides/branch-workflow-guide.md`（上流へ PR を出すリポジトリの運用）、`cli:docs/ja/product/020-external-interface-specs/ifx-file-agent-evidence.yaml`、`cli:CHANGELOG.md` の Unreleased。

残課題:

- executor の環境からは cli のリポジトリでコマンドを実行できず、テスト・型検査・lint は実行していない。親の検証（`typecheck`・`lint-ts`・`test-unit`・`test-integration`・文書の検査）の結果で確かめる。
- 作業内容の 3（develop への取り込みと、本文を書く設定のリポジトリでの実 run）はオーケストレーターが行う。
- executor/reporter の pipeline を使わない register の run（単独の agent）は報告を読まないため、本文は入らない（従来の形）。必要なら別項目で扱う。

- オーケストレーターの確かめ（2026-12-10）: 設定（`commit_body`・`commit_body_instructions`）、executor の報告の `commit_bodies`、executor への指示（上流の読み手向け・登録簿の ID と内部の用語を書かない・`Refs:` を書かない・1 行 100 文字まで）、runner での整え方（`Refs:` の行・制御文字・連続する空行を除き、100 文字で折り返す）、再開での保存、省略時に今の形のままであることをコードで確かめた。親の検証 12 件が通った。cli の develop へ `cf22744` で取り込み、dist を作り直して型の検査が通った。

## 6. 関連ドキュメント

- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]（`repos[].commit_body` の設定と本文の書かれ方）
- [[specdojo:branch-workflow-guide]]（プロダクトリポジトリの統合と `Refs:` による追跡）
- 関連項目: PJR-BNMV（プロダクトの commit とブランチの形を選べるようにした）
