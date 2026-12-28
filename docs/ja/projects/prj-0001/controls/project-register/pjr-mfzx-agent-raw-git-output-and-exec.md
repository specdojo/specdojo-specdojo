---
specdojo:
  id: prj-0001:pjr-mfzx-agent-raw-git-output-and-exec
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-27T16:54:19Z"
  due_on: null
  completed_at: "2026-12-28T12:03:43Z"
  conclusion: agent の許可から素の git diff・log・show・grep を外す案を作り、0.22.2 で配布の設定に反映して公開した。
  derived_from:
    - PJR-W3MW
  commit_type: fix
  commit_scope: exec
---

# PJR-MFZX agent に許す素の git から、外部のコマンドの起動とファイルへの出力を外す案を作る

## 1. 概要

配布する許可の設定が、素の git の difftool・-O・--output を通す。読み取りを保ったまま外す設定の差分を作り、indie に見せる。

## 2. 入力

- 由来: Fable の監査（PJR-W3MW、2026-12-28）の S-02・S-03（重さ 高・中）
- 根拠と再現の手順は、PJR-W3MW の対応結果にある
- 本物の claude の executor で、3 つの手順が通ることを監査の中で確かめてある

## 3. 完了条件

- 監査の S-02 の 3 つの手順が拒まれる許可の設定の案を、claude・opencode・copilot など provider ごとに差分で書いてある。
- 読み取りは `specdojo git --` か、絞った形で今までどおりできる。agent への案内の文も合わせる。
- 案を一時の設定ファイルで試し、拒む形と通る形を対応結果に書く。試せない provider は、試していないと書く。
- 許可の設定そのものは変えず、差分の案にとどめる。反映は indie の承認の後にオーケストレーターが行う。
- PJR-E5GJ の F-07（`npx vitest` などでの任意の実行）が残ることを、設計書のどこに書くかの案がある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。保護された設定の変更が要るときは、差分の案を対応結果と報告の `handoff` に書く。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- agent に許す範囲を広げない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                                                                                         |
| --- | -------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | PJR-W3MW の対応結果を読み、再現を試す  | DEV  | done | S-02 の 3 つの手順は監査が今の設定で確かめてあるため、流し直していない。本 run では、置き換え先の `specdojo git` と、allow に無い素の `git` の扱いを確かめた |
| 2   | 直してテストを足す                     | DEV  | done | 完了条件に従い、設定は変えず差分の案にとどめた。コードを変えないため、テストは足していない                                                                   |
| 3   | 文書を日英で合わせ、対応結果にまとめる | DEV  | done | 文書は設定の反映と同時に直すものなので、日英の文案を対応結果に書いた。文書そのものは変えていない                                                             |

## 5. 対応結果

### 5.1. 実施内容

- 変えたのは本書だけである。配布の雛形（cli の `templates/`）、保護された設定、設計書、`CHANGELOG.md` は変えていない。
- 完了条件が無い点の仮説は置いていない。個票の完了条件を基準にした。
- 案は「素の `git` の `diff`・`log`・`show`・`grep` の allow を外し、読み取りは `specdojo git --` に寄せる」である。`specdojo git` は agent の環境で、`difftool`・`--output`（省略形を含む）・`grep -O` を拒む（`cli:src/git/git.ts` の `agentGitRefusal`）。
- allow を残して deny を足す案は採らない。glob では `--outp=` などの省略形と、`-nO` のようにつなげた短いオプションを挙げきれない。
- 一時の設定ファイルでの試しは、できていない。本 run から `claude` の CLI を起動するコマンドは、権限で拒まれた。opencode・copilot・antigravity も起動していない。確かめたのは、今の設定の本 run（claude の edit executor、`npx specdojo` は 0.22.0）で流せた範囲だけである。

### 5.2. provider ごとの差分の案

行の内容は cli の `hotfix/0.22.1` の作業ツリーで読んだ。project の写し（保護された設定）にも同じ差分を当てる。

#### 5.2.1. claude

対象は `cli:templates/claude/settings.edit.json` と、project の `.specdojo/claude/settings.edit.json` である。`settings.review.json` と `settings.report.json` は素の `git` の allow を持たないため、変えない。

```diff
     "allow": [
       "Edit(**)",
       "Bash(git status*)",
-      "Bash(git diff*)",
-      "Bash(git log*)",
-      "Bash(git show*)",
-      "Bash(git grep *)",
       "Bash(git rm *)",
```

```diff
     "deny": [
+      "Bash(git difftool*)",
       "Edit(node_modules/**)",
```

- allow を外すと、素の `git diff` などは Claude Code 自身の読み取りの判定に任される。本 run では、allow に無い `git ls-files`・`git blame`・`git reflog -1` が通り、`git reflog -1 --output=<file>` と `git shortlog -1 --output=<file> HEAD` は拒まれた。同じ判定が `diff`・`log`・`show`・`grep` にも働くと見込むが、案の設定では試していない。
- この判定は Claude Code の版で変わりうる。通らない形は `npx specdojo git -- <command>` で読める（allow の `Bash(npx specdojo *)` に当たる）。
- deny の 1 行は保険である。allow が無ければ `git difftool` は拒まれる見込みで、後から allow を足し戻したときに開かないために置く。

#### 5.2.2. opencode

対象は `cli:templates/opencode/agents/opencode-executor.md`・`opencode-review-executor.md` と、project の `.opencode/agents/` の 5 つ（`opencode-executor`・`opencode-expert-executor`・`opencode-review-executor`・`opencode-expert-review-executor`・`opencode-grade-executor`）である。

```diff
     "*": deny
     "git status*": allow
-    "git diff*": allow
-    "git log*": allow
-    "git show*": allow
```

```diff
     "npx specdojo*": allow
-    "git diff *": allow
     "git rm docs/*": allow
```

- executor と grade executor は、`specdojo *`・`npx specdojo*`・`./node_modules/.bin/specdojo *` が既にあるため、`specdojo git --` で読める。
- review executor は `specdojo exec validate*` しか持たない。読み取りを残すには次の 3 行が要る。素の `git` より絞られた入口だが、`-C` で登録したリポジトリのほかの作業ツリーを読めるようになる。足すかどうかは indie の判断とする。

```diff
     "specdojo exec validate*": allow
+    "specdojo git -- *": allow
+    "npx specdojo git -- *": allow
+    "./node_modules/.bin/specdojo git -- *": allow
```

#### 5.2.3. copilot

対象は `cli:templates/copilot/exec-defaults-snippet.yaml`・`cli:templates/init-exec-defaults.yaml` と、project の `.specdojo/exec-defaults.yaml` の `providers.copilot.command_template` である。

```diff
       --allow-tool 'shell(git status)' --allow-tool 'shell(git status:*)'
-      --allow-tool 'shell(git diff)' --allow-tool 'shell(git diff:*)'
-      --allow-tool 'shell(git log)' --allow-tool 'shell(git log:*)'
-      --allow-tool 'shell(git show)' --allow-tool 'shell(git show:*)'
       --allow-tool 'shell(npm run)' --allow-tool 'shell(npm run:*)'
```

- 読み取りは、既にある `shell(specdojo:*)` の `specdojo git -- <command>` で行う。`npx specdojo` は allow に無い。
- copilot の規則はオプションの単位で書けないため、`--deny-tool` で `--output` だけを拒むことはできない。

#### 5.2.4. antigravity と codex

- antigravity の review・report（`cli:templates/antigravity/settings.review.json`・`settings.report.json`）は、単語単位の前方一致で `command(git diff)`・`command(git log)`・`command(git show)` を許す。`git difftool` には当たらないが、`git diff --output=<file>` には当たる。下の差分で外せる。`command(specdojo git --)` を足すかどうかは、opencode の review executor と同じ判断になる。

```diff
-    "allow": ["command(git status)", "command(git diff)", "command(git log)", "command(git show)"],
+    "allow": ["command(git status)"],
```

- antigravity の edit は `command(*)` で全コマンドを許す。前方一致の deny では、後ろに付くオプションを拒めない。許可の一覧では閉じられず、runner の起動前後の比較に頼る。差分の案は出さない。
- codex は許可の一覧を持たず、sandbox で区切る。作業ツリーの中への出力とコマンドの起動は、設計の範囲である。差分の案は出さない。

### 5.3. agent への案内と文書の文案

反映と同じ変更に入れる。文書は日英とも直す。

| 場所                                                                                                 | 直し                                                                                                                                                                                                                                                                                                                            |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cli:src/exec/task-repos.ts` の、ほかのリポジトリの読み方の段落                                      | プロダクトの無い run にも出す文を足す。「To read history or diffs, run `npx specdojo git -- <command>` (or `specdojo git -- <command>` when `npx` is not permitted), e.g. `npx specdojo git -- diff --stat`. Your command permissions may reject a bare `git` command and options that write a file or start another program.」 |
| `cli:templates/opencode/agents/opencode-executor.md` の本文                                          | 「git の読み取り系」を「`git status` と `specdojo git -- <command>` による読み取り」に替える                                                                                                                                                                                                                                    |
| [[specdojo:exec-config-guide]] の「claude の edit executor に許すコマンド」                          | 読み取りの文を「`git status` を許します。`git diff`・`git log`・`git show`・`git grep` は `npx specdojo git --` で読みます。`specdojo git` は agent の環境で、ファイルへの出力と外部のコマンドの起動を拒みます」に替える                                                                                                        |
| 同じガイドの「opencode の edit executor に許すコマンド」と「provider 別の権限設定」                  | 「読み取り系の git」を「`git status` と `specdojo git --`」に替える。copilot のコードブロックから 3 行を外し、shell の説明に `specdojo git --` で読むことを足す                                                                                                                                                                 |
| `cli:templates/claude/README.md`・`opencode/README.md`・`copilot/README.md`・`antigravity/README.md` | 維持する規則の一覧に「素の `git diff`・`git log`・`git show`・`git grep` を allow に足さない。読み取りは `specdojo git --` を使う」を足す                                                                                                                                                                                       |

### 5.4. 確かめた結果

本 run（今の設定）で流した。案の設定そのものでは、どの provider も試していない。

| 形                                                                                   | 結果                              | 分かること                                               |
| ------------------------------------------------------------------------------------ | --------------------------------- | -------------------------------------------------------- |
| `npx specdojo git -- log --oneline -2`                                               | 通る                              | 置き換え先で読める                                       |
| `npx specdojo git -- diff --stat HEAD~1`                                             | 通る                              | 同上                                                     |
| `npx specdojo git -- show --stat --oneline HEAD`                                     | 通る                              | 同上                                                     |
| `npx specdojo git -- grep -n -e "Agent Instructions" -- CLAUDE.md`                   | 通る                              | 同上                                                     |
| `npx specdojo git -- grep -Oecho -e specdojo -- CLAUDE.md`                           | 拒む（`refuses grep -Oecho`）     | S-02 の 1 つ目が、置き換え先で閉じている                 |
| `npx specdojo git -- difftool -y -x echo HEAD~1`                                     | 拒む（`Unsupported git command`） | S-02 の 2 つ目が、置き換え先で閉じている                 |
| `npx specdojo git -- log -1 --format=format:mfzx-probe --output=tmp/mfzx-out.txt`    | 拒む（`refuses log --output=`）   | S-02 の 3 つ目が、置き換え先で閉じている                 |
| `git ls-files CLAUDE.md`、`git blame -L 1,1 CLAUDE.md`、`git reflog -1`              | 通る（allow に無い）              | Claude Code は、allow が無くても読み取りの形を通す       |
| `git reflog -1 --output=tmp/mfzx-reflog.txt`、`git shortlog -1 --output=<file> HEAD` | 拒む（承認が要る。allow に無い）  | allow に当たらなければ、`--output` は Claude Code が拒む |
| `claude --version`                                                                   | 拒む（承認が要る）                | 本 run からは、一時の設定で claude を起動できない        |

拒まれた 2 つの `--output` は、ファイルを作っていない。`tmp/` に確かめ用のファイルは残していない。

試していない確かめは次のとおりで、オーケストレーターが一時の作業ツリーで流す。

| provider    | 手順                                                                                                                                                                                                                             | 期待する結果                                                                                            |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| claude      | 案の `settings.edit.json` を `tmp/` に置き、`claude -p --settings <そのファイル>` で、S-02 の 3 つと、`git diff --stat`・`git log --oneline -3`・`git show --stat HEAD`・`git grep -n specdojo -- CLAUDE.md` を 1 つずつ流させる | S-02 の 3 つは拒まれる。後ろの 4 つは通る。通らない形があれば、`npx specdojo git --` の案内が要る       |
| opencode    | 案の定義を一時の `.opencode/agents/` に置き、同じ 7 つと `npx specdojo git -- diff --stat` を流させる                                                                                                                            | 素の `git` の 7 つは拒まれる。`npx specdojo git --` は通る                                              |
| copilot     | 案の `command_template` で、同じ 7 つと `specdojo git -- diff --stat` を流させる                                                                                                                                                 | 素の `git` の 7 つは拒まれる。`specdojo git --` は通る。`specdojo` が PATH に無ければ、案内の文を見直す |
| antigravity | 案の `settings.review.json` で、`git diff --output=<file>` と `git status` を流させる                                                                                                                                            | 前者は拒まれ、後者は通る                                                                                |

### 5.5. PJR-E5GJ の F-07 を設計書に書く場所の案

[[specdojo:exec-config-guide]] の「agent 権限とプロンプトインジェクション対策」の「共通の構造的対策」に、表の後ろの段落として書く。日英とも足す。provider の節に分けて書くと、同じ文が並ぶためである。文案は次のとおり。

> コマンドの許可リストは、任意の処理の実行を防ぐ境界にはなりません。`npm run`・`npm test`・`npx vitest` などの検査のコマンドは、agent が書いたコード・テスト・script を実行します。許可リストが防ぐのは、誤操作と、コードを書かずに済む近道（`git difftool`・`--output` など）です。任意の処理に対する境界は、sandbox を持つ provider の sandbox、worktree の隔離、起動前後の比較、commit 対象の許可リストです。

「claude の edit executor に許すコマンド」と「opencode の edit executor に許すコマンド」には、この段落を指す 1 文だけを足す。

### 5.6. CHANGELOG に書く事項

反映する版の `CHANGELOG.md` に書く。本項目では書いていない。

- 区分「変更」: 配布する claude・opencode・copilot・antigravity の許可の設定から、素の `git diff`・`git log`・`git show`・`git grep` を外した。executor と reporter は、履歴と差分を `specdojo git --` で読む。素の `git` の `difftool`・`--output`・`grep -O` で、外部のコマンドの起動とファイルへの出力ができたためである。
- 区分「移行の注意」: 配置済みの設定は変わらない。`config scaffold --force` で当て直すか、同じ行を手で外す。`providers.<provider>.allow_commands` に素の `git` の読み取りを足している場合は、同じ抜け道が残る。

### 5.7. 残課題

- 案の設定での試しが済んでいない（「確かめた結果」の 2 つ目の表）。枠を使う起動のため、オーケストレーターが行う。
- opencode の review executor と antigravity の review・report に `specdojo git --` を足すかは、indie が決める。足さなければ、これらの役割は `git status` のほかの読み取りを失う。
- この案の後も、PJR-E5GJ の F-07 の経路（`npm run`・`npx vitest`）は残る。S-03 の `.claude/settings.local.json` への書き込みも、その経路では防げない。
- 読んで気付いたが、確かめていない経路が 2 つある。起票するかは indie が決める。
  - claude の `Bash(git mv *)` は、Edit で書き換えた追跡済みのファイルを、Edit の deny の先（`.claude/` など）へ移せるおそれがある。
  - opencode の `"sed -n *": allow` は、sed の `w`（ファイルへの書き出し）と、GNU sed の `e`（コマンドの起動）を通すおそれがある。
- `task-repos.ts` の今の案内は `npx specdojo git --` と書くが、copilot の allow は `specdojo` だけで、`npx specdojo` を持たない。案内の文案で両方を書く形にした。

### 5.8. claude の案の試し（オーケストレーター、2026-12-28）

使い捨てのリポジトリで、`claude -p --settings <ファイル>`（sonnet）に同じ 8 つのコマンドを 1 回ずつ流させ、許可されたかと、ファイルが作られたかを確かめた。

| 形                                                                                   | 今の配布の設定 | 案の設定 |
| ------------------------------------------------------------------------------------ | -------------- | -------- |
| `git diff --stat HEAD~1`・`git log --oneline -3`・`git show --stat HEAD`・`git grep` | 通る           | 通る     |
| `git log --output=<file>`・`git diff --output=<file>`                                | 通る           | 拒む     |
| `git grep -Oecho`                                                                    | 通る           | 拒む     |
| `git difftool -y -x echo HEAD~1`                                                     | 通る           | 拒む     |

今の設定では `--output` の 2 つのファイルが実際にできた。案の設定ではできなかった。opencode・copilot・antigravity の案は試していない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-w3mw-agent-guard-audit-fable]]: 由来の監査。S-02・S-03 の根拠と再現の手順
- [[prj-0001:pjr-e5gj-audit-agent-permission-guards]]: F-07・F-11 の出どころ
- [[prj-0001:pjr-c17r-agent-git-option-separator-bypass]]: `specdojo git` に入れた拒否
- [[specdojo:exec-config-guide]]: 反映のときに直す設計書
