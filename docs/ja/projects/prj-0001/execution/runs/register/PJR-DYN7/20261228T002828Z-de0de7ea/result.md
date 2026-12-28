---
specdojo:
  id: prj-0001:xer-pjr-dyn7-20261228t002828z-de0de7ea
  type: exec-result
  task_id: PJR-DYN7
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-DYN7/20261228T002828Z-de0de7ea/plan.md
  started_at: "2026-12-28T00:28:40.995Z"
  completed_at: "2026-12-28T00:50:28.831Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 「確定の後でよいこと」の 3 点（`part_of` の配列表記、章の名前での参照、`nfr-maintainability` の `nfr-index` への導線）を日英の rulebook と sample に反映し、翻訳元のハッシュと個票を更新した。前回反映済みの D1〜D4・F1〜F4 とあわせ、完了条件の作業は終わった。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-availability-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-integrity-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-maintainability-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-operations-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-performance-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-reliability-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-security-safety-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-usability-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/nfr-index-sample.md`: 変更
- `cli:docs/en/specdojo/samples/nfr-integrity-sample.md`: 変更
- `cli:docs/en/specdojo/samples/nfr-maintainability-sample.md`: 変更
- `cli:docs/en/specdojo/samples/nfr-performance-sample.md`: 変更
- `cli:docs/en/specdojo/samples/nfr-reliability-sample.md`: 変更
- `cli:docs/en/specdojo/samples/nfr-security-safety-sample.md`: 変更
- `cli:docs/en/specdojo/samples/nfr-usability-sample.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-availability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-integrity-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-maintainability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-operations-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-performance-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-reliability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-security-safety-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-usability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-index-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-integrity-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-maintainability-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-performance-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-reliability-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-security-safety-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-usability-sample.md`: 変更

## 3. 申し送り

- F1〜F4 は PJR-5WRB の `evidence.json` の要旨から直した。レビュー本文の行番号と直し方の案とは突き合わせていないため、本文が手に入ったら確かめる。
- `nfr-performance` の rulebook も「位置づけ」の表で `sac-*` を必須とし、`nfr-index` の「受入条件を設ける場合」と合わない。F1 の対象に無いため変えていない。直すかは indie の判断が要る。
- `nfr-maintainability` の導線の対象に `nfr-index` を含めたことに合わせ、sample（日英）の導線の表に `nfr-index` の行を足し、表の前の文も合わせた。
- `index stale-translations` は承認が要るため、今回の変更の後は流していない。代わりに、英語版の `nfr-*` 18 件の `source_hash` が正本の SHA-256 と一致することを確かめた。
- 使わなかった作業用スクリプト `tmp/dyn7-edit.mjs` が project の `tmp/` に残っている。削除に承認が要り消せなかった。commit の対象外。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script が無く、実行すると Missing script になる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-DYN7` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                          | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-DYN7` | `cli`      | `feature/next-0230` | `feature/nfr-kata-pre-confirm-fixes` | merged    | not applicable | `a9bbb84d0456d0d84fa3b960fd0deeaaf4e57aa3` | 2026-12-28T00:50:59.620Z |
| `prj-0001:PJR-DYN7` | `vscode`   | `develop`           | `feature/nfr-kata-pre-confirm-fixes` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T00:50:59.620Z |

<!-- markdownlint-enable MD013 -->
