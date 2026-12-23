---
specdojo:
  id: prj-0001:xer-pjr-wey8-20261223t125040z-80c1ecf7
  type: exec-result
  task_id: PJR-WEY8
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-WEY8/20261223T125040Z-80c1ecf7/plan.md
  started_at: "2026-12-23T12:50:53.090Z"
  completed_at: "2026-12-23T13:01:44.050Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-docs"
---

# Edit Result

## 1. 実施内容

- coordinator の skill、日英のガイドと設定リファレンス、設計書を `output_locale` の扱いに合わせ、skill の `description` を確かめるテストを足した。
- オーケストレーターの本文と `specdojo-*` の skill 6 件の配布の写しは未変更である。これらは保護された正本から commit 時に作り直されるため、正本 13 ファイルへの差分の案を個票の対応結果に書いた。反映と英語での通しは未実施である。
- executor の検証では、複製に案を当てて写しを作り直し、不一致 0 件などを確かめた。反映前の worktree では正本と写しが一致している。
- 親の検証では `test:docs` が失敗した。出力の抜粋には、`tests/docs/specdojo/translations.test.ts` で訳のリンク先の不一致（`command-reference-exec` へのリンク、`docs/en/specdojo/rulebooks/clis-rulebook.md`）が示されている。このファイルは今回の変更ファイル一覧に含まれない。それ以外の実行された親の検証は通った。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/orchestrator-operation-guide.md`: 英語版のオーケストレーター運用ガイドの説明を、`output_locale` の扱いに合わせた。
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 英語版の設定リファレンスの説明を、`output_locale` の扱いに合わせた。
- `cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md`: オーケストレーターのエージェント設定の設計書を、`output_locale` の扱いに合わせた。
- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 日本語版のオーケストレーター運用ガイドの説明を、`output_locale` の扱いに合わせた。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 日本語版の設定リファレンスの説明を、`output_locale` の扱いに合わせた。
- `cli:templates/coordinator/skills/coordinator-orchestrator/SKILL.md`: coordinator の skill を、`output_locale` の扱いに合わせた。
- `cli:tests/templates/skill-descriptions.test.ts`: skill の `description` の長さを確かめるテストを新しく足した。親の `test:unit`（関連テストのみ）では 13 件が通った。

## 3. 申し送り

- 親の検証の `test:docs`（cli）が失敗している。抜粋では `tests/docs/specdojo/translations.test.ts` の訳のリンク先の不一致が示されている。今回の変更が原因かどうかは、与えられた証跡からは判断できない。全文はログ `parent-validation-attempt-1-cli_test-docs.log` を確認する。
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

配布の本文と skill の正本は保護された設定にあり、写しは commit 時に正本から作り直される。このため写しは直接編集せず、正本への差分を個票の対応結果に案として記録した。編集できる coordinator の skill と関連文書は直接更新した。
