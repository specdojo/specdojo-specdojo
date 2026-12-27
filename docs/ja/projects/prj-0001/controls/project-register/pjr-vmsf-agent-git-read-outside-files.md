---
specdojo:
  id: prj-0001:pjr-vmsf-agent-git-read-outside-files
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T16:55:10Z"
  due_on: null
  completed_at: "2026-12-27T18:26:56Z"
  conclusion: agent の specdojo git で、作業ツリーの外のファイルを読む指定を拒むようにした。素の git の許可は PJR-MFZX で扱う
  derived_from:
    - PJR-W3MW
  commit_type: fix
  commit_scope: exec
---

# PJR-VMSF agent の specdojo git で、作業の場所の外のファイルを読む指定を拒む

## 1. 概要

diff --no-index・blame --contents・grep -f などで、作業の場所の外のファイルを読める。agent の環境では拒む。

## 2. 入力

- 由来: Fable の監査（PJR-W3MW、2026-12-28）の S-04・S-05（重さ 中）
- 根拠と再現の手順は、PJR-W3MW の対応結果にある
- PJR-C17R の続きで、`agentGitRefusal` を直す

## 3. 完了条件

- agent の環境で、`diff --no-index`・`blame --contents`・`grep --no-index`・`grep -f`・`ls-files --exclude-from`・`log -O<file>` などが、範囲の外のファイルを読むときに拒まれる。省略形とつなげた形も含める。
- リポジトリの中の読み取りは今までどおり通る。範囲の中のファイルを取る形を通すか一律に拒むかを決め、理由を書く。
- ファイルを取るほかのオプションを実物の Git で調べ、結果を対応結果に書く。
- 人とオーケストレーターの環境の動きは変えない。
- コマンドリファレンスを日英で合わせる。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。保護された設定の変更が要るときは、差分の案を対応結果と報告の `handoff` に書く。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- agent に許す範囲を広げない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                      |
| --- | -------------------------------------- | ---- | ---- | ----------------------------------------- |
| 1   | PJR-W3MW の対応結果を読み、再現を試す  | DEV  | done | Git 2.53.0 で再現し、ほかの抜け道も調べた |
| 2   | 直してテストを足す                     | DEV  | done | 値に取るファイルは、場所によらず拒む      |
| 3   | 文書を日英で合わせ、対応結果にまとめる | DEV  | done | 全件のテストと lint は親の検証で確かめる  |

## 5. 対応結果

### 5.1. 実施内容

- `cli:src/git/git.ts`: `agentGitRefusal` が、値に取ったファイルを読むオプション、`--no-index`、`/` を含む `help` の名前を拒むようにした。省略形、つなげた形、`--` の後ろも含む。`agentDiffPathRefusal` を足し、`diff` のパスが作業ツリーの外を指すときに拒む。`-C` があるときは、その先の作業ツリーで判定する。
- `cli:src/git/agent-read-scope.ts`: パスが作業ツリーの中かを、Git を起動せずに Git と同じ数え方で決める `isInAgentWorkTree` を足した。
- `cli:tests/src/git/agent-file-survey.integration.test.ts`（新規）: 外のファイルを多くの書き方で実際の Git に渡し、中身を読んだものを判定がすべて拒むことを確かめる。
- `cli:tests/src/git/git.test.ts`・`cli:tests/src/git/agent-read-scope.integration.test.ts`: 拒む形と通す形を足した。`specdojo git` を実際に起動し、agent では中身が出ないことと、人の環境では今までどおり出ることを確かめる。
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md` と英語版: 拒む指定と代わりの読み方の表を足し、英語版の `source_hash` を更新した。`status` は `draft` のまま。

### 5.2. 範囲の中のファイルを取る形の扱い

ファイルを取るオプションは、範囲の中を指していても一律に拒む。`log -O<file>` と `blame --ignore-revs-file=.git-blame-ignore-revs` も通らなくなる。

- 作業ツリーの中から外を指すシンボリックリンクを渡すと、外の中身が読めた（`blame --contents <link>` で確認）。
- 値の場所を調べるには、コマンドごとに Git の引数の解釈を写す必要があり、見落としが抜け道になる。
- 範囲の中のファイルは直接読める。多くのオプションには代わりがあり、コマンドリファレンスに書いた。

`diff` のパスは普段の読み取りで使うため、場所で判定し、範囲の中なら通す。

### 5.3. ファイルを取るオプションの調査

許している読み取りのコマンドに、Git が挙げる長いオプションと、すべての英字の短いオプションを付けた。中身の違う 2 つの外のファイルを渡し、出力が変わるかを約 1 万 7 千通りで比べた。続けて、`grep`・`help`・シンボリックリンクなどを個別に試した。

| コマンド                                                             | 外の中身を読んだ指定                                                  |
| -------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `diff`                                                               | `--no-index`、`-O`、`--no-index` の無い `diff <外のパス> <パス>`      |
| `log`・`show`・`diff-files`・`diff-index`・`diff-tree`・`range-diff` | `-O`（`range-diff` は、ファイルを開くことだけを確認）                 |
| `blame`・`annotate`                                                  | `--contents`・`--ignore-revs-file`・`-S`                              |
| `grep`                                                               | `-f`                                                                  |
| `ls-files`                                                           | `-X`・`--exclude-from`・`--exclude-per-directory`                     |
| `rev-parse`                                                          | `--resolve-git-dir`（`gitdir:` で始まるファイルの中身がエラーに出る） |
| `help`・`--help`                                                     | `git/../../<file>` の形の名前（man がファイルとして開く）             |

- 監査に無かったのは、`--no-index` の無い `diff`、`blame` の `--ignore-revs-file` と `-S`、`--exclude-per-directory`、`--resolve-git-dir`、`help` である。
- `grep --no-index` は、この版の Git では外のパスを自分で拒み、シンボリックリンクもたどらなかった。版で変わりうるため拒む。未追跡のファイルは `grep --untracked` で探せる。
- `shortlog`・`rev-list` の `-O` は受け付けられるが、ファイルは開かれなかった。同じ理由で拒む。
- `check-ignore --no-index` は別の意味のオプションで、外を読まないため、今までどおり通す。
- 省略形は、`blame --con`・`blame --ignore-revs`・`ls-files --exclude-f`・`ls-files --exclude-p`・`grep --no-ind` から効いた。つなげた形は、`-pO`・`-wS`・`-oX`・`-nf`・`-5f` などが効いた。

### 5.4. 検証

- `tests/src/git/` の関係する 4 ファイルのテストと、変更したファイルの Prettier が通った。
- 調査に使った `tmp/vmsf/` が、task の `cli` の worktree に残っている。agent の環境では削除に承認が要るため消せなかった。`tmp/` は commit の対象外である。

### 5.5. 残課題

- `grep -e -foo` のように、値やパスが拒むオプションと同じ形のときも拒む。パターンは `[-]foo`、パスは `./-foo` と書けば読める。
- 素の `git` には、この判定は効かない。PJR-W3MW の S-02 の範囲で、この項目では変えていない。
- `-C` を付けない呼び出しでは、コマンドを打った場所のリポジトリが宣言したものかを調べない。今までどおりの動きで、この項目では変えていない。
- 保護された設定の変更は要らない。

### 5.6. CHANGELOG に書く事項

- 区分: 修正
- 文案: executor・reporter の環境の `specdojo git` で、作業ツリーの外のファイルを読める指定を拒むようにしました。対象は、`diff --no-index` と外を指すパスの `diff`、差分の `-O<file>`、`blame` の `--contents`・`--ignore-revs-file`・`-S`、`grep` の `-f`・`--no-index`、`ls-files` の `-X`・`--exclude-from`・`--exclude-per-directory`、`rev-parse --resolve-git-dir`、`/` を含む `help` の名前です。オプションは、作業ツリーの中のファイルを指していても拒みます。代わりの読み方はコマンドリファレンスにあります。人とオーケストレーターの環境の動きは変わりません（PJR-VMSF）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-w3mw-agent-guard-audit-fable]]: この問題を見つけた監査
- [[prj-0001:pjr-c17r-agent-git-option-separator-bypass]]: 出力と外部のコマンドの禁止を直した項目
- [[specdojo:command-reference-orchestrator]]: `specdojo git` の説明
