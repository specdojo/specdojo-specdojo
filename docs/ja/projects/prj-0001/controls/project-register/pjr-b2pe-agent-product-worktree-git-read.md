---
specdojo:
  id: prj-0001:pjr-b2pe-agent-product-worktree-git-read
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
  registered_at: "2026-12-26T15:26:18Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-27T16:35:41Z"
  conclusion: agent が、登録したリポジトリの作業ツリーを specdojo git -C で読めるようにした。範囲の外と書き込みは拒む
  derived_from:
    - PJR-CMAN
  commit_type: fix
  commit_scope: git
---

# PJR-B2PE agent が、登録したリポジトリの作業ツリーを -C で読めるようにする

## 1. 概要

agent の環境で -C を一律に拒むため、プロダクトの履歴や差分を読めない。プロジェクトと repos に宣言したリポジトリの全作業ツリーを、読み取りに限って通す（indie が 2026-12-27 に決定）。

## 2. 入力

- 今の動き（2026-12-27 に確認）: `cli:src/git/git.ts` の `agentGitRefusal` が、agent の環境で `-C` を一律に拒む（PJR-0ETK で入れた）。配布の claude の設定は `git log` などを作業の場所でしか通さないため、`specdojo git -- -C <path>` が拒まれると、プロダクトの履歴・差分を読む道が無い（PJR-CMAN の指摘 2）。
- 決定（indie、2026-12-27）: 元の案の「その task のプロダクトの作業ツリーだけ」は厳しすぎる。プロジェクトリポジトリと、`repos` に宣言したリポジトリの全作業ツリーを読めるようにする。
- 理由: 作業ツリーは同じリポジトリの履歴とブランチを共有するため、1 つに絞っても読める内容はほとんど減らない。絞ると、`--worktree` を付けない実行・本体の checkout との見比べ・プロダクト側からプロジェクト側を読む場面で止まる。守りの要は、読み取りに限ることに置く。
- 採らなかった案: 場所の制限をなくす。宣言していないリポジトリも読め、そのリポジトリの Git の設定から外部のコマンドが動くおそれがあるため。

## 3. 完了条件

- 通す範囲は、利用者（indie）が 2026-12-27 に決めた次のとおりとする。
  - agent の環境（executor・reporter）の `specdojo git -- -C <path>` を、読み取りのコマンドに限って通す。
  - `<path>` は、プロジェクトリポジトリと、対象 project の `repos` に宣言したリポジトリの作業ツリーとする。task 用の worktree に限らず、本体の checkout とほかの worktree も含める。`--worktree` を付けない実行でも通る。
  - 手元の設定（`specdojo.local.config.json`）で足した、またはパスを差し替えた `repos` も、宣言したものとして扱う。
- 作業の場所がプロダクトの作業ツリーのときも、`-C` でプロジェクトリポジトリの履歴と差分を読める。対象 project をどう決めるかは executor が選び、理由を対応結果に書く。
- 場所は、パスの文字列でなく、実体のパスと、そこが属する Git のリポジトリで判定する。`..` やシンボリックリンクで範囲の外を指す指定、Git のリポジトリでない場所、宣言していないリポジトリは拒む。範囲の外のリポジトリでは、判定のためにも、そのリポジトリの設定から外部のコマンドが動かないようにする。
- `external_projects` に宣言した作業ツリーは拒む。プロジェクトリポジトリと同じ Git を共有する worktree の場合も拒む。
- `-C` の重ね書きは拒む。
- 今までどおり拒むもの: 書き込みのコマンド、ファイルへの出力、pager の起動の指定、`-c`・`--git-dir`・`--work-tree`・`--namespace`・`--config-env`・`--bare`。`-C` を付けない読み取りと、agent の環境でないときの動きは変えない。
- 拒んだときの文は、`-C` で読める範囲が分かる内容にする。
- 上の通す場合と拒む場合を、実際の Git のリポジトリと worktree を作るテストで確かめてある。
- agent に渡す案内（プロダクトの作業ツリーの場所を伝える文）に、`-C` での読み方と、ほかの作業ツリーの commit していない内容を根拠にしないことを書いてある。
- `specdojo git` の説明がある文書（コマンドリファレンスなど）が、新しい範囲に合っている。確定済みの文書を変えたときは、変えた箇所と理由を対応結果に書く。日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。保護された設定の変更が要るときは、案を対応結果と報告の `handoff` に書く。
- 対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                             |
| --- | ------------------------------------ | ---- | ---- | ------------------------------------------------ |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | done | `agentGitRefusal` が `-C` を一律に拒むことを確認 |
| 2   | 直してテストを足す                   | DEV  | done | 実際の Git と worktree を作る統合テストを含む    |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 全件のテストと lint は親の検証で確かめる         |

## 5. 対応結果

### 5.1. 実施内容

- `cli:src/git/agent-read-scope.ts`（新規）: `-C` の先を読めるかを決める。実体のパスから `.git` を上へたどり、共通の Git ディレクトリが、プロジェクトリポジトリか対象 project の `repos` と同じかを比べる。Git は起動しない。
- `cli:src/git/git.ts`: 読み取りのコマンドに限って `-C` を 1 つだけ通し、確かめた実体のパスで Git を起動する。拒む文に、読める範囲（場所で拒むときはリポジトリ名とパスも）を書く。
- `cli:src/shared/specdojo-config.ts`: `.env` を読まずに、手元の設定を重ねた設定を返す `readConfigWithLocal` を足した。
- `cli:src/exec/task-repos.ts`: agent に渡す案内に、`-C` での読み方と、ほかの作業ツリーの commit していない内容を根拠にしないことを書いた。
- `cli:tests/src/git/agent-read-scope.integration.test.ts`（新規）、`cli:tests/src/git/git.test.ts`、`cli:tests/src/exec/task-repos.test.ts`: 通す場合と拒む場合、案内の文を確かめる。
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md` と英語版: 「git」の節を新しい範囲に合わせ、英語版の `source_hash` を更新した。どちらも `status` は `draft` で、確定済みの文書は変えていない。

### 5.2. 選んだ理由

- 対象 project は、runner がすべての agent に渡す `SPECDOJO_EXECUTION_PATH` から決める。作業の場所に左右されず、`--worktree` を付けない実行でも渡るため。`SPECDOJO_REPO_PROJECT` は、プロダクトの worktree が無い実行では渡らない。実行中の project と違う `--project` は、範囲を広げないよう拒む。
- `-C` を付けた読み取りは、`blame` のように人が使うとロックを取るコマンドでもロックを取らない。書き込みを先に拒んでおり、プロダクトの作業ツリーからはロックの置き場を決められないため。
- `.git` だけを宣言済みのリポジトリへ向けた場所は、Git に登録された作業ツリーでないため拒む。
- `git grep --open=<command>` のような省略形でも pager を起動できたため、`-C` の有無によらず拒むようにした。読み取りの動きは変わらない。

### 5.3. 検証

- 変えた範囲のテスト（`tests/src/git/`、`task-repos`、`local-config`）、型検査、Prettier、markdownlint が通った。
- 実際に runner が起動した agent から新しい `-C` を使う確認は、sandbox の承認が要るためしていない。CLI を子プロセスで起動する統合テストで代えた。

### 5.4. 残課題

- `-C` の無い呼び出しでは、`git diff -S -- --output=<file>` のように `--` をオプションの値にすると、出力の拒否をすり抜ける。`-C` 付きでは拒むようにしたが、`-C` の無い読み取りの動きを変えない条件のため、そちらは残した。直すかどうかの判断が要る。
- `--worktree` を付けない実行には、プロダクトの場所を伝える案内の文がもともと無い。`-C` は使えるが、読み方は案内されない。
- 保護された設定の変更は要らない。配布の `settings.edit.json` は `npx specdojo` を許している。

### 5.5. CHANGELOG に書く事項

- 区分: 変更
- 文案: executor・reporter の環境の `specdojo git -- -C <path>` が、プロジェクトリポジトリと、対象 project の `repos` に宣言したリポジトリのすべての作業ツリーを読めるようにしました。今までは `-C` を一律に拒んでいました。読み取りのコマンドに限り、`external_projects` の作業ツリーと宣言していないリポジトリは拒みます。あわせて、`git grep` の `--open-files-in-pager` を省略形で書いた場合も拒むようにしました（PJR-B2PE）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-cman-unreleased-code-review]]: この項目の元になった指摘
- [[prj-0001:pjr-0etk-agent-cli-role-guard]]: `-C` を一律に拒む動きを入れた項目
- [[specdojo:command-reference-orchestrator]]: `specdojo git` の説明
