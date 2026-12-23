---
specdojo:
  id: prj-0001:xer-pjr-k0e2-20261223t230954z-40b934c2
  type: exec-result
  task_id: PJR-K0E2
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-K0E2/20261223T230954Z-40b934c2/plan.md
  started_at: "2026-12-23T23:10:06.612Z"
  completed_at: "2026-12-23T23:24:30.946Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 16 文書の major の指摘 65 件を、本文・関係する文書・コードと照らして仕分け、当たっているものだけを 14 文書で直しました。`bds-progress-report` と `sysd-antigravity-agent-settings` は、決めることが要る指摘だけのため変えていません。`ready` の文書の決まりの意味を変える直しと、事実を新しく決める直しは、9 項目の一覧にして選択肢とお勧めを個票に書きました。
- 主な直し:
- `clis-exec-commands`: 予約実行・監視・停止の操作と終了コードを足した。
- `uis-open-document-by-id`: 別リポジトリの文書を開くときの動きと警告を足した。
- `sf-index`: 未割り当てのコマンドに `orchestrator attach` を足した。
- `sf-task-execution`: 「未作成」の記述と未決事項を今の状態に合わせた。
- 用語集 4 件: `trial`、routine の流し直し、`task.steps`、実装エビデンス参照、`verdict` の値を実装に合わせた。
- 外部連携仕様 3 件: 接続失敗の扱い、GitHub CLI の許可範囲の重複、証跡の置き場所と回復の手順を直した。
- `sysd-critical-flows`: 文書の検査の記述と言い直しを削った。
- `sysd-index`: 実在しないパスと、整備済みの文書を未作成とする記述を直した。
- `bac-task-completion`: 実装の参照先と確認状況、観点数の条件を直した。
- 当たっていないと判断したのは 2 件です（`gl-execution` の F001、`ifx-cmd-ai-provider-cli` の F005）。指摘ごとの仕分けは個票の「対応結果」の表にあります。コード、`CHANGELOG.md`、保護された設定、個票のステータス項目は変えていません。対になる英語版はないため、英語版の直しはありません。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/040-user-interface-model/clis-exec-commands.md`: 変更
- `cli:docs/ja/product/010-business-specs/040-user-interface-model/uis-open-document-by-id.md`: 変更
- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-index.md`: 変更
- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-task-execution.md`: 変更
- `cli:docs/ja/product/010-business-specs/060-glossary/gl-common.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/060-glossary/gl-execution.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/060-glossary/gl-planning.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/060-glossary/gl-quality.yaml`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-ai-provider-cli.yaml`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-github-cli.yaml`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-file-agent-evidence.yaml`: 変更
- `cli:docs/ja/product/040-system-design/sysd-critical-flows.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-index.md`: 変更
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`: 変更

## 3. 申し送り

- 判断待ちが 9 項目あります。個票 PJR-K0E2 の「決めることが要る項目」に選択肢とお勧めを書きました。対象は `bds-progress-report`（3 件）、`sf-index`、`sf-task-execution`、`ifx-index`、`sysd-antigravity-agent-settings`、`bac-task-completion`（2 件）です。
- 直した 14 文書の採点のやり直しは、オーケストレーターが流してください。`sysd-critical-flows` は、判断に要る表を残したため、運用・検証の章の比率が上限を超えたままの可能性があります。
- 追跡先が完了済みの個票を指している箇所が残っています。`ifx-file-agent-evidence` の未決事項（PJR-TN43）、`bac-task-completion` の留保（PJR-TN43・PJR-W63Q）、`sf-index` の `Q-02`（PJR-RHY2）です。新しい起票と付け替えが要ります。
- `sf-task-execution` の未決事項のうち、資源制約の受入値と版の互換性は、追跡する個票が未起票です。
- 成果物カタログの `bac-task-completion` の `evidence_refs` は `cli:src/grade/grade.ts` などを指したままです。今回直した実装の参照に合わせて見直してください（今回の対象外のため変えていません）。
- コード側の確認候補が 2 件あります。register の再開を拒む表示に、対象のパス・失敗の種類・回復のコマンドが含まれません（`cli:src/exec/register-resume.ts`）。証跡の読み込みは、`changes`・`validations`・`final_message` の欠落を検知しません（`cli:src/exec/pipeline-state.ts`）。どちらもコードは変えていません。
- 一時ファイル `tmp/f.py`（プロジェクトの worktree 内）を消せませんでした。削除に承認が要るためです。`git status` に出ないため commit には入りません。不要なので削除してください。
- 文書の lint と schema の検証は、親の検証に任せました。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-K0E2` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-K0E2` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-K0E2` | merged    | not applicable | `c46af64b5cf7db57da2de814b04fb68268766713` | 2026-12-23T23:25:15.909Z |
| `prj-0001:PJR-K0E2` | `vscode`   | `develop`              | `exec/prj-0001-PJR-K0E2` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T23:25:15.909Z |

<!-- markdownlint-enable MD013 -->
