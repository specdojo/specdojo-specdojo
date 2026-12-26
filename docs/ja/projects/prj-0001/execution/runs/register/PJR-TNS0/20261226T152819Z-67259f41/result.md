---
specdojo:
  id: prj-0001:xer-pjr-tns0-20261226t152819z-67259f41
  type: exec-result
  task_id: PJR-TNS0
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-TNS0/20261226T152819Z-67259f41/plan.md
  started_at: "2026-12-26T15:28:29.912Z"
  completed_at: "2026-12-26T15:42:19.502Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- PJR-TNS0 の 3 点（統合ブランチの起点、init の文言とコメント、GitHub Actions だけの環境の差分）を cli で直し、テストと日英の文書を足した。変えた範囲のテスト・型検査・整形は通った。全件は親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:src/init/init.ts`: 変更
- `cli:src/init/messages/en.ts`: 変更
- `cli:src/init/messages/ja.ts`: 変更
- `cli:src/orchestrator/brief.ts`: 変更
- `cli:src/update/generated-drift.ts`: 変更
- `cli:tests/src/init/init-first-run.integration.test.ts`: 変更
- `cli:tests/src/init/init-onboarding.integration.test.ts`: 変更
- `cli:tests/src/orchestrator/brief.integration.test.ts`: 変更
- `cli:tests/src/update/generated-drift.test.ts`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（変更履歴のファイルは変えていない。文案は個票の対応結果「CHANGELOG に書く事項」にある）: 不具合修正 3 件（`orchestrator brief` の段階 1 と `init` の「次の手順」の起点、`update --files-only` が workflow だけの環境でも `tools/specdojo-evidence-scan.mjs` を比べる、`init` の「次の手順」の 3 番目の番号の後の空白）と、移行の注意 1 件（CI だけの場合も `update --files-only` で取り込めると書く）。
- `_ASSUMPTION_:` 英語版 `command-reference-orchestrator.md` と `command-reference-setup.md` の `translated_from` の `source_hash` は、直す前に日本語版と合っていた前提で今の日本語版のハッシュに更新した。executor の環境では cli の `git` を流せず、直す前の一致は確かめていない。親の `npm run test:docs` か `specdojo index stale-translations` で確かめてほしい。
- 動きの変化: 別の project の統合ブランチの上で 2 つ目の project の設定を commit した後は、`orchestrator brief` が `main` ではなく今の commit から分ける案内を出す。完了条件のとおり、設定の無いブランチへ切り替わる方を避けた。設定を commit する前に `main` の上で流す手順は前と同じ。
- 両方を使う環境では `tools/specdojo-evidence-scan.mjs` を `lefthook` のグループで 1 度だけ示す（比べる順が先のため。前の版と同じ表示）。
- PJR-2N4V の問題 2・3・5〜8 は、この項目の範囲に含めていない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-TNS0` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch    | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-TNS0` | `cli`      | `feature/review-1227` | `exec/prj-0001-PJR-TNS0` | merged    | not applicable | `fc70e8b3b8d0a5e09775778b371f3d50d53f8bf0` | 2026-12-26T15:42:59.965Z |
| `prj-0001:PJR-TNS0` | `vscode`   | `develop`             | `exec/prj-0001-PJR-TNS0` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T15:42:59.965Z |

<!-- markdownlint-enable MD013 -->
