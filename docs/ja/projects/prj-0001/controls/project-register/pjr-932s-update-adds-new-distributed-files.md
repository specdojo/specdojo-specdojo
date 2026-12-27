---
specdojo:
  id: prj-0001:pjr-932s-update-adds-new-distributed-files
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T07:26:36Z"
  due_on: "2026-12-30"
  commit_type: fix
---

# PJR-932S update が、新しく配るファイルを足し、足りないことを知らせる

## 1. 概要

更新で新しく配るファイル（0.22.0 では skill specdojo-commit-message）が、一括の更新では入らず、起動時の注意にも数えられないため、足りないまま気づけない。

## 2. 入力

- 利用者の問い（2026-12-27）: 0.22.0 のリリースに向けて specdojo update の修正は必要ないか
- 0.21.0 から 0.22.0 の候補への更新で確かめた事実: 対話の y では skill が入る。--apply-unmodified では入らず、brief の注意は 8 件（足りない 2 件を含まない）と出て、流した後は注意が消える

## 3. 完了条件

- `update --files-only --apply-unmodified` が、手元に無く、配布の記録（`.specdojo/distributed-files.json`）にも無いファイルを、新しく配るファイルとして足す。記録にあるのに手元に無いファイル（利用者が消したもの）と、「置かない」と記録したファイルは足さず、一覧に残す。記録そのものが無い古いリポジトリでの扱いを決めて理由を書く。
- 対話の無い一覧で、由来の表示が「新しく配るファイル」と「利用者が消したファイル」を区別し、それぞれの足し方の案内が出る。
- `orchestrator brief` の `distributed-files` の注意と、`doctor` の件数に、新しく配るファイルの不足を数える。利用者が「置かない」と記録したものは数えない。`brief` が案内するコマンドを流すと、その注意が消える。
- 0.21.0 で `init` したリポジトリ（claude と codex）を 0.22.0 に上げた形を一時のリポジトリで作り、`--apply-unmodified` の 1 回で skill 2 ファイルが入り、`brief` の注意が消えることを確かめる。provider ごとの配布の対象に無いファイルは足さない。
- `@specdojo/update` は変えない。0.1.2 から呼ばれる `update --files-only` の終了コードと、確かめるだけの動き（ファイルを変えない）は変えない。
- 日英の文書（コマンドリファレンス・Quick Start・`brief` の注意の説明）を同じ内容に直し、翻訳元のハッシュを更新する。`index stale-translations --strict` で古い翻訳が 0 件であることを確かめる。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は対応結果の小節に書く。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。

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
