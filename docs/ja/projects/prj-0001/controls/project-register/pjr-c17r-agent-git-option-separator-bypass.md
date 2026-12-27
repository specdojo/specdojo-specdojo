---
specdojo:
  id: prj-0001:pjr-c17r-agent-git-option-separator-bypass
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
  registered_at: "2026-12-27T14:35:16Z"
  due_on: null
  completed_at: "2026-12-27T15:20:04Z"
  conclusion: agent の環境の specdojo git が、-- の後ろも含めて、ファイルへの出力と外部のコマンドの起動を拒むようにした
  derived_from:
    - PJR-B2PE
  commit_type: fix
  commit_scope: git
---

# PJR-C17R agent の git の読み取りで、出力と外部のコマンドの禁止をすり抜けられないようにする

## 1. 概要

agent の環境の specdojo git は、-- をオプションの値にした書き方を見落とす。ファイルへの書き出しと、任意のコマンドの起動ができてしまう。

## 2. 入力

- 由来: PJR-B2PE の実装で見つかった残課題。オーケストレーターが 2026-12-27 に、公開版 0.22.0 とパッチのブランチの両方で再現した。indie が、起票して 0.22.1 に加えることを承認した
- 原因: `cli:src/git/git.ts` の `agentGitRefusal` は、最初の `--` より後ろを調べない。`-e --` や `-S --` のように `--` がオプションの値になると、その後ろのオプションが Git に効く
- 再現した書き方（agent の環境、`specdojo git --` の後ろ）:
  - `grep -e -- --open-files-in-pager=<script> README.md`: 指定したスクリプトが起動した
  - `diff --no-index -S -- --output=<file> README.md CLAUDE.md`: 指定したファイルが作られた
  - `range-diff HEAD~2..HEAD~1 HEAD~1..HEAD -S -- --output=<file>`: 指定したファイルが作られた
- 再現しなかった書き方: `log`・`show`・`diff`・`diff-tree`・`diff-index`・`diff-files` の `-S --`。Git が `--` を区切りとみなし、値が無いとして拒んだ
- PJR-B2PE の直しは、`-C` を付けたときだけこの判定を厳しくした。`-C` の無い呼び出しには残っている
- この守りは誤操作を防ぐためのもので、sandbox ではない

## 3. 完了条件

- 入力に挙げた 3 つの書き方を、agent の環境の `specdojo git` が、`-C` の有無によらず拒む。
- `-S`・`-G`・`-e`・`-f` など、値を取るほかのオプションでも同じ抜け道が無いかを調べ、結果を対応結果に書く。
- 省略形や、つなげた短いオプションでも、ファイルへの出力と外部のコマンドの起動を拒む。
- `git log -- <path>`・`git grep <pattern> -- <path>` のような普通の読み取りは、今までどおり通る。判断に迷う形は、拒む側に倒してよい。
- 実際の Git を起動するテストで、ファイルが作られないことと、スクリプトが起動しないことを確かめてある。
- agent の環境でないときの動きは変えない。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 保護された設定と文書の `status` は変えない。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ                                           |
| --- | ------------------------------ | ---- | ---- | ---------------------------------------------- |
| 1   | 抜け道になるオプションを調べる | DEV  | done | Git 2.53.0 に 2,938 通りの書き方を渡して調べた |
| 2   | 判定を直し、テストを足す       | DEV  | done | `--` の後ろも含めて、すべての引数を調べる      |
| 3   | 検証し、対応結果にまとめる     | DEV  | done | 全件のテストと lint は親の検証で確かめる       |

## 5. 対応結果

### 5.1. 実施内容

- `cli:src/git/git.ts`: `agentGitRefusal` が、`-C` の有無によらず `--` の後ろも含めてすべての引数を調べるようにした。長いオプションの省略形と、つなげた短いオプションも拒む。拒む文に、`-` で始まるパスとパターンの書き方を足した。
- `cli:tests/src/git/git.test.ts`: 拒む形と、今までどおり通す読み取りを足した。
- `cli:tests/src/git/agent-read-scope.integration.test.ts`: 入力の 3 つの形と、下の調査で見つけた 2 つの形を `specdojo git` に渡し、ファイルができずスクリプトも起動しないことを、`-C` の有無の両方で確かめる。同じ形が人の環境では今までどおり効くことも確かめる。
- `cli:tests/src/git/agent-output-survey.integration.test.ts`（新規）: 多くの書き方を実際の Git に渡し、効いたものを判定がすべて拒むことを確かめる。
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md` と英語版: 拒む形の説明を足し、英語版の `source_hash` を更新した。どちらも `status` は `draft` のまま。

### 5.2. 抜け道の調査

`--` を値にできるオプションのうち、後ろの `--output` か `--open-files-in-pager` が実際に効いたものは次のとおり。直した後の判定は、効いた書き方をすべて拒んだ。

| コマンド            | `--` を値にすると効いたオプション                                                               |
| ------------------- | ----------------------------------------------------------------------------------------------- |
| `grep`              | `-e`・`-f`                                                                                      |
| `diff --no-index`   | `-S`・`-G`・`-O`・`-I`・`--src-prefix`・`--word-diff-regex`・`--anchored`・`--skip-to` など     |
| `range-diff`        | 上と同じ                                                                                        |
| `shortlog`          | `-S`・`-G`・`-O`・`-I`・`--author`・`--grep`・`--since`・`--encoding` など                      |
| `blame`・`annotate` | `-S`・`-G`・`-O`・`-I`・`-L`・`--author`・`--grep`・`--since`・`--ignore-revs-file`（後者）など |
| `log`・`show`       | `-L`。`-S`・`-G` は、入力のとおり効かない                                                       |

`--` を値にしない抜け道も 2 つあった。

- `blame -- <file> --output=<file>`: Git が後ろの引数を `--` の前へ移すため、ファイルが作られた。`-C` を付けたときの前の判定でも見落としていた。
- `grep -5O<script>`・`grep -in5O<script>`: 数字とつなげた `-O` を見落とし、スクリプトが起動した。

`--output` の省略形（`--outpu` など）は、試した Git ではどのコマンドも受け付けなかったが、版で変わりうるため拒む。

### 5.3. 選んだ理由

- `--` が区切りかどうかを見分ける案は採らなかった。コマンドごとに違い、`blame` のように区切りの後ろが効くものもあるため。
- その代わり、`diff HEAD -- --output=x` のように、パスやパターンがこれらのオプションと同じ形のときも拒む。パスは `./--output=x` と書けば読める。
- `grep -eTODO` は、`-e` の後ろが値なので通すようにした。今までは `O` を含むだけで誤って拒んでいた。

### 5.4. 検証

- `tests/src/git/` の関係する 4 ファイル（164 件）、型検査、Prettier が通った。
- 調査に使った `tmp/c17r/probe.mjs` が task の worktree に残っている。agent の環境では削除に承認が要るため消せなかった。`tmp/` は commit の対象外で、中身は動かしていない。

### 5.5. 残課題

- Git の設定に書かれた外部のコマンド（外部 diff・textconv・pager など）の起動は、今までどおり止めない。コマンドリファレンスに書いてある範囲の外の扱いで、この項目では変えていない。
- 保護された設定の変更は要らない。

### 5.6. CHANGELOG に書く事項

- 区分: 修正
- 文案: executor・reporter の環境の `specdojo git` で、`--` をオプションの値にした書き方（`grep -e -- --open-files-in-pager=<command>`、`diff --no-index -S -- --output=<file>` など）、`blame -- <file> --output=<file>`、数字とつなげた `grep -5O<command>` が、ファイルへの出力と外部のコマンドの起動の禁止をすり抜けていたのを直しました。これらの指定は `--` の後ろでも拒みます。`-` で始まるパスは `./` を付けて書いてください。人とオーケストレーターの環境の動きは変わりません（PJR-C17R）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-b2pe-agent-product-worktree-git-read]]: この抜け道を見つけた項目
- [[prj-0001:pjr-0etk-agent-cli-role-guard]]: agent の環境の判定を入れた項目
- [[specdojo:command-reference-orchestrator]]: `specdojo git` の説明
