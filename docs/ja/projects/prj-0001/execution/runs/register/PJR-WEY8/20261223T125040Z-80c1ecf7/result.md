---
specdojo:
  id: prj-0001:xer-pjr-wey8-20261223t125040z-80c1ecf7
  type: exec-result
  task_id: PJR-WEY8
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-WEY8/20261223T125040Z-80c1ecf7/plan.md
  started_at: "2026-12-23T12:50:53.090Z"
  completed_at: "2026-12-23T13:35:20.543Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- coordinator の skill、日英のガイドと設定リファレンス、設計書を `output_locale` に合わせ、`description` の長さのテストを足した。オーケストレーターの本文と `specdojo-*` の skill 6 つの配布の写しは未変更である。保護された正本から commit 時に作り直されるため、正本 13 ファイルへの検証済みの差分を個票の対応結果に案として書いた。反映と英語での通しはオーケストレーターが行う。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md`: 変更
- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:templates/coordinator/skills/coordinator-orchestrator/SKILL.md`: 変更
- `cli:tests/templates/skill-descriptions.test.ts`: 追加

## 3. 申し送り

- 【保護された設定への反映・未実施】cli の正本 13 ファイル（`.agents/specdojo-orchestrator.agent.md`、`.agents/skills/specdojo-*/SKILL.md` 6 件、`.claude/skills/specdojo-*/SKILL.md` 6 件）に、個票 PJR-WEY8 の対応結果「保護された設定への反映の案」の差分を当てる。indie の承認のもと cli の feature ブランチで `git apply &lt;file&gt;`、`npm run orchestrator:sync`、`npm run lint:orchestrator-sync` の順に流し、正本と写しを同じ commit に入れる。反映までは、配布の本文と skill は日本語の決め打ちのままである。
- 【本文の案の要点】冒頭に章「言語の決め方」を足す。記録（commit・起票の題・説明・個票の本文・結論）は `output_locale`（無ければ `ja`）の言語とする。会話（回答・承認の聞き方・差分の要約）も既定は同じで、利用者が別の言語で話しかけたら会話だけを合わせる。型の言語は別の設定 `kata_locale` とする。「よろしいですか？」は英語では Shall I proceed? とし、登録簿の章と表の列の日英の対応表を置く。本文の「日本語で」の指示は「会話の言語で」「記録の言語で」に替え、`&lt;日本語の subject&gt;` は `&lt;subject&gt;` にする。
- 【skill の案の要点】6 つの skill の冒頭に、本文の「言語の決め方」に従う 1 文を足す。`specdojo-exec-in-session` の commit と差分の要約、`specdojo-close-check` の subject の例、`specdojo-onboarding` の project 名の案内から日本語の決め打ちを外す。`description` は日本語の後に英語（Use when ... の形）を足し、`.agents/skills/` と `.claude/skills/` で同じ文にする。全文は個票の差分にある。
- 【英語での通し・未実施】executor は対話の agent を起動できない。案の反映の後に、個票の対応結果「英語での通しの手順」でオーケストレーターが流す。反映と通しが終わるまで、この項目は close しない。
- 【取り込みの順】変更したガイド・設定リファレンス・設計書は、案を反映した後の動きを書いている。案の反映と同じ版に入れる。
- 【英訳の量と置き場の案】本文が約 19,000 字、`.agents/skills/` の 6 つが約 23,000 字、coordinator の skill が約 3,200 字で、合わせて約 45,000 字。正本を `.agents/specdojo-orchestrator.agent.en.md` と `.agents/skills-en/` に置き、`templates/en/` へ写し、`config scaffold` と `init` が `output_locale` で選ぶ案を個票に書いた。
- 【CHANGELOG に書く事項】変更: 配布のオーケストレーターの本文と skill が、設定の `output_locale`（無ければ `ja`）の言語で会話し、commit と登録簿を書くようにした。別の言語で話しかけると会話だけがその言語になる。変更: 配布の skill の `description` を英語でも書いた。
- 【範囲外の判断】`init` は `output_locale` を聞かず、設定にも書かないため、英語の利用者は手で足す必要がある。`init` で聞くかは未決。
- 【未確認】Copilot の skill の `description` の上限は公式の文書で確かめていない。Agent Skills の仕様の 1024 文字を上限とした。
- 【片付け】cli の worktree の `tmp/wey8/` に検証用の一時ファイルが残っている。削除が権限で止まった。`/tmp/` は `.gitignore` にあり commit には入らない。
- 適用外の検証: `npm run validate:history-links`（個票のある project リポジトリの package.json に validate:history-links の script が無い）
- 人の確認が必要: `英語での通し（output_locale: en の試しのリポジトリで specdojo orchestrator launch）`（対話の agent の起動が要る。案の反映の後に、個票の手順で起票と承認の聞き方が英語になることを確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-WEY8` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-WEY8` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-WEY8` | merged    | not applicable | `b1eecb7029e2f49ef93fc7ebb20d7d1b73a1aab6` | 2026-12-23T13:36:12.981Z |
| `prj-0001:PJR-WEY8` | `vscode`   | `develop`              | `exec/prj-0001-PJR-WEY8` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T13:36:12.981Z |

<!-- markdownlint-enable MD013 -->
