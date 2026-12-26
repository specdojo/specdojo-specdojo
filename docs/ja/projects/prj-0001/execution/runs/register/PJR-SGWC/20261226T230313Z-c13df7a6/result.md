---
specdojo:
  id: prj-0001:xer-pjr-sgwc-20261226t230313z-c13df7a6
  type: exec-result
  task_id: PJR-SGWC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SGWC/20261226T230313Z-c13df7a6/plan.md
  started_at: "2026-12-26T23:03:23.386Z"
  completed_at: "2026-12-26T23:12:30.549Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 採点結果の重い指摘 7 件を実装と照らし、deliverable-authoring-guide の列の続け方と exec-outcome-guide の reporter の再開と親検証を実装に合わせて直した。exec-operation-guide の重複 3 か所は参照に置き換えた。英語版 3 件も同じ内容に直し、翻訳元のハッシュを更新した。大きさの指標だけの指摘 2 件（exec-outcome-guide F006、sysd-critical-flows F006）は直していない。コード・変更履歴・保護された設定・文書の status は変えていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/deliverable-authoring-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-outcome-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/deliverable-authoring-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-outcome-guide.md`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（区分: Fixed・文書）: (1) 成果物・型の作成ガイドの、post-review で止まった `exec queue` の列を続ける手順を直した。close した項目を含む列は、残りの段で作り直す。(2) exec結果の判定・再開ガイドの、reporter の再開と親検証の説明を実装に合わせた。設定の変更や結果の欠落では親検証を流し直すだけで、executor からのやり直しや再開の拒否はしない。
- 直さなかった重い指摘: exec-outcome-guide F006 と sysd-critical-flows F006 は大きさの指標だけの指摘で、完了条件の対象外。sysd-critical-flows は変更していない。
- 正本の選び方: 親検証をそのまま使うか流し直すかの説明は exec-outcome-guide の「reporter の再開と親検証」を正本にし、exec-operation-guide の 3 か所（「executor / reporter pipelineの実行と復旧」の reporter の再開、「register実行の再開」の取り込みの順 4 と reporter 段の再開）を参照に置き換えた。
- 未確認: 英語版 exec-operation-guide の翻訳元のハッシュは、直す前の値が 2026-12-26 の採点結果の `content_hash` と同じことまで確かめた。sandbox から cli の Git の差分を読めず、その後の日本語版の変更の有無は確かめていない。次のアクション: 親または orchestrator が翻訳の鮮度の検査で確かめる。
- 個票の作業内容 2「直してテストを足す」は `done` にしたが、完了条件が「コードは変えない」のためテストは足していない（メモに記載）。根拠のコードの場所は個票の対応結果「直した説明と根拠」に表で書いた。
- 適用外の検証: `npm run validate:history-links`（変更した履歴蓄積ファイル（個票）はプロジェクトリポジトリにあり、その package.json に `validate:history-links` script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-SGWC` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch            | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-SGWC` | `cli`      | `feature/guide-recovery-1227` | `exec/prj-0001-PJR-SGWC` | merged    | not applicable | `68cdd344f77178e8035c4ebed2b54a651355f5d0` | 2026-12-26T23:13:10.683Z |
| `prj-0001:PJR-SGWC` | `vscode`   | `develop`                     | `exec/prj-0001-PJR-SGWC` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T23:13:10.683Z |

<!-- markdownlint-enable MD013 -->
