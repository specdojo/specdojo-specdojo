---
specdojo:
  id: prj-0001:pjr-maj5-v0221-audit-fable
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
  registered_at: "2026-12-27T15:44:03Z"
  due_on: null
  completed_at: "2026-12-27T18:05:29Z"
  conclusion: 0.22.1 の変更に、公開を止めるべき新しい不具合は見つからなかった。公開の前に決めることが 3 件（変更履歴、skill の反映、Dev Container の差分の注意）と、低い指摘が 9 件ある
  commit_type: docs
---

# PJR-MAJ5 0.22.1 の変更の全体を、公開の前に Fable で監査する

## 1. 概要

0.22.1 に入る直しを通して読み、新しい不具合・食い違い・パッチの決まりに合わない変更を探す。直しは含まない。

## 2. 入力

- 由来: 2026-12-28、indie が「Fable を使った方がいいものも流したい」と依頼した
- 対象: cli の `v0.22.0` から `hotfix/0.22.1` の先端までの変更のすべて。含む項目は PJR-B2PE・C17R・HRN6・T7VV・78KN・RVE6・C1GB・0VMB・WGPZ・BWSK
- 0.22.1 はパッチとして公開する。利用者の移行の作業が要る変更と、機能の追加は入れない決まりである（cli の Git ブランチ運用標準）
- 各項目の完了条件は、オーケストレーターが 1 件ずつ実物で確かめる。この監査では、1 件ずつの確かめでは見つからないものを探す

## 3. 完了条件

- 直しが新しく作った不具合、直しどうしの食い違い、直した所と同じ原因が残っているほかの箇所を探してある。
- パッチの決まりに合わない変更（移行の作業・既定の動きの変更・機能の追加）が無いかを、変更ごとに判定してある。
- Windows・WSL・macOS・Dev Container、日本語と英語、空白や日本語を含むパス、単一のリポジトリと複数のリポジトリで、動きが変わりうる所を見てある。
- 足したテストが、直す前のコードで落ちるはずの内容になっているかを見てある。
- 0.22.1 を公開してよいか、公開の前に直すべきものは何かを、結論として最初に書いてある。
- 調べるだけにする。コード・設定・文書は変えない。直しは、起票の案（題・説明・完了条件）として対応結果に書く。
- 見つけたことごとに、重さ（高・中・低）、根拠（ファイルと行）、再現の手順、確かめたか推測かを分けて書く。問題が無かった観点も、見た範囲と一緒に書く。
- 前からある制限で、設計書に承知のうえと書いてあるものは、新しい問題と分けて書く。
- 許可されずに流せなかった確かめは、試したいコマンドと期待する結果を書く。オーケストレーターが後で流す。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                       | 担当 | 状態 | メモ                                                                            |
| --- | -------------------------- | ---- | ---- | ------------------------------------------------------------------------------- |
| 1   | 対象のコードと設計書を読む | DEV  | done | 公開版 0.22.0 の package と今のソースを比べて読んだ。`git` の履歴は読めていない |
| 2   | 観点ごとに調べ、再現を試す | DEV  | done | コードを読んで判定した。実行での再現は許可されず、手順を対応結果に書いた        |
| 3   | 対応結果にまとめる         | DEV  | done | コード・設定・文書は変えていない                                                |

## 5. 対応結果

### 5.1. 結論

公開を止めるべき新しい不具合（データを壊す、守りを弱める、既定の動きを黙って変える）は、読んだ範囲では見つからなかった。ただし、公開の前に片付けるか決めるものが 3 件ある。

| No  | 公開の前にすること                                                                                                            | 重さ |
| --- | ----------------------------------------------------------------------------------------------------------------------------- | ---- |
| A   | `CHANGELOG.md` に 0.22.1 の節を書く。今は `[Unreleased]` が空で、10 項目の文案は個票にしかない                                | 中   |
| B   | PJR-BWSK の skill の直しを反映するか、反映しないと決めて文案から外す。今は配る skill が古い案内のままで、ガイドと食い違う     | 中   |
| C   | PJR-T7VV の `initializeCommand` をパッチに入れてよいかを決める。既存の Dev Container の利用者の全員に、差分の注意が新しく出る | 中   |

ほかに、重さが低の指摘が 9 件ある（「見つけたこと」の 4〜12）。どれも公開を止めるものではなく、起票の案を「起票の案」に書いた。

この結論には次の限りがある。

- 実行して確かめたものはほとんど無い。agent の環境で `git -C`・`node <script>`・ファイルの写しが許可されず、判定はコードと文書を読んだ結果である。確かめたか推測かは、指摘ごとに書いた。
- `v0.22.0..hotfix/0.22.1` の commit と差分そのものは読めていない。代わりに、project の `node_modules/specdojo`（0.22.0）と、`cli` の作業ツリーを比べた。比べ方と、見えていない範囲は「調べ方と見た範囲」に書いた。
- PJR-T7VV と PJR-BWSK は、この監査の時点で `review` のままである。

### 5.2. 調べ方と見た範囲

- _ASSUMPTION_: `node_modules/specdojo` は公開した 0.22.0 そのもので、`cli` の作業ツリーは `hotfix/0.22.1` の先端である。`.git` の中は読めず、確かめていない。オーケストレーターが `git -C <cli> log --oneline v0.22.0..HEAD` で確かめる。
- ソース: `npx tsc -p <cli>/tsconfig.build.json --outDir tmp/audit/dist-new` で今のソースを build し、`git diff --no-index` で公開版の `dist` と比べた。差分は 19 ファイル（550 行の追加、61 行の削除）で、全文を読んだ。変わった関数は、呼び出し元を含めて `cli:src` の TypeScript でも読んだ。
- 配る文書と雛形: `docs/ja/specdojo`・`docs/en/specdojo`・`templates`・`lib`・`CHANGELOG.md` を、同じ方法で公開版と比べた。日本語と英語のガイド 7 件とリファレンス 2 件が変わり、`templates` と `lib` に差分は無い。
- 差分で見えていないもの: `tests/`・`tools/`・`CONTRIBUTING.md`・`docs/ja/product/`（重要フローなど）・`docs/en/translated-from.yaml`。公開版の package に入らないためである。テストと `tools/release/publish.mjs` は、今のファイルを読んで判定した。重要フロー（PJR-C1GB が変えた確定済みの文書）と、英語版の翻訳元のハッシュは見ていない。
- 個票: 10 項目のうち、PJR-B2PE・C17R・78KN・C1GB・T7VV・BWSK・RVE6・HRN6 の個票を読んだ。PJR-0VMB と PJR-WGPZ は、個票を読まず、ガイドの差分だけを見た。

### 5.3. 見つけたこと

| No  | 重さ | 項目     | 指摘                                                                                 | 確かめたか             |
| --- | ---- | -------- | ------------------------------------------------------------------------------------ | ---------------------- |
| 1   | 中   | 全体     | `CHANGELOG.md` に 0.22.1 の記載が無い                                                | 確認                   |
| 2   | 中   | PJR-BWSK | 配る skill が古い案内のままで、直したクイックスタートと食い違う                      | 確認                   |
| 3   | 中   | PJR-T7VV | 既存の Dev Container の利用者の全員に、差分の注意が新しく出る                        | コードで確認、実行は未 |
| 4   | 低   | PJR-B2PE | agent への案内の `git` の例が、空白や `\` を含むパスを引用しない                     | 確認                   |
| 5   | 低   | PJR-78KN | 案内が、環境変数を使う読み方と、環境変数を避ける書き方の両方を勧める                 | 確認                   |
| 6   | 低   | PJR-78KN | worktree を使わない実行で、本体の checkout の絶対パスを `--prefix` に書くと照合漏れ  | コードで確認、実行は未 |
| 7   | 低   | PJR-HRN6 | copilot を選ばない構成では、provider の順番による誤った差分が残る                    | コードで確認、実行は未 |
| 8   | 低   | PJR-T7VV | `doctor` の `worktree base` の行が、worktree を使わない利用者にも出うる              | 推測                   |
| 9   | 低   | PJR-T7VV | Windows で置き場に書けないと判定されると、root の案内と `sudo chown` を出す          | 推測                   |
| 10  | 低   | PJR-B2PE | `SPECDOJO_EXECUTION_PATH` の無い agent の環境では、対象 project が設定の既定に落ちる | 推測                   |
| 11  | 低   | PJR-RVE6 | 新しいマージの経路を初めて実際に使うのが、0.22.1 の公開そのものになる                | 確認                   |
| 12  | 低   | PJR-0VMB | 「Dev Container CLI は 0.87.0 から lock を既定で作る」の版の根拠を確かめられない     | 未確認                 |

#### 5.3.1. 指摘 1〜3（公開の前に決めるもの）

指摘 1: `CHANGELOG.md` に 0.22.1 の記載が無い。

- 根拠: `cli:CHANGELOG.md` の 5〜7 行。`## [Unreleased]` の直後が `## [0.22.0] - 2026-12-27` で、間に何も無い。公開版との差分は、0.22.0 の日付の 1 行だけである。
- 影響: 各項目は「`CHANGELOG.md` は変えず、文案を個票に書く」条件で進んだため、文案は各項目の個票に分かれたままである。まとめる作業が公開の手順に残る。区分の書き方もそろっていない（PJR-B2PE は「変更」、PJR-HRN6 は「Fixed」、ほかは「修正」）。
- 再現: `cli:CHANGELOG.md` の先頭を読む。

指摘 2: 配る skill が古い案内のままである。

- 根拠: `cli:templates/agent-skills/specdojo-onboarding/SKILL.md` の 20 行に「名前は `.specdojo/specdojo.config.json` の `name` で変えられること」が残る。`templates` は公開版と差分が無い。一方、`cli:docs/ja/specdojo/guides/quick-start-guide.md` の 134 行と 151 行は、人の名簿の `title` で変えると直っている。
- 影響: 0.22.1 を入れた利用者のオーケストレーターは、今までどおり誤った案内をする。クイックスタートの対話例は、配る skill が言わない文を載せることになる。PJR-BWSK の最初の完了条件（skill の案内が実際の保存先と一致する）は満たしていない。
- 補足: `cli` の commit の題名は `fix(skill): クイックスタートの…` だが、skill は変わっていない。PJR-BWSK の CHANGELOG の文案は、skill を直した前提で書いてある。
- 再現: `grep -n "name. で変えられる" <cli>/templates/agent-skills/specdojo-onboarding/SKILL.md` が 1 行を返す。

指摘 3: 既存の Dev Container の利用者に、差分の注意が新しく出る。

- 根拠: `cli:src/devcontainer/scaffold.ts` の 432〜434 行が、`worktree_base` を volume に置ける構成のすべてで `initializeCommand` を足す。`cli:src/update/generated-drift.ts` は、今の `devcontainer.json` から条件を推し量って描画し、中身が違えば候補にする。0.22.0 で作った `devcontainer.json` にはこのキーが無い。
- 影響: 0.22.1 に上げると、Dev Container を使う利用者の `update --files-only`・`doctor`・`orchestrator brief` に、`.devcontainer/devcontainer.json` の差分が出る。「残す」と記録していた利用者には、見直しの注意が出る見込み（固定の名前での描画も変わるため。推測）。取り込みは任意で、取り込まなくても今までどおり動く。
- 判断が要る点: PJR-T7VV の個票は、CHANGELOG に「移行の注意」の項目を書く案を出している。パッチの決まりは「利用者の移行の作業が要らない物」である。任意の取り込みを移行の作業とみなすかを決める。
- 再現（オーケストレーターが流す）: 0.22.0 で `npx specdojo init --devcontainer` を流して commit したリポジトリに、0.22.1 を入れて `npx specdojo update --files-only` を流す。`initializeCommand` の 1 行の差分が出るはずである。

#### 5.3.2. 指摘 4〜7（同じ原因の残りと食い違い）

指摘 4: `git` の例がパスを引用しない。

- 根拠: `cli:src/exec/task-repos.ts` の `productRepoPromptSection`（840 行付近）。`npm run build --prefix` の例は、空白や `\` を含むパスを二重引用符で囲む。同じ関数が続けて出す `npx specdojo git -- -C <path> log --oneline -5` の例は、`resolve(products[0].path)` をそのまま埋める。`cli:tests/src/exec/task-repos.test.ts` の 294 行は npm の例だけを空白つきで確かめ、247 行の `git` の例は空白の無いパスだけである。
- 影響: Windows の `C:\Users\<名前>\…` や、空白を含む置き場では、例のとおりに打つとシェルがパスを分割するか `\` を消す。agent は失敗の文を見て直せるため、低とした。
- 再現: `productRepoPromptSection([{ name: "app1", path: "/my work/task/app1" }])` の出力を見る。

指摘 5: 案内の中で、環境変数の扱いが食い違う。

- 根拠: 同じ案内の前半（前からある文）は、プロダクトの場所を環境変数 `SPECDOJO_REPO_<NAME>` でも示し、「環境変数でも編集できる」と伝える。PJR-78KN が足した後半は、環境変数を含むコマンドは拒まれることがあると伝える。
- 確認: この監査の run で、`cd "$SPECDOJO_REPO_CLI" && …` が「実行の前に確かめられない変数がある」として拒まれた。
- 影響: 読み手の agent が、どちらに従うか迷う。環境変数は検証の報告（照合）のための名前で、コマンドには実際のパスを書く、と 1 文で分ければ済む。

指摘 6: worktree を使わない実行での照合漏れ。

- 根拠: `cli:src/exec/reporter-validation-applicability.ts` の 559〜566 行と 585〜597 行。`--prefix` の値は、リポジトリ名・設定の `path`・task worktree の絶対パス・`../<repo>` としか比べない。本体の checkout の絶対パス（設定の `path` を解決した先）は、どれにも一致しない。
- 影響: `--worktree` を付けない実行で、agent が絶対パスで `npm run build --prefix /…/my-cli` と報告すると、プロジェクトのコマンドと読まれ、PJR-78KN が直した誤り（「script が無い」）がそのまま起きる。`--worktree` を付けない実行には案内の文が出ないため、起きやすさは低い。
- PJR-78KN の個票に書いてある残り（裸の `npm run build`、`--prefix "$SPECDOJO_REPO_<NAME>"`）と同じ原因で、1 件の起票にまとめられる。

指摘 7: provider の順番による誤った差分が、copilot なしの構成に残る。

- 根拠: `cli:src/update/generated-drift.ts` の `withCopilot`。copilot の拡張が 2 つともあるときだけ、mount の並びから provider の順番を復元する。無いときは `claude`・`codex`・`opencode`・`antigravity` の固定の順のまま描画する。`cli:src/devcontainer/scaffold.ts` の 590 行からの繰り返しは、渡された順に mount と手順を足す。
- 影響: `codex,claude` の順で作った利用者には、0.22.0 と同じく並びの違いが差分として出る見込み。同じ `codex,claude` に copilot を足した構成では出ない。PJR-HRN6 の個票は「未確認の残り」として書いているが、直しは今回の並べ直しを常に通すだけで済む。
- 再現（オーケストレーターが流す）: `npx specdojo devcontainer scaffold --provider codex --provider claude` の直後に `npx specdojo update --files-only` を流す。`devcontainer.json` と `post-create.sh` の差分が出れば再現である。
- `cli:tests/src/update/generated-drift.test.ts` の 315〜322 行は、copilot を含む順番と単独の provider だけを確かめ、copilot なしで順番を入れ替えた場合が無い。

#### 5.3.3. 指摘 8〜12（低）

- 指摘 8: `cli:src/doctor/doctor.ts` の 394〜404 行は、設定のすべての project の `worktree_base` を調べる。置き場が無く、親に書けない環境（SpecDojo が作っていない Dev Container の `/workspaces` の直下など）では、worktree を使わない利用者にも警告の行が増える。終了コードは変わらない。前は出なかった行なので、CHANGELOG に書く。
- 指摘 9: `cli:src/shared/worktree-base-access.ts` は、持ち主を `process.getuid?.()` と比べる。Windows ではこの値が無く、`statSync` の `uid` は 0 のため、「root が持ち主」の文と `sudo chown` を出す。ただし Windows では、ディレクトリが書き込み不可と判定されること自体がほぼ無い（Node の `access` はディレクトリの読み取り専用の属性を見ない）。そのため誤って止める心配は小さい。
- 指摘 10: `cli:src/git/agent-read-scope.ts` の 100〜130 行。`SPECDOJO_EXECUTION_PATH` が無いか、設定の実行の置き場と文字列が一致しないと、対象 project を `--project`・`SPECDOJO_PROJECT`・`current_project` の順で選ぶ。1 つのリポジトリに複数の project があると、別の project の `repos` を読める範囲にしうる。exec・trial・in-place の起動は変数を渡していることを確かめた（`cli:src/exec/run/agent.ts` の 1075 行など）。grade や post-review の agent は確かめていない。
- 指摘 11: `cli:tools/release/publish.mjs` の 1176〜1200 行。`gh pr merge --match-head-commit` の実際の動きは、テストでは差し替えた `gh` で確かめている。0.22.1 の公開の前に、`--dry-run` で指定の表示を確かめるとよい。論理の誤りは見つからなかった。
- 指摘 12: `cli:docs/ja/specdojo/guides/environment-setup-guide.md` の「devcontainer-lock.json は commit する」。Dev Container CLI が `build` と `up` で lock を既定で作ることは、公開の README で確かめた。「0.87.0 から」という版は、変更履歴を読めず確かめられなかった。<https://github.com/devcontainers/cli/blob/main/CHANGELOG.md> で確かめる。

### 5.4. パッチの決まりの判定

決まりは、[[specdojo:git-branching-standard]] の「マイナーとパッチのリリースのブランチ」の「公開した版の不具合の修正だけ。利用者の移行の作業が要らない物」である。

| 項目     | 判定   | 移行の作業                 | 既定の動きの変更                                                                 | 機能の追加                                    |
| -------- | ------ | -------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------- |
| PJR-B2PE | 合う   | なし                       | agent の `-C` を、宣言したリポジトリの読み取りに限って通す                       | 0.22.0 で読めなくなった経路を戻す直しと読んだ |
| PJR-C17R | 合う   | なし                       | agent の環境で、`--` の後ろの `--output` などを拒む。人の動きは同じ              | なし                                          |
| PJR-HRN6 | 合う   | なし                       | copilot の誤った差分と「未知の provider」の注意が消える                          | なし                                          |
| PJR-T7VV | 要判断 | 任意の取り込み（指摘 3）   | 書けない置き場で、項目を着手にする前に止まる。`doctor` に行が増える              | `initializeCommand` と `doctor` の行          |
| PJR-78KN | 合う   | なし                       | agent への案内が増える。照合が読む `--prefix` の形が増える                       | なし                                          |
| PJR-RVE6 | 合う   | なし（配る物は変わらない） | リリースの道具が、確かめた commit だけをマージする。検査の結果が空のときは止まる | なし                                          |
| PJR-C1GB | 合う   | なし                       | 失敗のときに元へ戻す。`Updated:` の行は、すべての書き込みの後に出る              | なし                                          |
| PJR-0VMB | 合う   | なし                       | なし（ガイドだけ）                                                               | なし                                          |
| PJR-WGPZ | 合う   | なし                       | なし（ガイドと日付だけ）                                                         | なし                                          |
| PJR-BWSK | 要判断 | skill を直すなら取り込み   | なし。今はガイドだけが変わっている（指摘 2）                                     | なし                                          |

- PJR-B2PE は、個票の CHANGELOG の区分が「変更」である。パッチでは、0.22.0 が入れた一律の拒否で読めなくなった経路を戻す「修正」と書く方が、決まりと合う。
- PJR-C17R は、今まで通っていた書き方（`diff HEAD -- --output=x` のように、パスがオプションと同じ形のもの）を拒む。守りの穴をふさぐ直しで、書き方の案内（`./` を付ける）も拒む文に入っているため、合うと判定した。
- PJR-T7VV の「着手の前に止まる」は、前は `EACCES` で止まり項目が `waiting` になっていた場面を、分かる文で早く止める変更である。新しく止まる場面を増やしてはいない（指摘 8 の `doctor` の行は警告だけ）。

### 5.5. 環境ごとに見た所

| 観点                   | 見た所と結果                                                                                                                                                                                              |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Windows                | `initializeCommand` は `cmd.exe` でも通る書き方を選んでいるが、テストは `/bin/sh` だけである（PJR-T7VV の個票も未確認と書いている）。CI の `ci.yml` は `ubuntu-latest` だけで流れる。指摘 4・9 も Windows |
| WSL                    | PJR-T7VV の元の場面。実機の確かめは個票の手順のとおり未実施で、原因（Docker が root で作る）も見込みのままである                                                                                          |
| macOS                  | `agent-read-scope` は、比べる両方を実体のパスに直しているため、`/tmp` と `/private/tmp` の違いでは食い違わないと読んだ。Docker Desktop で root の置き場ができるかは未確認                                 |
| Dev Container          | コンテナの中では置き場が volume で、`post-create.sh` が持ち主をそろえるため、新しい確認で止まらないと読んだ。ホストで作った worktree は、コンテナの中から `-C` で読めない（Git 自体も読めない）           |
| 日本語と英語           | 足した文は `shared/messages` の `ja` と `en` の両方にある。拒む文と、戻せないときの文は英語だけで、前からの方針どおり。英語のガイドは同じ 9 ファイルが変わっている。翻訳元のハッシュは見ていない          |
| 空白や日本語を含むパス | 指摘 4。`initializeCommand` は、リポジトリ名に空白や日本語があると volume ごと足さない（前からの条件）ため、引用の問題は起きない。直すコマンドの案内は単一引用符で囲む                                    |
| 単一と複数のリポジトリ | `-C` の範囲は、project と `repos` の共通の Git ディレクトリで比べるため、どちらでも同じ判定になる。プロダクトの worktree を作るときの文の言語は、プロダクト側の設定で決まる（先に project 側で止まる）    |

### 5.6. 足したテストの判定

実際に古いコードで流してはいない。テストの中身と、各個票の記録から判定した。

| 項目     | 判定                 | 見た内容                                                                                                                                                      |
| -------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PJR-B2PE | 落ちるはず           | 実際の Git と worktree を作り、`-C` で読める・拒むを確かめる。直す前は `-C` を一律に拒む                                                                      |
| PJR-C17R | 落ちるはず           | 入力の 3 つの形と、多くの書き方を実際の Git に渡して、効いたものを判定が拒むことを確かめる                                                                    |
| PJR-HRN6 | 落ちるはず           | copilot だけ・併用・非選択で差分が出ないことを確かめる。copilot なしで順番を替えた場合は無い（指摘 7）                                                        |
| PJR-T7VV | 一部だけ             | 持ち主を差し替えた判定、`/bin/sh` での `initializeCommand`、着手の前に止まること。実際の root の置き場と `cmd.exe` は無い                                     |
| PJR-78KN | 落ちるはず           | 案内した 3 つの `--prefix` の形が、プロダクトの検証として読まれることを確かめる。`git` の例の空白は無い（指摘 4）                                             |
| PJR-RVE6 | 落ちるはず           | 食い違いで止まる場合と、先頭が進んで止まり再開でマージする場合。`gh` は差し替え                                                                               |
| PJR-C1GB | 落ちるはず（記録で） | 個票に「戻す処理を外すと 13 件のうち 12 件が落ちた」とある。`chmod` の 4 件は Windows と root で飛ばし、関数を差し替えたテストで補う。`--commit` の文面は無い |

### 5.7. 問題が無かった観点

- 直しどうしの食い違い: PJR-B2PE と PJR-C17R は同じ `agentGitRefusal` を直している。`-C` の有無で判定が分かれていた箇所は、今は 1 つの判定になっている。PJR-B2PE の個票の残課題（`-C` の無い抜け道）は、PJR-C17R で解消している。
- 人とオーケストレーターの環境: `inspectGitArguments` と、ロックを取る経路は変わっていない。新しい判定は `SPECDOJO_AGENT_ROLE` のある環境だけで動く。
- `-C` の範囲: 実体のパスで比べ、Git を起動せずに決める。`-C` の重ね書き、`-C<path>` の形、`external_projects`、`.git` だけを向け直した置き場を拒む。`--exec-path` などの未知のグローバルオプションは、前からの判定で拒む。
- 新しく拒む長いオプション: `--ou…` と `--op…` で始まる読み取りのオプションを、通す一覧のコマンドで探した。`--ours`・`--others`・`--oneline`・`--omit-empty`・`--output-indicator-*` は拒まない。配る文書と雛形に、新しく拒む書き方の例は無かった。
- 再採番の戻し: 元からあったファイルを先に戻し、戻せないときは新しいファイルを消さない。派生ビューの失敗でも戻す。`--dry-run` と成功のときの表示の中身は同じである。
- 着手の前の確認: `--dry-run` と `--resume` では流れない。書ける置き場と、置き場が無く親に書ける場合は通る。
- リリースの道具: 確かめた commit と PR の先頭が違えば止まり、マージ済みなら飛ばす。再開のときも 2 つの確認を流し直す。
- 文書と実装: `Folded-Exec-Commits:` と `Integrated-Exec-Commit:` は実装にある。雛形が公開するポートは 5173 だけである。`doctor` の表に `worktree base` の行がある。

### 5.8. 前からある制限（新しい問題ではない）

- Git の設定に書かれた外部のコマンド（外部 diff・textconv・pager・hook）は止めない。[[specdojo:command-reference-orchestrator]] の「git」に、入口に対する制限であり隔離ではないと書いてある。PJR-C17R の個票にも残課題としてある。
- `git help <command>` は、viewer を起動する。0.22.0 から通す一覧にあり、今回は変わっていない。設計書に承知のうえとは書いていないため、扱いを決めるなら別の項目にする。
- プロセスの強制終了や電源断では、再採番は戻らない。登録簿運用ガイドに `git status` で確かめると書いてある。
- `node_modules` の volume も同じ形で重ねるため、ホストで `npm install` をする前にコンテナを作ると、同じ root の置き場ができる見込み。PJR-T7VV の個票に範囲の外と書いてある。
- `--worktree` を付けない実行には、プロダクトの場所の案内が出ない。PJR-B2PE の個票にある。
- リポジトリのフォルダ名を変えた clone では、`devcontainer.json` の置き場の名前が作ったときのままになる。mount の書き方と同じで、0.22.0 からである。

### 5.9. 許可されずに流せなかった確かめ

| No  | 試したかったコマンド                                                                                     | 期待する結果                                                                                |
| --- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 1   | `git -C <cli> log --oneline v0.22.0..HEAD` と `git -C <cli> diff --stat v0.22.0..HEAD`                   | 10 項目の commit だけが並び、ほかの変更が無い。変わったファイルが「調べ方と見た範囲」と合う |
| 2   | `npx specdojo git -- -C <cli> log --oneline -5`（executor の環境、0.22.1 を入れた project）              | 通る。この run の 0.22.0 では、`-C` を一律に拒んだ（PJR-B2PE の元の動きを確認した）         |
| 3   | `node tmp/audit/repro.mjs <cli> node_modules/specdojo`（task の worktree に残した再現のスクリプト）      | 指摘 4・6・7・9 の再現と、`agentGitRefusal` が 20 の書き方を期待どおりに通す・拒むこと      |
| 4   | 指摘 7 の手順（`devcontainer scaffold --provider codex --provider claude` の後に `update --files-only`） | 差分が出れば再現                                                                            |
| 5   | 指摘 3 の手順（0.22.0 で作った Dev Container に 0.22.1 を入れて `update --files-only`）                  | `initializeCommand` の差分が 1 件出る。「残す」の記録があれば、見直しの注意が出る           |
| 6   | 足したテストを、`v0.22.0` の `src` に対して流す                                                          | 「足したテストの判定」で「落ちるはず」とした項目が落ちる                                    |

`tmp/audit/`（build した `dist-new` と `repro.mjs`）は、削除が許可されず task の worktree に残っている。`tmp/` は commit の対象外である。

### 5.10. 起票の案

| No  | 題                                                                      | 説明                                                                                                                  | 完了条件                                                                                                                                              |
| --- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 0.22.1 の CHANGELOG をまとめる                                          | 各個票の文案を `CHANGELOG.md` の 0.22.1 の節に書く（指摘 1）                                                          | 区分の名前がそろっている。PJR-B2PE は修正として書く。`doctor` の行（指摘 8）と `Updated:` の行の出る時期を書く。PJR-T7VV と PJR-BWSK は決めた形で書く |
| 2   | onboarding の skill の名前の案内を反映する                              | PJR-BWSK の差分案を、保護された正本に反映し、写しを作り直す（指摘 2）。新しい起票でなく、PJR-BWSK の残りとして扱える  | 配る `SKILL.md` が、名前は人の名簿の `title` で変えると案内する。反映しないなら、CHANGELOG の文案から skill を外す                                    |
| 3   | `initializeCommand` をパッチに入れるかを決める                          | 既存の利用者に差分の注意が出る（指摘 3）。入れる・0.23.0 へ送る・注意を出さない形にする、から選ぶ                     | 決めた結果が個票にある。入れるなら、CHANGELOG に取り込みは任意と書く。実機（WSL・`cmd.exe`）の確かめの結果がある                                      |
| 4   | agent への案内の `git` の例を、パスの引用にそろえる                     | `npm` の例と同じ引用を `git` の例にも使い、環境変数の扱いを 1 文で分ける（指摘 4・5）                                 | 空白と `\` を含むパスで、2 つの例が同じ引用になる。そのテストがある                                                                                   |
| 5   | 検証の照合が、対象を示さないプロダクトのコマンドを project のものと読む | PJR-78KN の残り 2 件と、本体の checkout の絶対パス（指摘 6）をまとめる                                                | 解決した絶対パスと `--prefix "$SPECDOJO_REPO_<NAME>"` を読む。裸のコマンドの判定の方針が決まっている                                                  |
| 6   | Dev Container の差分の判定で、provider の順番を常に復元する             | copilot なしの構成に残る誤った差分を直す（指摘 7）                                                                    | `codex,claude` などの順で作った直後に、差分が出ない。そのテストがある                                                                                 |
| 7   | 置き場の案内を、uid の無い環境で出し分ける                              | Windows で root の文と `sudo chown` を出さない（指摘 9）。急がない                                                    | uid が取れないとき、持ち主に触れない文になる                                                                                                          |
| 8   | agent の `-C` の対象 project を、変数が無いときは拒む側に倒すかを決める | 複数の project があるリポジトリで、別の project の範囲に落ちうる（指摘 10）。先に、変数を渡さない起動があるかを調べる | 変数を渡さない起動の有無が分かっている。あれば、拒むか渡すかを決めてある                                                                              |

### 5.11. 残課題

- 重要フロー（`cli:docs/ja/product/040-system-design/sysd-critical-flows.md`）、`CONTRIBUTING.md`、英語版の翻訳元のハッシュ、PJR-0VMB と PJR-WGPZ の個票は見ていない。親の検証（`lint:fm`・`test:docs`）が通れば、ハッシュのずれは無い。
- 「流せなかった確かめ」の 1 は、この監査の前提そのものである。先に流し、10 項目の外の変更が見つかったら、その分を追って見る。

## 6. 関連ドキュメント

- [[specdojo:git-branching-standard]]: パッチの決まり
- [[specdojo:command-reference-orchestrator]]: `specdojo git` の範囲と、入口に対する制限の説明
- [[prj-0001:pjr-b2pe-agent-product-worktree-git-read]]、[[prj-0001:pjr-c17r-agent-git-option-separator-bypass]]: agent の `git` の読み取り
- [[prj-0001:pjr-t7vv-devcontainer-host-worktree-dir-owner]]、[[prj-0001:pjr-hrn6-devcontainer-drift-copilot-provider]]: Dev Container
- [[prj-0001:pjr-78kn-executor-product-npm-build-denied]]: プロダクトの script の案内と照合
- [[prj-0001:pjr-c1gb-renumber-partial-write]]、[[prj-0001:pjr-rve6-release-merge-head-match]]: 再採番の戻しとリリースの道具
- [[prj-0001:pjr-bwsk-onboarding-project-name-location]]: skill の差分案
