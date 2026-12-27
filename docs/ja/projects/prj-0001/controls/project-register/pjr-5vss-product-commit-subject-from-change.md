---
specdojo:
  id: prj-0001:pjr-5vss-product-commit-subject-from-change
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
  registered_at: "2026-12-27T04:29:38Z"
  due_on: "2026-12-30"
  block_reason: "parent validation failed: cli:test-unit"
  commit_type: feat
---

# PJR-5VSS プロダクトの commit の題名を、その回で変えた中身から付ける

## 1. 概要

同じ項目を流し直すと、題名が「(run 2)」以外は同じになり、何を変えたかが分からない。実装した agent が書く、その回の変更の中身を題名に使う。

## 2. 入力

- 利用者の意見（2026-12-27）: OpenFisca-Japan で同じ commit メッセージが繰り返され、後で書き換えた。案を示して承認を得た。0.22.0 に入れる
- 関連: PJR-N4D0（(run N) を付けた）、PJR-AHZK（fixup）、PJR-3KWM（本文）、PJR-7VTQ（既定の形）

## 3. 完了条件

- executor が、変えたプロダクトリポジトリごとに、その回で実際に変えたことを 1 行の題名の案として報告できる（本文の `commit_bodies` と同じ仕組みに足す）。runner は commit の 1 行目の `{title}` の位置に使う。type・scope と `commit_subject_template` は今までどおり効く。
- 題名の案が無い・空・決まりに合わない（登録簿の ID や内部の用語を含む、改行がある、type の接頭辞を重ねている、長すぎるなど）ときは、直せるものは整え、直せないものは今の形（項目の題名、2 回目からは `(run N)`）に戻す。戻した理由を記録に残し、run は止めない。
- 同じ題名が、統合先の履歴にある同じ項目の commit と重なるときは、`(run N)` を付ける。前の作業ブランチが統合先に無く、前の commit が見えない場合の扱いも決めて理由を書く。
- 流し直しでは、executor への指示に「前回との違いを題名に書く」ことと、前回までの題名を渡す。
- `rerun_commit: "fixup"` の動き（最初の commit の 1 行目への `fixup!`、autosquash で畳めること）は変えない。`commit_body: false` のリポジトリと、executor/reporter の pipeline を使わない run の動きも決めて書く。
- 項目の題名をそのまま使いたいリポジトリのために、設定で今までの形に戻せる。設定の名前と既定を決め、既定にした理由と、既存の利用者への影響を書く。
- `Refs:` の行は今までどおり入る。merge commit の題名は変えない。題名から項目を探す処理があれば、`Refs:` で探すように直す。
- 4 回流し直す場合（毎回違う題名・同じ題名・案なし・不正な案）と、2 つのリポジトリを変える場合のテストがある。再開（`--resume`）で題名が失われない。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。利用者の手順や設定が変わるときは「移行の注意」も書く。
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
