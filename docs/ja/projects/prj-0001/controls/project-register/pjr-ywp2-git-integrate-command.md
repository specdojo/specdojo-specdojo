---
specdojo:
  id: prj-0001:pjr-ywp2-git-integrate-command
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T00:35:35Z"
  due_on: null
  completed_at: "2026-12-28T06:17:10Z"
  conclusion: 手元の作業ブランチを、決まった題名の merge commit で統合ブランチへ取り込む specdojo git integrate を足した。衝突や hook の失敗のときは、始める前の状態に戻す。
  commit_type: feat
  commit_scope: git
---

# PJR-YWP2 作業ブランチを、決まった題名で手元の統合先へ取り込むコマンドを足す

## 1. 概要

題名の形・--no-ff・取り込んだ後の組み立てを、手で書かずに行えるようにする。

## 2. 入力

- 由来: 2026-12-28、indie が「オーケストレーターが script を書いて実行している部分は specdojo コマンドに取り込んだほうがいい」と述べ、案を承認した
- 入れる版: 0.23.0
- 今の回避: `specdojo git` の `merge --no-ff -F <file>` を手で打ち、題名の形を間違えると commit の検査で落ちて、取り込みの途中の状態が残る。途中の状態は、動いている run の統合を止める

## 3. 完了条件

- ブランチを渡すと、統合先へ `--no-ff` で取り込み、題名を決まった形で付ける（案: `specdojo git integrate <ブランチ>`）。本文を足せる。
- 始める前に、作業ツリーが clean か、統合先のブランチにいるか、動いている run の統合と重ならないかを確かめる。
- 衝突や hook の失敗で止まったときは、始める前の状態に戻し、原因を示す。
- 組み立て（build）の設定があるリポジトリでは、取り込んだ後に組み立て直すかを選べる。
- `main` への取り込みと、送信はしない。履歴を書き換えない。
- 機能の名前・引数は案である。今あるコマンドの作りと名前の付け方に合わせて決め、変えた場合は理由を対応結果に書く。
- コマンドリファレンス（日本語と英語）とヘルプに書いてある。英語版の翻訳元のハッシュを更新してある。
- 上の場合分けを、テストで確かめてある。使い捨てのリポジトリで実際に動かした結果を、対応結果に書いてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。
- 作業ツリーの外からブランチを進める操作（`git fetch . <元>:<先>`・`git branch -f` など）は、ほかの run の agent が動いていると、その run を `agent-git-state-write`（`cli:branches`）で止める。取り込みは統合先の作業ツリーでの merge で行い、この形の更新を使わない。ほかの run の agent が動いている間に取り込んでも、その run が止まらないことを、テストで確かめてある（2026-12-28 に、`git fetch` で進めたため PJR-1QEZ が止まった）

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                           |
| --- | -------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | 由来は「入力」の記載。hook の失敗と、外からブランチを進めたときの run の停止をテストで再現した |
| 2   | 直してテストを足す                     | DEV  | done | `cli:src/git/integrate.ts`・`cli:tests/src/git/integrate.integration.test.ts`                  |
| 3   | 対応結果にまとめる                     | DEV  | done | 「対応結果」に記載した                                                                         |

## 5. 対応結果

### 5.1. 実施内容

`specdojo git integrate <branch>` を足した。オプション・確かめる条件・終了コードは、コマンドリファレンス（オーケストレーター）の「git integrate（作業ブランチの取り込み）」に書いた。

- 名前は案のとおりにした。今の `specdojo git -- merge` と同じ許可の範囲に入り、保護された設定を変えずに使える。
- 題名は `Merge branch '<ブランチ>' into <統合先>` に固定した。ブランチワークフローガイドが定めるプロダクトの merge commit と同じ形で、commitlint の既定の除外にも当たる。
- 統合先は設定の統合ブランチだけとし、ほかのブランチを指すオプションは作らなかった。`hotfix/<版>` などへの取り込みは、今までどおり `specdojo git -- merge` で行う。
- `--repo` は `guarded-push` にそろえた。組み立ての設定（`repos[].setup.build`）があるのは `repos` だけなので、`--build` は `--repo` のときだけ使える。
- 本体の作業ツリーを使いうる run（register の worktree の run 以外）の間は、始める前に止まる。その run の `HEAD` が変わり、止めてしまうためである。
- 未追跡のファイルも clean でないとみなす。
- agent の役割の環境では、`git integrate` は許可の一覧に無いため拒否される（実装の変更は不要だった）。親の検証で落ちたのは、`agent-role-guard.test.ts` のコマンドの一覧が、下位のコマンドを持つ親を数えなかったためである。自分の action を持つ親も数えるように直し、`git integrate` の拒否と、`git -- diff`・`git -- log` が通ることのテストを足した。この追加分は executor では流しておらず、親の検証で確かめる。

変更したファイルは次のとおり。

- `cli:src/git/integrate.ts`（新規）・`cli:src/git/git.ts`・`cli:src/commands/git.ts`
- `cli:tests/src/git/integrate.integration.test.ts`（新規）・`cli:tests/src/shared/command-shape.snapshot.json`・`cli:tests/src/commands/agent-role-guard.test.ts`
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md` と英語版（翻訳元のハッシュも更新）

### 5.2. 使い捨てのリポジトリで動かした結果

一時フォルダーに、プロジェクトとプロダクト `cli` の 2 つのリポジトリを作り、テストから動かした。この項目のテスト 28 件が通った。CLI を子プロセスで起動した出力は次のとおり（パスは縮めた）。

`commit-msg` の hook が拒んだとき（終了コード 1）。`MERGE_HEAD` と変更は残らなかった。

```text
error: rejected by the hook
Not committing merge; use 'git commit' to complete the merge.
git integrate failed (git exit 1): error: rejected by the hook
restored <tmp>/cli to 2da5ececa579322a109424cada7aca6665524f2c
```

hook を外してもう一度流したとき（終了コード 0）。

```text
Integrated: Merge branch 'feature/topic' into develop
Commit: 4e702f2664d397cdf439d36852f1e2ea097d3b09
Nothing was pushed
```

ほかの run の agent の worktree で、runner と同じ Git の状態の比較を取り込みの前後に行った。取り込みが成功したときも、衝突して戻したときも、差は出なかった。`git fetch . feature/topic:develop` で進めると `branches` の差が出て、2026-12-28 の停止と同じになった。実際の agent を動かした run との並行は試していない。

### 5.3. CHANGELOG に書く事項

- 区分: 追加（0.23.0）
- 文案: 「`specdojo git integrate <branch>` を足しました。手元の作業ブランチを、決まった題名の merge commit で統合ブランチへ取り込みます。始める前に作業ツリーとブランチ、動いている run を確かめ、衝突や hook の失敗で止まったときは始める前の状態に戻します。`--repo <name>` でプロダクトリポジトリを選び、`--build` で取り込んだ後に組み立て直せます。push はしません（PJR-YWP2）。」

### 5.4. 申し送り

- オーケストレーターの定義と skill `specdojo-exec-in-session` は、`specdojo git -- merge` の手順のまま残した。保護された設定のため、`git integrate` への置き換えは人の判断で行う。
- 全件のテストと lint は、親の検証で確かめる。

## 6. 関連ドキュメント

- [[specdojo:command-reference-orchestrator|CLIコマンドリファレンス（オーケストレーター）]]
- [[specdojo:branch-workflow-guide|ブランチワークフローガイド]]
- [[specdojo:git-branching-standard|Git ブランチ運用標準]]
