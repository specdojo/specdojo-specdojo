---
specdojo:
  id: prj-0001:xer-pjr-c73q-20261223t013647z-1bf70b6c
  type: exec-result
  task_id: PJR-C73Q
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-C73Q/20261223T013647Z-1bf70b6c/plan.md
  started_at: "2026-12-23T01:37:00.086Z"
  completed_at: "2026-12-23T01:50:21.103Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 第 10 組の 18 件（移行テスト計画 4 件、非機能要件 14 件）の英語版を cli:docs/en/specdojo/ に作り、原文と突き合わせて直した。見出し・表の行・箇条書きの数と `source_hash` は原文と一致し、日本語の残りは無い。個票の作業内容・対応結果・関連ドキュメントを更新した。構造の検査と lint は親の検証と orchestrator に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/mtp-recipe.md`: 追加
- `cli:docs/en/specdojo/rulebooks/mtp-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/nfr-availability-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/nfr-index-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/nfr-integrity-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/nfr-maintainability-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/nfr-operations-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/nfr-performance-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/nfr-reliability-rulebook.md`: 追加
- `cli:docs/en/specdojo/samples/mtp-sample.md`: 追加
- `cli:docs/en/specdojo/samples/nfr-availability-sample.md`: 追加
- `cli:docs/en/specdojo/samples/nfr-index-sample.md`: 追加
- `cli:docs/en/specdojo/samples/nfr-integrity-sample.md`: 追加
- `cli:docs/en/specdojo/samples/nfr-maintainability-sample.md`: 追加
- `cli:docs/en/specdojo/samples/nfr-operations-sample.md`: 追加
- `cli:docs/en/specdojo/samples/nfr-performance-sample.md`: 追加
- `cli:docs/en/specdojo/samples/nfr-reliability-sample.md`: 追加
- `cli:docs/en/specdojo/templates/mtp-template.md`: 追加

## 3. 申し送り

- 構造の検査（translation-structure）は、この実行環境では承認が要るため流せなかった。親の検証（cli:test-docs など）と orchestrator で確かめる。用語の警告の一覧も orchestrator が見る。
- 英語版がまだ無い参照先は mip-index-sample、opd-index-sample、opd-monitoring-sample、opd-incident-management-sample、opr-incident-sample、opr-backup-restore-sample、opr-monitoring-sample、opr-change-sample、sac-sample、nfr-security-safety-sample、nfr-usability-sample の 11 件。表示名は仮の訳なので、英語版ができたら題名と照らす。
- cli:docs/en/specdojo/samples/nfr-availability-sample.md は opr-incident-sample の章「停止・切替とロールバックの判断」を “Decisions on stopping, switching, and rollback” と仮に訳した。opr-incident-sample の英訳のときに見出しをそろえる。
- 型が決める列名（要件ID・基準 など）と要件 ID の連番の印は、英語版の完成例の列名に合わせて英語にした。用語集に無い語の訳は個票の対応結果の表にある。
- 原文の気付き（原文は変えていない）: nfr-integrity-sample は ACD-D03 を前提条件と呼ぶが、参照先では依存関係である。nfr-operations-rulebook と nfr-performance-rulebook は完成例が本文要件の章に揃っていないと書いているが、今の完成例は揃って見える。
- 個票の作業内容の 4 行目（構造の検査・lint・用語の警告の確認）は orchestrator の作業として open のまま残した。
- 一時ファイルは残していない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-C73Q` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-C73Q` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-C73Q` | merged    | not applicable | `1beeb856256774f8d0e831000376093bd6572e4b` | 2026-12-23T01:51:01.846Z |
| `prj-0001:PJR-C73Q` | `vscode`   | `develop`              | `exec/prj-0001-PJR-C73Q` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T01:51:01.846Z |

<!-- markdownlint-enable MD013 -->
