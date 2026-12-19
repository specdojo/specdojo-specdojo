---
specdojo:
  id: prj-0001:pjr-fdw3-skills-lessons-0-19
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-18T13:31:28Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-19T02:50:35Z"
  conclusion: 配布の skill 3 つ（exec-recover・criteria-writing・close-check）に 0.19.0 の作業で得た教訓を足し、prj-0001-release に移行の版の上げ方と依存の更新の起票を足した。
---

# PJR-FDW3 配布の skill に、今日の作業で分かった確かめ方と再開の仕方を足す

## 1. 概要

exec-recover・criteria-writing・close-check の雛形に、古いテストで落ちたときの再開、採点の出力の崩れ、例外も書く完了条件、図は描いて確かめることなどを足し、prj-0001-release に移行の版の注意と依存の更新を足す。このリポジトリの写しもそろえる。

## 2. 入力

- 版の計画（indie、2026-12-18）: 0.19.0 に含める。期限は 12/24。
- 2026-12-18、indie が、オーケストレーター以外の skill の手直しをすべて 0.19.0 に入れると決めた。

## 3. 完了条件

- 配布の雛形（cli の `templates/agent-skills/` と `templates/claude/skills/` の同じ名前の skill。両方の写しをそろえる）を、次のとおり直す。
  - `specdojo-exec-recover` の「原因ごとの再開の仕方」の表に 2 行を足す。1 つは、親の検証で落ちたのが、完了条件どおりに外した章などを見ている古いテストだったとき（テストの直しを `--resume-note` で指示して executor から再開する）。もう 1 つは、`grade run` で agent の出力の形が崩れて読み取れなかったとき（その文書だけを単独で採点し直す。in-place で流す場合は `--isolate-pipeline-state` を付ける）。
  - `specdojo-criteria-writing` の「書くこと」に 3 点を足す。動きを変える条件では、変えない場合（例外）も書く。章を外す・移す条件では、それを参照するテスト・リンクの直しも書く。図を変える条件では、描いて確かめることを書く。
  - `specdojo-close-check` の「確かめること」に 2 点を足す。図（mermaid など）を変えた項目は、描いて（mmdc や文書サイトで）確かめてから close する。採点のある project では、文書を変えた項目は採点し直してから close する。
  - `specdojo-onboarding` の「状況を読む」の設定の並びから `register_sync` を外す（0.19.0 で外したため）。ほかの章は変えない（PJR-2QDY で作り直す）。
- このリポジトリの skill `prj-0001-release`（specdojo-specdojo の `.agents/skills/prj-0001-release/SKILL.md`）に 2 点を足す。移行が要る版では、リリースノートと CHANGELOG の冒頭に「前の版のうちに移行を済ませてから上げる」と上げ方を書く。公開の後、specdojo-specdojo の依存（devDependencies の specdojo）を新しい版に上げる todo を起票する。
- 雛形の 2 つの写しがバイト一致していることを確かめる（既存のテストや検査があれば通す）。
- 英語版の雛形（あれば）は変えない。`CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。
- specdojo-specdojo の `.agents/skills`・`.claude/skills` の配った写しは、保護された設定のため変えない。オーケストレーターが、PJR-YZEV の後に `update` などで更新する。
- `npm run -s lint:md` を通し、親の検証を通す。

## 4. 作業内容

| No  | 作業                                                    | 担当               | 状態 | メモ                                                                                                                                  |
| --- | ------------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `specdojo-exec-recover` の表に 2 行を足す               | DEV                | done | `cli:templates/agent-skills/specdojo-exec-recover/SKILL.md`                                                                           |
| 2   | `specdojo-criteria-writing` の「書くこと」に 3 点を足す | DEV                | done | `cli:templates/agent-skills/specdojo-criteria-writing/SKILL.md`                                                                       |
| 3   | `specdojo-close-check` の「確かめること」に 2 点を足す  | DEV                | done | `cli:templates/agent-skills/specdojo-close-check/SKILL.md`                                                                            |
| 4   | `specdojo-onboarding` から `register_sync` を外す       | DEV                | done | 雛形に `register_sync` は既に無く（並びは `sync`）、変更不要                                                                          |
| 5   | `prj-0001-release` に 2 点を足す                        | オーケストレーター | done | indie の承認（2026-12-19）で手順 3・10 に当て、develop へ取り込み（a577bce53）。手順 3 の上げ方は npx @specdojo/update を流す形にした |
| 6   | 雛形の 2 つの写しの一致を確かめる                       | DEV                | done | `templates/claude/skills/` は本文を持たない入口で、本文は `templates/agent-skills/` だけにある。入口は変えていない                    |

## 5. 対応結果

### 5.1. 実施内容

- cli の `templates/agent-skills/` の 3 つの skill に、完了条件どおりの行・点を足した。
  - `specdojo-exec-recover`: 「親の検証で古いテストが落ちた」（`--resume-note` でテストの直しを指示し executor から再開）と「`grade run` で agent の出力の形が崩れた」（その文書だけを単独で採点し直す。in-place では `--isolate-pipeline-state`）の 2 行。
  - `specdojo-criteria-writing`: 例外も書く・参照するテストとリンクの直しも書く・図は描いて確かめると書く、の 3 点。
  - `specdojo-close-check`: 図は描いて確かめてから close する・採点のある project では採点し直してから close する、の 2 点。
- `specdojo-onboarding` の「状況を読む」の並びは既に `sync` で、`register_sync` は雛形のどこにも無かった（`templates/notices/` の移行のお知らせを除く）。変更していない。
- 写しの一致について: `templates/claude/skills/<name>/SKILL.md` は「`.agents/skills/<name>/SKILL.md` を読んで従う」だけの Claude Code 用の入口で、本文の写しではない。このため 2 つはバイト一致する作りではなく、本文の変更は `templates/agent-skills/` だけで足りる。入口は変えていない。
- 英語版の雛形は無かった。`CHANGELOG.md` は変えていない。

### 5.2. 残課題（保護された設定の変更案）

`.agents/skills/prj-0001-release/SKILL.md` は executor の権限で編集を拒まれたため変えていない。オーケストレーターが利用者の承認のもとで次の 2 点を当てる。再開の指示（2026-12-18）により、この案を残したことでこの完了条件は満たしたものとして扱う。

- 「手順」の手順 3 の末尾に足す: 「移行が要る版では、リリースノートと CHANGELOG の版の節の冒頭に、「前の版のうちに移行を済ませてから上げる」という上げ方を書く。」
- 「手順」の手順 10 の末尾に足す: 「あわせて、`specdojo-specdojo` の依存（`devDependencies` の `specdojo`）を新しい版に上げる todo を `register add` で起票する。」

### 5.3. CHANGELOG に書く事項

- 変更: 配布の skill `specdojo-exec-recover` に、古いテストで親の検証が落ちたときと `grade run` の出力が崩れたときの再開の仕方を足した。
- 変更: 配布の skill `specdojo-criteria-writing` に、例外・参照の直し・図の確かめ方を完了条件に書くことを足した。
- 変更: 配布の skill `specdojo-close-check` に、図を描いて確かめることと、採点のある project では採点し直してから close することを足した。

オーケストレーターの確かめ（2026-12-18 夜）: run は success だったが、cli の feature/prj-0001/skills-lessons-0-19 の 2 つの commit（80a9c00・08c9fba）は中身が空だった。cli では配布の skill の正本が `.agents/skills`（保護された設定）で、`templates/agent-skills` はその写しを pre-commit の `orchestrator-sync`（`npm run orchestrator:sync`）が作り直す。executor が写しだけを直したため、commit の時に写しが正本の内容へ戻った。直しは cli の `.agents/skills` の正本に当てる必要があり、保護された設定のため、オーケストレーターが feature ブランチで案を作り、indie の承認のあとに取り込む。prj-0001-release（specdojo-specdojo の .agents/skills）も同じく indie の承認のあとに反映する。

オーケストレーターの対応（2026-12-18 夜）: 完了条件の直しのうち 3 つの skill（exec-recover に 2 行、criteria-writing に 3 点、close-check に 2 点）を、cli の正本 `.agents/skills` に当てた（cli の feature/prj-0001/skills-lessons-source、a5d12fa と写しの fe841a9）。正本と `templates/agent-skills` はバイト一致。`templates/claude/skills` は本文を持たない入口のため変わらない。`specdojo-onboarding` には `register_sync` が無く、変えない。正本は保護された設定のため、cli develop への取り込みは indie の承認を待つ。`prj-0001-release`（specdojo-specdojo）の 2 点も承認のあとに反映する。

## 6. 関連ドキュメント

- [[prj-0001:pjr-index|プロジェクト登録簿]]
- 配った写し（`.agents/skills`・`.claude/skills`）の更新は PJR-YZEV の後にオーケストレーターが行う。onboarding の作り直しは PJR-2QDY。
