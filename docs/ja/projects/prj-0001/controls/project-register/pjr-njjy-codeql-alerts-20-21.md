---
specdojo:
  id: prj-0001:pjr-njjy-codeql-alerts-20-21
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  registered_at: "2026-12-19T14:12:29Z"
  completed_at: "2026-12-21T21:31:34Z"
  conclusion: "表のセルに置くバックスラッシュと縦棒の逃がし方を直した（CodeQL の #18・#19・#21）。"
  derived_from:
    - PJR-556R
---

# PJR-NJJY CodeQL の新しい警告 2 件を直すか、理由を書いて閉じる

## 1. 概要

0.19.0 の PR で出た CodeQL の #21（src/test-docs/cbt/report-markdown.ts の code() がバックスラッシュを逃がさない）を直し、#20（tests/packages/docs-site/grade-records.test.ts の固定データの JSON.stringify）は誤検知として理由を書いて閉じる。

## 2. 入力

- 2026-12-19 の PR #6 で main と比べて新しく出た警告は #20（error、js/bad-code-sanitization）と #21（warning、js/incomplete-sanitization）。CodeQL は止めない検査（運用メモの依存とコードのセキュリティ検査）。

## 3. 完了条件

- CodeQL の警告 #21（`cli:src/test-docs/cbt/report-markdown.ts` の `code()`）を直す。コードの中のバックスラッシュと `|` を含む値を表のセルに置いても、列がずれず、表示される値が元と同じになる。GitHub の Markdown の表とインラインコードの読み方に照らして決め、理由を対応結果に書く。
- バックスラッシュ・`|`・バッククォートと、その組み合わせをテストで確かめる。これまでの値の出力は変えない。
- 同じ規則の警告のうち #19（`cli:src/coordinator/plan.ts` 86 行）と #18（`cli:src/coordinator/dashboard.ts` 103 行）も見て、同じ誤りなら直し、違えば理由を書く。
- 警告 #20（`cli:tests/packages/docs-site/grade-records.test.ts`）は直さない。誤検知とする理由の文案を対応結果に書く。GitHub で閉じるのは人が行う。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。一時ファイルを残さない。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業                         | 担当              | 状態 | メモ                                                                                    |
| --- | ---------------------------- | ----------------- | ---- | --------------------------------------------------------------------------------------- |
| 1   | #21 の修正と回帰テストの追加 | executor          | done | GFM の表・コードの解釈を確認し、表示値を保つ分岐を追加                                  |
| 2   | #18・#19 の確認と修正        | executor          | done | 通常のセルではバックスラッシュも逃がし、計画表の読み戻しを対応                          |
| 3   | #20 の誤検知の理由を記録     | executor          | done | 下記の文案を人が GitHub で使う                                                          |
| 4   | 整形と検査                   | executor / runner | done | executor は整形・文書検査、型検査・lint・単体テスト全件などは親 runner の指定検証へ委譲 |

## 5. 対応結果

### 5.1. #21 の修正

`cli:src/test-docs/cbt/report-markdown.ts` の `code()` を修正した。[GFM の表（例 200）](https://github.github.com/gfm/#example-200)ではコード内の `|` も逃がす。一方、[インラインコード（例 348）](https://github.github.com/gfm/#example-348)ではバックスラッシュ自体は文字として残る。一律の二重化では表示値が変わり、従来の `|` だけの置換では直前のバックスラッシュが奇数個のとき列が割れる（remark-gfm で確認）。

バックスラッシュ直後に `|` がある値は、全内容を数値文字参照にした `<code>` で出力する。表の区切りと Markdown の記号として解釈されず、元の文字が表示される。その他は従来のコード区間と可変長のバッククォートを維持する。空白の一行化は既存仕様のままとした。

`cli:tests/src/test-docs/cbt/generate.test.ts` に、通常値、バックスラッシュ単独、`|`、バッククォートと連続するバッククォート、バックスラッシュ 1〜4 個と `|`・バッククォートの組み合わせ、末尾のバックスラッシュの回帰テストを追加した。remark-gfm で列数、markdown-it で HTML の表示内容を検証する。通常のパスと `|` の出力形式も固定した。

### 5.2. #18・#19 の修正

`cli:src/coordinator/dashboard.ts` の `cell()`（#18）と `cli:src/coordinator/plan.ts` の `escapeCell()`（#19）も、バックスラッシュ直後の `|` で列が割れる。こちらは通常のセルなので、バックスラッシュと `|` を同時に逃がす修正とした。`parsePlanTable()` はエスケープを一度だけ解釈して列を分けるように変更し、読み戻す理由と digest を保つ。各単体テストに、バックスラッシュ 0〜4 個と `|`、Windows 形式のパスを使い、表示値・列数、および計画表の往復と digest の一致を確かめる例を追加した。

### 5.3. #20 を閉じる理由の文案

誤検知（false positive）。`cli:tests/packages/docs-site/grade-records.test.ts` の `GradeSummary.vue` のテストは、リポジトリ内の固定された Vue コンポーネントを変換し、テスト用の一時モジュールへ書く。`JSON.stringify(vueUrl)` はローカルの固定パスから作った file URL を JavaScript の文字列リテラルにする処理である。`JSON.stringify(page)` もテスト内の固定オブジェクトをモジュールへ書くために使う。HTML や SFC の script タグへ埋め込む処理ではなく、外部からの入力もないため、HTML のサニタイズ不足には当たらない。製品コードの変更・検査の無効化は不要。

このファイルは変更していない。GitHub の警告の状態は変更しておらず、#20 の dismiss は人が行う。#18・#19・#21 の警告解消は、統合後の CodeQL の再実行で確認する。型検査・lint・関係する単体テストを含む全件検証は指定済みの親 runner が実行するため、executor では重ねて実行していない。

### 5.4. CHANGELOG に書く事項

- Fixed: CBT の派生レポートと統括の計画・ダッシュボードで、バックスラッシュに続く縦棒を含む値が Markdown の表の列を崩す不具合を修正。

`CHANGELOG.md` は変更していない。作業用の一時ファイルは作成していない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-6frm-test-docs-cbt-report-design|CBT 派生レポートの設計]]（5.7 の出力仕様）
- [[specdojo:coordinator-orchestrator-guide|統括オーケストレーターのガイド]]（実行計画と承認の記録）
- [[prj-0001:pm-orchestrator-playbook|運用メモ]]（10 の CodeQL の扱い）
