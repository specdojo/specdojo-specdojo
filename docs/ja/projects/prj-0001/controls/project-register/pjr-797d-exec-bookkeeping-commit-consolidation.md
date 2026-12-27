---
specdojo:
  id: prj-0001:pjr-797d-exec-bookkeeping-commit-consolidation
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
  registered_at: "2026-12-27T03:57:02Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-27T06:16:52Z"
  conclusion: 実行の結果を 1 件の commit にし、対応結果の転記と確認待ちへの遷移をまとめ、題名を起きたことが分かる形にした
  commit_type: feat
---

# PJR-797D register の実行の記帳の commit をまとめ、題名を分かりやすくする

## 1. 概要

1 項目の実行で残る commit を減らし、題名と本文で何が起きたか分かるようにする。

## 2. 入力

- 利用者の意見（2026-12-27）: プロジェクトリポジトリの commit は多く、細かすぎて追うのが大変。題名を分かりやすくし、回数を減らし、同じ commit はまとめたい。案を示して承認を得た
- 計測（2026-12-27、直近 7 日）: 3,830 件。sync の取り込みの merge 779、exec の結果と同じ題名の merge 709、start 404、review 309、対応結果の転記 307

## 3. 完了条件

- `exec run --register` が 1 項目につきプロジェクトリポジトリへ残す commit を減らす。実行結果の commit と、同じ題名・同じ中身の merge commit の組を 1 件にする。対応結果の転記と review への遷移を 1 件にする。変更の前後の件数を、sync の有効・無効、成功・失敗・再開の場合分けで表にする。
- start の記帳は、複数人の運用で二重の着手を防ぐため、今のまま先に共有する。1 人の運用で start を結果とまとめられるかを調べ、途中で落ちたときの復旧・ほかの端末からの見え方を含めて、まとめるかを決めて理由を書く。
- 題名は、記録の操作でなく起きたことが分かる形にする（例: `docs(register PJR-XXXX): 〇〇を実装し、確認待ちにする`）。start・review・waiting・close の題名の案を比べて決め、日英の両方で作る。本文に、変更の要点と `Refs:` を入れる。個票の内容を読まなくても、何が変わったかが分かる。
- 送信済みの履歴を書き換えない。develop と sync のブランチに rebase・squash merge を使わない。sync のブランチとの祖先関係と、`register branch-guard`・`register history`・`exec validate`・統合済みの判定（worktree の撤去、流し直し、`--resume`）が今までどおり働くことをテストで確かめる。
- まとめた記帳の途中で落ちた場合（転記の後・遷移の前など）に、再開で直る。二重に記録されない。
- プロダクトリポジトリの commit と merge の形は変えない。以前の題名を読む処理（履歴の復元・追跡）は、古い題名も読める。
- Git ブランチ運用標準・登録簿運用ガイド・ブランチワークフローガイドなど、commit の形を説明する文書を合わせる。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。利用者の手順や連携が変わるときは「移行の注意」も書く。
- 日英の文書を同じ内容に直し、翻訳元のハッシュを更新する。`index stale-translations --strict` で古い翻訳が 0 件であることを確かめる。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。確かめは一時のリポジトリだけで行う。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                       |
| --- | ------------------------------------ | ---- | ---- | -------------------------------------------------------------------------- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | done | 統合・記帳・題名を作る実装と、変更前の統合テストの通過を確かめた           |
| 2   | 直してテストを足す                   | DEV  | done | 統合を 1 件にし、転記と review をまとめ、題名を直した。テストを 3 本足した |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 変えた範囲のテスト・型検査・整形の検査・古い翻訳の検査を流した             |
| 4   | 親の検証の 3 件と題名の形を直す      | DEV  | done | 題名の文を文の表へ移し、起きたことを先頭に置く形にした                     |

## 5. 対応結果

### 5.1. 実施内容

プロダクトリポジトリ `cli` の実装・テスト・文書を変えた。プロジェクトリポジトリで変えたのはこの個票だけである。

- 統合を 1 件の commit にした。runner は、統合先の先端と exec ブランチの先端を merge した木を `git merge-tree --write-tree` で求め、統合先の先端だけを親にした commit を `git commit-tree` で作り、統合先を `git merge --ff-only` で進める。同じ題名の commit と merge commit の組は作らない。
- 統合の commit の本文に、実行の要点（executor の最終メッセージ）、状態遷移、executor・reporter、途中の commit の題名（`Folded-Exec-Commits:`）、統合した exec ブランチの先端（`Integrated-Exec-Commit: <sha>`）、`Refs:` を入れた。
- exec ブランチの先端は統合先の祖先にならないため、統合済みの判定を `Integrated-Exec-Commit:` の行でも行うようにした。worktree の撤去、残ったブランチの掃除、流し直し、`--resume`、統合後の処理の範囲がこの判定を使う。
- `sync` を有効にした project の worktree モードで、対応結果の転記と review への遷移を専用ブランチの 1 件の commit にした。runner は executor の個票の編集を task worktree の Git の管理領域へ取り置き、`register review` が同じ commit で個票へ合わせる。
- 記帳の commit の題名を、起きたことを先頭に置く形（`着手: 〇〇`）に変えた。本文に `Status:`・`Reason:`・`Register-Event:`・`Refs:` を入れた。日英の両方を register の文の表（`src/register/messages/ja.ts`・`en.ts`）に置き、設定の `output_locale` で選ぶ。
- 文書の履歴から記帳の commit を除く処理は、以前の題名と `Register-Event:` の行のどちらでも記帳と判定する。待ちの後の取り込みを読む処理（`merge <target> after wait`）は題名を変えていないため、そのまま働く。

変えたファイル（`cli` リポジトリ）:

- 実装: `src/register/messages/ja.ts`、`src/register/messages/en.ts`、`src/exec/worktree-ops-merge.ts`、`src/exec/worktree-ops.ts`、`src/exec/worktree-ops-lifecycle.ts`、`src/exec/worktree-command.ts`、`src/exec/post-integration.ts`、`src/exec/pipeline-state.ts`、`src/exec/repo-trace.ts`、`src/exec/run/register-finalize.ts`、`src/exec/run/register-state.ts`、`src/exec/run/register-sync.ts`、`src/register/register.ts`、`src/register/command-types.ts`、`src/register/transition-commands.ts`、`src/docs/doc-history.ts`
- 新しい実装: `src/register/commit-message.ts`、`src/register/ticket-response.ts`
- 新しいテスト: `tests/src/exec/worktree-linear-integration.integration.test.ts`、`tests/src/register/review-response.integration.test.ts`
- 直したテスト: `tests/src/shared/command-shape.snapshot.json`、`tests/src/register/commit-message.test.ts`、`tests/src/docs/doc-history.integration.test.ts`、`tests/src/exec/register-pipeline-e2e.integration.test.ts`、`tests/src/exec/register-pipeline-e2e-runs.integration.test.ts`、`tests/src/exec/register-pipeline-e2e-recovery.integration.test.ts`、`tests/src/exec/register-pipeline-e2e-repos.integration.test.ts`
- 文書（日英の 6 組）: `docs/ja/specdojo/guides/exec-worktree-guide.md`、`docs/ja/specdojo/guides/register-operation-guide.md`、`docs/ja/specdojo/guides/branch-workflow-guide.md`、`docs/ja/specdojo/standards/git-branching-standard.md`、`docs/ja/specdojo/references/command-reference-exec.md`、`docs/ja/specdojo/references/command-reference-register.md` と、`docs/en/` 配下の同じパス

### 5.2. commit の件数（変更の前後）

worktree モードの `exec run --register` が 1 項目で作る commit の件数。「統合先」は統合ブランチで runner が作る commit、「専用」は `sync` の register のブランチに積む commit を指す。変更後の件数は統合テストで確かめた。変更前の件数は、変更前の文書の記述とテストの期待値から取った。

| sync | 場合                   | 変更前                                                                  | 変更後                                                     |
| ---- | ---------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------------- |
| 無効 | 成功                   | 統合先 2（畳んだ 1 件と merge commit）                                  | 統合先 1                                                   |
| 無効 | 失敗                   | 統合先 1（待ちの commit）                                               | 統合先 1（件数は同じ。題名が変わる）                       |
| 無効 | 失敗の後に再開して成功 | 統合先 3（待ち 1、畳んだ 1 件、merge commit）                           | 統合先 2（待ち 1、統合 1）                                 |
| 有効 | 成功                   | 専用 3（start・転記・review）、統合先 3（畳んだ 1 件・merge・取り込み） | 専用 2（start・転記と review）、統合先 2（統合・取り込み） |
| 有効 | 失敗                   | 専用 2（start・wait）、統合先 1（待ちの commit）                        | 件数は同じ                                                 |
| 有効 | 失敗の後に再開して成功 | 専用 5、統合先 5                                                        | 専用 4（start・wait・start・転記と review）、統合先 4      |

- `sync` が有効な場合の統合先の件数には、専用ブランチの取り込みの merge commit（`chore(register): merge ...`）を含む。この merge はこの項目の範囲の外で、形を変えていない。
- 次の場合は、従来どおり畳んだ 1 件と merge commit の 2 件で統合する。統合先との間で記帳ファイルが競合する場合、exec ブランチが統合先にまだ無い commit を merge で取り込んでいる場合、Git が `git merge-tree --write-tree` を使えない場合（Git 2.38 より前）。
- in-place モード、Schedule のタスクの統合、プロダクトリポジトリの commit と merge は変えていない。

### 5.3. start をまとめるかの判断

start は今のまま、実行の前に単独で記帳する。結果とはまとめない。

- `sync` が有効な場合、start は専用ブランチへ先に push する。ほかの利用者と端末は、この commit で着手を知り、二重の着手を防ぐ。結果とまとめると、実行が終わるまでほかの端末から着手が見えない。
- 途中で落ちた場合、start が先に共有されていれば、項目が `in-progress` のまま残っていることが見え、止まった実行の見張りと `--resume` が拾える。まとめると、落ちた実行は記録に何も残らない。
- 1 人の運用（`sync` が無効）では、start は exec ブランチの checkpoint にだけ入り、統合の 1 件の commit に含まれる。統合先に start だけの commit は残らないため、まとめる対象が無い。
- `sync` を有効にした 1 人の運用で start を省く設定を足す案は、設定の分岐が増える割に減るのが 1 項目 1 件であるため、採らなかった。

### 5.4. 題名の案の比較

| 案                                     | 例                                               | 判断                                                               |
| -------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------ |
| 操作を先に書く（変更前）               | `docs(register PJR-XXXX): review 〇〇`           | 記録の操作の名前で、何が起きたかが読み取りにくい                   |
| 出来事だけを書く                       | `docs(register PJR-XXXX): 確認待ちにする`        | 項目のタイトルが無く、一覧で項目を見分けられない                   |
| タイトルの後ろに述語を続ける（1 回目） | `docs(register PJR-XXXX): 〇〇 を確認待ちにする` | タイトルが「〇〇を直す」のような文で終わると、文としてつながらない |
| 起きたことを先頭に置く（採用）         | `docs(register PJR-XXXX): 確認待ち: 〇〇`        | タイトルの形によらず読め、一覧の先頭で起きたことが分かる。短い     |

採用した題名（`<title>` は項目のタイトル）:

| 起きたこと                   | 日本語                      | 英語                             |
| ---------------------------- | --------------------------- | -------------------------------- |
| `start`                      | `着手: <title>`             | `started: <title>`               |
| `review`                     | `確認待ち: <title>`         | `ready for review: <title>`      |
| `wait`                       | `待ち: <title>`             | `on hold: <title>`               |
| `close`                      | `完了: <title>`             | `closed: <title>`                |
| decision の `close`          | `決定: <title>`             | `decided: <title>`               |
| `reject`                     | `却下: <title>`             | `rejected: <title>`              |
| `defer`                      | `見送り: <title>`           | `deferred: <title>`              |
| `reopen`                     | `再開: <title>`             | `reopened: <title>`              |
| `exec run --register` の成功 | `実行して確認待ち: <title>` | `ran, ready for review: <title>` |
| `exec run --register` の失敗 | `実行が停止: <title>`       | `run stopped: <title>`           |

- 題名の一覧は、[[specdojo:register-operation-guide|登録簿運用ガイド]] の「記帳の commit の題名と本文」に書いた。日本語版には日本語の題名、英語版には英語の題名だけを載せた。
- 題名が 100 文字を超える場合は、タイトルの末尾を切る。起きたことは先頭にあるため、必ず題名に残る。
- 完了条件の例（「〇〇を実装し、確認待ちにする」）の「実装し」は、項目の種類で言い方が変わるため、「実行して」にそろえた。何を変えたかは本文の要点に入る。
- 実行の失敗は、状態（`待ち`）でなく起きたこと（`実行が停止`）を題名にした。人が `register wait` で待ちにした commit と一覧で見分けるためである。状態の変化は本文の `Status:` の行に入る。
- 複数の項目をまとめて遷移させる場合の題名（`docs(register): <command> <ID の並び>`）と、`add`・`update` の題名は変えていない。本文に `Register-Event:` と `Refs:` の行だけを足した。

### 5.5. 迷った点と選んだ理由

- 統合を 1 件にする方法は、統合先を fast-forward で進めるだけの形を選んだ。統合先と `sync` のブランチの既存の commit は書き換えず、rebase と squash merge は使っていない。exec ブランチと task worktree にも触れない。exec ブランチは送信しない手元のブランチで、統合の後に消す。
- merge commit を作らないため、`pre-merge-commit` hook は runner が `git hook run` で merge 後の木に対して流す。hook が拒んだ場合は統合先を変えずに止まる。`commit-msg` hook は流れない。統合の題名は runner が作るため、影響は小さいと判断した。
- exec ブランチが統合先に無い commit を merge で取り込んでいる場合は、祖先関係を残すために merge commit の形へ戻すようにした。`sync` のブランチとの祖先関係を失わないためである。
- 転記と review をまとめた記帳が、統合の失敗で review へ進めなかった場合は、取り置いた編集を task worktree の個票へ戻す。待ちと再開は、変更前の「転記の前に止まった」場合と同じ動きになる。
- commit の後で実行が止まった場合の再開は、`register review` が「すでに review」であることを見て遷移を記録せず、同じ編集の取り込みも変化なしになる。
- 専用の worktree に記帳を書いた後、commit の前にプロセスが落ちた場合は、変更前からある復旧（登録簿運用ガイドの「同期の失敗から復旧する」）の対象のままである。取り置いた編集は review が終わるまで残るため、復旧の後の再開で入る。この落ち方を再現するテストは足していない。

### 5.6. 検証

確かめは、テストが作る一時のリポジトリだけで行った。

- 変更前の基準: `register-pipeline-e2e-runs` と `register-resume-register-sync` の統合テスト 20 件が通過。
- 新しいテスト: `worktree-linear-integration`（4 件。1 件の統合・merge commit への fallback・hook の拒否・残ったブランチの掃除）と `review-response`（1 件。転記と review を 1 件にし、再実行で二重に記録しない）が通過。
- `register-pipeline-e2e` の `sync` の場合に、専用ブランチが統合先の祖先であること、`register branch-guard`・`exec validate --records-only`・`register history` が通ることの確認を足し、通過。
- `tests/src/exec` の register・worktree・job・release などの統合テスト 49 ファイルと、`tests/src/register` の統合テスト 21 ファイル 160 件が通過。`register-resume-register-sync` の 7 つの再開の場合で、対応結果が 1 回だけ入ることを確かめた。
- 単体テスト（register・worktree・run など 73 ファイル 1335 件）が通過。型検査（`npm run typecheck`）が通過。
- 整形の検査（`npm run format:check`）は、変えたファイルに指摘なし。`.github/dependabot.yml` の 1 件は変更前からの指摘で、触っていない。
- `index stale-translations --strict` は、翻訳 469 件のうち古いものが 0 件。
- 再開後（親の検証で落ちた 3 件の直し）:
  - `tests/tools/check-japanese-literals.test.ts`: 題名の文を `src/register/messages/ja.ts`・`en.ts` へ移し、通過。
  - `tests/docs/specdojo/english-docs-japanese.test.ts`: 英語版の表から日本語の題名の列を除き、通過。`tests/docs/specdojo/translations.test.ts` も通過。
  - `tests/src/shared/command-shape.test.ts`: 差は `register review` に足した `--response-file <path>` と `--skip-if-review` の 2 つだけで、意図した追加（help に出さない runner 向けの受け口）である。stable の互換を壊す差は無く、スナップショットを更新して通過。
  - 題名を変えた後、単体 4 ファイル 78 件（`commit-message`・`message-catalogs` を含む）、統合 7 ファイル 69 件（`register-pipeline-e2e` の 4 本・`review-response`・`doc-history`・`worktree-linear-integration`）が通過。`npm run format:check` は変更前からの `.github/dependabot.yml` の 1 件だけ。
  - 翻訳元のハッシュは、直した日本語の 3 文書（登録簿運用ガイド・Git ブランチ運用標準・コマンドリファレンス（register））の内容で更新した。
- 全件のテストと lint は親の検証で確かめる。

### 5.7. CHANGELOG に書く事項

- 区分: Changed
  - `exec run --register` の worktree モードは、プロジェクトリポジトリの統合先へ 1 項目につき 1 件の commit を入れる。同じ題名の merge commit を作らない。競合の解決が要る場合などは、従来どおり merge commit になる。
  - `sync` を有効にした project の worktree モードは、対応結果の転記と review への遷移を専用ブランチの 1 件の commit にする。
  - register の状態遷移の commit の既定の題名を、起きたことを書く形に変えた（例: `docs(register PJR-XXXX): 確認待ち: <title>`）。本文に `Status:`・`Reason:`・`Register-Event:`・`Refs:` が入る。失敗の commit の題名は `exec(register PJR-XXXX): 実行が停止: <title>` になる。
- 区分: Added
  - 統合の commit の本文に、実行の要点と `Integrated-Exec-Commit:` の行が入る。

### 5.8. 移行の注意

- 以前の題名（`docs(register <ID>): start <title>`、`exec(register <ID>): wait`、`exec(register): publish response for <file>` など）を `git log --grep` などで探している手順やスクリプトは、新しい題名か、本文の `Register-Event:` の行で探すように直す。以前の commit は履歴にそのまま残る。
- register 項目の統合の commit が merge commit であること（親が 2 つ、`HEAD^2` が exec ブランチ）を前提にした手順は使えなくなる。統合した exec ブランチの先端は、本文の `Integrated-Exec-Commit:` の行で分かる。
- 統合の題名を `commit-msg` hook で検査している場合、register 項目の統合の commit にはその hook が流れない。`pre-merge-commit` hook は今までどおり流れる。
- Git が 2.38 より前の環境では、1 件の統合ができず、従来の形（2 件）になる。

### 5.9. 残課題

- 翻訳元のハッシュは、直した後の日本語の文書の内容で更新した。変更前の時点で 6 件の翻訳が最新だったかは、この作業では確かめていない。
- 作業用のファイル `tmp/pjr797d/edit1.py` が project の worktree に残っている。未使用で、削除の操作が許可されなかった。取り込みの前に消す。
- in-place モードは、対応結果の転記と review を別の commit にしたままである。まとめる場合は別の項目で扱う。

## 6. 関連ドキュメント

- [[specdojo:exec-worktree-guide|exec worktree運用ガイド]]: 「自動実行の merge」に、1 件の統合と merge commit になる場合を書いた。
- [[specdojo:register-operation-guide|登録簿運用ガイド]]: 「記帳の commit の題名と本文」を足した。
- [[specdojo:branch-workflow-guide|ブランチワークフローガイド]]: 統合先に増える commit の表を直した。
- [[specdojo:git-branching-standard|Gitブランチ運用標準]]: 層 1 の統合の形と、commit メッセージ規約を直した。
- [[specdojo:command-reference-exec|CLIコマンドリファレンス（exec）]]: `exec run` の commit の内訳を直した。
- [[specdojo:command-reference-register|CLIコマンドリファレンス（register）]]: 状態遷移の既定の件名を直した。
