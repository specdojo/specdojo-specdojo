---
specdojo:
  id: prj-0001:pjr-vdet-push-range-preview-command
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T01:05:25Z"
  due_on: "2026-12-29"
---

# PJR-VDET 送信の範囲の確認だけなら、許可を聞かれないようにする

## 1. 概要

送信の範囲と件数を示すだけの操作で、許可を聞かれないようにする。送信そのものは、今までどおり必ず聞く。

## 2. 入力

- 利用者の意見（2026-12-27）: guarded-push の --dry-run までは許可を求めなくてもよいのではないか
- 確認（2026-12-27）: 設定の ask の決まり Bash(specdojo guarded-push `*)` が --dry-run にも当たる。Claude Code の決まりは deny・ask・allow の順に見るため、--dry-run だけを allow に足しても聞かれる

## 3. 完了条件

- 送信せずに範囲（ブランチ・remote・commit の範囲・件数・先端）だけを示す、読み取り専用のコマンドがある。`guarded-push` の下ではない名前にし、`guarded-push` を必ず聞く（ask）決まりに当たらないようにする。名前の候補を比べ、選んだ理由を書く。
- 新しいコマンドの表示と、送れない範囲・ずれのエラーは、`guarded-push --dry-run` と同じ処理から作る。どの引数を付けても送信できないことをテストで固定する。`guarded-push --dry-run` は今までどおり使える。
- agent の環境での扱いを決め、理由を書く。executor・reporter に送信の道を開かない。
- オーケストレーターの本文・ガイド・コマンドリファレンス（日英）の手順のうち、「先に `--dry-run` を流す」を新しいコマンドに合わせる案がある。本文の正本・agent の定義・配布する設定の雛形は保護された設定なので、直さずに差分の案を対応結果に書き、報告の `handoff` にも書く。
- 配布する設定の雛形（claude・antigravity など）に、新しいコマンドだけを許可（allow）に足す案を書く。`guarded-push` を必ず聞く決まりと、直接の `git push` を拒む決まりは変えない。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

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
