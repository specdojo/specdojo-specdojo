---
specdojo:
  id: prj-0001:xer-pjr-qw66-20261226t141250z-05c7fd02
  type: exec-result
  task_id: PJR-QW66
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-QW66/20261226T141250Z-05c7fd02/plan.md
  started_at: "2026-12-26T14:13:00.891Z"
  completed_at: "2026-12-26T14:24:02.604Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `grade run --path` で、前回の評価と `--target` が違うとき、および guide・philosophy・standard・reference を kata で指定したときに、評価の前に日英で警告するようにした。評価は止めない。テスト、コマンドリファレンス（日英）、個票を更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 変更
- `cli:src/grade/messages/en.ts`: 変更
- `cli:src/grade/messages/ja.ts`: 変更
- `cli:src/grade/run.ts`: 変更
- `cli:src/grade/target-warning.ts`: 追加
- `cli:tests/src/grade/target-warning.test.ts`: 追加

## 3. 申し送り

- CHANGELOG に書く事項（区分: 変更）: `grade run` の `--path` で指定した文書について、前回の評価と `--target` が違うときと、ガイド・思想・標準・リファレンスを `--target kata` で評価しようとしたときに、評価の前に警告するようにしました。評価は止めません（PJR-QW66）。
- 型の置き場の文書を `--target deliverable` で評価する場合は、種類からは警告しない。sample を成果物カタログ（`dct-kata.yaml`）に載せて評価する正しい使い方があるため。
- 保護された設定の変更は不要。
- 集計用の `tmp/count.mjs` は削除のコマンドが許可されず、project の worktree に残っている。commit の対象外で、worktree の片付けのときに消してよい。
- 適用外の検証: `npm run validate:history-links`（project の package.json に `validate:history-links` script が無い。個票の参照は wikilink とインラインコードだけで書いた）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-QW66` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-QW66` | `cli`      | `feature/next-1226` | `exec/prj-0001-PJR-QW66` | merged    | not applicable | `d650e5b3a74dac8a1cee12c4d03153a57cb5c9a5` | 2026-12-26T14:24:42.825Z |
| `prj-0001:PJR-QW66` | `vscode`   | `develop`           | `exec/prj-0001-PJR-QW66` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T14:24:42.825Z |

<!-- markdownlint-enable MD013 -->
