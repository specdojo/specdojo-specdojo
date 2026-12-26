---
specdojo:
  id: prj-0001:xer-pjr-ckch-20261225t234908z-08c07942
  type: exec-result
  task_id: PJR-CKCH
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CKCH/20261225T234908Z-08c07942/plan.md
  started_at: "2026-12-26T00:00:22.539Z"
  completed_at: "2026-12-26T00:12:15.098Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-CD9K の決定を、記録のイベントの版と移行ガイド（日英）、タスク実行のシステム機能仕様、Schema 版管理標準（日英）、コマンドリファレンス（日英）に反映した。英語版の翻訳元のハッシュを更新し、個票の作業内容と対応結果を記入した。コード・設定・`CHANGELOG.md`・文書の `status` は変えていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/record-event-versioning-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference.md`: 変更
- `cli:docs/en/specdojo/standards/schema-versioning-standard.md`: 変更
- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-task-execution.md`: 変更
- `cli:docs/ja/specdojo/guides/record-event-versioning-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/standards/schema-versioning-standard.md`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（区分: 変更）: 「記録のイベントの版と移行ガイド」に、実行証跡（`evidence.json`）と段の状態（`pipeline-state.json`）の版を上げるときの決まりを足しました。版を上げた CLI は旧版と新版の両方を読み、終わった run の記録は変換しません。動作は変わりません（PJR-CKCH）。
- 未決: `status` などの `enum` に値を足すだけのときに `schema_version` を上げるかは、PJR-CD9K の決定に無いためガイドに書いていない。今の読み手（`isPipelineState`）は知らない段の状態を無効とみなすため、値を足す前に決める。
- 旧版の読み取りを外した後も schema に旧版の形を残すことと、外す版の CHANGELOG に止まった run を先に終えるよう書くことは、決定の本文には無く、採択された案 A の材料（PJR-MY8Z）を根拠にガイドへ書いた。
- 完了条件に無いコマンドリファレンス（日英）の「約束ごとの一覧」も直した。実行記録の中身の移行の道が「なし」のままだとガイドと食い違うため。区分は `experimental` のまま。
- 保護された設定の変更: なし。
- 作業用の `tmp/ckch.py` と `tmp/hash.py` は、実行も削除も権限で許可されず、project の worktree の `tmp/` に残っている。commit の対象外なので、worktree の片付けのときに消してよい。
- 適用外の検証: `npm run validate:history-links`（個票のある project リポジトリの package.json に validate:history-links の script が無い。個票に Markdown リンクは書いていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CKCH` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch      | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CKCH` | `cli`      | `feature/day-1226-docs` | `exec/prj-0001-PJR-CKCH` | merged    | not applicable | `0b398cf4d19d60bc47e63bda65d758f8480041ce` | 2026-12-26T00:12:59.064Z |
| `prj-0001:PJR-CKCH` | `vscode`   | `develop`               | `exec/prj-0001-PJR-CKCH` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T00:12:59.064Z |

<!-- markdownlint-enable MD013 -->
