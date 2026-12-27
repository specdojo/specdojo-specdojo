---
specdojo:
  id: prj-0001:pjr-797d-exec-bookkeeping-commit-consolidation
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
  registered_at: "2026-12-27T03:57:02Z"
  due_on: "2026-12-30"
  block_reason: "parent validation failed: cli:test-docs, cli:test-unit"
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

| No  | 作業                                 | 担当 | 状態 | メモ |
| --- | ------------------------------------ | ---- | ---- | ---- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | open |      |
| 2   | 直してテストを足す                   | DEV  | open |      |
| 3   | 検証し、対応結果にまとめる           | DEV  | open |      |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
