---
specdojo:
  id: prj-0001:xer-pjr-cmz2-20261215t093149z-2f9f8faa
  type: exec-result
  task_id: PJR-CMZ2
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CMZ2/20261215T093149Z-2f9f8faa/plan.md
  started_at: "2026-12-15T09:31:59.191Z"
  completed_at: "2026-12-15T09:43:55.907Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 旧試験の型 13 種類の判断の項目を 109 行に分けて CBT の 5 種類に当て、個票 PJR-CMZ2 の作業内容・対応結果・関連ドキュメントに書いた。受け止めている 49 行、意図して捨てた 27 行、抜けている 33 行。型は 5 種類のままで足りるが、中身に 9 件の抜け（高 2・中 6・低 1）があり、足す案・影響・優先度・PJR-PJ44 と PJR-6FRM との重なりを付けた。変更したのは個票だけ。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 利用者の判断: K-01〜K-09 を採るか。推奨は K-01（人が行うテストの手順と記録）と K-02（ケースの選び方）を先に採ること
- 利用者の判断: K-07 で、正本の箇所を指せない内部の部品のテストを契約一覧との照合の外に置くことを認めるか
- K-01・K-04・K-07・K-08 は PJR-6FRM の設定と照合の条件に影響するため、その実装の前に採否を決める。PJR-6FRM の個票は対応結果が未記入だったので、設計の統合後に K-01・K-04・K-06・K-07・K-08 の重なりを確かめ直す
- nfr-usability-sample は人による確認を cbt-contracts の行につなぐが、契約一覧の型のテストの置き場はテストのファイルかディレクトリに限る。K-01 で解消する
- imp-data-rulebook の「位置づけ」に旧の型 `itc-*` への参照が残っている。別の項目で扱う
- 作業用の tmp/count.py が project の worktree に残っている。削除に承認が必要で消せなかった。git status には出ない
- 適用外の検証: `npm run validate:history-links`（project の package.json にこの script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CMZ2` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-CMZ2` | `cli`      | `develop`          | `exec/prj-0001-PJR-CMZ2` | unchanged | not applicable | not applicable (no changes) | 2026-12-15T09:44:44.383Z |
| `prj-0001:PJR-CMZ2` | `vscode`   | `develop`          | `exec/prj-0001-PJR-CMZ2` | unchanged | not applicable | not applicable (no changes) | 2026-12-15T09:44:44.383Z |

<!-- markdownlint-enable MD013 -->
