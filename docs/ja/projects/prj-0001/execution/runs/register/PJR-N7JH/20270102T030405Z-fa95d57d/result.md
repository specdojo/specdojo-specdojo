---
specdojo:
  id: prj-0001:xer-pjr-n7jh-20270102t030405z-fa95d57d
  type: exec-result
  task_id: PJR-N7JH
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-N7JH/20270102T030405Z-fa95d57d/plan.md
  started_at: "2027-01-02T03:04:18.456Z"
  completed_at: "2027-01-02T03:21:25.134Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:lint-ts"
---

# Edit Result

## 1. 実施内容

- 指す先のない文書の参照を全件で数える、読み取りだけのコマンド `specdojo index broken-refs` を追加した。参照切れを文書・行・ID と総件数で示し、`--json` でも出力できる。1 件以上あれば終了コード 1 を返す。
- あわせて、テスト、コマンドリファレンス（日本語・英語）、`CHANGELOG.md`、個票を更新した。
- prj-0001 の文書とプロダクト文書で数えた参照切れは 189 件（80 文書）で、内訳は `wrong-prefix` 151 件、`not-found` 38 件。参照切れ自体は直していない。
- 親の検証では、`cli` の `npm run lint:ts` が失敗した（エラー 1 件、警告 68 件）。`cli` の `typecheck`、`test:unit`、`test:integration`、`test:docs`、`validate:schema` は通った。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: `index broken-refs` の追加に合わせて変更履歴を更新した。
- `cli:docs/en/specdojo/references/command-reference-deliverables.md`: `index broken-refs` の追加に合わせて、英語のコマンドリファレンスを更新した。
- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: `index broken-refs` の追加に合わせて、英語のオーケストレーター向けコマンドリファレンスを更新した。
- `cli:docs/ja/specdojo/references/command-reference-deliverables.md`: `index broken-refs` の追加に合わせて、日本語のコマンドリファレンスを更新した。
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: `index broken-refs` の追加に合わせて、日本語のオーケストレーター向けコマンドリファレンスを更新した。
- `cli:src/catalog/known-document-ids.ts`: 参照切れの検査から使えるように `export` を追加した。
- `cli:src/docs/doc-index.ts`: 参照切れの検査から使えるように `export` を追加した。
- `cli:src/docs/index-command.ts`: `index` に `broken-refs` サブコマンドを追加した。
- `cli:src/shared/agent-role.ts`: 読み取りだけのコマンドとして、agent の環境で通すコマンドの一覧に `index broken-refs` を加えた。
- `cli:tests/src/commands/agent-role-guard.test.ts`: agent の環境で通すコマンドの追加に合わせてテストを更新した。
- `cli:tests/src/shared/command-shape.snapshot.json`: 追加したコマンドに合わせて、コマンド構成のスナップショットを手で追記した。
- `cli:src/docs/broken-refs.ts`: 新規。`[[id]]` と Frontmatter の文書 ID を調べ、指す先のない参照を `findBrokenRefs` で数える処理を実装した。ID は `index lookup` と同じ規則で引き、同梱の文書と `external_projects` も探す。`trash/`、実行の記録、登録簿の `events/`、`generated/` は調べない。
- `cli:tests/src/docs/broken-refs.test.ts`: 新規。参照切れの検査のテストを追加した（12 件が通った）。

## 3. 申し送り

- 親の検証の `cli` の `npm run lint:ts` が終了コード 1 で失敗している（エラー 1 件、警告 68 件）。提示された抜粋ではエラーの箇所を特定できないため、`docs/ja/projects/prj-0001/execution/runs/register/PJR-N7JH/20270102T030405Z-fa95d57d/parent-validation-attempt-1-cli_lint-ts.log` で確かめて直す必要がある。
- 手で追記した `command-shape.snapshot.json` を含む状態で、親の検証の `cli` の `npm run test:unit`（全件）は通った。
- 置き場所と名前: 文書の ID と参照の解決を扱う `index` に置き、`index stale-translations` に合わせて `broken-refs` とした。リリースの判定に使うため、`--strict` なしで 1 件以上なら終了コード 1 を返す。
- 件数（2027-01-02）: 2,739 文書の 20,410 参照のうち、参照切れは 189 件（80 文書）。`wrong-prefix` 151 件（58 文書）、`not-found` 38 件（23 文書）。`cli` のプロダクト文書だけでは 15 件（8 文書）。文書ごとの件数は個票の対応結果にある。SAC-INT-05 は今の文書では不合格になる。
- 判断が要ること: プロダクト文書の ID に `prj-0001:` を付けた `wrong-prefix` の 151 件を参照切れに数えた。`index lookup` で引けず、ID の標準にも反するため。文書サイトは、プロジェクトの文書からの古い参照に限り、プロダクト文書へつなぐ。数えないなら 38 件になる。PO が、PJR-1TGZ で判定の文を直すときに決める。
- 次の項目の候補: 参照切れ 189 件の直し。`not-found` のうち 15 件は実行の記録を指し、少なくとも PJR-TF6F の記録は commit `664b3cbd01` でツリーから外れている。記録を外すときの参照の扱いも決める必要がある。
- 数え方で決めたこと: `generated/` は写し、登録簿の `events/` は後から直さない記録なので調べない。参照先が `trash/` にあるものは実在するため数えない。手元に文書が無い別の project への参照は、件数に入れず別に示す。
- 範囲の外なので直していないこと: `index replace` が表の中の `\|` を未解決と示す問題。文書サイトが `[[id#見出し]]` をリンクにしない問題（`clis-exec-commands` などが使っている）。`exec-worktree-guide` の英訳が古いこと。
- prj-0001 の件数は、executor の権限で開発版の CLI をプロジェクトのリポジトリから直接起動できないため、コマンドと同じ `findBrokenRefs` を一時的なテストから呼んで測った。統合の後に `specdojo index broken-refs --project prj-0001` で同じ件数になるかを確かめるとよい。
- 一時ファイル `cli:tmp/n7jh/count.test.ts` は、`rm` が権限で拒まれて消せなかった。`/tmp/` は git の管理外なので commit には入らない。
- `cli:tests/src/shared/command-shape.snapshot.json` は手で足した。親の検証の `cli:test-unit` で一致を確かめる。

## 4. 進め方

文書の ID と参照の解決を扱う `index` に、読み取りだけのサブコマンド `broken-refs` を追加した。ID の解決は `index lookup` と同じ規則にそろえ、表の中の `\|` やコードの中の例示は誤って数えないようにした。プロダクト文書の ID に project の修飾を付けた参照は、`index lookup` で引けないため参照切れに数え、`wrong-prefix` として理由を分けて示す。宣言したリポジトリが手元に無いときは、件数が少なく出るのを防ぐため処理を止める。
