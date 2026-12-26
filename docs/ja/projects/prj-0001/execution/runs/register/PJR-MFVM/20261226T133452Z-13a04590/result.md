---
specdojo:
  id: prj-0001:xer-pjr-mfvm-20261226t133452z-13a04590
  type: exec-result
  task_id: PJR-MFVM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-MFVM/20261226T133452Z-13a04590/plan.md
  started_at: "2026-12-26T13:35:04.489Z"
  completed_at: "2026-12-26T13:49:49.487Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- exec運用ガイドと exec設定ガイドから章を分け、成果物・型の作成ガイドと exec結果の判定・再開ガイドを日英で追加した（どちらも draft）。元の 2 冊には案内だけを残し、参照・全体概要ガイドの一覧・文書サイトの目次・成果物カタログ・翻訳元のハッシュを更新した。翻訳の構造と目次のテストは親検証で確かめる。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-framework-docs.yaml`: 変更、+20 / -0 行
- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/kata-guide.md`: 変更
- `cli:docs/en/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/specdojo-overview-guide.md`: 変更
- `cli:docs/en/specdojo/references/approach-reference.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-task-verification.md`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-ai-provider-cli.yaml`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-github-cli.yaml`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/kata-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/specdojo-overview-guide.md`: 変更
- `cli:docs/ja/specdojo/references/approach-reference.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:packages/docs-site/.vitepress/sidebar-config.ts`: 変更
- `cli:docs/en/specdojo/guides/deliverable-authoring-guide.md`: 追加
- `cli:docs/en/specdojo/guides/exec-outcome-guide.md`: 追加
- `cli:docs/ja/specdojo/guides/deliverable-authoring-guide.md`: 追加
- `cli:docs/ja/specdojo/guides/exec-outcome-guide.md`: 追加

## 3. 申し送り

- CHANGELOG に書く事項: exec運用ガイドと exec設定ガイドから章を分け、「成果物・型の作成ガイド」と「exec結果の判定・再開ガイド」を日英で追加した。
- 「evidence とログの引き渡し方針」以下は、すべて実行時の動きの説明で設定の書き方に当たる部分がなかったため、全体を新しいガイドへ移した。親検証の設定は設定ガイドに残っている。
- テスト用の固定データ `tests/fixtures/yaml-pages/ifx-cmd-ai-provider-cli.yaml` には古い章の名前が残る。表示の変換を比べる入力の写しで、読者向けの案内ではないため変えていない。
- executor が文書サイトのテストを 1 回流したが、作業場所の指定を誤り `cli` のファイルを読めずに 9 件が失敗した。変更の良否を示す結果ではない。親検証と重なるため流し直していない。目次は `cli:test-unit`、翻訳の構造は `cli:test-docs` の結果で確かめる。
- worktree の `tmp/` に作業用のファイルが残っている（削除のコマンドに承認が必要だったため）。commit の対象外で、削除してよい。
- 新しい 2 冊の採点と、`ready` への確定は行っていない。保護された設定の変更は要らない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトのリポジトリの package.json に validate:history-links の script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-MFVM` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-MFVM` | `cli`      | `feature/next-1226` | `exec/prj-0001-PJR-MFVM` | merged    | not applicable | `6744484aa75410320b43e63c56e27bc68cc1f20b` | 2026-12-26T13:51:12.257Z |
| `prj-0001:PJR-MFVM` | `vscode`   | `develop`           | `exec/prj-0001-PJR-MFVM` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T13:51:12.257Z |

<!-- markdownlint-enable MD013 -->
