---
specdojo:
  id: prj-0001:xer-pjr-a4zy-20261227t181023z-9cac2e89
  type: exec-result
  task_id: PJR-A4ZY
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-A4ZY/20261227T181023Z-9cac2e89/plan.md
  started_at: "2026-12-27T18:11:05.757Z"
  completed_at: "2026-12-27T18:31:17.539Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- Git の状態の比較に、include 先の値・.git/info/attributes と exclude・起動前からある branch の upstream・index の assume-unchanged と skip-worktree の印を加え、gh-resolved と hook の置き場の `*.old` では止めないようにした。テストと日英のガイド、個票の対応結果を更新した。executor の sandbox では node を起動できず、足したテストと再現は流していない（親の検証で確かめる）。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-agent-settings.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:src/exec/agent-git-state.ts`: 変更
- `cli:src/exec/messages/en.ts`: 変更
- `cli:src/exec/messages/ja.ts`: 変更
- `cli:tests/src/exec/agent-git-state.integration.test.ts`: 変更

## 3. 申し送り

- executor の sandbox では `node`（tsx）と `git -C` の起動が許可されず、足したテストと再現を流せていない。型検査・lint・`cli:test-integration` は親の検証の結果を正とする。個票の作業内容 1（再現を試す）は、この理由で `open` のまま残した。
- index の扱いの決定: assume-unchanged・skip-worktree の印の付け外しは止める（新しいフィールド `index`）。stage の内容は比べない。理由は、印は編集を `git status` から隠し、stage は runner が commit の前に自分で stage し直すため結果を変えず、読み取りのコマンドも index のファイルを書き換えるため。
- 承知のうえの動き: run の間に人が、起動前からある branch へ `git push -u`・`git branch --set-upstream-to`・`--unset-upstream` を流すと `local-config` で止まる。`.git/info/attributes`・`.git/info/exclude` の編集は `info` で、in-place の作業ツリーでの印の付け外しは `index` で止まる。原因を確かめて `--resume` で再開する。ガイドの「agentの変更でなくても止まる操作」に足した。
- 英語のガイド 2 件（`cli:docs/en/specdojo/guides/exec-config-guide.md`・`exec-operation-guide.md`）は本文を合わせたが、`translated_from.source_hash` は変えていない。直す前に翻訳が新しかったかを確かめられなかったため。統合の後に `specdojo docs stale-translations` で確かめ、ハッシュを更新する。
- 作業用の `cli:tmp/a4zy-check.ts` を消せなかった（`rm` が許可されない）。`tmp/` は commit の対象外だが、worktree を残す場合は消す。
- CHANGELOG に書く事項（個票の対応結果にも記載）: Fixed「agent の前後の Git の状態の比較が、local の設定が include するファイルの値、`.git/info/attributes`・`.git/info/exclude`、index の assume-unchanged・skip-worktree の印の変化を見落としていたのを直した。申し送りのフィールドに `info` と `index` が加わる」。Changed「起動の前からある branch の upstream の追加・変更・削除で、run を `local-config` で止めるようにした」。Fixed「`gh` が既存の remote に書く `remote.&lt;name&gt;.gh-resolved` と、hook の管理ツールが退避する `&lt;name&gt;.old` で run が止まるのを直した」。
- 保護された設定の変更は要らなかった。`CHANGELOG.md`・文書の `status`・lefthook の hook の中のパスの扱い（PJR-V4KJ）は変えていない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-A4ZY` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                        | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ---------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-A4ZY` | `cli`      | `feature/next-0230` | `feature/agent-git-state-coverage` | merged    | not applicable | `58f5151c2a8e4be6885b8c8103dc0ef19efffab3` | 2026-12-27T18:32:02.009Z |
| `prj-0001:PJR-A4ZY` | `vscode`   | `develop`           | `feature/agent-git-state-coverage` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T18:32:02.009Z |

<!-- markdownlint-enable MD013 -->
