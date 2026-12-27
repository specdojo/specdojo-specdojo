---
specdojo:
  id: prj-0001:xer-pjr-68p7-20261227t055741z-ffe27459
  type: exec-result
  task_id: PJR-68P7
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-68P7/20261227T055741Z-ffe27459/plan.md
  started_at: "2026-12-27T05:58:44.180Z"
  completed_at: "2026-12-27T06:16:35.307Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- commit メッセージの書き方の skill `specdojo-commit-message` の全文案、分担、文書とオーケストレーターの本文の差分案、配布に要る変更、直近の commit 20 件の書き直し例を個票の対応結果に書いた。executor への本文の指示に、採らなかった案の理由を書くことを足し、テストで固定した。保護された設定は変えていない。

## 2. 変更ファイル

- `cli:src/exec/task-repos.ts`: 変更
- `cli:tests/src/exec/task-repos.test.ts`: 変更

## 3. 申し送り

- 保護された設定の変更の案（skill の新設）: `.agents/skills/specdojo-commit-message/SKILL.md` と Claude Code の入口 `.claude/skills/specdojo-commit-message/SKILL.md` を置く。全文は個票 PJR-68P7 の対応結果「skill の全文案」にある。報告欄には見出しとコードブロックを書けないため、ここには要点だけを書く。独自の決まり（`commit_body_instructions`・commitlint・`CONTRIBUTING.md`）を優先する。題名は差分から書き、その commit で変えたことを 70 文字以内を目安に、1 行目は 100 文字以内で書く。本文はなぜ変えたかと採らなかった案を書く。流し直しは前との違いを書く。プロダクトには登録簿の ID と管理の用語を書かない。`Refs:` は項目ごとに 1 行書き、executor は書かない。
- 保護された設定の変更の案（`specdojo-exec-in-session` の手順「commit する」）: 「subject と本文は記録の言語で書き、conventional commit の type と scope を保つ。本文に「なぜ」と `Refs: &lt;project-id&gt;:&lt;PJR-XXXX&gt;` を書く。」を、「subject と本文は、skill `specdojo-commit-message`（`.agents/skills/specdojo-commit-message/SKILL.md`）に従って書く。」に置き換える。
- 保護された設定の変更の案（オーケストレーターの本文、3 か所）: (1) commit メッセージの項を「commit メッセージを書くときは、skill `specdojo-commit-message`（`.agents/skills/specdojo-commit-message/SKILL.md`）に従う。過去の commit の書式は書き換えない。」にする。(2) 記録の言語の「commit の subject と本文」を「プロジェクトリポジトリの commit の subject と本文」にする。(3) register の `-m` の説明を「`-m` の subject と本文は、skill `specdojo-commit-message` に従って書く。」にする。正本を直し、`npm run orchestrator:sync` で写す。差分は個票の対応結果「今の文書との分担」にある。
- skill と同じ commit で行う変更（skill が無いうちは参照先が無いため、今回は案だけ）: `cli:tests/templates/commit-message-skill.test.ts` を足す（全文は個票）。`cli:tests/src/shared/provider-scaffold.test.ts` の `DISTRIBUTED_SKILLS` に足す。日英の `skill-reference`・`exec-config-guide`（6 つを 7 つに）・`command-reference-setup`・`orchestrator-skill-guide`・`git-branching-standard`・`specdojo-config-reference` を直し、翻訳元のハッシュを更新する。prj-0001 の運用メモの、本文 1 行 100 文字の項を削る。
- 決めたこと: 書き方の正本は skill、runner の動きと設定の正本は設定リファレンスとする。executor への指示と skill の食い違いは、同じ決まりの文を対にしたテストで防ぐ。skill から指示を作る案は、skill が利用者の書き換えてよい配布物で、runner の動きがその有無と内容で変わるため採らなかった。
- 書き直し例の限界: sandbox から cli の `git log` を読めなかったため、公開されている `develop` の履歴から 20 件を選び、差分でなく各 run の result と変更履歴をもとに書き直した。手元だけにある新しい commit は含まない。
- CHANGELOG に書く事項: 区分「変更」1 件（executor への本文の指示に採らなかった案の理由を足した）と、skill を反映したときに載せる区分「追加」1 件。文案は個票の対応結果「CHANGELOG に書く事項」にある。
- 次のアクション: 利用者の承認の後、オーケストレーターが skill・本文・文書・テストを 1 つの feature ブランチで反映し、実際の agent が書く題名と本文を確かめる。個票の作業内容の 4 行目は、この理由で `open` のまま残した。
- 作業用の `tmp/pjr-68p7/` が project と cli の worktree に残っている（削除に承認が要り、消せなかった）。どちらも `.gitignore` の対象で、worktree の片付けで消してよい。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` script が無い。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-68P7` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-68P7` | `cli`      | `feature/commit-skill-1227` | `exec/prj-0001-PJR-68P7` | merged    | not applicable | `268151cfad0acbfabc0f33e8d6dd7c8a7025691d` | 2026-12-27T06:17:31.069Z |
| `prj-0001:PJR-68P7` | `vscode`   | `develop`                   | `exec/prj-0001-PJR-68P7` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T06:17:31.069Z |

<!-- markdownlint-enable MD013 -->
