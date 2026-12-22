---
specdojo:
  id: prj-0001:xer-pjr-6q8z-20261222t020505z-82f7eb0e
  type: exec-result
  task_id: PJR-6Q8Z
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-6Q8Z/20261222T020505Z-82f7eb0e/plan.md
  started_at: "2026-12-22T02:05:12.844Z"
  completed_at: "2026-12-22T02:12:51.026Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-6Q8Z: 対象の指摘を実装・設定と照らし、当たっていた 5 文書（sld-specdojo、stsd-routine-run、sysd-orchestrator-agent-settings、cdsd-planning、cdsd-sharing）を直した。tsd-ollama-opencode の指摘は 2026-10-28 の古い採点記録によるもので、今の本文は opencode.json と .opencode/agents/ に一致しているため変更していない。個票に指摘ごとの根拠・残課題・CHANGELOG に書く事項を書いた。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-planning.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-sharing.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/sld-specdojo.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-routine-run.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md`: 変更

## 3. 申し送り

- 人の判断が要る: lease を取る定義で、busy スキップの回を流し直すか（stsd-routine-run の M-04）。PJR-KVWH は流し直すと決めたが、後から入った lease の完了の印（cli:src/routine/routine.ts の publishRoutineOccurrence）により、今の実装は同じ実行機会を流し直さない。追う登録項目がないため起票が要る。
- 範囲の外の文書: specdojo:routine-operation-guide、cdfd-routine の E-05-05、bdd-routine-definition は、lease の有無を分けずに busy の回を流し直すと書いている。M-04 の決定に合わせて直す。
- tsd-ollama-opencode の採点は deliv-r6-1222 で失敗し、結果が残っていない（記録は 2026-10-28 のまま）。採点が止まる原因を確かめてから採点し直す。
- 直した 5 文書の採点し直しは、統合の後にオーケストレーターが grade run で起動する（個票の作業内容 4 行目は open のまま）。
- 検証の章の割合は手元の概算で cdsd-planning が約 23%、cdsd-sharing が約 27%。重い指摘の上限 30% は下回るが、軽い指摘の上限 20% は超える。両文書の業務データ辞書の未作成を示す `_TODO_` も、辞書を作るまで残る。
- stsd-routine-run の大きさの指標（sample の 2.5 倍が上限）は、今回の追記で少し増え、重い指摘のまま残る。
- 作業用の tmp/edit6q8z.py は、削除が許可されず worktree に残った。tmp/ は commit の対象外。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-6Q8Z` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                       | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-6Q8Z` | `cli`      | `feature/prj-0001/product-docs-grade-r6` | `exec/prj-0001-PJR-6Q8Z` | merged    | not applicable | `9e4e61c38425a8e274e0c3efab53c166b074ec32` | 2026-12-22T02:13:30.521Z |
| `prj-0001:PJR-6Q8Z` | `vscode`   | `develop`                                | `exec/prj-0001-PJR-6Q8Z` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T02:13:30.521Z |

<!-- markdownlint-enable MD013 -->
