---
specdojo:
  id: prj-0001:pjr-xj16-test-docs-cbt-stage5-output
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
  registered_at: "2026-12-16T13:09:09Z"
  due_on: null
  block_reason: "executor validation failed or not run: specdojo test-docs generate の手動実行"
  derived_from:
    - PJR-6FRM
  depends_on:
    - PJR-FSSB
  commit_type: feat
  commit_scope: test-docs
---

# PJR-XJ16 test-docs の CBT 向けの派生レポートの段 5（出力と公開）を実装する

## 1. 概要

JSON と Markdown のレポートを書き、終了コード・差分の確認・コマンドリファレンスをそろえて使えるようにする

## 2. 入力

- 設計の正本は PJR-6FRM の対応結果。段 1 は PJR-M6VJ で実装した（対応結果に申し送りがある）
- 2026-12-16、indie が 0.19.0 に段 2〜5 と PJR-QQRN を含め、実行から手元の develop への取り込みと close まで進めることを承認した

## 3. 完了条件

- PJR-6FRM の設計の段 5（出力と公開）を cli に実装している: `test-docs generate` が `kind: cbt-report` の設定で、`out_dir` に `cbt-report.json`（正）と `cbt-report.md`（JSON だけから描く表示）を書く。JSON の schema を `docs/specdojo/schemas/v1/` に足す。
- 終了コードは、検査に通れば 0（テストの結果に失敗があっても 0）、`--fail-on` の種別に当たる診断か `--check` の差分があれば 1、検査不能は 2 とする。検査不能のときと `--check` のときは何も書かない。`--fail-on` の既定は設計の表のとおりで、`requirement-unlisted` は既定では失敗にしない。
- `out_dir` に同じ名前で本機能の出力でないファイルがあれば、検査不能として上書きしない。出力に生成日時・絶対パス・ケースの具体値・失敗の文面を入れない。
- `--check` は「出力の差分」「検査」「テストの結果」を 3 行に分けて示す。
- 人が行うテストの記録は「記録あり」「記録なし」だけを示し、合否は読んでいないことを出力から読み取れる。
- 小さな見本のリポジトリ（テストの中で作る一時のもの）で、`collect`・テストの実行・`stamp`・`generate` を CI の手順どおりに通すテストがある。2 回生成して差がない。設計の受入の例 E1〜E10 がすべてテストにある。
- 旧形式の設定で `generate` を流したときだけ、標準エラーへ非推奨の案内を出す（外すのは 2 つ以上後のマイナー版。手動ケースは自動で消さない）。出力・診断・終了コードは変えない。旧形式のテストの変更は、この案内の確かめを足すだけとする。
- コマンドリファレンス（`docs/ja/specdojo/references/command-reference.md`）に、新しい設定・`collect`・`stamp`・`generate` の使い方、CI の手順の例、`--forbid-only` が要ること、vitest で要求 tag を設定に宣言すること、`retry` をコマンドの引数で上書きしないこと、CI の成果物の残し方（通常は CI の既定、リリースに使った run だけ配置の記録と同じ場所）、夜間などは run ごとに別のレポートにすることを書いている。
- CBT の型のうち、派生レポートに触れる箇所が今の実装と食い違えば、参照と 1 文の案内だけを直す。型の規則は変えない。直した箇所を対応結果に書く。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に、段 1〜5 をまとめた利用者向けの文案（追加と非推奨）を書いている。
- 正本が `_UNDECIDED_` の契約の行は、正本の文書が `documents` になくても `unknown-source` にせず、`undecided-source` だけを示す（段 3 の申し送りへの判断、2026-12-16）。段 3 の実装とテストをこれに合わせて直してよい。
- 段 2（PJR-DZ5Q）と段 3（PJR-ANCB）の対応結果の「残課題と申し送り」のうち、段 5 と書いてあるものを、コマンドリファレンスか出力に反映している。
- 段 4 の申し送りへの判断（2026-12-17、オーケストレーター）を実装し、それぞれに当たる例と当たらない例のテストがある。
  - 同じ CI の run で、後の回の記録があるのに前の回の記録がないときは、新しい種別 `missing-attempt` として示し、既定で失敗にする。
  - ファイルやその中の `beforeAll`・`afterAll` の失敗など、テストに結べない失敗があるファイルのテストを含む行は、`all_passed` にしない。
  - Playwright のレポート全体の `errors` が空でないときは、新しい種別 `run-error` として示し、既定で失敗にする。誤りの文面は出力に入れない。
- 設計（PJR-6FRM の対応結果）と違う形にする必要が出たら、違いと理由を対応結果に書く。決めていないことが要るなら、推測で決めずに止める。
- 旧形式（`kind` のない設定）の出力・診断・終了コードは変えない。旧形式の既存のテストが期待値を変えずに通る。
- 依存と `package.json` は変えない。試行のファイルを作らない。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業                                              | 担当               | 状態 | メモ |
| --- | ------------------------------------------------- | ------------------ | ---- | ---- |
| 1   | 完了条件の機能を実装する                          | DEV                | open | -    |
| 2   | 完了条件のテストを書く                            | DEV                | open | -    |
| 3   | 差分を読み、実物の入力で確かめて develop へ入れる | オーケストレーター | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
