---
specdojo:
  id: prj-0001:xer-pjr-0jc2-20270101t054932z-62156df9
  type: exec-result
  task_id: PJR-0JC2
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0JC2/20270101T054932Z-62156df9/plan.md
  started_at: "2027-01-01T05:49:41.215Z"
  completed_at: "2027-01-01T06:00:05.381Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `doctor` が、導入済みのリポジトリで `.gitattributes` の不足と古い形の `orch:*` の script を警告し、直し方を示すようにした。ファイルと終了コードは変えない。テスト、日本語版と英語版のコマンドリファレンス、個票の対応結果も更新した。テストの実行は親の検証に委ねる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:src/doctor/doctor.ts`: 変更
- `cli:src/shared/messages/en.ts`: 変更
- `cli:src/shared/messages/ja.ts`: 変更
- `cli:tests/src/doctor/doctor.test.ts`: 変更

## 3. 申し送り

- 判断: `.gitattributes` の点検は `.specdojo/specdojo.config.json` があるときだけ行う。環境の準備ガイドは `init` の前に `doctor` を流すよう案内しており、その時点で `config init` を勧めると導入の順番が変わるため。
- 判断: 個票の入力にある `orch:codex` は今の雛形に無い名前のため、完了条件に従って警告しない。消し方はオーケストレーター運用ガイドにある。
- CHANGELOG に書く事項: `doctor` が、導入済みのリポジトリで `.gitattributes` に改行をそろえる行が足りないときに警告する。`npx specdojo config init` で足せる。
- CHANGELOG に書く事項: `doctor` が、`package.json` の古い形の `orch:*`（`$(cat …)` を含む、または Claude Code の `--settings` が無い）を警告し、置き換える行を示す。script は自動では書き換えない。
- 本家の specdojo-specdojo の `orch:opus`・`orch:opus:attach` にも `--settings` が無いため、次の版を入れると警告が出る見込み。`package.json` を直すかは人が決める。
- 利用側で、0.23.5 の `doctor` が `.gitattributes` の不足と古い `orch:*` を示すことを実物で確かめる。executor の権限では `tsx` での起動が承認待ちで拒否され、`doctor` を実物で流していない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-0JC2` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                                | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-0JC2` | `cli`      | `hotfix/0.23.5`    | `feature/existing-repo-stale-setup-notice` | merged    | not applicable | `ac1697a57a5774376c6e1d60f9dfaca5087f120c` | 2027-01-01T06:00:36.406Z |
| `prj-0001:PJR-0JC2` | `vscode`   | `develop`          | `feature/existing-repo-stale-setup-notice` | unchanged | not applicable | not applicable (no changes)                | 2027-01-01T06:00:36.406Z |

<!-- markdownlint-enable MD013 -->
