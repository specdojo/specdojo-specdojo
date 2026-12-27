---
specdojo:
  id: prj-0001:pjr-vdet-push-range-preview-command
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
  registered_at: "2026-12-27T01:05:25Z"
  due_on: "2026-12-29"
  completed_at: "2026-12-27T01:42:43Z"
  conclusion: 送信せずに範囲だけを示す specdojo push-range を足した。本文と設定の雛形の案は、承認の後に反映する
---

# PJR-VDET 送信の範囲の確認だけなら、許可を聞かれないようにする

## 1. 概要

送信の範囲と件数を示すだけの操作で、許可を聞かれないようにする。送信そのものは、今までどおり必ず聞く。

## 2. 入力

- 利用者の意見（2026-12-27）: guarded-push の --dry-run までは許可を求めなくてもよいのではないか
- 確認（2026-12-27）: 設定の ask の決まり Bash(specdojo guarded-push `*)` が --dry-run にも当たる。Claude Code の決まりは deny・ask・allow の順に見るため、--dry-run だけを allow に足しても聞かれる

## 3. 完了条件

- 送信せずに範囲（ブランチ・remote・commit の範囲・件数・先端）だけを示す、読み取り専用のコマンドがある。`guarded-push` の下ではない名前にし、`guarded-push` を必ず聞く（ask）決まりに当たらないようにする。名前の候補を比べ、選んだ理由を書く。
- 新しいコマンドの表示と、送れない範囲・ずれのエラーは、`guarded-push --dry-run` と同じ処理から作る。どの引数を付けても送信できないことをテストで固定する。`guarded-push --dry-run` は今までどおり使える。
- agent の環境での扱いを決め、理由を書く。executor・reporter に送信の道を開かない。
- オーケストレーターの本文・ガイド・コマンドリファレンス（日英）の手順のうち、「先に `--dry-run` を流す」を新しいコマンドに合わせる案がある。本文の正本・agent の定義・配布する設定の雛形は保護された設定なので、直さずに差分の案を対応結果に書き、報告の `handoff` にも書く。
- 配布する設定の雛形（claude・antigravity など）に、新しいコマンドだけを許可（allow）に足す案を書く。`guarded-push` を必ず聞く決まりと、直接の `git push` を拒む決まりは変えない。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                      |
| --- | ------------------------------------ | ---- | ---- | ------------------------------------------------------------------------- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | done | `guarded-push` の実装と、各 provider の設定の決まりを確かめた             |
| 2   | 直してテストを足す                   | DEV  | done | `push-range` とテスト、日英の文書を足した                                 |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 変えた範囲のテストは通過。全件のテスト・型検査・lint は親の検証で確かめる |

## 5. 対応結果

### 5.1. 実施内容

- 読み取り専用のコマンド `specdojo push-range` を足した。引数は `guarded-push` と同じ `--project`・`--repo`・`--branch`・`--from`・`--remote`・`--expect` で、送信に進むオプションは無い。
- `src/git/guarded-push.ts` の検査と表示を 1 つの関数にまとめ、`push-range`・`guarded-push --dry-run`・`guarded-push` の 3 つが同じ関数を通る形にした。`git push` を起動するのは `runGuardedPush` だけである。`guarded-push --dry-run` の動きと表示は変えていない。
- テストで次を固定した。
  - 受け付けるオプションの一覧。送信を求める引数（`--push`・`--no-dry-run`・`--force` など）は、Git を起動する前に拒む。
  - 新規・既存のブランチ、プロダクトリポジトリ、公開用のブランチ、範囲外・先端のずれ・fast-forward でない場合のどれでも、結果が `guarded-push --dry-run` と一致し、`git push` を起動せず、リモートの ref が変わらない。
- 文書（日英）: コマンドリファレンス 2 件・オーケストレーター運用ガイド・ブランチワークフローガイド・Git ブランチ運用標準を新しいコマンドに合わせ、英語版の翻訳元のハッシュを更新した。日本語だけの製品文書 3 件（`ifx-cmd-git-cli`・`opr-docs-site-publishing`・`sf-index`）も合わせた。

### 5.2. 名前の候補と選んだ理由

| 候補                      | 判断   | 理由                                                                                |
| ------------------------- | ------ | ----------------------------------------------------------------------------------- |
| `push-range`              | 採用   | `guarded-push` の決まりに当たらず、示すもの（送る範囲）が名前で分かる               |
| `push-preview`            | 不採用 | 公開用のブランチ（`preview_branch`）への送信と紛らわしい                            |
| `orchestrator push-range` | 不採用 | 人も使う操作で、対になる `guarded-push` が最上位にある                              |
| `git push-range`          | 不採用 | `specdojo git` は Git の引数を渡すコマンドで、`git push` を拒む決まりとも紛らわしい |
| `guarded-push range`      | 不採用 | `guarded-push` を必ず聞く決まりに当たる                                             |

### 5.3. 迷った点と判断

- agent の環境: executor・reporter では拒む。範囲の確認は送信の承認のためのもので agent の作業に要らず、リモートとの通信に利用者の Git の認証を使うため。agent に通すコマンドの一覧へ足さず、共通の処理の入口でも拒む。この executor の環境で実際に拒まれることも確かめた。
- `--expect` を受け付ける: 承認の後に先端がずれていないかを、送信せずに確かめられるため。
- 最後の行 `Dry run: nothing pushed` とエラーの文の `guarded-push` は、同じ処理から作るためそのまま残した。
- 完了条件の「変えた範囲のテストを流す」に従い、対象を絞ったテストは executor でも流した。型検査は親の検証に任せた。
- `sysd-orchestrator-agent-settings` などの設定の説明は、下の案を反映するまで今の記述が正しいため変えていない。

### 5.4. オーケストレーターの本文の差分の案（未反映）

正本は `cli` の `.github/agents/specdojo-orchestrator.md`。反映の後に `npm run orchestrator:sync` で各環境の写しを作り直す。

```diff
-先に同じ引数で `--dry-run` を流して送るブランチ・remote・commit の範囲と件数を示し、その送信ごとに承認を得てから通常実行する。
+先に同じ引数で `npx specdojo push-range` を流して送るブランチ・remote・commit の範囲と件数を示し、その送信ごとに承認を得てから、表示された `Tip` の SHA を `--expect` に付けて `guarded-push` を実行する。
-  - `guarded-push --dry-run` は単独のコマンドで流し、記帳やほかの操作と同じコマンドに混ぜない。配布する設定の雛形が `guarded-push` を必ず聞く（ask）ため、混ぜると別の操作の確認に見えて止まる。
-  - 承認を得た後の送信の直前に、範囲が変わっていないことを読み取りだけ（`git rev-list` など）で確かめてから送る。
+  - 範囲の表示には `guarded-push --dry-run` ではなく `push-range` を使う。配布する設定の雛形は `guarded-push` を `--dry-run` でも必ず聞く（ask）。`guarded-push` は単独のコマンドで流し、ほかの操作と混ぜない。
+  - 承認を得た後の送信の直前に、`push-range --expect <Tip の SHA>` で範囲が変わっていないことを確かめてから送る。
```

プロダクトリポジトリの項は次のとおり。

```diff
-`--dry-run` で範囲を示し、送信ごとに承認を得ることは「自分の push」の項と同じとする。
+`push-range --repo <name>` で範囲を示し、送信ごとに承認を得ることは「自分の push」の項と同じとする。
```

`AGENTS.md`・`CLAUDE.md`・`.github/copilot-instructions.md` と skill `prj-0001-release` の「先に `--dry-run` で」も、`push-range` に替えられる。`--dry-run` も使えるため、替えなくても誤りにはならない。

### 5.5. 配布する設定の雛形の差分の案（未反映）

どの案も、`guarded-push` を必ず聞く決まりと、直接の `git push` を拒む決まりは変えない。

`templates/claude/settings.orchestrator.json` の `permissions.allow` に足す。

```json
["Bash(specdojo push-range:*)", "Bash(npx specdojo push-range:*)"]
```

`templates/antigravity/settings.orchestrator.json` の `permissions.allow` に足す。

```json
["command(specdojo push-range)", "command(npx specdojo push-range)"]
```

`templates/codex/rules/specdojo.rules` の末尾に足す。

```python
prefix_rule(
    pattern = [["specdojo", "./node_modules/.bin/specdojo"], "push-range"],
    decision = "allow",
    justification = "push-range only shows the range that guarded-push would send.",
    match = ["specdojo push-range --project prj-0001"],
    not_match = ["specdojo guarded-push --project prj-0001"],
)

prefix_rule(
    pattern = ["npx", "specdojo", "push-range"],
    decision = "allow",
    justification = "push-range only shows the range that guarded-push would send.",
    match = ["npx specdojo push-range --project prj-0001"],
    not_match = ["npx specdojo guarded-push --project prj-0001"],
)
```

`templates/opencode/agents/specdojo-orchestrator.md` の `permission.bash` の末尾に足す。最後に合った規則が使われるため、`"specdojo *": ask` より後に置く。

```yaml
"specdojo push-range*": allow
"npx specdojo push-range*": allow
"./node_modules/.bin/specdojo push-range*": allow
```

- copilot のオーケストレーターには、コマンドごとの許可を書く雛形が無いため案は無い。統括（coordinator）は送信を扱わないため足さない。
- executor・reporter 用の設定には足さない。`settings.edit.json` は `specdojo` 全体を許可しているが、CLI が拒む。
- このリポジトリの `.claude/settings.json` は `npx specdojo` 全体を許可しているため、変えなくても `push-range` は聞かれない見込み。`.specdojo/` などの写しは、雛形の反映の後に更新する。
- 案の設定での動きは、設定を変えられないため実機では確かめていない。

### 5.6. CHANGELOG に書く事項

- 追加: `specdojo push-range` を足しました。`guarded-push` が送るブランチ・remote・commit の範囲・件数・先端を、送信せずに表示します。`guarded-push --dry-run` と同じ結果で、`guarded-push` を必ず聞く権限の設定のまま、範囲の表示だけを許可できます（PJR-VDET）。
- 移行の注意（雛形の案を反映した場合）: 範囲の表示で許可を聞かれないようにするには、`npx specdojo update --files-only` で差分を確かめ、オーケストレーター用の設定と指示を更新してください（PJR-VDET）。

### 5.7. 残課題

- 本文と雛形の案は、利用者の承認を得てから反映する。`push-range` を含む版と同じリリースに入れる。先に本文だけを反映すると、古い CLI で不明なコマンドになる。
- 運用メモ（`pm-orchestrator-playbook`）の `guarded-push --dry-run` は、導入済みの 0.21.0 に `push-range` が無いため変えていない。版を上げるときに直す。

## 6. 関連ドキュメント

- [[specdojo:command-reference-orchestrator|CLIコマンドリファレンス（オーケストレーター）]]
- [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]]
- [[specdojo:branch-workflow-guide|ブランチワークフローガイド]]
- [[specdojo:git-branching-standard|Git ブランチ運用標準]]
