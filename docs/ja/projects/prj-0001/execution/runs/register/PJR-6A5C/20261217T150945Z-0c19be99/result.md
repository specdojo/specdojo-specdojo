---
specdojo:
  id: prj-0001:xer-pjr-6a5c-20261217t150945z-0c19be99
  type: exec-result
  task_id: PJR-6A5C
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-6A5C/20261217T150945Z-0c19be99/plan.md
  started_at: "2026-12-17T15:10:16.447Z"
  completed_at: "2026-12-17T15:25:18.171Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 対象 4 文書の採点の指摘を実装と正本に照らして直し、major 8 件をすべて解消した。成果物リファレンスの型の列は、配列で宣言された sample も出るように生成処理とテストを直して生成し直した。文書の分割・移動が要る minor 2 件は、判断が要る指摘として個票に選択肢を残した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/schedule-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/use-case-guide.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:src/docs/deliverables-reference-kata.ts`: 変更
- `cli:tests/src/docs/deliverables-reference-kata.test.ts`: 変更

## 3. 申し送り

- 対象 4 文書（`plan-result-lifecycle-guide`・`schedule-operation-guide`・`use-case-guide`・`deliverables-reference`）の再採点はオーケストレーターが流す。個票の作業内容 No.6 はこの理由で open のまま残した。
- 判断が要る指摘 1: `plan-result-lifecycle-guide` F004（minor）。「既存記録の移行」は版を上げる時だけ使う手順で、読者と時機が異なる。A: 現状のまま置く。B: 「記録の移行」のガイドへ分け、章参照とカタログを直す。
- 判断が要る指摘 2: `plan-result-lifecycle-guide` F005（minor）。npm tarball からの導入確認は SpecDojo 本体の開発者向けである。A: 現状のまま置く。B: 本体の開発者向け文書へ移す。
- `use-case-guide` の `_TODO_` と `_UNDECIDED_` は、ひな型の提供後に手順を足すという作り手の覚え書きで、読者の未決事項ではないため外した。方針は PJR-RTD5、提供後に足す手順は PJR-GQ14 の対応結果に残っている。後続の todo は未起票で、起票するかは人が決める。
- 対象外の文書に残る誤り: `cli:docs/ja/specdojo/guides/exec-operation-guide.md` の「完了済みタスクをtodoに戻す」に、次の `exec plan` で新しい run を生成するという説明がある。`exec plan --task` は `fixed` の plan を上書きするため、別の項目で直す必要がある。
- CHANGELOG の文案（不具合修正）: `specdojo build --only index` が更新する成果物リファレンスの「型」の列に、rulebook が配列で宣言した sample が出ず、未整備の `—` になっていた不具合を直しました。複数の sample は `sa:&lt;名前&gt;` のリンクで並びます。未整備の型は `te:—` のように種類を添えて示します（PJR-6A5C）。
- CHANGELOG の文案（変更）: ガイドの説明を実装に合わせて直しました。`exec plan --task` は `runs/schedule/&lt;タスク ID&gt;/fixed/plan.md` を上書きすること、自動実行が checkpoint の前に止まったときは `exec resume` ではなく `exec run` をやり直すこと、`exec scheduler` はメンバー定義の `scheduler_strategy` を先に使うことを書いています（PJR-6A5C）。
- 作業用の `tmp/e1.py` は、削除に承認が要るため worktree に残っている。commit の対象外である。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-6A5C` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch             | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-6A5C` | `cli`      | `feature/prj-0001/docs-round2` | `exec/prj-0001-PJR-6A5C` | merged    | not applicable | `fb4fdfd945899a34b4a496f4fb721f9065b15b90` | 2026-12-17T15:33:01.364Z |
| `prj-0001:PJR-6A5C` | `vscode`   | `develop`                      | `exec/prj-0001-PJR-6A5C` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T15:33:01.364Z |

<!-- markdownlint-enable MD013 -->
