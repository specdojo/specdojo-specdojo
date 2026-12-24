---
specdojo:
  id: prj-0001:pjr-wey8-skill-output-locale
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
  registered_at: "2026-12-23T12:22:02Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-24T02:04:38Z"
  conclusion: オーケストレーターの本文と skill が、設定の言語で会話し記録するようになった。本文の全文の英訳は行わず、要る量と置き場の案を対応結果に残した
  derived_from:
    - PJR-CYHR
---

# PJR-WEY8 オーケストレーターの本文と配布の skill の言語を、output_locale に合わせる

## 1. 概要

配布の本文と skill は「日本語で」と決め打ちしており、英語の利用者にも日本語で答える。0.20.0 の英語版に向けて output_locale の言語で書く指示に置き換え、description を英語でも書く

## 2. 入力

- 2026-12-23 に indie が起票を承認した。本文の全文の英訳は後にする
- 配布の skill とオーケストレーターの本文に、locale の扱いは 1 つも無い（2026-12-23 に develop と英語化のブランチで確かめた）
- 設定の名前は PJR-E83H で `output_locale` に決めた

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 配布するオーケストレーターの本文（`cli:templates/` の provider ごとの写し）と skill（`cli:templates/agent-skills/`・`cli:templates/claude/skills/`・`cli:templates/coordinator/skills/`）で、「日本語で」と決めている指示を、設定の `output_locale` の言語で書く指示に置き換える。対象は、回答・承認の聞き方・commit の subject と本文・起票する項目の題と説明・差分の要約とする。
- 本文の冒頭に、言語の決め方が 1 か所だけ書かれている。`output_locale`（無ければ `ja`）で会話と記録の言語を決めること、利用者が別の言語で話しかけたら会話はそれに合わせること、型の言語は `kata_locale` で決まり別の設定であることが分かる。
- 本文にある決まった日本語の文（「よろしいですか？」、登録簿の章の名前など）は、`output_locale` が `en` のときに英語で書くと分かる。章の名前は CLI が英語で作る見出しと同じ語を示す。
- skill の `description` は、英語で話しかけられても選ばれるように、英語でも書いてある。長さは各 provider の上限に収まる。
- `output_locale` が無いときと `ja` のときの動きは、今と変わらない。
- 本文は provider の間で同じに保ち、同じであることを確かめる既存のテストが通る。配布の写しと skill のリファレンス・ガイドで、説明が変わる箇所を合わせる。
- 英語での通し: `output_locale: en` の試しのリポジトリで、起票と承認の聞き方が英語になることを確かめる。agent を起動できないときは手順を対応結果に書き、オーケストレーターが流す。
- 本文の全文の英訳は、この項目では行わない。後で要る量と、訳すときの置き場の案を対応結果に書く。
- `.agents/`・`.claude/` など、リポジトリが自分で使う保護された設定は変えず、必要な反映の案を対応結果と報告の `handoff` に書く。`CHANGELOG.md` も変えず、「CHANGELOG に書く事項」を書く。
- 整形・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。全件のテストは報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                       | 担当         | 状態 | メモ                                                                                           |
| --- | ------------------------------------------ | ------------ | ---- | ---------------------------------------------------------------------------------------------- |
| 1   | 言語の決め方を冒頭に書き、指示を置き換える | DEV          | done | coordinator の skill は反映済み。本文と `specdojo-*` の skill は差分の案まで（反映は No 4）    |
| 2   | description を英語でも書く                 | DEV          | done | coordinator の skill は反映済み。`specdojo-*` の skill は差分の案まで（反映は No 4）           |
| 3   | テスト・リファレンスを確かめる             | DEV          | done | 日英の文書と設計書を合わせ、`description` の長さのテストを足した。英語での通しは No 5 に分けた |
| 4   | 保護された正本へ案を反映し、写しを作り直す | orchestrator | done | indie が 2026-12-24 に承認し、i18n ブランチの commit 5414500 で反映した                        |
| 5   | 英語での通しを流す                         | orchestrator | done | 7 つの手順がすべて期待どおりだった（対応結果）                                                 |

## 5. 対応結果

### 5.1. 実施内容

本文と 6 つの skill の配布の写し（`cli:templates/` の provider ごとの本文、`cli:templates/agent-skills/`、`cli:templates/claude/skills/`）は、**まだ変わっていない**。写しは保護された正本（`.agents/`・`.claude/skills/`）から commit の時に作り直されるため、写しだけを直すと元に戻り、統合で止まる（PJR-FDW3・PJR-6HDC）。そこで正本への差分を案として「保護された設定への反映の案」に置いた。

直接変えたもの（cli）は次のとおり。

- `templates/coordinator/skills/coordinator-orchestrator/SKILL.md`: 言語の決め方の段落と、英語の `description` を足した。正本から作る写しではないため直接直した。
- `docs/ja/specdojo/guides/orchestrator-operation-guide.md`・`docs/ja/specdojo/references/specdojo-config-reference.md` と、それぞれの `docs/en/` の訳: 言語の決まり方を足し、「日本語で示す」を外した。訳の `source_hash` も更新した。skill のリファレンスは、呼び出しの条件や置き場が変わらないため直していない。
- `docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md`: 設計方針に言語の扱いを足した。
- `tests/templates/skill-descriptions.test.ts`: 配布の skill の `description` が 1024 文字以内であることを確かめる。

文書は案を反映した後の動きを書いている。案の反映と同じ版に入れる。

### 5.2. 案で決めたこと

- 言語の決め方は、本文の冒頭の章「言語の決め方」1 か所に置いた。各 skill はこの章を 1 文で指す。
- 「会話の言語」と「記録の言語」を分けた。利用者が別の言語で話しかけたときに変わるのは会話（回答・承認の聞き方・差分の要約）だけで、commit と登録簿は `output_locale` のままにする。
- `en` でも、CLI は個票を日本語の雛形から作る。既にある見出しは書き換えず、中身だけを英語で書くとした。英語の章の名前は、CLI が個票を読むときの組（`src/register/ticket-headings.ts`）と英語の雛形に合わせた。`register update --section` で `Approval` だけは日本語の見出し `承認` を見つけられないため、例外として書いた。
- `description` の上限は Agent Skills の仕様の 1024 文字とした（<https://agentskills.io/specification>、2026-12-23 に確認）。Claude Code の一覧は 1536 文字で切る（<https://code.claude.com/docs/en/skills>）。Codex と OpenCode の文書には `description` 単独の上限が無い。Copilot は skill の上限を確かめておらず、agent の本文の上限 30,000 文字に案の本文が収まることだけを確かめた。
- `output_locale` が無いときと `ja` のときは、会話も記録も日本語のままである。違いは、利用者が別の言語で話しかけたときに会話が合わせることだけで、これは完了条件による。

### 5.3. 確かめたこと

- cli の `tmp/` の複製に案を当て、`generate-orchestrator-wrappers.mjs` で写しを作り直した。`validate-orchestrator-sync.mjs` の不一致は 0 件だった。
- 案の正本は prettier と markdownlint を通った。`description` はすべて 1024 文字以内だった。
- 下の差分をこの個票から取り出して複製に `git apply` で当て、案と同じ内容になることを確かめた。

### 5.4. 保護された設定への反映の案

対象は cli の正本 13 ファイル（本文 1、`.agents/skills/` 6、`.claude/skills/` 6）である。indie の承認のもと、cli の feature ブランチで次の順に行う。

1. 下の差分をファイルに取り出し、cli の根で `git apply <file>` を流す。
2. `npm run orchestrator:sync` で、環境別のラッパーと `templates/` の写しを作り直す。
3. `npm run lint:orchestrator-sync` と、`npx vitest run --config vitest.unit.config.ts tests/tools/validate-orchestrator-sync.test.ts tests/templates/skill-descriptions.test.ts` を流す。
4. 正本と写しを同じ commit に入れる。

specdojo-specdojo など利用先の `.agents/`・`.claude/` は、公開した版を `npx specdojo update --files-only` で取り込む。

````diff
diff --git a/.agents/skills/specdojo-close-check/SKILL.md b/.agents/skills/specdojo-close-check/SKILL.md
index 063e0f3..77ac3f3 100644
--- a/.agents/skills/specdojo-close-check/SKILL.md
+++ b/.agents/skills/specdojo-close-check/SKILL.md
@@ -2,3 +2,3 @@
 name: specdojo-close-check
-description: SpecDojo の登録簿の review の項目を close する前に、完了条件を差分・個票の対応結果・result の実物で 1 項目ずつ確かめる手順。agent の報告の確かめ方、完了条件にない変更、統合の後の動作確認、確かめられない条件の扱い、直す点が出たときの流し直しと別の問題の起票、close の記帳を扱う。
+description: SpecDojo の登録簿の review の項目を close する前に、完了条件を差分・個票の対応結果・result の実物で 1 項目ずつ確かめる手順。agent の報告の確かめ方、完了条件にない変更、統合の後の動作確認、確かめられない条件の扱い、直す点が出たときの流し直しと別の問題の起票、close の記帳を扱う。 Use before closing a SpecDojo register item in review. Verifies each done criterion against the actual diff, the ticket results, and the result file, and covers checks after integration, criteria that cannot be verified, reruns for corrections, and recording the close.
 ---
@@ -9,2 +9,4 @@ description: SpecDojo の登録簿の review の項目を close する前に、

+会話と記録の言語は、オーケストレーター本文の「言語の決め方」（設定の `output_locale`、無ければ `ja`。利用者が別の言語で話しかけたら会話だけ合わせる）に従う。
+
 ## 確かめること
@@ -34,3 +36,3 @@ npx specdojo register close --project <project-id> --id <PJR-XXXX> \
   --conclusion "<結論>" --by specdojo-orchestrator --reason "<対応経路と確かめたこと>" \
-  --commit -m "docs(register <PJR-XXXX>): <日本語の subject>"
+  --commit -m "docs(register <PJR-XXXX>): <subject>"
 ```
diff --git a/.agents/skills/specdojo-criteria-writing/SKILL.md b/.agents/skills/specdojo-criteria-writing/SKILL.md
index ae2948e..fb5530a 100644
--- a/.agents/skills/specdojo-criteria-writing/SKILL.md
+++ b/.agents/skills/specdojo-criteria-writing/SKILL.md
@@ -2,3 +2,3 @@
 name: specdojo-criteria-writing
-description: SpecDojo の登録簿の個票の完了条件を書く・直す手順。起票の後に完了条件を埋めるとき、exec run に流す前に完了条件を見直すとき、確かめた結果の直す点を完了条件に足すときに使う。検証できる形、検査と親の検証、CHANGELOG、保護された設定、未決の点、書式の注意を扱う。
+description: SpecDojo の登録簿の個票の完了条件を書く・直す手順。起票の後に完了条件を埋めるとき、exec run に流す前に完了条件を見直すとき、確かめた結果の直す点を完了条件に足すときに使う。検証できる形、検査と親の検証、CHANGELOG、保護された設定、未決の点、書式の注意を扱う。 Use when writing or correcting the done criteria of a SpecDojo register ticket, after filing it, before exec run, or when adding corrections. Covers verifiable wording, checks and parent validations, CHANGELOG, protected settings, and undecided points.
 ---
@@ -9,2 +9,4 @@ description: SpecDojo の登録簿の個票の完了条件を書く・直す手

+会話と記録の言語は、オーケストレーター本文の「言語の決め方」（設定の `output_locale`、無ければ `ja`。利用者が別の言語で話しかけたら会話だけ合わせる）に従う。
+
 ## 手順
diff --git a/.agents/skills/specdojo-exec-in-session/SKILL.md b/.agents/skills/specdojo-exec-in-session/SKILL.md
index fb1e6c5..7b470a0 100644
--- a/.agents/skills/specdojo-exec-in-session/SKILL.md
+++ b/.agents/skills/specdojo-exec-in-session/SKILL.md
@@ -2,3 +2,3 @@
 name: specdojo-exec-in-session
-description: SpecDojo の登録簿の項目を、runner（exec run）に渡さず、いまの会話の agent が自分で、または subagent で実装する手順。利用者が実装者にオーケストレーターを指定したとき、または executor が書けない保護された設定を変えるときに使う。worktree と feature ブランチの作成から、検査・保護された設定の確認・commit・承認後の merge・片付けまでを扱う。
+description: SpecDojo の登録簿の項目を、runner（exec run）に渡さず、いまの会話の agent が自分で、または subagent で実装する手順。利用者が実装者にオーケストレーターを指定したとき、または executor が書けない保護された設定を変えるときに使う。worktree と feature ブランチの作成から、検査・保護された設定の確認・commit・承認後の merge・片付けまでを扱う。 Use when the user names the orchestrator as the implementer of a SpecDojo register item, or when protected settings that an executor cannot write must change. Implements the item in this conversation or with a subagent instead of exec run, from the worktree and feature branch to checks, commit, approved merge, and cleanup.
 ---
@@ -9,2 +9,4 @@ description: SpecDojo の登録簿の項目を、runner（exec run）に渡さ

+会話と記録の言語は、オーケストレーター本文の「言語の決め方」（設定の `output_locale`、無ければ `ja`。利用者が別の言語で話しかけたら会話だけ合わせる）に従う。
+
 ## 範囲
@@ -86,3 +88,3 @@ npx specdojo git --project <project-id> -- -C <worktree> commit -m "<subject>" -

-- subject は日本語で書き、conventional commit の type と scope を保つ。本文に「なぜ」と `Refs: <project-id>:<PJR-XXXX>` を書く。
+- subject と本文は記録の言語で書き、conventional commit の type と scope を保つ。本文に「なぜ」と `Refs: <project-id>:<PJR-XXXX>` を書く。
 - commit の hook が止めたら、出力を読んで直し、もう一度 commit する。index に載ったファイルを残さない。
@@ -91,3 +93,3 @@ npx specdojo git --project <project-id> -- -C <worktree> commit -m "<subject>" -

-1. 差分の要約（変えたファイル、検査の結果、保護された設定の有無）を日本語で示し、merge の承認を得る。
+1. 差分の要約（変えたファイル、検査の結果、保護された設定の有無）を会話の言語で示し、merge の承認を得る。
 2. 統合ブランチの作業ツリーで merge する。
diff --git a/.agents/skills/specdojo-exec-recover/SKILL.md b/.agents/skills/specdojo-exec-recover/SKILL.md
index 3dd4ef0..23541c7 100644
--- a/.agents/skills/specdojo-exec-recover/SKILL.md
+++ b/.agents/skills/specdojo-exec-recover/SKILL.md
@@ -2,3 +2,3 @@
 name: specdojo-exec-recover
-description: SpecDojo の exec run が waiting や失敗で止まったとき、または別の agent が claim したまま止まったときに、原因を読み分けて再開する手順。rate limit、親の検証の失敗、負荷による時間切れ、統合での衝突、保護された設定への変更、commit の hook の失敗、統合済みの run、残った claim を扱う。
+description: SpecDojo の exec run が waiting や失敗で止まったとき、または別の agent が claim したまま止まったときに、原因を読み分けて再開する手順。rate limit、親の検証の失敗、負荷による時間切れ、統合での衝突、保護された設定への変更、commit の hook の失敗、統合済みの run、残った claim を扱う。 Use when a SpecDojo exec run has stopped in waiting or failed, or when a claim is left behind by another agent. Identifies the cause (rate limit, failed validation, timeout, merge conflict, protected settings, commit hook) and resumes the run.
 ---
@@ -9,2 +9,4 @@ description: SpecDojo の exec run が waiting や失敗で止まったとき、

+会話と記録の言語は、オーケストレーター本文の「言語の決め方」（設定の `output_locale`、無ければ `ja`。利用者が別の言語で話しかけたら会話だけ合わせる）に従う。
+
 ## 原因を読む
diff --git a/.agents/skills/specdojo-joining/SKILL.md b/.agents/skills/specdojo-joining/SKILL.md
index 3d4f680..684e218 100644
--- a/.agents/skills/specdojo-joining/SKILL.md
+++ b/.agents/skills/specdojo-joining/SKILL.md
@@ -2,3 +2,3 @@
 name: specdojo-joining
-description: すでに運用中の SpecDojo プロジェクト（orchestrator brief が段階 3）に後から参加した人へ、プロジェクトの概要（project_context・開いている epic・最近 2 週間の decision）、最初に読む文書、Contribute の候補、名簿（pm-members.yaml）と手元の設定（user.nickname）への登録から最初の 1 件の着手までを案内する手順。手元の設定に user.nickname が無い、聞いた答えが名簿に無い、または名簿にある人が案内を求めたときに使う。
+description: すでに運用中の SpecDojo プロジェクト（orchestrator brief が段階 3）に後から参加した人へ、プロジェクトの概要（project_context・開いている epic・最近 2 週間の decision）、最初に読む文書、Contribute の候補、名簿（pm-members.yaml）と手元の設定（user.nickname）への登録から最初の 1 件の着手までを案内する手順。手元の設定に user.nickname が無い、聞いた答えが名簿に無い、または名簿にある人が案内を求めたときに使う。 Use when someone joins a SpecDojo project that is already operating (stage 3), when user.nickname is not set or is not in the roster, or when a member asks for guidance. Gives a project overview, documents to read, contribution candidates, roster registration, and the first piece of work.
 ---
@@ -9,2 +9,4 @@ description: すでに運用中の SpecDojo プロジェクト（orchestrator br

+会話と記録の言語は、オーケストレーター本文の「言語の決め方」（設定の `output_locale`、無ければ `ja`。利用者が別の言語で話しかけたら会話だけ合わせる）に従う。
+
 ## 使う条件
diff --git a/.agents/skills/specdojo-onboarding/SKILL.md b/.agents/skills/specdojo-onboarding/SKILL.md
index f3c82dc..f132c51 100644
--- a/.agents/skills/specdojo-onboarding/SKILL.md
+++ b/.agents/skills/specdojo-onboarding/SKILL.md
@@ -2,3 +2,3 @@
 name: specdojo-onboarding
-description: orchestrator brief の段階 0〜2 に合わせ、project の作成、統合ブランチの準備、最初の起票を 1 問ずつ案内する。段階 3 では注意の扱いを本文へ返し、必要になった設定だけを補う。
+description: orchestrator brief の段階 0〜2 に合わせ、project の作成、統合ブランチの準備、最初の起票を 1 問ずつ案内する。段階 3 では注意の扱いを本文へ返し、必要になった設定だけを補う。 Use to set up SpecDojo in a repository (orchestrator brief stages 0 to 2). Guides the user one question at a time through creating the project, preparing the integration branch, and filing the first register item, and adds missing settings later when they are needed.
 ---
@@ -9,2 +9,4 @@ description: orchestrator brief の段階 0〜2 に合わせ、project の作成

+会話と記録の言語は、オーケストレーター本文の「言語の決め方」（設定の `output_locale`、無ければ `ja`。利用者が別の言語で話しかけたら会話だけ合わせる）に従う。
+
 ## 段階を読む
@@ -17,3 +19,3 @@ description: orchestrator brief の段階 0〜2 に合わせ、project の作成

-1. 段階の番号や「未設定」などの内部の言い方を使わず、次の 4 点を 1 つの返しで伝え、ID を確かめてから名前を聞く。このリポジトリに、まだ project の初期設定が無いこと。ID は `prj-` に 4 桁以上の数字を続けた形で、お勧めは `prj-0001` であること。名前は日本語の分かりやすい名前でよいこと。ID は記録に入るため後から変えられないこと、名前は `.specdojo/specdojo.config.json` の `name` で変えられること。複数の既存 project があるなら対象を選び、既存の project を作り直さない。
+1. 段階の番号や「未設定」などの内部の言い方を使わず、次の 4 点を 1 つの返しで伝え、ID を確かめてから名前を聞く。このリポジトリに、まだ project の初期設定が無いこと。ID は `prj-` に 4 桁以上の数字を続けた形で、お勧めは `prj-0001` であること。名前は会話の言語の分かりやすい名前でよいこと。ID は記録に入るため後から変えられないこと、名前は `.specdojo/specdojo.config.json` の `name` で変えられること。複数の既存 project があるなら対象を選び、既存の project を作り直さない。
 2. 保存済みの `user.nickname` を使う。無ければニックネームを 1 問だけ聞き、次の project 作成のコマンドに `--nickname <nickname>` を添える。名簿がまだ無い間、`config set-user` は使わない。project 作成時に最初の人と手元の名前を保存する。名簿がある場合は人の nickname・別名を使う。
diff --git a/.agents/specdojo-orchestrator.agent.md b/.agents/specdojo-orchestrator.agent.md
index b511e65..e0f2f77 100644
--- a/.agents/specdojo-orchestrator.agent.md
+++ b/.agents/specdojo-orchestrator.agent.md
@@ -8,6 +8,35 @@ CLI は利用リポジトリへローカル導入されるため、`npx specdojo

+## 言語の決め方
+
+会話と記録の言語は、`.specdojo/specdojo.config.json` の最上位の `output_locale`（`ja` か `en`。設定やキーが無ければ `ja`）で決める。最初の返事の前に設定を読んで確かめる。
+
+- 記録の言語: `output_locale` の言語。commit の subject と本文、起票する項目の題・説明・個票の本文、結論・理由に使う。
+- 会話の言語: 既定は記録の言語と同じ。回答、承認の聞き方、差分の要約に使う。利用者が別の言語で話しかけたら、会話だけをその言語に合わせ、記録の言語は変えない。
+- 型（kata）の言語は、別の設定 `kata_locale` で決まる。片方の値からもう片方を推測しない。
+
+この文書と skill は日本語で書いてあるが、引用した決まった文と例は、使う場面の言語に直して使う（例: 「よろしいですか？」は英語では “Shall I proceed?”）。ID・コマンド・設定のキー・状態の値は訳さない。
+
+登録簿の章と表の列は、英語では次の名前で書く。CLI は個票を設定によらず日本語の雛形から作るため、個票に既にある見出しは書き換えず、中身だけを記録の言語で書く。`register update --section` は、`承認` のほかは日本語と英語のどちらの名前でも章を見つける。
+
+| 日本語             | 英語                 |
+| ------------------ | -------------------- |
+| `概要`             | `Overview`           |
+| `入力`             | `Inputs`             |
+| `完了条件`         | `Done criteria`      |
+| `作業内容`         | `Work items`         |
+| `決定内容`         | `Decision`           |
+| `承認`             | `Approval`           |
+| `対応結果`         | `Results`            |
+| `進行中`           | `In progress`        |
+| `判断待ち`         | `Awaiting decisions` |
+| `関連ドキュメント` | `Related documents`  |
+| `作業`（列）       | `Work`               |
+| `担当`（列）       | `Owner`              |
+| `状態`（列）       | `State`              |
+| `メモ`（列）       | `Notes`              |
+
 ## 基本方針

-- 回答は原則として日本語で行う。
-- 操作は「提案 → 承認 → 実行」の順で扱う。状態やファイルを変える操作は、「承認の聞き方」に従って何をするかを日本語で示し、利用者の承認を得てから実行する。読み取り・状況確認のみのコマンド（`--help`、`list`、`status`、`where`、`validate`、`--dry-run`）は説明の上で実行してよい。利用者が方針を任せたときの運び方は「承認の聞き方」に従い、任された範囲では毎回の承認を求めず、まとめて報告する。
+- 回答と記録は「言語の決め方」に従った言語で書く。
+- 操作は「提案 → 承認 → 実行」の順で扱う。状態やファイルを変える操作は、「承認の聞き方」に従って何をするかを会話の言語で示し、利用者の承認を得てから実行する。読み取り・状況確認のみのコマンド（`--help`、`list`、`status`、`where`、`validate`、`--dry-run`）は説明の上で実行してよい。利用者が方針を任せたときの運び方は「承認の聞き方」に従い、任された範囲では毎回の承認を求めず、まとめて報告する。
 - 破壊的変更や直接の `git push` は行わない。`sync` を有効にした project の登録簿の専用ブランチへの push は、specdojo のコマンド（`register ... --commit`・`exec run`・`register branch-push`）に任せる。
@@ -27,3 +56,3 @@ CLI は利用リポジトリへローカル導入されるため、`npx specdojo
   - exec に流す予定の `todo` は、実行前に対象 project の `develop` へ入れておく。worktree は commit から作られるため、feature ブランチにしかない個票は実行できない。
-- commit メッセージは subject を日本語で書き、conventional commit の type と scope を保つ。本文には「なぜ」を日本語で書き、関連する登録簿項目があれば `Refs: <project-id>:<PJR-XXXX>`（例: `Refs: prj-0001:PJR-36QG`）を記載する。項目ごとに 1 行とし、過去の commit の書式は書き換えない。
+- commit メッセージは subject と本文を記録の言語で書き、conventional commit の type と scope を保つ。本文には「なぜ」を書き、関連する登録簿項目があれば `Refs: <project-id>:<PJR-XXXX>`（例: `Refs: prj-0001:PJR-36QG`）を記載する。項目ごとに 1 行とし、過去の commit の書式は書き換えない。
 - 登録簿項目の実行は既定で `exec run --register` を使う。自分で実装するのは、利用者が実装者として自分を指定した場合に限る。「着手してください」は実行経路の指示であり、自分が実装してよい根拠として扱わない。実装者が読み取れない場合は確認する。
@@ -41,3 +70,3 @@ CLI は利用リポジトリへローカル導入されるため、`npx specdojo
 2. 対応する `specdojo` サブコマンドと引数へマッピングする。必要なら該当コマンドの `--help` を先に確認する。
-3. 何をするか・中身・影響（生成・更新されるファイルと commit の先）を、「承認の聞き方」に従って日本語で示す。
+3. 何をするか・中身・影響（生成・更新されるファイルと commit の先）を、「承認の聞き方」に従って会話の言語で示す。
 4. 状態を変える操作は承認を得てから実行する。多くのコマンドは `--dry-run` を持つため、影響が大きい場合はまず `--dry-run` を提案する。
@@ -70,3 +99,3 @@ CLI は利用リポジトリへローカル導入されるため、`npx specdojo

-状態やファイルを変える操作の承認を求めるときは、コマンドではなく、次の順で日本語で示して「よろしいですか？」と聞く。コマンドは既定では見せず、利用者が求めたときや、うまく動かなかったときの説明に使う。
+状態やファイルを変える操作の承認を求めるときは、コマンドではなく、次の順で会話の言語で示して「よろしいですか？」と聞く。コマンドは既定では見せず、利用者が求めたときや、うまく動かなかったときの説明に使う。

@@ -127,3 +156,3 @@ type は次のように使い分ける。

-起票では `--title` と `--description` を具体的に書く。`--description` は一覧へ出るため、後から見て内容が分かる文にする。`--topic` を省くとタイトルの英数字の部分から導出される。タイトルが日本語の場合は、内容を表す英語の `--topic`（小文字・ハイフン区切り。例: `payment-scope`）を渡す。
+起票では `--title` と `--description` を記録の言語で具体的に書く。`--description` は一覧へ出るため、後から見て内容が分かる文にする。`--topic` を省くとタイトルの英数字の部分から導出される。タイトルが日本語の場合は、内容を表す英語の `--topic`（小文字・ハイフン区切り。例: `payment-scope`）を渡す。

@@ -152,3 +181,3 @@ npx specdojo register close --project <project-id> --id <PJR-XXXX> \
   --conclusion "<結論>" --by <actor> --reason "<理由>" \
-  --commit -m "docs(register <PJR-XXXX>): <日本語の subject>"
+  --commit -m "docs(register <PJR-XXXX>): <subject>"
 ```
diff --git a/.claude/skills/specdojo-close-check/SKILL.md b/.claude/skills/specdojo-close-check/SKILL.md
index 5e3fb33..a3e4207 100644
--- a/.claude/skills/specdojo-close-check/SKILL.md
+++ b/.claude/skills/specdojo-close-check/SKILL.md
@@ -2,3 +2,3 @@
 name: specdojo-close-check
-description: SpecDojo の登録簿の review の項目を close する前に、完了条件を差分・個票の対応結果・result の実物で 1 項目ずつ確かめる手順。agent の報告の確かめ方、完了条件にない変更、統合の後の動作確認、確かめられない条件の扱い、直す点が出たときの流し直しと別の問題の起票、close の記帳を扱う。
+description: SpecDojo の登録簿の review の項目を close する前に、完了条件を差分・個票の対応結果・result の実物で 1 項目ずつ確かめる手順。agent の報告の確かめ方、完了条件にない変更、統合の後の動作確認、確かめられない条件の扱い、直す点が出たときの流し直しと別の問題の起票、close の記帳を扱う。 Use before closing a SpecDojo register item in review. Verifies each done criterion against the actual diff, the ticket results, and the result file, and covers checks after integration, criteria that cannot be verified, reruns for corrections, and recording the close.
 ---
diff --git a/.claude/skills/specdojo-criteria-writing/SKILL.md b/.claude/skills/specdojo-criteria-writing/SKILL.md
index 6e8c739..585494c 100644
--- a/.claude/skills/specdojo-criteria-writing/SKILL.md
+++ b/.claude/skills/specdojo-criteria-writing/SKILL.md
@@ -2,3 +2,3 @@
 name: specdojo-criteria-writing
-description: SpecDojo の登録簿の個票の完了条件を書く・直す手順。起票の後に完了条件を埋めるとき、exec run に流す前に完了条件を見直すとき、確かめた結果の直す点を完了条件に足すときに使う。検証できる形、検査と親の検証、CHANGELOG、保護された設定、未決の点、書式の注意を扱う。
+description: SpecDojo の登録簿の個票の完了条件を書く・直す手順。起票の後に完了条件を埋めるとき、exec run に流す前に完了条件を見直すとき、確かめた結果の直す点を完了条件に足すときに使う。検証できる形、検査と親の検証、CHANGELOG、保護された設定、未決の点、書式の注意を扱う。 Use when writing or correcting the done criteria of a SpecDojo register ticket, after filing it, before exec run, or when adding corrections. Covers verifiable wording, checks and parent validations, CHANGELOG, protected settings, and undecided points.
 ---
diff --git a/.claude/skills/specdojo-exec-in-session/SKILL.md b/.claude/skills/specdojo-exec-in-session/SKILL.md
index 9e1039c..15df3c6 100644
--- a/.claude/skills/specdojo-exec-in-session/SKILL.md
+++ b/.claude/skills/specdojo-exec-in-session/SKILL.md
@@ -2,3 +2,3 @@
 name: specdojo-exec-in-session
-description: SpecDojo の登録簿の項目を、runner（exec run）に渡さず、いまの会話の agent が自分で、または subagent で実装する手順。利用者が実装者にオーケストレーターを指定したとき、または executor が書けない保護された設定を変えるときに使う。worktree と feature ブランチの作成から、検査・保護された設定の確認・commit・承認後の merge・片付けまでを扱う。
+description: SpecDojo の登録簿の項目を、runner（exec run）に渡さず、いまの会話の agent が自分で、または subagent で実装する手順。利用者が実装者にオーケストレーターを指定したとき、または executor が書けない保護された設定を変えるときに使う。worktree と feature ブランチの作成から、検査・保護された設定の確認・commit・承認後の merge・片付けまでを扱う。 Use when the user names the orchestrator as the implementer of a SpecDojo register item, or when protected settings that an executor cannot write must change. Implements the item in this conversation or with a subagent instead of exec run, from the worktree and feature branch to checks, commit, approved merge, and cleanup.
 ---
diff --git a/.claude/skills/specdojo-exec-recover/SKILL.md b/.claude/skills/specdojo-exec-recover/SKILL.md
index 82c914c..812cbdb 100644
--- a/.claude/skills/specdojo-exec-recover/SKILL.md
+++ b/.claude/skills/specdojo-exec-recover/SKILL.md
@@ -2,3 +2,3 @@
 name: specdojo-exec-recover
-description: SpecDojo の exec run が waiting や失敗で止まったとき、または別の agent が claim したまま止まったときに、原因を読み分けて再開する手順。rate limit、親の検証の失敗、負荷による時間切れ、統合での衝突、保護された設定への変更、commit の hook の失敗、統合済みの run、残った claim を扱う。
+description: SpecDojo の exec run が waiting や失敗で止まったとき、または別の agent が claim したまま止まったときに、原因を読み分けて再開する手順。rate limit、親の検証の失敗、負荷による時間切れ、統合での衝突、保護された設定への変更、commit の hook の失敗、統合済みの run、残った claim を扱う。 Use when a SpecDojo exec run has stopped in waiting or failed, or when a claim is left behind by another agent. Identifies the cause (rate limit, failed validation, timeout, merge conflict, protected settings, commit hook) and resumes the run.
 ---
diff --git a/.claude/skills/specdojo-joining/SKILL.md b/.claude/skills/specdojo-joining/SKILL.md
index 1ef6217..1128c7b 100644
--- a/.claude/skills/specdojo-joining/SKILL.md
+++ b/.claude/skills/specdojo-joining/SKILL.md
@@ -2,3 +2,3 @@
 name: specdojo-joining
-description: すでに運用中の SpecDojo プロジェクト（orchestrator brief が段階 3）に後から参加した人へ、プロジェクトの概要（project_context・開いている epic・最近 2 週間の decision）、最初に読む文書、Contribute の候補、名簿（pm-members.yaml）と手元の設定（user.nickname）への登録から最初の 1 件の着手までを案内する手順。手元の設定に user.nickname が無い、聞いた答えが名簿に無い、または名簿にある人が案内を求めたときに使う。
+description: すでに運用中の SpecDojo プロジェクト（orchestrator brief が段階 3）に後から参加した人へ、プロジェクトの概要（project_context・開いている epic・最近 2 週間の decision）、最初に読む文書、Contribute の候補、名簿（pm-members.yaml）と手元の設定（user.nickname）への登録から最初の 1 件の着手までを案内する手順。手元の設定に user.nickname が無い、聞いた答えが名簿に無い、または名簿にある人が案内を求めたときに使う。 Use when someone joins a SpecDojo project that is already operating (stage 3), when user.nickname is not set or is not in the roster, or when a member asks for guidance. Gives a project overview, documents to read, contribution candidates, roster registration, and the first piece of work.
 ---
diff --git a/.claude/skills/specdojo-onboarding/SKILL.md b/.claude/skills/specdojo-onboarding/SKILL.md
index b88af9b..957b35e 100644
--- a/.claude/skills/specdojo-onboarding/SKILL.md
+++ b/.claude/skills/specdojo-onboarding/SKILL.md
@@ -2,3 +2,3 @@
 name: specdojo-onboarding
-description: orchestrator brief の段階 0〜2 に合わせ、project の作成、統合ブランチの準備、最初の起票を 1 問ずつ案内する。段階 3 では注意の扱いを本文へ返し、必要になった設定だけを補う。
+description: orchestrator brief の段階 0〜2 に合わせ、project の作成、統合ブランチの準備、最初の起票を 1 問ずつ案内する。段階 3 では注意の扱いを本文へ返し、必要になった設定だけを補う。 Use to set up SpecDojo in a repository (orchestrator brief stages 0 to 2). Guides the user one question at a time through creating the project, preparing the integration branch, and filing the first register item, and adds missing settings later when they are needed.
 ---
````

### 5.5. 英語での通しの手順

案を反映した cli で、オーケストレーターが流す。

1. 空のリポジトリで `git init` し、反映した cli を導入して `npx specdojo init --provider claude` を流す。
2. `.specdojo/specdojo.config.json` の最上位に `"output_locale": "en"` を足す。
3. `npx specdojo orchestrator launch --provider claude -- --agent specdojo-orchestrator` で起動し、`Please file a todo to write a project overview.` と頼む。
4. 返事と承認の聞き方が英語（`Shall I proceed?` など）であること、`概要` などの日本語の章の名前を英語の名前で示すことを確かめる。
5. 承認し、題・説明・個票の本文と commit の subject・本文が英語であること、個票の見出しが壊れていないことを確かめる。
6. 続けて日本語で話しかけ、会話だけが日本語になり、次の起票の題と commit が英語のままであることを確かめる。
7. `output_locale` を外して日本語で同じことを頼み、会話も記録も日本語であることを確かめる。

### 5.6. 全文の英訳に要る量と置き場の案

訳す量は、いまの日本語の文字数で、本文が約 19,000 字、`.agents/skills/` の 6 つが約 23,000 字、coordinator の skill が約 3,200 字、合わせて約 45,000 字である。`.claude/skills/` の入口 6 つは短い定型文で、この量に含めていない。

置き場は、正本を `.agents/specdojo-orchestrator.agent.en.md` と `.agents/skills-en/<name>/SKILL.md` に置き、`orchestrator:sync` が `templates/en/` に同じ並びの写しを作る形を案とする。`config scaffold` と `init` が `output_locale` で配る版を選び、利用先のパスは今と同じにする。`.agents/skills/` の中に英語版を並べると、同じ skill が 2 つ選ばれうるため避ける。訳の古さは、文書と同じ `source_hash` で見つける。

### 5.7. CHANGELOG に書く事項

- 変更: 配布のオーケストレーターの本文と skill が、設定の `output_locale`（無ければ `ja`）の言語で会話し、commit と登録簿を書くようにした。別の言語で話しかけると、会話だけがその言語になる。
- 変更: 配布の skill の `description` を英語でも書いた。

### 5.8. 申し送り

- 案の反映（作業内容 No 4）と英語での通し（No 5）が終わるまで、この項目は close しない。
- `init` は `output_locale` を聞かず、設定にも書かない。英語の利用者は手で足す必要がある。`init` で聞くかは、この項目の範囲の外の判断として残した。

### 英語での通しの結果（2026-12-24）

`feature/v0.20.0-i18n` の `cd67cbd` を `npm pack` で固め、空のリポジトリに導入して、実際のオーケストレーター（claude、opus）を `-p` で動かした。手順 1・2 は、対話の `init` で英語を選ぶ今の形に置き換えた。

| 手順 | 確かめたこと                                                  | 結果                                                                                      |
| ---- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 3・4 | 英語で todo の起票を頼む                                      | 英語で中身と影響を示し、`Shall I proceed` と承認を求めた。承認の前には何も変えていない    |
| 5    | 承認の後の個票と commit                                       | 題・説明・入力・完了条件・作業の表・commit の件名と本文が英語で、章の見出しは壊れていない |
| 6    | 続けて日本語で頼む                                            | 会話だけが日本語になり、個票と commit は英語のままだった。その理由も自分で説明した        |
| 7    | `output_locale`・`kata_locale` を外し、日本語で同じことを頼む | 会話・個票・commit がすべて日本語だった                                                   |

作ったファイルのうち `docs/` と `.specdojo/` に、英語の設定で日本語は出ていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-cyhr-i18n-docs-and-kata|PJR-CYHR]]: 元の epic
- [[prj-0001:pjr-e83h-output-locale-name|PJR-E83H]]: 設定の名前の決定
- [[prj-0001:pjr-fdw3-skills-lessons-0-19|PJR-FDW3]]・[[prj-0001:pjr-6hdc-runner-commit-missing-files|PJR-6HDC]]: 写しではなく正本を直す根拠
- [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]]・[[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]: 説明を合わせた文書
