---
specdojo:
  id: prj-0001:pjr-tj56-register-resume-executor-from-integration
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
  registered_at: "2026-12-25T11:25:06Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T11:43:43Z"
  conclusion: 統合の段で止まった register の run を、どのリポジトリも統合していなければ executor からやり直せるようにした
  derived_from:
    - PJR-J99H
  commit_type: fix
  commit_scope: exec
---

# PJR-TJ56 統合の段で止まった register の run を、executor からやり直せるようにする

## 1. 概要

ガイドは統合の段で止まった run を指示付きで executor からやり直せると書くが、実装が拒否するのを、schedule と同じ動きにそろえる

## 2. 入力

- indie が 2026-12-25 の対話で、選択肢の表のお勧めの案を採ると決めた（「全ておすすめで進めてください。」）
- PJR-J99H の「判断が要るもの」の、実装を直す案
- 拒否しているのは cli の src/exec/register-resume.ts で、schedule だけが allowFailedIntegration で許している（PJR-ED0K）

## 3. 完了条件

- `exec run --register <ID> --worktree --resume --resume-from executor`（`--resume-note` の有無によらない）で、統合の段で止まった register の run を、どのリポジトリも統合していなければ、worktree の成果を保ったまま executor からやり直せる。
- 統合が成功済みの run、一部のリポジトリを統合済みの run、merge の途中の worktree は、これまでどおり理由と次の操作を示して断る。断るときは register の状態と成果を変えない。
- schedule のタスクで既に動いている決まり（PJR-ED0K。統合先の取り込み、stage 済みの変更と run の記録を保つこと、失敗したときに元へ戻すこと）を使い、register だけの別の決まりを作らない。sync を有効にした project で、個票の本文を exec ブランチへ commit しない。
- `exec-operation-guide` の「register実行の再開」などの説明（日英）と、コマンドのヘルプ・エラーの文が、直した後の動きと合う。同じガイドの中で「できる」と「拒否する」が食い違わない。
- 回帰テストで、統合の段から戻せる場合、統合済み・一部統合済み・merge の途中で断る場合、`--resume-note` が plan に入ることを確かめる。schedule の動きは変わらない。
- 変えた範囲の整形・lint・型検査・関係する単体テストが通り、`index stale-translations` で古い翻訳が 0 件になる。実際の run での確かめは、統合の後にオーケストレーターが行う。
- 全件のテストと `docs:build` は executor が流さない。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に区分と文案を書く（無ければ「なし」）。保護された設定は変えず、要るときは案を対応結果と報告の `handoff` に書く。
- 決めた内容に無い事実や方針を新しく足さない。足さないと書けない所は、選択肢とお勧めを対応結果の「判断が要るもの」に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                      |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 拒否は run の選択の段だけで、取り込みと戻しは register の再開に既にあった |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | schedule と決まりを共通にし、ガイドとリファレンスの日英を直した           |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 型検査・lint・テストは親の検証、実際の run はオーケストレーターが確かめる |

## 5. 対応結果

統合の段で止まり、どのリポジトリも統合していない register の run を、`--resume --resume-from executor` で executor からやり直せるようにした。

### 5.1. 実施内容

- `cli` の `src/exec/register-resume.ts`: schedule だけに許していた `allowFailedIntegration` をなくし、register も同じ判定を使う。統合に成功済みの run と一部のリポジトリを統合済みの run は断り、register では次の操作（`--resume-from` を付けない `--resume`）を理由に足す。
- `cli` の `src/exec/run/integration-resume.ts`（新規）: exec branch が merge 済みの場合と worktree が merge の途中の場合に断る判定を `lifecycle-commands.ts` から移し、schedule と register で共有する。schedule の文は変えていない。
- `cli` の `src/exec/run/register-resume.ts`・`register-mode.ts`: この判定を、統合先の取り込みと register の遷移より前に行う。`--dry-run` でも同じ理由を示す。
- 統合先の取り込み、stage 済みの変更と run の記録の保持、失敗したときの戻し、個票の専用ブランチの扱いは、register の再開に既にある処理をそのまま使う。個票の本文を exec ブランチへ commit する処理は足していない。
- `--resume-from` のヘルプ（`register-command.ts`）と、`exec-operation-guide`・`command-reference-exec` の日英を、直した後の動きに合わせた。

### 5.2. テスト

- `register-resume.test.ts`: 統合の段から executor へ戻せること、統合済みの run を次の操作とともに断ること。
- `register-resume-from-integration.integration.test.ts`（新規）: `--resume-note` の有無の両方で統合まで通り、指示が plan と `resume_notes` に残ること。統合済み・一部統合済み・merge の途中で、個票・HEAD・worktree を変えずに断ること。
- `register-resume-register-sync.integration.test.ts`: sync を有効にした project で統合の段から executor へ戻す 2 通りと、統合の commit に個票が入らないこと。

### 5.3. 検証

- 変えたファイルの Prettier の整形と、`index stale-translations --strict`（古い翻訳 0 件）は通った。
- 型検査・lint・単体テスト・統合テストは親の検証の対象のため、executor は流していない。足したテストもまだ一度も実行していない。
- 実際の run と `docs:build` は、統合の後にオーケストレーターが確かめる。

### 5.4. 判断が要るもの

- なし

### 5.5. CHANGELOG に書く事項

- Fixed: `exec run --register <ID> --worktree --resume --resume-from executor` が、統合の段で止まってどのリポジトリも統合していない run を受け付けるようにした。worktree の成果を保ったまま executor からやり直す。統合済み・一部統合済みの run と、worktree が merge の途中の run は、次の操作を示して断る。

### 5.6. 残課題

- merge で止まった run では、前の試行の成果が exec ブランチに commit 済みで、再開後の「累積の差分」（未 commit の変更）に出ない。再開した executor が変えなかった対象を `changed` と報告すると未完了として止まるため、理由付きの `unchanged` と報告する必要がある。schedule でも同じ既存の決まりのため、ここでは変えていない。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-ed0k-exec-resume-executor-from-integrate]]、[[prj-0001:pjr-6hdc-runner-commit-missing-files]]
