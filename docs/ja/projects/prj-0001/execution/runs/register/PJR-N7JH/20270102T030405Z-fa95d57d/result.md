---
specdojo:
  id: prj-0001:xer-pjr-n7jh-20270102t030405z-fa95d57d
  type: exec-result
  task_id: PJR-N7JH
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-N7JH/20270102T030405Z-fa95d57d/plan.md
  started_at: "2027-01-02T03:04:18.456Z"
  completed_at: "2027-01-02T03:33:12.310Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `src/docs` から `src/catalog` への禁止された import を解消した。`collectBundledDocumentIds` を `cli:src/docs/bundled-doc-ids.ts` へ動きを変えずに移し、`broken-refs.ts` と `known-document-ids.ts` の両方がそこから読む。eslint の設定は変えていない。`lint:ts`・型検査・テストは親の検証に任せ、今回は流していない。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:src/catalog/known-document-ids.ts`: 変更
- `cli:src/docs/doc-index.ts`: 変更
- `cli:src/docs/index-command.ts`: 変更
- `cli:src/shared/agent-role.ts`: 変更
- `cli:tests/src/commands/agent-role-guard.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:src/docs/broken-refs.ts`: 追加
- `cli:src/docs/bundled-doc-ids.ts`: 追加
- `cli:tests/src/docs/broken-refs.test.ts`: 追加

## 3. 申し送り

- 置き場所と名前: `specdojo index broken-refs`。`index` は文書の ID と参照の解決を扱い、ID を引く規則も `index lookup` と同じため。
- 前回の実行で数えた結果（今回は数え直していない）: 2,739 文書の 20,410 参照のうち参照切れは 189 件（80 文書）。内訳は `wrong-prefix` 151 件、`not-found` 38 件。文書ごとの件数は個票の対応結果にある。見つかった参照切れは直していない。
- `_ASSUMPTION_:` プロダクト文書の ID に project を付けた参照（`wrong-prefix`）は参照切れに数えた。数えないなら残りは 38 件。PJR-1TGZ で SAC-INT-05 の判定の文を直すときに `PO` が決める。
- SAC-INT-05 は、前回数えた時点の文書では不合格になる。参照切れの直しと、実行の記録をツリーから外すときの参照の扱いは、別の項目で決める。
- `index replace` が表の中の `\|` を未解決と示す問題と、文書サイトが `[[id#見出し]]` をリンクにしない問題は、範囲の外なので直していない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-N7JH` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch                       | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | --------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-N7JH` | `cli`      | `feature/acceptance-checks` | `feature/count-broken-references` | merged    | not applicable | `5a55847a4f0d29cee22d48586a0ccc5410d2b9c9` | 2027-01-02T03:33:43.128Z |
| `prj-0001:PJR-N7JH` | `vscode`   | `develop`                   | `feature/count-broken-references` | unchanged | not applicable | not applicable (no changes)                | 2027-01-02T03:33:43.128Z |

<!-- markdownlint-enable MD013 -->
