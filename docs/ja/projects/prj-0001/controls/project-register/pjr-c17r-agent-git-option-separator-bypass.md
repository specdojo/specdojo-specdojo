---
specdojo:
  id: prj-0001:pjr-c17r-agent-git-option-separator-bypass
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T14:35:16Z"
  due_on: null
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

| No  | 作業                           | 担当 | 状態 | メモ |
| --- | ------------------------------ | ---- | ---- | ---- |
| 1   | 抜け道になるオプションを調べる | DEV  | open | -    |
| 2   | 判定を直し、テストを足す       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
