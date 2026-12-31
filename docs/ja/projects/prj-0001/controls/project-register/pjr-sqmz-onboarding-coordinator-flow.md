---
specdojo:
  id: prj-0001:pjr-sqmz-onboarding-coordinator-flow
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-31T07:35:00Z"
  completed_at: "2026-12-31T11:10:36Z"
  conclusion: 統括あり・なしの導入を skill・brief・ガイドに入れ、2 通りを最初の起票まで通して確かめた
  derived_from:
    - PJR-T9Q7
  depends_on:
    - PJR-H908
    - PJR-7JPW
---

# PJR-SQMZ 統括の有無で分けた導入を、onboarding の skill・brief・ガイドに入れる

## 1. 概要

統括を使うかを最初に 1 問で聞き、それぞれに要る準備だけを通しで終えられるようにする

## 2. 入力

- PJR-T9Q7 の「決定」と「設計の案」に従う。0.24.0 に入れる

## 3. 完了条件

- onboarding の skill の文案が、早い段階で「1 つの project だけか、複数を統括でまとめるか」を 1 問で聞く。迷うときは統括なしを勧め、後から足す手順を示す。
- 統括なしの流れに、統括の質問・設定・ファイルが出てこない。
- 統括ありの流れが、子の項目で作ったコマンドだけで進み、設定や権限を手で書く手順が無い。
- project の設定は `main` に置く。最初の導入では土台と一緒に 1 回で書き、運用中に足すときは `main` から切ったブランチで直して利用者が取り込む。どちらの手順も書いてある。
- 公開の範囲と `sync` の質問は 1 回だけで、PJR-KP46 の順番に合う。
- `orchestrator brief` が、宣言した project のうち用意の終わっていないものを数え、残りの準備を次の一手に出す。統括を宣言していない設定の表示は変わらない。
- Git ブランチ運用標準、統括の設計ガイド、クイックスタートガイドが、決定した 3 点に合っている。
- 2 通りの導入を通しで流す確かめは、統合の後にオーケストレーターが行う（PJR-T9Q7 の作業 6）。
- 既存のリポジトリは、設定を変えずに今の形のまま動く。
- ガイドとリファレンスは、日本語版と英語版の両方を直す。
- 保護された設定（`.agents/`・`.claude/`・`.specdojo/`・`package.json` など）は変えない。変更が要るときは、文案を個票の対応結果と報告の `handoff` に書く。
- 足した動きの単体テストと、必要な結合テストがある。全件のテストは親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。
- 迷った点は executor が決め、内容と理由を個票の対応結果に書く。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

- PJR-4QFT の対応結果にある、オーケストレーター本文の「プロジェクトの解決順序」の文案も、この項目の文案と一緒に承認を得て反映する。

2026-12-31 に、統括ありの流れをコマンドだけで流して分かったこと:

- コマンドは `project add`・`project prepare`・`config scaffold --coordinator` である。流れは、`init`（project は作らない）→ 全 project を設定へ足す → 統括を置く → 利用者が `main` へ最初の commit → project ごとに `project prepare`、の順にする。
- `init --project` と `config scaffold --coordinator` は、統括の project の文書（登録簿・名簿・運用メモ）も今のブランチの作業ツリーに書く。`main` の最初の commit に project の文書を入れない手順にする。`main` の commit に案内する `git add .` が、そのまま使えるかも確かめて直す。
- 設定が `main` の 1 つのファイルになるため、`sync` を使うかの答えは、全 project の分を最初の commit の前に書く。project ごとに `brief` が聞き直さないようにする。
- 完了条件の「2 通りの導入を通しで流す確かめ」は、統合の後にオーケストレーターが行う。
- `validate:history-links` は `specdojo-specdojo` に無い script のため、流さず、報告の `validations` にも載せない（PJR-JR7E）。

## 4. 作業内容

| No  | 作業                                                                      | 担当 | 状態 | メモ                                                         |
| --- | ------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------ |
| 1   | `orchestrator brief` に、統括を宣言した設定の残りの用意を数える注意を足す | DEV  | done | -                                                            |
| 2   | `project add` に `--sync`・`--no-sync` を足す                             | DEV  | done | -                                                            |
| 3   | `init`・`project add`・`config scaffold --coordinator` の次の手順を直す   | DEV  | done | -                                                            |
| 4   | ガイド・標準・リファレンス・README を日本語版と英語版で直す               | DEV  | done | -                                                            |
| 5   | onboarding の skill と、本文の「プロジェクトの解決順序」の文案を書く      | DEV  | done | -                                                            |
| 6   | 文案を skill とオーケストレーター本文に反映する                           | DEV  | done | 保護された設定のため executor は変えない。利用者の承認が要る |
| 7   | 2 通りの導入を通しで流して確かめる                                        | DEV  | done | 統合の後にオーケストレーターが行う（PJR-T9Q7 の作業 6）      |

## 5. 対応結果

### 5.1. 実施内容

- `orchestrator brief`: 注意 `project-setup` を足した。統括が対象なら統括と同じ設定にある管理する project の全部、管理される project が対象ならその project だけを確かめ、残りを件数と一覧で示す。段階 1・2 では、残りの先頭を次の一手にする。統括の宣言に関わらない project では何も集めない。
- `project add`: `--sync [remote]` と `--no-sync` で `sync` の答えを設定に書く。渡さなければ書かない。
- `project prepare`: 統括では、運用メモと Codex の rule も commit の対象に出す。
- 案内文: `init` は、commit の前にオーケストレーターを起動する順に変えた。`main` で一括の `init` を流したときと `config scaffold --coordinator` は、`base_path` を除く `git add . ":(exclude)<base_path>"` を案内する。`project add` と `config scaffold --coordinator` は、最初の導入と運用中の手順を分けて示す。
- 文書（日本語版と英語版）: クイックスタートガイド、統括の設計ガイド、Git ブランチ運用標準、ブランチワークフローガイド、登録簿運用ガイド、コマンドリファレンス（導入と設定・オーケストレーター）、skill リファレンス、README。
- テスト: `brief`・`project add` の単体テストと、最初から統括を使う導入、運用中に統括を足す導入の結合テストを足した。executor はテストを実行していない。

### 5.2. 決めたことと理由

- `git add .` は、`project add` だけを流した統括なしの流れではそのまま使える。`project add` は project の文書を作らないためである。統括ありでは `config scaffold --coordinator` が運用メモを書くため、統括の `base_path` を除く。
- `sync` の答えは `project add` のオプションにした。設定を手で書かずに、最初の commit の前に全 project の分を同じ答えで書けるためである。
- 統括ありでは本体を統括の統合ブランチへ切り替えてから `project prepare` を流す。ほかの project が本体を使っているときは、本体を動かさず、統括を隣の作業ツリーに置く案内にする。
- `sync` を決めていない既存の project は、用意が終わっていないものに数えない。別のリポジトリにある管理する project（`external_projects`）も数えない。
- 統括を宣言していない設定の表示は変えないことを優先した。`brief` の段階 0 が案内する `config init --project` と、最初の commit の `git add .` は元のままである。`config init --project` の後にこの `git add .` を流すと、project の文書も `main` に入る。文案の skill は `project add` を使って避ける。
- README の手順は、`repos` を最初の `project add` で書く形にして 1 つ減らした。後から足すと `main` への取り込みがもう 1 回要るためである。

### 5.3. onboarding の skill の文案

正本は `specdojo-cli` の `.agents/skills/specdojo-onboarding/SKILL.md` である。frontmatter の `description` を次に替える。

```text
orchestrator brief の段階 0〜2 に合わせ、統括を使うかの確認、project の設定、main の最初の commit、統合ブランチ・登録簿・同期の準備、最初の起票を 1 問ずつ案内する。段階 3 では注意の扱いを本文へ返し、必要になった設定だけを補う。 Use to set up SpecDojo in a repository (orchestrator brief stages 0 to 2). Guides the user one question at a time through choosing one project or a coordinator with several projects, adding the project settings, the first commit on main, preparing the integration branch, register and sync, and filing the first register item, and adds missing settings later when they are needed.
```

「段階 0: project を作る」から「手元だけで始める」までを、次に替える。

```markdown
## 段階 0: project を設定に足す

project の設定は `main` の `.specdojo/specdojo.config.json` 1 つに置き、project の文書と登録簿は統合ブランチに置く。設定がそろうまで `main` の最初の commit を案内しない。

1. 段階の番号や「未設定」などの内部の言い方を使わず、このリポジトリにまだ project の初期設定が無いことを伝え、「扱う project は 1 つだけですか、複数の project を統括でまとめますか」と 1 問で聞く。迷うときは 1 つだけを勧め、統括は後から足せると伝える。複数をまとめると答えたときだけ「統括でまとめる」へ進み、ほかでは統括の話を以後出さない。すでに project があるなら対象を選び、作り直さない。
2. ID を確かめてから名前を聞く。ID は `prj-` に 4 桁以上の数字を続けた形で、お勧めは `prj-0001`。名前は会話の言語の分かりやすい名前でよい。ID は記録に入るため後から変えられず、名前は後から変えられる。別のリポジトリの登録簿がすでに使っている ID は、commit の `Refs` がどちらを指すか分からなくなるため避ける。
3. 変更するプロダクトのリポジトリが決まっていれば、名前・場所・統合先のブランチを聞く。決まっていなければ後で足す。
4. 「公開の範囲を決める」で、`--sync` か `--no-sync` かを決める。
5. `npx specdojo project add --project <project-id> --name "<name>" <--sync か --no-sync> [--repo <name>=<path> --repo-branch <name>=<branch>] --dry-run` で差分を示し、承認後に `--dry-run` を外す。
6. 「`main` に最初の commit をする」へ進む。

`main` が無く、今のブランチが `develop` のリポジトリでは、`npx specdojo config init --project <project-id> --name "<name>"` で作り、`develop` をそのまま統合ブランチとして使う。

保存済みの `user.nickname` が無ければ、ニックネームを 1 問だけ聞き、`project prepare`（`develop` で始めたときは `config init`）に `--nickname <nickname>` を添える。名簿がまだ無い間、`config set-user` は使わない。

### 公開の範囲を決める

登録簿をリモートへ同期（`sync`）するのを標準とする。聞くのは 1 回だけで、統括でまとめるときも同じ答えをすべての project に使う。

1. 内容を公開するかを 1 問で聞く。公開なら public、非公開なら private のリポジトリを使う。迷うときは private を勧める。リモートが登録済みなら、それが public か private かも確かめる。答えは `--sync` にする（リモートの名前が `origin` でなければ `--sync <remote>`）。
2. public のときは、次を伝えて、それでよいかを確かめる。登録簿の内容（課題・リスク・判断の経緯・担当者名など）が、起票のたびに公開されること。後で非公開にしても、公開した間に写された内容は取り消しきれないこと。登録簿を公開したくなければ、project を private のプロジェクトリポジトリに置き、公開するプロダクトを `repos` でつなぐ方法があること。
3. 手元だけで開発したいと利用者が言ったときと、リモートをすぐに用意できないときは `--no-sync` にする。後から有効にでき、手順は `docs/ja/specdojo/guides/register-operation-guide.md` の「同期を導入する」にあると伝える。この選択肢を、こちらから並べて勧めない。

### `main` に最初の commit をする

`main` の commit と push は利用者の操作である。変わるファイルと次のコマンドを示し、終わったと返るまで待つ。土台だけがすでに commit 済みのときも同じ手順で設定を commit する。

- 1 つだけのとき: `git add . && git commit -m "chore: initialize SpecDojo project"`。前に `init --project` などで project の文書を作ってあれば、`git add . ":(exclude)<base_path>"` に替える。
- `--sync` のとき: README などを入れない空のリポジトリを作り、`git remote add origin <url>`、`git push -u origin main` を行う。`main` を最初に送るのは、最初に送ったブランチが既定のブランチになるホスティングサービスがあるため。`--protect-main` の hook が拒むときは、最初の 1 回だけ `LEFTHOOK=0 git push -u origin main` を案内する。

`git show main:.specdojo/specdojo.config.json` で、設定が `main` に入ったことを確かめてから段階 1 へ進む。入る前に統合ブランチを作らない。

### 統括でまとめる

複数をまとめると答えたときだけ使う。設定や権限を手で書かない。

1. 管理する project ごとに、ID・名前・変更対象のリポジトリの場所と統合先を 1 つずつ聞く。統括は ID だけを確かめる（お勧めは `prj-0000`）。別の登録簿と同じ ID を避けることを先に伝える。
2. 「公開の範囲を決める」を 1 回だけ行う。
3. 統括、管理する project の順に `project add` を流す。先に `--dry-run` の結果をまとめて示し、承認を得る。
4. `npx specdojo config scaffold --coordinator --project <統括の ID> --manages <id> --manages <id> --provider <claude か codex> --dry-run` で書くものを示し、承認後に `--dry-run` を外す。
5. `npx specdojo orchestrator brief --project <統括の ID>` を読む。以後は、返った次の一手を 1 つずつ進めて読み直す。`main` の commit は統括の文書を除く形で返るので、利用者に頼む。`--sync` のときは、続けて上の手順でリモートの登録と `main` の push を頼む。
6. 案内に従い、本体を統括の統合ブランチへ切り替え、project ごとに `project prepare` を流す。管理する project は隣の `<repo>-<project-id>` に置かれる。できた文書は、それぞれの統合ブランチに承認を得て commit する。
7. `--sync` のときは、統合ブランチを `push-range` で示して承認を得て `guarded-push` で送り、project ごとに `register branch-push` を流す。
8. 残りが無くなったら最初の項目を起票し、`npx specdojo coordinator collect --project <統括の ID>` で、管理するすべての project を読めることを確かめる。統括の起動コマンド（`npm run orch:coordinator:claude` か `npm run orch:coordinator:codex`）を伝える。

途中で止まったときは、同じ `brief` から再開する。

## 段階 1: 統合ブランチと登録簿を準備する

`config show` で project リポジトリの `integration_branch`（既定 `project/<project-id>/develop`）を読み、現在ブランチ・作業ツリー・起点の commit を確かめる。プロダクトの統合ブランチとは区別する。

1. 起点は `brief` が案内するコマンドに従う。今の commit が手元の `main` に含まれるときは `main`、含まれないときや `main` が無いときは今の commit とする。作るブランチと起点を示して承認を得て、`npx specdojo git --project <project-id> -- switch -c <integration-branch> <start-point>` で作って切り替える。ほかの project の統合ブランチを起点にしない。履歴の書き換えや強制切り替えはしない。
2. `npx specdojo project prepare --project <project-id> --dry-run` で書くものを示し、承認後に `--dry-run` を外す。人の名簿・ロール定義・登録簿ができる。すでにあるものは飛ばす。
3. できたファイルを、対象・ブランチ・メッセージを示して承認を得て、統合ブランチへ commit する。

`main` には commit しない。`main` 以外のブランチで commit がまだ無いときは、初回 commit の対象・ブランチ・メッセージを示して承認を得てから準備する。リモート追跡にあるブランチは `brief` が既存として扱うため、重ねて作らない。

## 段階 2: 同期を用意し、最初の項目を起票する

登録簿が未作成の場合だけ `npx specdojo register scaffold --project <project-id>` を提案し、できたファイルを統合ブランチへ commit する。

### 同期を用意する

`brief` の `next` が起票（`register add`）を案内しているときは、準備が済んでいるか、手元だけと決めてあるので、「最初の項目を起票する」へ進む。公開の範囲は段階 0 で聞いてあるので、聞き直さない。

1. リモートが未登録か、`main` をまだ送っていなければ、「`main` に最初の commit をする」のリモートの手順を利用者に頼む。`main` が無いリポジトリでは、統合ブランチを最初に送ることと、既定のブランチがそれになることを伝える。
2. 本文の Git 方針に従い、`push-range` で範囲を示して承認を得てから、`guarded-push` で統合ブランチを送る。専用ブランチはリモートの統合ブランチから作られるため、この順を変えない。直接送れないときは、利用者に取り込みを頼んで待つ。
3. `npx specdojo register branch-push --project <project-id> --dry-run` で作るブランチを示し、承認後に `--dry-run` を外す。

`sync` が設定に無い project（前からあるものなど）では、「公開の範囲を決める」を行い、「必要になった設定を足す」の手順で答えを書く。途中で止まったときは、原因を直して続ける。すぐに直せなければ、手元だけ（`"sync": { "enabled": false }`）に切り替えてよいかを聞く。
```

「必要になった設定を足す」の最初の文の後に次を足す。

```markdown
設定は `main` に置くため、`main` から切ったブランチ（`feature/<project-id>/<topic>`）で直して commit し、`main` への取り込みを利用者に頼む。取り込まれたら、`main` を使う project の統合ブランチへ取り込む。設定を統合ブランチに置いている既存のリポジトリでは、その置き方のまま直す。
```

同じ章の一覧に次を足す。

```markdown
- 別の project を足すときは、`main` から切ったブランチで `project add` を流し、利用者が `main` へ取り込んだ後に `project prepare` を流す。手順は `docs/ja/specdojo/guides/branch-workflow-guide.md` の「2つ目以降のprojectを足す」にある。
- 複数の project をまとめたいと利用者が言ったときは、`docs/ja/specdojo/guides/coordinator-orchestrator-guide.md` の「運用中に統括を足す」に従う。今の project のフォルダは動かさず、統括を隣に置ける。
```

### 5.4. オーケストレーター本文の文案

正本は `specdojo-cli` の `.agents/specdojo-orchestrator.agent.md` である。「プロジェクトの解決順序」を次に替える（PJR-4QFT の文案）。

```markdown
対象 project は次の順で解決される。project のブランチで作業していれば、その project が選ばれる。会話で対象が特定できない場合は利用者に確認する。

1. `--project <id>`
2. 環境変数 `SPECDOJO_PROJECT`
3. 今のブランチの名前（`integration_branch` との一致、または `project/<id>/`・`feature/<id>/`・`exec/<id>-` で始まる名前。複数の project が共有する統合ブランチからは決めない）
4. `specdojo.config.json` の `current_project`
5. `projects` に定義された先頭 project
```

どちらの文案も、利用者の承認を得て正本を直し、`npm run orchestrator:sync` で写しを作り直し、`npm run lint:orchestrator-sync` で確かめる。

### 5.5. CHANGELOG に書く事項

- 追加: `orchestrator brief` は、統括を宣言した設定で用意の終わっていない project を数え、残りの準備を次の一手に示すようにした。
- 追加: `project add` に、登録簿を同期するかを設定に書く `--sync [remote]` と `--no-sync` を足した。
- 変更: 導入の手順を、project の設定を足してから、土台と一緒に `main` へ最初の commit をする順に変えた。project の文書は `main` に入れず、統合ブランチに置く。既存のリポジトリは設定を変えずに使える。
- 変更: onboarding の skill が、project を 1 つだけ使うか、複数を統括でまとめるかを最初に聞くようにした。（文案の反映後に載せる）

### 5.6. 残課題

- 「onboarding の skill の文案」と「オーケストレーター本文の文案」の承認と反映。反映するまで、skill は今の手順（`config init` と、統合ブランチへの設定の commit）を案内し、ガイドと食い違う。
- 統合の後に、2 通りの導入を通しで流す確かめ。

### 5.7. 統合の後の確かめ（2026-12-31）

- indie の承認を得て、skill と本文の文案を反映し、`specdojo-cli` の手元の `develop` に取り込んだ（`8d700d5b`）。Claude Code 用の入口の説明文も同じ文にそろえた。
- 一時フォルダで、同期を使わない設定の 2 通りの導入を、対話の `init` から最初の起票まで通した。統括なしでは統括のファイルも案内も出ない。統括ありでは、`brief` が残りを数え、途中で止めても再開でき、`coordinator collect` が全 project を読めた。
- 通しで見つけた、`main` に project の文書が入る案内は PJR-CS0Z で直した。
- 全件のテストは、文書の検査の部品を入れ忘れた 3 件を除いて合格し、その 3 件も部品を入れた後に合格した。

## 6. 関連ドキュメント

- [[prj-0001:pjr-t9q7-onboarding-with-and-without-coordinator|PJR-T9Q7]]: 従った決定
- [[prj-0001:pjr-kp46-onboarding-sync-by-default|PJR-KP46]]: リモートと `sync` の準備の順番
- [[prj-0001:pjr-4qft-project-from-branch|PJR-4QFT]]: 「プロジェクトの解決順序」の文案の元
- [[specdojo:coordinator-orchestrator-guide|統括オーケストレーター設計ガイド]]
- [[specdojo:quick-start-guide|クイックスタートガイド]]
- [[specdojo:git-branching-standard|Git ブランチ運用標準]]
