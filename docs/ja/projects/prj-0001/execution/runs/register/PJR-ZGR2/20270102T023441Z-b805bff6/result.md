---
specdojo:
  id: prj-0001:xer-pjr-zgr2-20270102t023441z-b805bff6
  type: exec-result
  task_id: PJR-ZGR2
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ZGR2/20270102T023441Z-b805bff6/plan.md
  started_at: "2027-01-02T02:36:18.589Z"
  completed_at: "2027-01-02T02:54:47.664Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 英語の `exec-config-guide` に残っていた日本語の章名を英語の表現に直した。ほかの変更は前回の試行のまま使い、差分を読み直して完了条件を満たすことを確かめた。`cli:test-docs` の合否は親の検証で確かめる。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-execution-guard.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-execution-security.md`: 変更
- `cli:docs/ja/product/060-non-functional-requirements/nfr-index.md`: 変更
- `cli:docs/ja/product/060-non-functional-requirements/nfr-security-safety.md`: 変更
- `cli:docs/ja/product/070-system-acceptance-criteria/sac-security-safety.md`: 変更
- `cli:docs/ja/product/080-test-specs/cbt-contracts.md`: 変更
- `cli:docs/ja/product/080-test-specs/cbt-policy.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更

## 3. 申し送り

- 推奨の環境の実機の試しは PJR-MTKX に残る。結果を見て、`PO` が 2027-03-31 までに隔離しての検証の形を決める。
- 推奨の環境を用意するまで、このリポジトリの無人の実行では代わりの守りがそろっていない。用意する時期か、コードを実行する検査を親検証から外すかを `PO` が決める。
- テスト方針は例外の記録を `decision` に残す定めだった。承認の記録が `question` の PJR-R1YT のため、それも認める形に広げた。別に `decision` を起票する運用がよければ、この 1 文を戻す。
- 読んで変えなかった文書: `pm-quality-management-plan`、`prj-success-criteria-and-acceptance-criteria`、`sac-integrity`、`nfr-integrity`、`opd-access-management`。理由は個票の対応結果に書いた。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-ZGR2` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch                            | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | -------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-ZGR2` | `cli`      | `feature/acceptance-checks` | `feature/security-exception-and-guide` | merged    | not applicable | `94ca6aef84c16fd755ae4ebd11aee2dfc9fae159` | 2027-01-02T02:55:55.834Z |
| `prj-0001:PJR-ZGR2` | `vscode`   | `develop`                   | `feature/security-exception-and-guide` | unchanged | not applicable | not applicable (no changes)                | 2027-01-02T02:55:55.834Z |

<!-- markdownlint-enable MD013 -->
