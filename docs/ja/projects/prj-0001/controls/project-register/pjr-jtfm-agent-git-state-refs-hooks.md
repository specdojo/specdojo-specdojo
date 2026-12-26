---
specdojo:
  id: prj-0001:pjr-jtfm-agent-git-state-refs-hooks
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
  registered_at: "2026-12-26T08:29:26Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-26T09:29:00Z"
  conclusion: agent の起動前後の Git の比較に、ほかの branch と tag の移動・stash・hook・global の設定を加えた
  derived_from:
    - PJR-E5GJ
  commit_type: fix
  commit_scope: exec
---

# PJR-JTFM agent の起動前後の Git の比較に、ほかの branch・tag・stash・hook を加える

## 1. 概要

今の比較は HEAD と local の設定だけのため、agent がほかの参照や hook を変えても統合の前に止まらない

## 2. 入力

- 権限の監査（PJR-E5GJ）の指摘。indie が 2026-12-26 の会話で、残りの作業を自律的に進めることを認めた の F-02（重さ high、読んで推測したもの）
- PJR-0ETK で、agent の中の specdojo git は読み取りだけになった。ここでは、それでも変えられたときに見つける層を足す

## 3. 完了条件

- agent の起動の前後で、HEAD と local の設定に加えて、branch・tag・stash・hook の置き場の内容・global の設定の変化を比べる。比べないものがあれば、理由を対応結果に書く。
- agent が統合先の branch や tag を動かした場合、hook のファイルを変えた場合に、統合の前に止まり、何が変わったかが分かる。
- 並行するほかの run・runner・登録簿の同期・人の操作が普通に変えるもので止まらない。区別の仕方と、区別できずに残る範囲を対応結果に書く。
- global の設定は値を記録・表示しない。読むのは変化の有無だけにする。
- 止まる場合と、並行の作業で止まらない場合の両方のテストがある。確かめは一時のリポジトリだけで行う。
- agent の設定の仕様と、利用者向けのガイドの説明が実装に合っている。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                                 |
| --- | -------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | runner が branch を動かす箇所（`update-ref`・fetch・stash）を調べ、reflog の記録で見分ける方針にした |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | `cli` の実装・テスト・ガイド 3 件（日英）・設計書 3 件を直した                                       |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 変えたテストファイル（30 件）・整形・eslint を流した。全件のテスト・型検査・lint は親の検証          |

## 5. 対応結果

### 5.1. 実施内容

`cli` の `src/exec/agent-git-state.ts` の前後比較に、branch・tag・stash・hook の置き場・global の設定を加えた。変化があると、これまでと同じ `agent-git-state-write:` で親検証・reporter・commit・統合の前に止まり、フィールド名（`branches`・`tags`・`stash`・`hooks`・`global-config`）と対象が result の申し送りに残る。呼び出し側（worktree・in-place・`exec trial`・`exec worktree agent`）は変えていない。

| フィールド      | 止める変化                                                                           | 申し送りに出るもの                         |
| --------------- | ------------------------------------------------------------------------------------ | ------------------------------------------ |
| `branches`      | 起動前からある branch の移動のうち、reflog の記録が普通の作業の形でないもの          | 参照名、前後の commit、reflog のメッセージ |
| `tags`          | 起動前からある tag の移動と削除                                                      | 参照名、前後の commit                      |
| `stash`         | agent の worktree の branch から積まれた stash                                       | 積まれた entry                             |
| `hooks`         | hook の置き場の直下のファイルの追加・削除と、内容・実行権限の変化                    | ファイル名だけ                             |
| `global-config` | `git config --global --includes --list` の出力の変化。保持するのは出力のハッシュだけ | 変化した事実だけ（キーも値も出さない）     |

### 5.2. 並行の作業との区別の仕方

- branch: 動いた branch の reflog から、起動後に書かれた記録を読む。記録がすべて次の形なら止めない。branch を checkout した worktree の中の Git コマンド（commit・merge・pull・rebase・cherry-pick・revert・am・reset）、branch の作成、runner が `exec:`・`specdojo:` で始まるメッセージを付ける `update-ref`（プロダクトの統合、exec branch の畳み込みと復元、grade branch のまとめ）。`git branch -f`・ローカルへの push・`git fetch <src>:<branch>`・メッセージのない `git update-ref` は止める。branch の作成と削除は、run が `exec/` の branch を絶えず作って消すため止めない。
- tag: 作成はリリースや fetch で普通に起きるため止めない。既存の tag の移動と削除だけを止める。
- stash: 全 worktree で共有し、人や runner が積み下ろしする。積まれた entry の reflog（`WIP on <branch>:`・`On <branch>:`）が agent の worktree の branch を指すものだけを止める。
- hook: 時刻でなく内容と実行権限を比べるため、同じ内容の入れ直し（`lefthook install`）では止まらない。実行されない `*.sample` は比べない。
- global の設定: 値を読まない条件のため、キーでの除外はできない。変化があれば止める。runner 自身は global の設定を書かないことを `src` で確かめた。

### 5.3. 区別できずに残る範囲と、比べないもの

- 検知できない変更: agent がほかの worktree の中で行った commit や reset（reflog が人の操作と同じ形になる）、reflog のメッセージを装った移動、branch・tag の作成、branch の削除、ほかの branch から積まれた stash の取り出しと削除、reflog を残さない repository（bare など）での branch の移動、detached HEAD の worktree から積んだ stash。
- agent の変更でなくても止まる操作: run の間に人が行う `git branch -f` や `git fetch origin <branch>:<branch>`、既存の tag の付け替えと削除、内容の違う hook の入れ直し（依存の更新で hook 管理ツールの版が変わる場合など）、global の設定の変更。in-place の実行では、同じ作業ツリーで人が積んだ stash も止まる。原因を確かめて `--resume` で再開する。
- 比べないものと理由: remote 追跡の参照（fetch で常に変わる）、`refs/replace`・notes・system の設定・worktree ごとの設定（完了条件の対象外で、普通の作業との区別の基準を決めていない）。統合先の branch の削除は比べないが、統合の段が参照を解決できずに失敗する。

### 5.4. 迷った点と選んだ理由

- 統合先の branch の前進は、並行の run の統合や人の commit と状態だけでは区別できない。checkout 中の branch への `git branch -f`・fetch・push は Git 自身が拒むため、agent が自分の worktree から動かす手段は `update-ref` が中心になる。runner の `update-ref` には印が付いているので、reflog のメッセージで分ける方式にした。agent の環境に専用の committer を入れて reflog で誰が動かしたかを見分ける案は、全起動経路の環境を変え、tag には reflog が無いため採らなかった。
- 人の `git fetch origin <branch>:<branch>` を許すと、agent の `git fetch . HEAD:<統合先>` も通る。統合先を守る側を優先して止める。
- tag の作成を止めると、run の間のリリースや fetch で全 run が止まる。止めないことにした。
- 完了条件の「変えた範囲のテスト」は、`npx vitest run --config vitest.integration.config.ts tests/src/exec/agent-git-state.integration.test.ts` で変えたファイルだけを流した（30 件成功）。確かめは一時のリポジトリと、`GIT_CONFIG_GLOBAL` で差し替えた一時の global の設定だけで行った。型検査と全件のテスト・lint は親の検証に任せた。

### 5.5. 成果物

- `cli:src/exec/agent-git-state.ts`: 比較と申し送りの記述を追加。
- `cli:src/exec/messages/ja.ts`、`cli:src/exec/messages/en.ts`: `protection.hooks`・`protection.globalConfig` を追加。
- `cli:tests/src/exec/agent-git-state.integration.test.ts`: 止まる場合 7 件（統合先の移動、`branch -f`、tag の移動・削除、stash、hook、global の設定）と、並行の作業で止まらない場合 1 件を追加。
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`、`cli:docs/ja/specdojo/guides/exec-operation-guide.md`、`cli:docs/ja/specdojo/references/specdojo-config-reference.md` と、それぞれの英語版（翻訳元のハッシュを更新）。
- `cli:docs/ja/product/040-system-design/sysd-agent-settings.md`、`cli:docs/ja/product/040-system-design/sysd-cross-cutting-policy.md`、`cli:docs/ja/product/040-system-design/sysd-antigravity-agent-settings.md`（英語版なし）。

### 5.6. CHANGELOG に書く事項

- 区分: Fixed（security）
- 文案: agent の起動前後の Git 状態の比較に、ほかの branch と tag の移動、agent の worktree から積まれた stash、hook のファイル、global の設定の変化を加えました。変化があると `agent-git-state-write:` で統合の前に止まります。並行の run・runner・人の普通の操作（worktree の中の commit、branch と tag の作成、同じ内容の hook の入れ直しなど）では止まりません。global の設定は値を記録・表示しません。
- 利用者への注意: run の間に `git branch -f`・`git fetch origin <branch>:<branch>`・既存の tag の付け替え・global の設定の変更を行うと、走行中の run が止まります。

### 5.7. 保護された設定の変更と残課題

- 保護された設定の変更: なし。
- 残課題: Antigravity の設計書にある「実機確認の申し送り」（command の経路で書ける Git metadata の範囲）は、この比較の追加後の範囲で確かめ直していない。実機の起動が要るため、人または対話型オーケストレーターが確かめる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-e5gj-audit-agent-permission-guards]]: 指摘 F-02 の出どころ。
- [[prj-0001:pjr-0etk-agent-cli-role-guard]]: agent の中の `specdojo git` を読み取りだけにした予防の層。
- [[prj-0001:pjr-a99j-agent-git-isolation-breach]]: HEAD と local の設定の比較を入れた経緯。
- [[specdojo:exec-config-guide]]: 止める基準と残る範囲の正本（「親 runner が実行する設定と Git 状態の変更ガード」）。
- [[specdojo:exec-operation-guide]]: 止まった後の確かめ方と戻し方（「Git状態変更を検知した場合の復旧」）。
- [[sysd-cross-cutting-policy]]: Git 状態の変更を検知する横断ルール。
