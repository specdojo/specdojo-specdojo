---
specdojo:
  id: prj-0001:pjr-847g-joining-skill
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-18T14:04:03Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-19T01:30:22Z"
  conclusion: 配布の skill specdojo-joining を作り、後から参加した人に概要・読む文書・Contribute の候補・最初の一歩を示す流れを書いた。本文から呼ぶ 1 行は PJR-2QDY で足す。
  derived_from:
    - PJR-5XXE
  depends_on:
    - PJR-EW25
---

# PJR-847G 後から参加した人に、プロジェクトの概要・読む文書・Contribute の候補を案内する skill を作る

## 1. 概要

すでに動いているプロジェクトに後から入った人へ、オーケストレーターが概要（epic と最近の decision）・最初に読む文書・Contribute の候補（担当未定の easy/medium の todo、答え待ちの question、review 待ち）・名簿への登録と最初の1件までを案内する配布の skill（仮称 specdojo-joining）。0.19.0 に含める。

## 2. 入力

- 2026-12-18 indie の提案: 後から入った人向けに、プロジェクト概要・どこから始めるか・何を Contribute するかを勧める skill があったほうがよい。
- 名簿の email は公開文書では null を推奨しており prj-0001 も null のため、初めて来た人の見分けに Git の user.email は使えない。見分け方は PJR-EVNR で決める（推奨: 起動時に名簿の誰かを聞き、手元の設定に覚える）。

## 3. 完了条件

- 配布の skill `specdojo-joining` を cli の正本（`.agents/skills/specdojo-joining/SKILL.md`）に作り、`npm run orchestrator:sync` で配布の写し（`templates/agent-skills/`）と Claude Code の入口（`.claude/skills/`・`templates/claude/skills/`）を作る。正本は保護された設定のため、executor は案を個票の対応結果と報告の `handoff` に書き、オーケストレーターが indie の承認のもとで反映する。
- skill の入口の条件: `orchestrator brief` が段階 3（運用中）で、手元の設定に `user.nickname` が無い、またはオーケストレーターが聞いた答えが名簿に無いとき（PJR-EVNR の 4-A）。名簿にある人が案内を求めたときも使える。
- skill の手順は次の 4 つ。各段で事実は登録簿・文書・`brief` の出力からだけ取り、推測で埋めない。
  - 概要: プロジェクトの概要の文書（設定の `project_context`）、開いている epic と子の進み具合、最近 2 週間の decision を、10 行ほどにまとめる。
  - 読む文書: 目的別に 3 つまで（全体を知る・登録簿の使い方・そのプロジェクトの運用メモ）。在る文書だけを挙げる。
  - Contribute の候補: 担当が未定で難しさが `easy`・`medium` の `todo`、答えを待つ `question`、人の確かめを待つ `review` の項目から、5 件までを理由つきで勧める。
  - 最初の一歩: 名簿への登録（ニックネームを決め、`pm-members.yaml` への追加を承認を得て起票または記帳する）、`config set-user` で手元の設定に覚える、勧めた中から 1 件を選んで着手するまで。状態を変える操作は、オーケストレーターの承認の聞き方に従う。
- 名簿の `email` は使わない（公開文書では `null` を推奨）。手元の設定のほかに個人の情報を書かない。
- オーケストレーターの本文には、この skill を呼ぶ 1 行を足す案を対応結果に書く（本文は PJR-2QDY で直すため、ここでは変えない）。
- 空のリポジトリに `init` してから試しの登録簿を置き、名簿に無いニックネームで skill の流れを 1 回たどった結果（示した概要・文書・候補）を対応結果に書く。
- skill の写しがバイト一致すること（既存の検査 `validate-orchestrator-sync`）と、`npm run -s lint:md` を通す。`CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。

## 4. 作業内容

| No  | 作業                                                                                 | 担当         | 状態 | メモ                                                                                                  |
| --- | ------------------------------------------------------------------------------------ | ------------ | ---- | ----------------------------------------------------------------------------------------------------- |
| 1   | skill `specdojo-joining` の正本と Claude Code の入口の全文案を書く                   | DEV          | done | 対応結果の「skill の正本の案」「Claude Code の入口の案」に記載                                        |
| 2   | オーケストレーターの本文へ足す呼び出し 1 行の案を書く                                | DEV          | done | 対応結果の「オーケストレーターの本文への追加案」に記載（本文の変更は PJR-2QDY で行う）                |
| 3   | 空のリポジトリに `init` と試しの登録簿を置き、名簿に無いニックネームで流れを検証する | DEV          | done | 一時リポジトリ（`prj-0100`・`kai`）で概要・読む文書・候補・名簿登録から着手までを実演し対応結果に記録 |
| 4   | 保護された設定へ案を反映し、`orchestrator:sync`・同期検査・`lint:md` を通す          | orchestrator | open | feature/prj-0001/joining-skill-source に用意。develop への取り込みは indie の承認待ち                 |
| 5   | CHANGELOG に書く事項の文案を書く                                                     | DEV          | done | 対応結果の「CHANGELOG に書く事項」に記載                                                              |

## 5. 対応結果

[[prj-0001:pjr-evnr-onboarding-stages-decision|PJR-EVNR]] の決定（4-A）と [[prj-0001:pjr-ew25-orchestrator-brief-command|PJR-EW25]] の `orchestrator brief`・`config set-user` に合わせ、配布の skill `specdojo-joining` の正本・Claude Code 用の入口・オーケストレーターの本文へ足す呼び出し 1 行の案を作成し、空のリポジトリでの実演と一時環境での同期・lint 検査を確かめた。`cli` の正本（`.agents/skills/`）と入口（`.claude/skills/`）は保護された設定であり、写し（`templates/agent-skills/`・`templates/claude/skills/`）だけを置くと `orchestrator:sync` と `validate-orchestrator-sync` で孤立した写しとして消去・拒否されるため、ファイルは変えず本節と報告の `handoff` に全文の案を記録した。

### 5.1. skill の正本の案

置き場は `cli` の `.agents/skills/specdojo-joining/SKILL.md`。

````markdown
---
name: specdojo-joining
description: すでに運用中の SpecDojo プロジェクト（orchestrator brief が段階 3）に後から参加した人へ、プロジェクトの概要（project_context・開いている epic・最近 2 週間の decision）、最初に読む文書、Contribute の候補、名簿（pm-members.yaml）と手元の設定（user.nickname）への登録から最初の 1 件の着手までを案内する手順。手元の設定に user.nickname が無い、聞いた答えが名簿に無い、または名簿にある人が案内を求めたときに使う。
---

# SpecDojo のプロジェクトに後から参加した人を案内する

この skill は、すでに動いているプロジェクトに後から入った人（または案内を求めたメンバー）へ、オーケストレーターが全体像から最初の 1 件の着手までを事実だけで案内する手順である。状態やファイルを変える操作は、オーケストレーター本文の「承認の聞き方」に従う。

## 使う条件

`npx specdojo orchestrator brief --project <project-id>` が段階 3（`3 operating`、運用中）で、次のどれかに当たるときに使う。

- 手元の設定（`.specdojo/specdojo.local.config.json`）に `user.nickname` が無いとき（`brief` の `missing-nickname` 注意）。まだ誰が使っているか聞いていなければ、先に人の名簿（設定の `members_path`、既定 `<base_path>/030-project-management/pm-members.yaml`）を読み、「名簿のどなたですか、それとも新しく参加された方ですか？」と 1 問だけ聞く。名簿にある `nickname`（または別名）と答えた場合は、承認を得て `npx specdojo config set-user --nickname <name>` で手元の設定に覚え、案内を求められていなければここで終える。
- オーケストレーターが聞いた答えが人の名簿に無いとき、または新しく参加したと答えたとき。
- すでに名簿にある人が、プロジェクトの概要・読む文書・Contribute の候補の案内を求めたとき（手順 4 の名簿への追加は飛ばし、`user.nickname` が未設定なら設定したうえで候補の選択と着手だけを案内する）。

## 手順

手順 1〜3 は読み取りだけで進め、集めた事実をまとめて示す。各段の事実は登録簿・実在する文書・`orchestrator brief` と `config show` の出力からだけ取り、推測で埋めない。

### 1. 概要を示す（10 行ほど）

次の 3 点を読み、合わせて 10 行ほどにまとめる。該当が無い項目は推測で補わず「なし」と伝える。

- **プロジェクトの概要**: `.specdojo/specdojo.config.json` の対象 project の `project_context`（既定 `["prj-overview"]`）が指す文書を読む。パスは `.specdojo/doc-index.json` があれば `npx specdojo index lookup <project-id>:<id>` で引き、無ければ `<base_path>/` 配下の該当ファイルを探す。未作成ならリポジトリ直下の `README.md`（または `README.ja.md`）があれば読み、それも無ければ概要文書が未作成と伝える。
- **開いている `epic` と子の進み具合**: `<project_register_path>/generated/pjr-epic-items.md` があれば参照し、無ければ個票 `pjr-*.md` の `item_type: epic` と各個票の `derived_from` を読む。終端状態（`done`・`decided`・`rejected`・`deferred`）でない `epic` の ID・タイトルと、直接の子項目の完了数・総数・進行中の内訳をまとめる。
- **最近 2 週間の `decision`**: `<base_path>/controls/generated/pm-decision-log.md` または `item_type: decision` の個票から、現在日から遡って 14 日以内の `decision`（`completed_at` が 14 日以内の `decided`、または `registered_at` が 14 日以内の未決項目）の ID・タイトル・`conclusion`（未決なら検討中である旨）を挙げる。

### 2. 読む文書を挙げる（目的別に 3 つまで）

次の 3 つの目的ごとに、実在を確かめた文書だけを最大 3 つ挙げる。存在しない枠は挙げない。

1. **全体を知る**: 手順 1 で確かめた `project_context` の文書（無ければ `README.md` / `README.ja.md`）。
2. **登録簿の使い方**: `node_modules/specdojo/docs/ja/specdojo/guides/register-operation-guide.md`（リポジトリ内に `docs/ja/specdojo/guides/register-operation-guide.md` があればそちら）。
3. **そのプロジェクトの運用メモ**: `npx specdojo where playbook --project <project-id>` が示すパス（出力に `(does not exist)` が付かず実在するときだけ）。

### 3. Contribute の候補を勧める（5 件まで）

登録簿の個票 `pjr-*.md`（`generated/pjr-views-by-status.md`・`generated/pjr-views-by-owner.md` があれば併用）と `orchestrator brief` の出力から、次の 3 種類に当たる項目を集め、合わせて 5 件までを理由つきで勧める。

- **担当が未定で難しさが `easy`・`medium` の `todo`**: `item_type: todo`、`item_status: open`、個票 frontmatter に `owner` が無い（一覧の担当が `_TODO_` または `-`）、かつ `difficulty` が `easy` または `medium` の項目。`depends_on` に未完了（`done` / `decided` 以外）の先行項目があるものは外す。
- **答えを待つ `question`**: `item_type: question` で終端状態でない項目。
- **人の確かめを待つ `review` の項目**: `item_status: review` の項目（`brief` の `review` 注意にも出る）。

各候補には ID・種類（または `review`）・タイトル（`todo` は `difficulty` も）と、個票の `概要`・`完了条件`・優先度・`epic` との関係に基づく勧める理由を添える。5 件未満なら在る分だけを出し、0 件なら該当が無いことを伝えて新規起票や相談を案内する。

### 4. 最初の一歩を進める

状態やファイルを変える各操作は「承認の聞き方」に従って承認を得てから実行し、質問は 1 問ずつ行う。

1. **名簿への登録**（まだ人の名簿 `members_path` に無い人のみ）:
   - 使いたい `nickname`（英小文字か数字で始まる `[a-z0-9_-]`、1〜63 文字。人の名簿と `.specdojo/agent-members.yaml` に重ならないもの）、公開可能な `display_name`、担う `roles`（`roles_path` の `pm-roles.yaml` にある Role code、無ければ標準ロール `DEV`・`BA` などから 1 件以上。人間 member に `[]` は使わない）を順に聞く。
   - 名簿の `email` は使わず `email: null` とする（公開文書では `null` を推奨）。手元の設定の `user.nickname` のほかに個人の情報を書かない。
   - プロジェクトの運用に合わせ、承認を得て `feature/<project-id>/add-member-<nickname>` で `pm-members.yaml` に `type: human`・`email: null` で記帳して commit する（手元統合なら統合ブランチへ `--no-ff` で取り込む）か、PR・管理者承認を通す運用なら追加の `todo` を `npx specdojo register add --project <project-id> --type todo ... --by specdojo-orchestrator --commit` で起票する。
2. **手元の設定に覚える**:
   - 主の作業ツリーの `pm-members.yaml` に `nickname` が入った状態で、承認を得て次を実行し、`.specdojo/specdojo.local.config.json`（Git 管理外）に `user.nickname` を記録する。

     ```bash
     npx specdojo config set-user --nickname <nickname>
     ```

   - `config set-user` と設定の読み込みは人の名簿に無い `user.nickname` を拒むため、名簿追加が起票や PR 待ちの間は実行せず、取り込み後に実行することを案内する。
3. **勧めた中から 1 件を選んで着手する**:
   - 手順 3 の候補から 1 件を選んでもらい、種類に応じて進める。
     - `todo`: 必要なら担当ロール（`--owner <ROLE>`）や完了条件（skill `specdojo-criteria-writing`）を承認を得て整え、既定では `npx specdojo exec run --project <project-id> --register <PJR-XXXX> --worktree` で流す（本人やオーケストレーターでの実装を指定されたときは本文と skill `specdojo-exec-in-session` に従う）。
     - `question`: 個票の論点を確認して答えを決め、`決定内容` と `承認` を埋めたうえで `npx specdojo register close --project <project-id> --id <PJR-XXXX> --status decided --conclusion "<結論>" --by <actor> --commit` で記録する。
     - `review`: skill `specdojo-close-check`（`.agents/skills/specdojo-close-check/SKILL.md`）に従い、差分・個票の `対応結果`・`result` を完了条件と 1 項目ずつ照らして確かめる。

## してはいけないこと

- 登録簿・文書・`brief` などの出力に無い事実を推測で補う、または実在しない文書を読む文書に挙げる。
- 名簿の `email` を使う（公開文書では `null` にする）、手元の設定の `user.nickname` のほかに個人の情報を書く、Git の設定から人を推測する。
- 人の名簿にまだ入っていない `nickname` を `.specdojo/specdojo.local.config.json` に直接書く。
- 承認なしに名簿・手元の設定・登録簿の状態を変える、または一度に複数の質問をまとめる。
- 認証情報・秘密鍵・`.env`・`secrets/` を読む。
````

### 5.2. Claude Code の入口の案

置き場は `cli` の `.claude/skills/specdojo-joining/SKILL.md`。既存の配布 skill の入口と同じ形にする。

```markdown
---
name: specdojo-joining
description: すでに運用中の SpecDojo プロジェクト（orchestrator brief が段階 3）に後から参加した人へ、プロジェクトの概要（project_context・開いている epic・最近 2 週間の decision）、最初に読む文書、Contribute の候補、名簿（pm-members.yaml）と手元の設定（user.nickname）への登録から最初の 1 件の着手までを案内する手順。手元の設定に user.nickname が無い、聞いた答えが名簿に無い、または名簿にある人が案内を求めたときに使う。
---

# SpecDojo のプロジェクトに後から参加した人を案内する

このファイルは Claude Code 用の入口である。手順の本文は持たない。

最初に、リポジトリの根の `.agents/skills/specdojo-joining/SKILL.md` を Read で全部読み、その手順に従う。読む前に作業を始めない。読めない場合は作業を始めず、利用者に伝える。
```

### 5.3. オーケストレーターの本文への追加案

`cli` の `.agents/specdojo-orchestrator.agent.md` で起動時の段階判別を案内する箇所へ、次の 1 行を足す（本文自体の変更は [[prj-0001:pjr-2qdy-orchestrator-body-onboarding|PJR-2QDY]] で行うため、ここでは変えない）。

```markdown
`orchestrator brief` が段階 3（運用中）で、手元の設定に `user.nickname` が無い（または聞いた答えが人の名簿に無い）とき、および名簿にある人が案内を求めたときは、skill `specdojo-joining`（`.agents/skills/specdojo-joining/SKILL.md`）があればその手順に従う。
```

- `tools/validate-orchestrator-sync.mjs` の `findSkillCallProblems` の規則（`skill` の名前と正本のパス `.agents/skills/specdojo-joining/SKILL.md` を同じ行に書く）を満たす。

### 5.4. 反映の手順と事前検査の結果

indie の承認のもと、オーケストレーターが `cli` の feature ブランチ（例: `feature/prj-0001/joining-skill`）で反映する。

1. 「skill の正本の案」と「Claude Code の入口の案」を、外側のコードフェンスを除いて `.agents/skills/specdojo-joining/SKILL.md` と `.claude/skills/specdojo-joining/SKILL.md` に書く（本文への 1 行追加は [[prj-0001:pjr-2qdy-orchestrator-body-onboarding|PJR-2QDY]] で反映する）。
2. `npm run orchestrator:sync` を実行し、`templates/agent-skills/specdojo-joining/SKILL.md` と `templates/claude/skills/specdojo-joining/SKILL.md` を生成する。
3. 同じ feature ブランチで、配る skill の一覧を検証する `tests/src/shared/provider-scaffold.test.ts` の `DISTRIBUTED_SKILLS`（`"specdojo-exec-recover"` の次）に `"specdojo-joining"` を足し、あわせて [[specdojo:exec-config-guide|exec 設定ガイド]] と [[specdojo:command-reference|コマンドリファレンス]] の `config scaffold` の配布 skill 一覧に `specdojo-joining` を加える（正本の反映前に変えると単体テストと配布実態が食い違うため同時に行う）。
4. `npm run lint:orchestrator-sync`・`npm run -s lint:md`・`npm run test:unit` を通す。

事前検査として、一時ディレクトリに `cli` の同期対象一式を複製して上の正本・入口・本文 1 行を置き、`generate-orchestrator-wrappers.mjs` と `validate-orchestrator-sync.mjs`（22 targets OK、正本と `templates/agent-skills/specdojo-joining/SKILL.md` および入口と `templates/claude/skills/specdojo-joining/SKILL.md` のバイト一致、`SKILL CALL` 検査 OK）、`prettier`、`specdojo-docs-lint markdownlint` がすべて終了コード 0 で通ることを確かめた。

### 5.5. 空のリポジトリでの実演結果

一時ディレクトリの空リポジトリで `git init -b main` → `specdojo init --yes --project prj-0100 --name "地域イベント案内" --nickname lead --display-name "Project Lead" --provider claude` を実行し、統合ブランチ `project/prj-0100/develop` を切ったうえで、`prj-overview.md`（`project_context`）・`pm-roles.yaml`（`PO`・`BA`・`DEV`）・`pm-orchestrator-playbook.md` と試しの登録簿 9 件（開いている `epic` `PJR-E100`、完了済みの子 `PJR-T101`、担当 `DEV` で進行中の子 `PJR-T102`、担当未定の `easy` 子 `PJR-T103`、担当未定の `medium` `PJR-T104`、担当未定の `hard` `PJR-T105`、未決の `question` `PJR-Q101`、`review` 待ちの `PJR-T106`、2026-12-12 に決まった `decision` `PJR-D101`、2 週間より前の 2026-11-20 に決まった `decision` `PJR-D100`）を置いた。

手元の設定が無い状態で `orchestrator brief --project prj-0100` を流すと、`stage: 3 operating` と `missing-nickname`・`review`（`PJR-T106`）の注意が返った。人の名簿（`lead` のみ）に無いニックネーム `kai` で `specdojo-joining` の手順を 1 回たどった結果は次のとおり。

- **示した概要（10 行）**:
  1. `prj-0100`（地域イベント案内）は、自治体や市民団体の週末イベント情報を集約し、地域・日付で絞り込める Web 一覧と公開 JSON API を提供するプロジェクトです。
  2. 初回公開の範囲は市内 6 地区の開催予定検索で、外部カレンダーへの書き込み連携は次の段階としています。
  3. 開いている `epic` は `PJR-E100`「イベント検索の最小版を公開する」（`track: event-search`）の 1 件です。
  4. `PJR-E100` の直接の子項目は 5 件あり、完了 1 件（`PJR-T101` データ項目定義）、進行中 1 件（`PJR-T102` 日付絞り込み API）です。
  5. 残る子項目は、人の確かめ待ちの `review` が 1 件（`PJR-T106`）、未着手の `todo` が 1 件（`PJR-T103`）、未決の `question` が 1 件（`PJR-Q101`）です。
  6. `epic` 外にも、担当未定の `todo` が 2 件（表記ゆれ辞書の `PJR-T104`、次段階の認可設計の `PJR-T105`）開いています。
  7. 最近 2 週間（2026-12-05〜2026-12-19）に決まった `decision` は 1 件です。
  8. `PJR-D101`「公開 API の日時表記を Asia/Tokyo の RFC 3339 に統一する」（2026-12-12 決定）: 公開 API の日時はすべて `+09:00` 付き RFC 3339 で返すと決まりました。
  9. （2026-11-20 決定の `PJR-D100` 単一リポジトリ構成は 2 週間より前のため直近の決定からは除いています。）
- **示した読む文書（目的別に 3 件、すべて実在を確認）**:
  1. 全体を知る: `docs/ja/projects/prj-0100/020-project-definition/prj-overview.md`
  2. 登録簿の使い方: `node_modules/specdojo/docs/ja/specdojo/guides/register-operation-guide.md`
  3. そのプロジェクトの運用メモ: `docs/ja/projects/prj-0100/030-project-management/pm-orchestrator-playbook.md`（`where playbook --project prj-0100` で解決）
- **示した Contribute の候補（4 件）**:
  1. `PJR-T103`（`todo`、`difficulty: easy`、担当未定）: 「検索結果 0 件の案内文を足す」— `PJR-E100` の子項目で、一覧画面の案内文追加に範囲が閉じており最初の 1 件として着手しやすい。
  2. `PJR-T104`（`todo`、`difficulty: medium`、担当未定、優先度 `high`）: 「開催場所の表記ゆれを吸収する辞書を作る」— 優先度が高く、対応表と単体テストの追加で独立して進められる。
  3. `PJR-Q101`（`question`、`open`、優先度 `high`）: 「過去の終了イベントを既定の一覧に含めるか」— `PJR-E100` の初期表示範囲を決める判断待ちの論点。
  4. `PJR-T106`（`todo`、`review`）: 「市内 6 地区のタグ定義と表示順を追加する」— 実装済みで人の確かめを待っており、完了条件との照合から参加できる。
  - 条件に合わない `PJR-T105`（担当未定だが `difficulty: hard`）と `PJR-T102`（担当 `DEV` で `in-progress`）は候補から除外された。
- **最初の一歩の確認**:
  - 名簿追加の前に `config set-user --nickname kai` を流すと、人の名簿（`lead`）に無いため終了コード 1 で拒まれることを確認した。
  - `feature/prj-0100/add-member-kai` で `pm-members.yaml` に `kai`（`display_name: Kai`、`email: null`、`roles: [DEV]`、`type: human`）を追加し、`pm-members.schema.yaml` の検査通過と `project/prj-0100/develop` への `--no-ff` 取り込みの後、`config set-user --nickname kai` で `.specdojo/specdojo.local.config.json` に `user.nickname` だけが記録されること（`config show` で `local-user: nickname = kai`、再実行した `orchestrator brief` から `missing-nickname` が消えること）、および選んだ `PJR-T103` を `--owner DEV`・`--by kai` で `in-progress` に着手できることを確かめた。検証後に一時ディレクトリは削除した。

### 5.6. CHANGELOG に書く事項

- 区分: 追加
- 文案: すでに運用中のプロジェクト（`orchestrator brief` が段階 3）に後から参加した人を案内する配布の skill `specdojo-joining` を足しました。設定の `project_context`・開いている `epic`・最近 2 週間の `decision` による概要、目的別の読む文書（最大 3 件）、Contribute の候補（担当未定の `easy`・`medium` の `todo`、未決の `question`、`review` 待ちから最大 5 件）、`pm-members.yaml`（`email: null`）と手元の設定の `user.nickname`（`config set-user`）への登録から最初の 1 件の着手までを案内します。`init` と `config scaffold --provider <name>` で `.agents/skills/`（Claude Code には `.claude/skills/` の入口も）へ配られます（PJR-847G）。

オーケストレーターの対応（2026-12-19）: 5.1 の正本の案と 5.2 の入口の案を、cli の feature/prj-0001/joining-skill-source に置いた（.agents/skills・.claude/skills と写しの templates、4 ファイル）。orchestrator:sync で写しを作り、validate-orchestrator-sync（22 targets OK）と markdownlint を通した。正本は保護された設定のため、cli develop への取り込みは indie の承認を待つ。本文への 1 行（5.3）は PJR-2QDY で入れる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-5xxe-orchestrator-onboarding|PJR-5XXE オーケストレーター起動時のオンボーディングを改善する]]（親 epic）
- [[prj-0001:pjr-evnr-onboarding-stages-decision|PJR-EVNR オンボーディングの段階・状態判別のコマンドの名前・init を絞る範囲を決める]]（入口条件 4-A の根拠）
- [[prj-0001:pjr-ew25-orchestrator-brief-command|PJR-EW25 プロジェクトの段階と次の一手を返すコマンドを足す]]（`orchestrator brief`・`user.nickname`・`config set-user`）
- [[prj-0001:pjr-2qdy-orchestrator-body-onboarding|PJR-2QDY オーケストレーターの本文とオンボーディングの skill を、起動時の段階の判別に合わせる]]（オーケストレーター本文への呼び出し反映先）
- [[specdojo:pm-members-rulebook|プロジェクトメンバー定義 作成ルール]]（`pm-members.yaml` と `email: null` の基準）
- [[specdojo:command-reference|コマンドリファレンス]]（`orchestrator brief`・`config set-user`・`config scaffold`）
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]（`project_context`・ローカル設定の `user.nickname`）
