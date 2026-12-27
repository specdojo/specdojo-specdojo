---
specdojo:
  id: prj-0001:pjr-a4zy-agent-git-state-coverage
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
  registered_at: "2026-12-27T16:55:58Z"
  due_on: null
  completed_at: "2026-12-27T18:46:50Z"
  conclusion: Git の状態の比較に、include 先の設定・.git/info・branch の送り先・index の印を足し、gh の記録と退避した hook では止めないようにした
  derived_from:
    - PJR-W3MW
  commit_type: fix
  commit_scope: exec
---

# PJR-A4ZY Git の状態の比較の、見落としと誤って止める場合を直す

## 1. 概要

include 先や .git/info の変更を見落とし、gh の設定や退避した hook では誤って止まる。両方を直す。

## 2. 入力

- 由来: Fable の監査（PJR-W3MW、2026-12-28）の S-07・P-03・P-04（重さ 中・低）
- 根拠と再現の手順は、PJR-W3MW の対応結果にある

## 3. 完了条件

- local の設定が include するファイル、`.git/info/attributes`、`.git/info/exclude`、起動の前からある branch の upstream の変更で止まる。
- `gh` が書く `remote.<name>.gh-resolved` と、hook の置き場の `<name>.old` では止まらない。ほかのキーと、hook になりうる名前のファイルは今までどおり止める。
- 並べて流した run と、人の普通の操作で止まらないことをテストで確かめてある。
- index の扱いは、止めるか残すかを決めて理由を書く。
- lefthook の hook の中のパスの扱い（PJR-V4KJ）は、この項目では変えない。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。保護された設定の変更が要るときは、差分の案を対応結果と報告の `handoff` に書く。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- agent に許す範囲を広げない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                                                                                                                                                                   |
| --- | -------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | PJR-W3MW の対応結果を読み、再現を試す  | DEV  | open | 対応結果（S-07・P-03・P-04）と実装を読み、原因の行を特定した。executor の sandbox では `node` を起動できず、再現そのものは流せていない。再現の手順は統合テストに写してあり、親の検証（`cli:test-integration`）が直す前後の差を確かめる |
| 2   | 直してテストを足す                     | DEV  | done | `cli:src/exec/agent-git-state.ts` を直し、`cli:tests/src/exec/agent-git-state.integration.test.ts` にケースを足した。executor はテストを流していない                                                                                   |
| 3   | 文書を日英で合わせ、対応結果にまとめる | DEV  | done | exec 設定ガイド・exec 運用ガイド（日英）と設計書の検証の表を合わせた                                                                                                                                                                   |

## 5. 対応結果

### 5.1. 実施内容

Git の状態の比較（`cli:src/exec/agent-git-state.ts`）を次のように変えた。

| 対象                                        | 直す前                                                                 | 直した後                                                                                                                        | フィールド      |
| ------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| local の設定が include するファイル         | `git config --local --list` で比べ、include 先の値を見ない             | `--includes` を付け、include 先の値も順序と重複を保って比べる                                                                   | `local-config`  |
| `.git/info/attributes`・`.git/info/exclude` | 比べない                                                               | 内容のハッシュを比べ、追加・削除・変更で止める。申し送りにはパスだけを出す                                                      | `info`（新設）  |
| 起動の前からある branch の upstream         | `branch.<name>.remote`・`merge`・`rebase` の追加と、節ごとの削除を通す | 起動前にあり終了後も残る branch は、節のどの変化も止める。run の間に作られた branch の設定と、branch の削除に伴う削除だけを通す | `local-config`  |
| `remote.<name>.gh-resolved`                 | remote を足したときだけ通す                                            | 既存の remote でも、追加・変更・削除を通す。同じ remote のほかのキーは止める                                                    | -               |
| hook の置き場の `<name>.old`                | `*.sample` だけを除く                                                  | `*.old` も除く。ほかの名前（`old`・`pre-commit.older` を含む）は止める                                                          | -               |
| index の assume-unchanged・skip-worktree    | 比べない                                                               | 印の付いたパスを `git ls-files -v` で比べ、付け外しで止める                                                                     | `index`（新設） |

- upstream の判定には、同じスナップショットの branch の一覧を使う。一覧を読めなかったときは「ある」と扱い、厳しい側に倒す。
- `*.old` を除く根拠は、Git が hook を名前の完全な一致で起動すること。手元の lefthook の実体の文字列には、退避（`Renamed %s to %s.old`）だけがあり、退避したファイルを起動する記述は見当たらない。
- 申し送りの文言（`protection.info`・`protection.index`）を日英で足した。

### 5.2. index の扱い

印（assume-unchanged・skip-worktree）は止め、stage の内容は残す。

- 印を止める理由: 印は、編集したファイルを Git に「変更なし」と報告させる。runner が `git status` で行う確かめから変更が隠れ、in-place の実行では隠れた変更が作業ツリーに残る。index は worktree ごとにあるため、並べて流した run の影響を受けない。
- stage を残す理由: runner は commit の前に自分で stage し直すため、agent が stage した内容は結果を変えない。`git status` などの読み取りも index のファイルを書き換えるため、ファイルごと比べると誤って止まる。

### 5.3. 並べて流した run と人の操作

`cli:tests/src/exec/agent-git-state.integration.test.ts` の「does not stop on what parallel runs, the runner and people ordinarily change」に、次を足した。ほかの worktree での stage と印の付け外し、agent worktree での `git status`・`git diff`、remote の追加と `gh-resolved`、run の間に作った追跡 branch、`pre-commit.old` の退避。runner の実装に `.git/info` と upstream を書く箇所が無いことも、`cli:src` の検索で確かめた。

人の操作のうち、起動前からある branch への `git push -u`・`--set-upstream-to`・`--unset-upstream`、`.git/info` の編集、in-place の作業ツリーでの印の付け外しは、完了条件どおり止まる。agent の変更と見分けられないため、ガイドの「agentの変更でなくても止まる操作」に足した。

### 5.4. 成果物

- `cli:src/exec/agent-git-state.ts`
- `cli:src/exec/messages/ja.ts`、`cli:src/exec/messages/en.ts`
- `cli:tests/src/exec/agent-git-state.integration.test.ts`
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`、`cli:docs/en/specdojo/guides/exec-config-guide.md`
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`、`cli:docs/en/specdojo/guides/exec-operation-guide.md`
- `cli:docs/ja/product/040-system-design/sysd-agent-settings.md`

lefthook の hook の中のパスの扱い（PJR-V4KJ）、`CHANGELOG.md`、保護された設定、文書の `status` は変えていない。保護された設定の変更は要らなかった。

### 5.5. CHANGELOG に書く事項

| 区分    | 文案                                                                                                                                                                                                                                                      |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fixed   | agent の前後の Git の状態の比較が、local の設定が include するファイルの値、`.git/info/attributes`・`.git/info/exclude`、index の assume-unchanged・skip-worktree の印の変化を見落としていたのを直した。申し送りのフィールドに `info` と `index` が加わる |
| Changed | 起動の前からある branch の upstream（`branch.<name>.remote`・`merge`・`rebase`）の追加・変更・削除で、run を `local-config` で止めるようにした。run の間に人が既存の branch へ `git push -u` を流すと止まるため、原因を確かめて `--resume` で再開する     |
| Fixed   | `gh` が既存の remote に書く `remote.<name>.gh-resolved` と、hook の管理ツールが退避する `<name>.old` で run が止まるのを直した                                                                                                                            |

### 5.6. 残課題

- executor の sandbox では `node`・`git -C` を起動できず、足したテストと再現を流せていない。型検査・lint・テストは親の検証で確かめる。
- 英語のガイド 2 件は本文を合わせたが、`translated_from.source_hash` は変えていない。直す前に翻訳が新しかったかを確かめられなかったため。統合の後に `specdojo docs stale-translations` で確かめ、ハッシュを更新する。
- 作業用の `cli:tmp/a4zy-check.ts` を消せなかった（`rm` が許可されない）。commit の対象外だが、worktree を残す場合は消す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-w3mw-agent-guard-audit-fable]]: 由来の監査（S-07・P-03・P-04 の根拠と再現の手順）
- [[prj-0001:pjr-v4kj-parallel-run-lefthook-hook-drift]]: lefthook の hook の中のパスの扱い（この項目では変えない）
- [[specdojo:exec-config-guide]]: 比べるフィールドと、止める・止めない変化の表
- [[specdojo:exec-operation-guide]]: 止まったときの確かめ方と戻し方
- [[sysd-agent-settings]]: 保護の検証の表
