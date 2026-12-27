---
specdojo:
  id: prj-0001:xer-pjr-xapv-20261226t235734z-b4a7a705
  type: exec-result
  task_id: PJR-XAPV
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XAPV/20261226T235734Z-b4a7a705/plan.md
  started_at: "2026-12-26T23:57:50.155Z"
  completed_at: "2026-12-27T00:10:52.147Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- global の設定のハッシュを取る前に、VS Code の形に全体一致する `credential.helper` の値だけ commit と UUID を伏せるようにした。テスト・日英のガイド・個票を更新し、変えたテストファイルは 38 件通過。実機でのつなぎ直しは確かめていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:src/exec/agent-git-state.ts`: 変更
- `cli:tests/src/exec/agent-git-state.integration.test.ts`: 変更

## 3. 申し送り

- 実機での確かめが残る: Dev Container で run の間に VS Code のウィンドウを再読み込みし、`global-config` で止まらないことを、統合の後に利用者かオーケストレーターが確かめる。正規表現は個票の入力に書かれた実測の形をもとにしており、executor の環境の実際の値との突き合わせはしていない（空白などが違えば今までどおり止まる）。
- CHANGELOG に書く事項（区分: Fixed）: Dev Container で VS Code がつなぎ直して global の `credential.helper` を書き直しても、走行中の run が `agent-git-state-write`（`global-config`）で止まらないようにした。VS Code の決まった形どうしで、VS Code server の commit と接続の UUID だけが違う変化に限る。ほかの global の設定の変化は今までどおり止める。CHANGELOG のファイルは変えていない。
- 案の比較: VS Code の形どうしの変化だけを除く案を採用（indie の承認 2026-12-27 の範囲と同じ）。`credential.helper` を項目ごと除く案は、helper が認証のたびに実行されるコマンドで任意の書き換えを見逃すため不採用。値を丸ごと伏せると `&lt;home&gt;` の違いも見逃すため、伏せるのは commit と UUID だけにした。`credential.&lt;url&gt;.helper` は実測に無いため除外に含めていない。
- 残る範囲: VS Code の形のまま `/tmp` の別の UUID のスクリプトへ向け直す書き換えは見分けられない。ガイドの「検知できない変更」に書いた。`gh auth setup-git` などでの helper の設定は承認の範囲の外のため今までどおり止まる。
- 変更ファイル: `cli:src/exec/agent-git-state.ts`、`cli:tests/src/exec/agent-git-state.integration.test.ts`、`cli:docs/ja/specdojo/guides/exec-config-guide.md`、`cli:docs/en/specdojo/guides/exec-config-guide.md`（`source_hash` と `date` を更新）、`docs/ja/projects/prj-0001/controls/project-register/pjr-xapv-global-config-compare-vscode-reconnect.md`。`exec-operation-guide` は基準の正本を exec 設定ガイドとしているため直していない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` のスクリプトが存在しない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-XAPV` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-XAPV` | `cli`      | `feature/next-1227` | `exec/prj-0001-PJR-XAPV` | merged    | not applicable | `16757fd22c4472462f2036b7444c003011d51b60` | 2026-12-27T00:11:36.879Z |
| `prj-0001:PJR-XAPV` | `vscode`   | `develop`           | `exec/prj-0001-PJR-XAPV` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T00:11:36.879Z |

<!-- markdownlint-enable MD013 -->
