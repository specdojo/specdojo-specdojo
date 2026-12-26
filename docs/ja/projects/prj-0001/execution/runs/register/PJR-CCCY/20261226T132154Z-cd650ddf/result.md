---
specdojo:
  id: prj-0001:xer-pjr-cccy-20261226t132154z-cd650ddf
  type: exec-result
  task_id: PJR-CCCY
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CCCY/20261226T132154Z-cd650ddf/plan.md
  started_at: "2026-12-26T13:22:05.327Z"
  completed_at: "2026-12-26T13:43:38.563Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- README・Quick Start・Git ブランチ運用標準・リファレンス（日英）、`orchestrator brief` と `init` の案内、統合テストを、main で始めて project ごとの統合ブランチを対話で作る形に合わせた。配る skill の正本は保護された設定のため直しておらず、変更案を個票と handoff に書いた。この案を反映するまで、完了条件の「配布する skill の正本と写し」は満たしていない。

## 2. 変更ファイル

- `cli:README.ja.md`: 変更
- `cli:README.md`: 変更
- `cli:docs/en/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/en/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/en/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 変更
- `cli:src/init/init.ts`: 変更
- `cli:src/init/messages/en.ts`: 変更
- `cli:src/init/messages/ja.ts`: 変更
- `cli:src/orchestrator/brief.ts`: 変更
- `cli:tests/src/init/init-first-run.integration.test.ts`: 変更
- `cli:tests/src/orchestrator/brief.integration.test.ts`: 変更
- `cli:tests/src/orchestrator/brief.test.ts`: 変更

## 3. 申し送り

- 保護された設定の変更案: `cli:.agents/skills/specdojo-onboarding/SKILL.md` の「段階 1: 統合ブランチを準備する」の 2 段落目を次の文に置き換える。「起点は `main` を勧める（`brief` が案内する `git switch -c &lt;integration-branch&gt; main`。`main` が無ければ今の commit）。作るブランチと起点を示して承認を得て、`npx specdojo git --project &lt;project-id&gt; -- switch -c &lt;integration-branch&gt; &lt;start-point&gt;` で作って切り替える。ほかの project の統合ブランチを起点にしない。段階 0 で作った project の設定は未 commit のまま統合ブランチへ移るので、切り替えた後に対象・ブランチ・メッセージを示して承認を得てから、統合ブランチへ commit する。履歴の書き換えや強制切り替えはしない。commit がまだ無く、今のブランチが `main` のときは、土台の commit のコマンド（`git add . && git commit -m "chore: initialize SpecDojo"`）を示して利用者に行ってもらい、済むまで待つ。`main` には commit しない。`main` 以外のブランチで commit が無いときは、初回 commit の対象・ブランチ・メッセージを示して承認を得てから本文の Git 方針で準備する。リモート追跡にあるブランチは `brief` が既存として扱うため、重ねて作らない。」反映した後に `cli` で `npm run orchestrator:sync` を流し、写し（`templates/agent-skills/`）を作り直す。
- `_ASSUMPTION_:` 変更案の `specdojo git --project &lt;project-id&gt; -- switch -c ...` が通ることは確かめていない。今の skill は同じ入口で `branch` と `switch` を使っている。反映する人が確かめる。
- CHANGELOG に書く事項（変更）: README・Quick Start・Git ブランチ運用標準の案内を、プロジェクトリポジトリを `main` で始め、project ごとの統合ブランチ `project/&lt;project-id&gt;/develop` をオーケストレーターとの対話で作る形に変えました。`develop` で始めたリポジトリは、そのまま使えます（PJR-CCCY）。
- CHANGELOG に書く事項（変更）: `orchestrator brief` の段階 1 の案内を、`git branch &lt;統合ブランチ&gt;` から、作って切り替える `git switch -c &lt;統合ブランチ&gt;`（ローカルに `main` があれば `main` から）に変えました（PJR-CCCY）。
- CHANGELOG に書く事項（追加）: `init` の「次の手順」に、統合ブランチがまだ無いとき、commit の後に作って切り替える手順を足しました（PJR-CCCY）。PJR-6JDC の事項のうち、案内を `develop` にそろえたと読める文は、この項目の内容に合わせて書く。
- 迷った点: `brief` の案内を「作って切り替える」に変え、起点に `main` を足した。作るだけでは今のブランチが `main` のままで次の起票が `main` に入るためと、1 つ目の project の統合ブランチの上で 2 つ目を作ると途中の記録が入るためである。`main` が無いリポジトリでは今までどおり今の commit から分ける。
- 迷った点: 一括の `init --yes` を `main` で流して commit すると、project の雛形は `main` に入る。動きは変えず、Quick Start に、土台だけを `main` に置くには先に統合ブランチを作ると書いた。
- 迷った点: 親の検証に含まれるテストと型検査のうち、変えた範囲だけを executor でも流した。個票の完了条件が求めているためと、足したテストが通ることを確かめずに渡せないためである。
- 確かめていないこと: `cli` の変えた Markdown の markdownlint と英訳の構造の検査は、executor の権限で流せなかった。親の検証（`npm run lint:md:changed`・`npm run test:docs`）で確かめる。`exec run` は通していない。
- 英訳 5 件の翻訳元のハッシュを更新した。`git-branching-standard` と `branch-workflow-guide` は、編集を一時的に戻したハッシュが更新前の記録と同じことを確かめた。`quick-start-guide`・`command-reference-orchestrator`・`command-reference-setup` は、PJR-6JDC が同じ日に更新した値を前提にした。
- 残ること: project ごとの統合ブランチの設定には、その project だけが入る。同じリポジトリの project の間で起票し合うときの設定の持ち方は、この項目では確かめていない。
- 残ること: 作業用のファイル `tmp/cccy-prev-hash.mjs` がプロジェクトリポジトリの作業ツリーに残っている。削除が権限で止まった。`tmp/` は commit の対象外である。
- 変更ファイル: `cli:README.md`、`cli:README.ja.md`、`cli:docs/ja/specdojo/guides/quick-start-guide.md`、`cli:docs/en/specdojo/guides/quick-start-guide.md`、`cli:docs/ja/specdojo/standards/git-branching-standard.md`、`cli:docs/en/specdojo/standards/git-branching-standard.md`、`cli:docs/ja/specdojo/guides/branch-workflow-guide.md`、`cli:docs/en/specdojo/guides/branch-workflow-guide.md`、`cli:docs/ja/specdojo/references/command-reference-orchestrator.md`、`cli:docs/en/specdojo/references/command-reference-orchestrator.md`、`cli:docs/ja/specdojo/references/command-reference-setup.md`、`cli:docs/en/specdojo/references/command-reference-setup.md`、`cli:src/init/init.ts`、`cli:src/init/messages/ja.ts`、`cli:src/init/messages/en.ts`、`cli:src/orchestrator/brief.ts`、`cli:tests/src/init/init-first-run.integration.test.ts`、`cli:tests/src/orchestrator/brief.test.ts`、`cli:tests/src/orchestrator/brief.integration.test.ts`、`docs/ja/projects/prj-0001/controls/project-register/pjr-cccy-main-first-records-repo-guidance.md`
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの `package.json` に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CCCY` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CCCY` | `cli`      | `feature/next-1226` | `exec/prj-0001-PJR-CCCY` | merged    | not applicable | `24051d0b71647aba38a433dbde9f57b0c9390890` | 2026-12-26T13:44:27.889Z |
| `prj-0001:PJR-CCCY` | `vscode`   | `develop`           | `exec/prj-0001-PJR-CCCY` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T13:44:27.889Z |

<!-- markdownlint-enable MD013 -->
