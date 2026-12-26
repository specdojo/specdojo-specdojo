---
specdojo:
  id: prj-0001:pjr-jqx9-unreleased-notes-and-readme-fixes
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
  registered_at: "2026-12-26T15:24:49Z"
  due_on: "2026-12-28"
  derived_from:
    - PJR-E0ZP
---

# PJR-JQX9 移行の注意の抜けと、README の close の説明を直す

## 1. 概要

公開前のレビューで見つかった、変更履歴の移行の注意の抜けと、README の close の説明の食い違いを直す。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- `CHANGELOG.md` の Unreleased を、この項目では直してよい。次を直してある。
  - 「移行の注意」に、agent の環境で一覧に無いコマンドを拒む変更（PJR-0ETK）の影響と、拒まれるコマンドの例、代わりに流す主体、通る一覧の場所を書いてある。PJR-94X6 で増えた保護の場所を agent に直させている task は人が行うこと、版の食い違う環境（PJR-B8M4）の注意も同じ節で読める。
  - PJR-7FAS の更新は `update --files-only` を先に案内し、`--force` は手直しを上書きすることと、`--protect-main` を付け直す必要があることを書いてある。PJR-ACZD は、VS Code の端末の askpass に頼る環境が当たることを例として書いてある。
  - PJR-KYX0 の項の「`full` か `--slidev`」を今の動きに合わせ、PJR-26KJ の道具の一覧に、実際に足した ripgrep を含める。どちらもコードで確かめてある。
- `README.ja.md`・`README.md` の close の説明が、止まる条件（作業内容の表の行）と警告だけの章の違いで、実装と Quick Start の説明に合う。
- agent の許可の一覧そのもの、`src`、`templates` は変えない。
- 変更履歴のファイル（この項目で明示した場合を除く）・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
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
