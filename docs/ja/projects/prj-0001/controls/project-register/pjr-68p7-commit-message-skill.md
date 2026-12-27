---
specdojo:
  id: prj-0001:pjr-68p7-commit-message-skill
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
  registered_at: "2026-12-27T04:32:22Z"
  due_on: "2026-12-30"
  depends_on:
    - PJR-5VSS
  commit_type: feat
---

# PJR-68P7 commit メッセージの書き方を skill に分ける

## 1. 概要

良い題名と本文の書き方を skill にまとめ、executor・オーケストレーター・人が同じ決まりで commit メッセージを書けるようにする。

## 2. 入力

- 利用者の提案（2026-12-27）: commit メッセージの作成は skill として外出ししたほうがよい
- PJR-5VSS が題名を決める仕組みを runner に入れる。その形が決まってから書く

## 3. 完了条件

- commit メッセージの書き方の skill（名前の案は `specdojo-commit-message`）の全文の案がある。題名（その回で変えたことを書く、長さ、type と scope）・本文（なぜ変えたか、採らなかった案）・流し直しのときの書き分け・良い例と悪い例・プロダクトリポジトリ（上流の読み手に通じる言葉で、登録簿の ID と内部の用語を書かない）とプロジェクトリポジトリの違い・`Refs:` の扱いを含む。1 画面で読める長さにする。
- 分担が決まっている。必ず守るもの（重複の検査、長さ、`Refs:`、使えない題名を今の形に戻すこと）は runner に残す。skill を読むかは agent 任せで確実でないため、executor に要る要点は plan で必ず渡す。plan の要点と skill の食い違いを防ぐ方法（同じ元から作る、または検査する）を決めて理由を書く。
- commit の決まりを書いている今の文書（Git ブランチ運用標準の「commit メッセージ規約」、`specdojo-exec-in-session`、オーケストレーターの本文、設定リファレンス）との分担を一覧にし、正本を 1 か所にする。重なる説明は参照に置き換える案を書く。
- 利用者のリポジトリに独自の commit の決まり（commitlint の設定、`CONTRIBUTING.md`、`commit_body_instructions`）があるときは、それを優先する書き方にする。
- 直近のプロダクトの commit 20 件ほどを、skill の決まりで書き直した例を作り、読みやすくなるかを比べる。履歴は書き換えない。
- skill の正本・配布の雛形・オーケストレーターの本文は保護された設定なので、直さずに全文と差分の案を対応結果に書き、報告の `handoff` にも書く。配布の対象に足すときに要る変更（一覧・検査・文書）も書く。
- 変更履歴のファイルと文書の `status` は変えない。変更履歴に書く事項は、対応結果の小節に書く。日英の文書を直したときは、翻訳元のハッシュも更新する。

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
