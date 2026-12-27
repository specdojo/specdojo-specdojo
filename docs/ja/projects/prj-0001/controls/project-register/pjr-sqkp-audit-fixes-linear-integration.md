---
specdojo:
  id: prj-0001:pjr-sqkp-audit-fixes-linear-integration
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-27T07:03:04Z"
  due_on: "2026-12-30"
  block_reason: "parent validation failed: lint-md-changed, cli:test-unit"
  commit_type: fix
---

# PJR-SQKP 監査で見つかった、統合の判定と commit の本文の問題を直す

## 1. 概要

公開前の監査（PJR-N12P・PJR-Y2X5）で見つかった、1 件の commit での統合・commit の本文・題名の問題を、0.22.0 の公開の前に直す。

## 2. 入力

- 監査の報告: PJR-N12P の対応結果（F1〜F6）と PJR-Y2X5 の対応結果（A-1〜A-3）。再現の手順がある
- 対象の変更は未公開（0.22.0 に入る）。PJR-797D・PJR-CRMQ・PJR-5VSS

## 3. 完了条件

- 統合済みの判定が偽装されない（N12P の F1、Y2X5 の A-1）。`Integrated-Exec-Commit:` は、統合の commit の本文の最後の段落にある runner の行だけを、行の全体の一致で読む。その commit の `Refs:` が branch の項目と合うことも確かめる。`Register-Event:` を持つ記帳の commit は候補にしない。executor の要約・待ちの理由・折り返しの後の行に同じ形を書いても、未統合の worktree と branch が消えないことを、監査の再現をテストにして固定する。schedule のタスクの統合の判定が今までどおり働くことも確かめる。
- 本文と要約から、runner が書く行（`Refs:`・`Register-Event:`・`Integrated-Exec-Commit:`・`Folded-Exec-Commits:`・`Transition:`・`Status:`・`Reason:`・`Executor:`・`Reporter:` など）が作れない（F4・A-2）。折り返しの後にも除くか、予約語の前で折り返さない。1 か所の関数にまとめる。普通の文の途中にある語は壊さない。
- `pre-merge-commit` hook が、統合した後の作業ツリーを見る（F2）。実行できる hook があるときは、1 件の統合を使わず今までの merge commit の形にする案を基本に、決めて理由を書く。hook の無いリポジトリの動きは変えない。`core.hooksPath` と lefthook で hook の入口だけがあり `pre-merge-commit` の設定が無い場合に、不要に merge commit へ戻らないかも調べる。
- 退避の直後に落ちて executor から再開しても、対応結果が消えない（F3）。衝突したときは今の個票を上書きせず、両方を残して場所を示す。
- 統合の直前に統合先が進んだとき、新しい先端で作り直す（F5）。回数に上限を置く。
- `commit.gpgSign` が有効な環境では、統合の commit に署名する（F6）。署名に失敗したときは、統合先を変えずに理由を示して止まる。
- executor が書いた題名を `commit-msg` hook が拒んだとき、run を止めずに項目の題名で 1 度だけやり直し、理由を記録に残す（A-3）。項目の題名でも拒まれたら、今までどおり止まる。指示には、そのリポジトリの直近の題名の書き出し（大文字・小文字）に合わせることを足す。
- 監査の再現は、cli の worktree に残る一時のファイルでなく、監査の個票の説明から作り直す。監査の指摘ごとに、直した場所とテストを対応結果の表にする。
- 保護された設定（`templates/` の権限の設定・指示文・skill を含む）・変更履歴のファイル・文書の `status` は変えない。変更履歴に書く事項は、対応結果の小節に書く。直しで変わる「移行の注意」の文案も書く。
- 日英の文書を同じ内容に直し、翻訳元のハッシュを更新する。`index stale-translations --strict` で古い翻訳が 0 件であることを確かめる。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。確かめは一時のリポジトリだけで行う。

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
