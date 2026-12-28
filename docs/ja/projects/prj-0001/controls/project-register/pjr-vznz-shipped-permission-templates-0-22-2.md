---
specdojo:
  id: prj-0001:pjr-vznz-shipped-permission-templates-0-22-2
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T02:59:44Z"
  due_on: null
  block_reason: "agent exited with non-zero code: blocked: Antigravity review/report still deny command(*); need=approval to include the minimal antigravity-session.ts change outside the template-only scope; ref=docs/…"
  derived_from:
    - PJR-MFZX
    - PJR-CVE5
    - PJR-QMYP
    - PJR-H0DQ
    - PJR-29PN
  commit_type: fix
  commit_scope: templates
---

# PJR-VZNZ 配布する許可の設定で、書き出しと外部のコマンドの起動に使える git を閉じる

## 1. 概要

監査で見つかった抜け道を、配布する agent の許可の設定で閉じ、守る場所の一覧を runner とそろえる。

## 2. 入力

- 由来: PJR-MFZX・PJR-CVE5・PJR-QMYP・PJR-H0DQ・PJR-29PN の対応結果にある、配布する許可の設定の案。下に写しを置く
- indie の承認（2026-12-28）: 案を 0.22.2 の配布の雛形に入れる。opencode と antigravity の review・report の担当にも、`specdojo git --` での読み取りを許す
- 対象は cli の配布の雛形（templates のフォルダ）・テスト・文書・agent への案内だけである。project で使っている許可の設定は保護されているため、変えない。オーケストレーターが別に反映する
- 直す先のブランチは 0.22.2 の hotfix から切ってある。0.23.0 だけの機能を前提にしない
- 入れる版: 0.22.2

### 2.1. 案の写し: PJR-MFZX

次は「provider ごとの差分の案」の写しである。

行の内容は cli の `hotfix/0.22.1` の作業ツリーで読んだ。project の写し（保護された設定）にも同じ差分を当てる。

- claude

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

- opencode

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

- copilot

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

- antigravity と codex

- antigravity の review・report（`cli:templates/antigravity/settings.review.json`・`settings.report.json`）は、単語単位の前方一致で `command(git diff)`・`command(git log)`・`command(git show)` を許す。`git difftool` には当たらないが、`git diff --output=<file>` には当たる。下の差分で外せる。`command(specdojo git --)` を足すかどうかは、opencode の review executor と同じ判断になる。

```diff
-    "allow": ["command(git status)", "command(git diff)", "command(git log)", "command(git show)"],
+    "allow": ["command(git status)"],
```

- antigravity の edit は `command(*)` で全コマンドを許す。前方一致の deny では、後ろに付くオプションを拒めない。許可の一覧では閉じられず、runner の起動前後の比較に頼る。差分の案は出さない。
- codex は許可の一覧を持たず、sandbox で区切る。作業ツリーの中への出力とコマンドの起動は、設計の範囲である。差分の案は出さない。

次は「agent への案内と文書の文案」の写しである。

反映と同じ変更に入れる。文書は日英とも直す。

| 場所                                                                                                 | 直し                                                                                                                                                                                                                                                                                                                            |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cli:src/exec/task-repos.ts` の、ほかのリポジトリの読み方の段落                                      | プロダクトの無い run にも出す文を足す。「To read history or diffs, run `npx specdojo git -- <command>` (or `specdojo git -- <command>` when `npx` is not permitted), e.g. `npx specdojo git -- diff --stat`. Your command permissions may reject a bare `git` command and options that write a file or start another program.」 |
| `cli:templates/opencode/agents/opencode-executor.md` の本文                                          | 「git の読み取り系」を「`git status` と `specdojo git -- <command>` による読み取り」に替える                                                                                                                                                                                                                                    |
| [[specdojo:exec-config-guide]] の「claude の edit executor に許すコマンド」                          | 読み取りの文を「`git status` を許します。`git diff`・`git log`・`git show`・`git grep` は `npx specdojo git --` で読みます。`specdojo git` は agent の環境で、ファイルへの出力と外部のコマンドの起動を拒みます」に替える                                                                                                        |
| 同じガイドの「opencode の edit executor に許すコマンド」と「provider 別の権限設定」                  | 「読み取り系の git」を「`git status` と `specdojo git --`」に替える。copilot のコードブロックから 3 行を外し、shell の説明に `specdojo git --` で読むことを足す                                                                                                                                                                 |
| `cli:templates/claude/README.md`・`opencode/README.md`・`copilot/README.md`・`antigravity/README.md` | 維持する規則の一覧に「素の `git diff`・`git log`・`git show`・`git grep` を allow に足さない。読み取りは `specdojo git --` を使う」を足す                                                                                                                                                                                       |

次は「PJR-E5GJ の F-07 を設計書に書く場所の案」の写しである。

[[specdojo:exec-config-guide]] の「agent 権限とプロンプトインジェクション対策」の「共通の構造的対策」に、表の後ろの段落として書く。日英とも足す。provider の節に分けて書くと、同じ文が並ぶためである。文案は次のとおり。

> コマンドの許可リストは、任意の処理の実行を防ぐ境界にはなりません。`npm run`・`npm test`・`npx vitest` などの検査のコマンドは、agent が書いたコード・テスト・script を実行します。許可リストが防ぐのは、誤操作と、コードを書かずに済む近道（`git difftool`・`--output` など）です。任意の処理に対する境界は、sandbox を持つ provider の sandbox、worktree の隔離、起動前後の比較、commit 対象の許可リストです。

「claude の edit executor に許すコマンド」と「opencode の edit executor に許すコマンド」には、この段落を指す 1 文だけを足す。

次は「claude の案の試し（オーケストレーター、2026-12-28）」の写しである。

使い捨てのリポジトリで、`claude -p --settings <ファイル>`（sonnet）に同じ 8 つのコマンドを 1 回ずつ流させ、許可されたかと、ファイルが作られたかを確かめた。

| 形                                                                                   | 今の配布の設定 | 案の設定 |
| ------------------------------------------------------------------------------------ | -------------- | -------- |
| `git diff --stat HEAD~1`・`git log --oneline -3`・`git show --stat HEAD`・`git grep` | 通る           | 通る     |
| `git log --output=<file>`・`git diff --output=<file>`                                | 通る           | 拒む     |
| `git grep -Oecho`                                                                    | 通る           | 拒む     |
| `git difftool -y -x echo HEAD~1`                                                     | 通る           | 拒む     |

今の設定では `--output` の 2 つのファイルが実際にできた。案の設定ではできなかった。opencode・copilot・antigravity の案は試していない。

### 2.2. 案の写し: PJR-CVE5

次は「配布する雛形と保護された設定の変更の案」の写しである。

配布する雛形と project の手元の設定に、同じ名前を足す。未反映でも、runner の比較で止まる。

- `cli:templates/claude/settings.edit.json` と `.specdojo/claude/settings.edit.json`: `deny` の `Edit(./lefthook.yml)` と `Edit(./.lefthook.yml)` の 2 行を、次の 30 行に替える。

```json
"Edit(./lefthook.yml)",
"Edit(./lefthook.yaml)",
"Edit(./lefthook.json)",
"Edit(./lefthook.jsonc)",
"Edit(./lefthook.toml)",
"Edit(./lefthook-local.yml)",
"Edit(./lefthook-local.yaml)",
"Edit(./lefthook-local.json)",
"Edit(./lefthook-local.jsonc)",
"Edit(./lefthook-local.toml)",
"Edit(./.lefthook.yml)",
"Edit(./.lefthook.yaml)",
"Edit(./.lefthook.json)",
"Edit(./.lefthook.jsonc)",
"Edit(./.lefthook.toml)",
"Edit(./.lefthook-local.yml)",
"Edit(./.lefthook-local.yaml)",
"Edit(./.lefthook-local.json)",
"Edit(./.lefthook-local.jsonc)",
"Edit(./.lefthook-local.toml)",
"Edit(./.config/lefthook.yml)",
"Edit(./.config/lefthook.yaml)",
"Edit(./.config/lefthook.json)",
"Edit(./.config/lefthook.jsonc)",
"Edit(./.config/lefthook.toml)",
"Edit(./.config/lefthook-local.yml)",
"Edit(./.config/lefthook-local.yaml)",
"Edit(./.config/lefthook-local.json)",
"Edit(./.config/lefthook-local.jsonc)",
"Edit(./.config/lefthook-local.toml)",
```

- `cli:templates/antigravity/settings.edit.json` と `.specdojo/antigravity/settings.edit.json`: `deny` の `write_file(lefthook.yml)` と `write_file(.lefthook.yml)` の 2 行を、次の 30 行に替える。

```json
"write_file(lefthook.yml)",
"write_file(lefthook.yaml)",
"write_file(lefthook.json)",
"write_file(lefthook.jsonc)",
"write_file(lefthook.toml)",
"write_file(lefthook-local.yml)",
"write_file(lefthook-local.yaml)",
"write_file(lefthook-local.json)",
"write_file(lefthook-local.jsonc)",
"write_file(lefthook-local.toml)",
"write_file(.lefthook.yml)",
"write_file(.lefthook.yaml)",
"write_file(.lefthook.json)",
"write_file(.lefthook.jsonc)",
"write_file(.lefthook.toml)",
"write_file(.lefthook-local.yml)",
"write_file(.lefthook-local.yaml)",
"write_file(.lefthook-local.json)",
"write_file(.lefthook-local.jsonc)",
"write_file(.lefthook-local.toml)",
"write_file(.config/lefthook.yml)",
"write_file(.config/lefthook.yaml)",
"write_file(.config/lefthook.json)",
"write_file(.config/lefthook.jsonc)",
"write_file(.config/lefthook.toml)",
"write_file(.config/lefthook-local.yml)",
"write_file(.config/lefthook-local.yaml)",
"write_file(.config/lefthook-local.json)",
"write_file(.config/lefthook-local.jsonc)",
"write_file(.config/lefthook-local.toml)",
```

雛形に反映するときは、次も合わせて直す。

- `cli:tests/src/shared/provider-scaffold.test.ts` の `runnerOnly` の除外を消す。
- 実行の設定ガイドの日英から、「`lefthook-local.yml` などほかの名前は、runner の事後検査で止めます」とその前の文を消し、英語版の `source_hash` を更新する。

### 2.3. 案の写し: PJR-QMYP

次は「保護された設定の変更の案」の写しである。

反映していない。今は runner の前後の比較だけで止まる。配布する雛形も、反映の判断を分けるため、PJR-CVE5 と同じく変えていない。

`cli:templates/claude/settings.edit.json` と `.specdojo/claude/settings.edit.json` の `deny` で、`"Edit(.devcontainer/**)",` の次に足す。

```json
"Edit(.husky/**)",
"Edit(.github/actions/**)",
"Edit(**/.remarkrc*)",
"Edit(**/.prettierrc*)",
"Edit(**/prettier.config.*)",
"Edit(**/.markdownlint-cli2.*)",
"Edit(**/.markdownlint.js)",
"Edit(**/.markdownlint.cjs)",
"Edit(**/.markdownlint.mjs)",
"Edit(**/.gitattributes)",
```

`cli:templates/antigravity/settings.edit.json` と `.specdojo/antigravity/settings.edit.json` の `deny` には、次を足す。実行時は runner がこの 2 つを自動で足す。

```json
"write_file(.husky/)",
"write_file(.github/actions/)",
```

雛形に反映するときは、`cli:tests/src/shared/provider-scaffold.test.ts` の `runnerOnlyDirectories` の除外を消して期待値に上の規則を足し、実行の設定ガイドの日英の「同じです」の文も直す。

### 2.4. 案の写し: PJR-H0DQ

次は「保護された設定と配布する許可の設定の変更の案」の写しである。

今回は変えていない。runner の前後の比較だけで止まる状態で、agent の側でも書き込みを拒むなら、次を足す。

- `cli:templates/claude/settings.edit.json` と、導入済みのリポジトリの `.specdojo/claude/settings.edit.json` の `permissions.deny` の、`"Edit(.github/actions/**)"` などディレクトリの行の並びに `"Edit(.github/copilot/**)"` を足す。足したら、`cli:tests/src/shared/provider-scaffold.test.ts` の `runnerOnlyDirectories` から `.github/copilot/` を消す。
- `cli:templates/antigravity/settings.edit.json` の `permissions.deny` に `"write_file(.github/copilot/)"` を足す（実行時に組み立てる設定には、もう入る）。

### 2.5. 案の写し: PJR-29PN

次は「配布する許可の設定の変更の案」の写しである。

今回は変えていない。runner の比較だけで止まる状態で、agent の側でも書き込みを拒むなら、次を足す。

`cli:templates/claude/settings.edit.json` と、導入済みのリポジトリの `.specdojo/claude/settings.edit.json` の `permissions.deny`:

```diff
       "Edit(.devcontainer/**)",
+      "Edit(.github/hooks/**)",
+      "Edit(.github/extensions/**)",
+      "Edit(.github/skills/**)",
+      "Edit(.agents/plugins/**)",
+      "Edit(.agents/agents/**)",
+      "Edit(.agents/sidecars/**)",
+      "Edit(.agent/**)",
+      "Edit(_agents/**)",
+      "Edit(_agent/**)",
+      "Edit(.gemini/**)",
       "Edit(./package.json)",
```

```diff
       "Edit(./tools/install-lefthook.mjs)",
+      "Edit(./.mcp.json)",
+      "Edit(./.github/mcp.json)",
+      "Edit(./.github/lsp.json)",
+      "Edit(./opencode.jsonc)",
+      "Edit(./.agents/hooks.json)",
+      "Edit(./.agents/mcp_config.json)",
+      "Edit(./.agents/plugins.json)",
+      "Edit(./.agents/agents.json)",
+      "Edit(./.agents/skills.json)",
+      "Edit(./.agents/rules.json)",
+      "Edit(./.agents/workflows.json)",
       "Edit(./tools/specdojo-*.mjs)",
```

足したら、`cli:tests/src/shared/provider-scaffold.test.ts` の `runnerOnly` と `runnerOnlyDirectories` から同じ名前を消す。`.github/copilot/` の案は PJR-H0DQ の対応結果にある。

`cli:templates/antigravity/settings.edit.json` は、実行時に同じ拒否が入るため、足さなくても働く。

## 3. 完了条件

- 5 件の案が、配布の雛形（claude・opencode・copilot・antigravity と、初期設定が書く実行の設定）に入っている。案どおりに入れられない行は、理由を対応結果に書いてある。
- opencode の review と、antigravity の review・report は、素の `git diff`・`git log`・`git show` を外したうえで、`specdojo git --` での読み取りができる。`specdojo guarded-push` など、ほかの書き込みは今までどおり拒む。antigravity は、拒否の書き方が許可より優先されないかを、公式の文書か手元の挙動で確かめ、確かめられなければ対応結果に書く。
- agent への案内の文が、素の `git` で差分を読むよう勧めていない。plan の雛形・ガイド・README も同じである。
- 雛形の拒否と、runner の保護の一覧の突き合わせのテストから、除外の一覧を消してある。許可の一覧と文書の突き合わせのテストも合っている。
- PJR-MFZX の「F-07 を設計書に書く場所の案」の段落を、設定のガイドに入れてある。
- 日本語版と英語版をそろえ、英語版の翻訳元のハッシュを更新してある。
- agent に許す範囲は、上の `specdojo git --` のほかに広げない。
- project の設定・文書の `status`・`CHANGELOG.md` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案と、更新する利用者がすること（`npx specdojo update --files-only` で差分を取り込む、など）を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 対応結果にまとめる                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
