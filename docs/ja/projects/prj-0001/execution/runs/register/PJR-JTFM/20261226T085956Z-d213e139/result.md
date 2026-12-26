---
specdojo:
  id: prj-0001:xer-pjr-jtfm-20261226t085956z-d213e139
  type: exec-result
  task_id: PJR-JTFM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-JTFM/20261226T085956Z-d213e139/plan.md
  started_at: "2026-12-26T09:02:52.732Z"
  completed_at: "2026-12-26T09:27:32.274Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- agent の起動前後の Git 状態の比較に branches・tags・stash・hooks・global-config を追加し、テスト・ガイド（日英）・設計書・個票を更新した。変えたテストファイルは 30 件成功。型検査と全件のテスト・lint は親の検証に任せた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-agent-settings.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-antigravity-agent-settings.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-cross-cutting-policy.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:src/exec/agent-git-state.ts`: 変更
- `cli:src/exec/messages/en.ts`: 変更
- `cli:src/exec/messages/ja.ts`: 変更
- `cli:tests/src/exec/agent-git-state.integration.test.ts`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（区分: Fixed / security）: agent の起動前後の Git 状態の比較に、ほかの branch と tag の移動、agent の worktree から積まれた stash、hook のファイル、global の設定の変化を加えました。変化があると `agent-git-state-write:` で統合の前に止まります。並行の run・runner・人の普通の操作（worktree の中の commit、branch と tag の作成、同じ内容の hook の入れ直しなど）では止まりません。global の設定は値を記録・表示しません。利用者への注意: run の間に `git branch -f`・`git fetch origin &lt;branch&gt;:&lt;branch&gt;`・既存の tag の付け替え・global の設定の変更を行うと、走行中の run が止まります。
- 保護された設定の変更: なし。
- 区別の仕方: branch は、起動後に書かれた reflog の記録が、worktree の中の Git コマンド（commit・merge・pull・rebase・cherry-pick・revert・am・reset）、branch の作成、runner が `exec:`・`specdojo:` で始まるメッセージを付ける `update-ref` のどれかなら止めない。tag は既存の移動と削除だけを止める。stash は reflog（`WIP on &lt;branch&gt;:`・`On &lt;branch&gt;:`）が agent の worktree の branch を指す追加だけを止める。hook は内容と実行権限を比べ、`*.sample` は比べない。global の設定は出力のハッシュだけを保持し、変化があれば止める。
- 区別できずに残る範囲（検知できない変更）: agent がほかの worktree の中で行った commit や reset、reflog のメッセージを装った移動、branch・tag の作成、branch の削除、ほかの branch から積まれた stash の取り出しと削除、reflog を残さない repository での branch の移動、detached HEAD の worktree から積んだ stash。remote 追跡の参照・`refs/replace`・notes・system の設定・worktree ごとの設定は比べない。
- 区別できずに残る範囲（agent の変更でなくても止まる操作）: run の間に人が行う `git branch -f`・`git fetch origin &lt;branch&gt;:&lt;branch&gt;`、既存の tag の付け替えと削除、内容の違う hook の入れ直し（依存の更新で hook 管理ツールの版が変わる場合など）、global の設定の変更。in-place の実行では同じ作業ツリーで人が積んだ stash も止まる。原因を確かめて `--resume` で再開する。
- 迷った点: 統合先の branch の前進は状態だけでは並行の統合と区別できないため、runner の `update-ref` に付いている印を使い reflog のメッセージで分けた。agent の環境に専用の committer を入れる案は、全起動経路の環境を変え、tag に reflog が無いため採らなかった。tag の作成は、リリースや fetch で全 run が止まるため止めないことにした。
- 残課題: `sysd-antigravity-agent-settings` にある実機確認の申し送り（command の経路で書ける Git metadata の範囲）は、この比較の追加後の範囲で確かめ直していない。実機の起動が要るため、人または対話型オーケストレーターが確かめる。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-JTFM` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-JTFM` | `cli`      | `feature/completion-rules` | `exec/prj-0001-PJR-JTFM` | merged    | not applicable | `f2383548ae35e8e41d3646f4bef762a88c4be2bd` | 2026-12-26T09:28:10.917Z |
| `prj-0001:PJR-JTFM` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-JTFM` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T09:28:10.917Z |

<!-- markdownlint-enable MD013 -->
