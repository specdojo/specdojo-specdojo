---
specdojo:
  id: prj-0001:pjr-1qp2-grade-ignore-status-only-change
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T01:51:31Z"
  due_on: null
  completed_at: "2026-12-28T02:46:13Z"
  conclusion: 状態だけが変わった文書を採点し直さず、前の採点の結果をそのまま使うようにした。0.23.0 に入る
  derived_from:
    - PJR-J54E
  commit_type: fix
  commit_scope: grade
---

# PJR-1QP2 状態だけが変わった文書を、採点し直しの対象にしない

## 1. 概要

型や成果物を確定すると、中身が同じでも採点し直しに選ばれる無駄を無くす。

## 2. 入力

- 由来: PJR-J54E（型の確定のコマンド）の申し送り。確定すると `status` の 1 行が変わり、内容のハッシュが変わるため、`grade` の「変わったものだけ」が、中身の変わっていない型を選び直す
- いま確定待ちの型は 61 種（ファイルは 200 件ほど）あり、そのたびに採点し直すと無駄が大きい
- 入れる版: 0.23.0

## 3. 完了条件

- `status` だけが変わった文書を、`grade` が「変わった」と数えず、前の採点の結果をそのまま使う。中身が変わった文書は、今までどおり選ぶ。
- すでにある採点の記録を書き換えずに動く。記録の形を変える場合は、古い記録も読める。
- 人の確定（`kata confirm`・成果物の確定）と、手で `status` を変えた場合の両方で確かめてある。
- 採点の結果の一覧と集計が、確定の前後で変わらないことをテストで確かめてある。
- コマンドリファレンス（日本語と英語）を合わせ、英語版の翻訳元のハッシュを更新してある。
- 文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。採点そのものも流さない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                                                                         |
| --- | -------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | PJR-J54E の申し送りを確認。文書の写しの状態だけを変えると、従来のハッシュ比較が不一致になることをメモリ上で再現した                          |
| 2   | 直してテストを足す                     | DEV  | done | 既存記録を読む比較を追加し、選択・レビュー・結果検査・一覧・集計へ適用。回帰テストを追加した。全件テストと lint の実行は親 runner が担当する |
| 3   | 対応結果にまとめる                     | DEV  | done | 比較方式、変更範囲、検証の分担、CHANGELOG の文案を記載した                                                                                   |

## 5. 対応結果

### 5.1. 実施内容

- `cli:src/shared/grade-result.ts` に `gradeContentMatches` を追加した。従来のファイル全体の SHA-256 を保ち、不一致の場合だけ、文書自身の状態を許可値（`draft`・`ready`・`deprecated`）へ置き換えて照合する。解析したデータも比べ、本文、コメント、雛形・項目内の状態、ほかのメタ情報の変更を取り違えない。既存の採点記録の書き換えと schema の変更は不要である。
- `--changed-only`・`--unreviewed`、結果の検査、review 前の再利用、前回 finding の位置の引き継ぎ、型の修正への finding の展開、確定前の警告、ダッシュボードと文書サイトの表示を同じ判定に合わせた。ファイル単位の突き合わせ先・依存先・rulebook・書き方の標準にも適用した。カタログ項目と schedule ディレクトリの集約ハッシュ、実行中の run の変更検出は従来の比較を保つ。
- [[specdojo:command-reference-grade|コマンドリファレンス（grade）]] の日本語版と英語版を更新し、英語版の `translated_from.source_hash` を合わせた。

### 5.2. 回帰テストと検証

- `tests/src/grade/result.test.ts`: 既存記録との互換性、状態の全組合せ、Markdown・YAML（トップレベルと `x-spec-meta`）、引用符・flow 形式・改行、本文・他項目・コメントの変更、alias と不正なメタ情報の扱いを追加した。
- `tests/src/kata/confirm.integration.test.ts`: 人による `kata confirm` の前後で、型の選択・未レビュー判定・採点一覧と集計・サイドカーの内容が変わらないことを確認するケースを追加した。
- `tests/src/dashboard/dashboard-locale.test.ts`: 成果物の状態を手で確定した前後の一覧と集計を、日本語・英語で比較するケースを追加した。
- `tests/src/grade/changed-sources.test.ts` と `tests/packages/docs-site/grade-records.test.ts`: レビュー前の再利用、依存先・型・標準の変更による対象選択、文書サイトの表示を追加した。状態に加えて本文が変われば変更として検出する。
- 全件テストと lint は親 runner の検証に委ねる。採点そのものは起動していない。executor の整形・静的確認の結果は実行報告の `validations` に記載する。
- カタログ検査は終了コード 0。`based_on` の参照先が見つからない警告と、rulebook が宣言していない sample の警告が出た。カタログと型の宣言は本件では変更していない。

### 5.3. CHANGELOG に書く事項

- 入れる版: 0.23.0
- 区分: Fixed
- 文案: 文書自身の `status` だけが変わった場合に、`grade --changed-only` やレビュー前の鮮度判定が採点し直さないよう修正。既存の採点記録を移行せずに再利用し、一覧・集計と文書サイトの表示でも状態だけの変更を内容の変更に数えない。本文やほかのメタ情報の変更は引き続き検出する。

## 6. 関連ドキュメント

- [[prj-0001:pjr-j54e-kata-confirm-command|型の確定コマンドの対応結果]]
- [[specdojo:document-metadata-standard|メタ情報の標準]]
- [[specdojo:command-reference-grade|コマンドリファレンス（grade）]]
