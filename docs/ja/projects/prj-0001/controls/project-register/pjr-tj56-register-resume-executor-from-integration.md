---
specdojo:
  id: prj-0001:pjr-tj56-register-resume-executor-from-integration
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
  registered_at: "2026-12-25T11:25:06Z"
  due_on: "2027-01-05"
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

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-ed0k-exec-resume-executor-from-integrate]]、[[prj-0001:pjr-6hdc-runner-commit-missing-files]]
