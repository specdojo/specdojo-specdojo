---
specdojo:
  id: prj-0001:xer-pjr-ct65-20261217t145724z-5206b2a4
  type: exec-result
  task_id: PJR-CT65
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CT65/20261217T145724Z-5206b2a4/plan.md
  started_at: "2026-12-17T14:57:34.431Z"
  completed_at: "2026-12-17T15:08:46.552Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 対象 6 文書の採点の指摘を実装・schema・正本と照らして直し、個票の作業内容・対応結果・関連ドキュメントを更新した。
- major 5 件のうち 4 件を直した（docs-editing-guide の D2 CLI の前提 2 件、exec-config-guide の commit 対象の許可リストと変更手順 2 件）。docs-structure-guide の章の分割 1 件は、完了条件のとおり判断が要る指摘として残した。
- docs-editing-guide: `@specdojo/docs-lint` は任意で、SpecDojo の文書向けの検査を使う場合だけ足すと明記した。
- kata-guide: 型は導入した npm package から参照し、lockfile で CLI と同じ版に固定されることを書いた。
- orchestrator-operation-guide: claude・codex・opencode・antigravity・copilot の設定の置き場を config scaffold の実装に合わせて表にした。
- exec-worktree-guide: 統合先を、単独運用は develop、複数人・複数 actor の運用は develop から切った feature と書き分けた。
- ID・ファイル名・status・見出しの名前と、対象以外の文書は変えていない。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/docs-editing-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/docs-structure-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/kata-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 変更

## 3. 申し送り

- 直さなかった指摘: exec-config-guide F007 の一部。schedule の `--dry-run` が reporter を表示しないのは `--worktree` と `--auto` の経路だけで、本文の例（`--worktree` なしの `--task`）は `src/exec/run/in-place.ts` を通り reporter も表示する。例は変えず、この 2 つを付けない条件だけを足した。
- 直さなかった指摘: exec-config-guide F015 の一部。見出し「エージェントの定義」は、見出しの名前を変えない条件のため残した。
- 判断が要る指摘: docs-structure-guide F007（major）。A: 現状のまま置く。B: 複数リポジトリの統合・復旧・追跡の章を新しいガイドへ分け、`branch-workflow-guide`・`exec-worktree-guide`・`exec-operation-guide`・`specdojo-config-reference` の章参照とカタログを直す。A の場合、再採点でも major が残る見込み。
- 判断が要る指摘: docs-structure-guide F008。A: 現状のまま。B: 「doc-index.json の約束ごと」を schema か VS Code 拡張の README へ移す。
- 判断が要る指摘: docs-structure-guide F009。A: 現状のまま。B: `lib/` の配置など本体の開発者向けの方針を、開発者向け文書へ移す。
- 判断が要る指摘: docs-structure-guide F011。A: 現状のまま。B: `Refs:` の規範を `git-branching-standard` へ移し、ガイドは参照にする。
- 判断が要る指摘: docs-editing-guide F004。A: 現状のまま。B: 文書サイトの構築・公開を別のガイドへ分ける。
- 判断が要る指摘: exec-config-guide F005。A: 現状のまま。B: Git の環境隔離とテストの規約を、本体の開発者向け文書へ移す。
- 判断が要る指摘: exec-config-guide F006。A: 現状のまま。B: 検証結果の機械判定の仕様を、evidence と検証判定のリファレンスへ分ける。
- 判断が要る指摘: exec-worktree-guide F005。A: 現状のまま。B: 登録簿の項目の競合解決を `exec-operation-guide` へ移し、参照にする。
- 判断が要る指摘: kata-guide F002。A: 現状のまま。B: Slidev の検証手順を別のガイドへ分け、`command-reference` の参照 2 か所と `src/shared/slidev-scaffold.ts` の案内文を直す。
- 判断が要る指摘: orchestrator-operation-guide F006。A: 現状のまま。B: 指示本文の同期手順を `sysd-orchestrator-agent-settings` の「保守」へ移す。
- CHANGELOG に書く事項（「変更」の節の文案）: ガイドの説明を実装に合わせて直しました。文書サイトのビルドには D2 CLI v0.9.0 が要ること、登録簿の項目の実行では commit 対象を `targets` の許可リストで絞らないこと、worktree の統合先（単独運用は `develop`、複数人の運用は feature）、オーケストレーターの設定の provider ごとの置き場を書いています（PJR-CT65）。
- 対象外の食い違い: オーケストレーターの指示本文（`cli:.agents/specdojo-orchestrator.agent.md`）は、プロダクトリポジトリの push を利用者へ引き渡すとしている。`guarded-push --repo` に対応させるかは人が決める。
- 対象外の食い違い: `cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md` の「npm スクリプト」の一覧が、現在の scaffold が足すスクリプトと合わない。この項目では直していない。
- 次のアクション: オーケストレーターが対象 6 文書を再採点する。
- docs-editing-guide に書いた `architecture` 図の辺ラベルの書き方は、導入済みの Mermaid 12.3.0 のソースを読んで確かめた。図としての描画と構文検査は試していない。
- 一時ファイル `tmp/arch.md` は、削除のコマンドに承認が要るため消せていない。`tmp/` は Git の管理外で、commit には入らない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CT65` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch             | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CT65` | `cli`      | `feature/prj-0001/docs-round2` | `exec/prj-0001-PJR-CT65` | merged    | not applicable | `644becd801dce5288a308f6b7fc1f2fa3888d444` | 2026-12-17T15:09:23.562Z |
| `prj-0001:PJR-CT65` | `vscode`   | `develop`                      | `exec/prj-0001-PJR-CT65` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T15:09:23.562Z |

<!-- markdownlint-enable MD013 -->
