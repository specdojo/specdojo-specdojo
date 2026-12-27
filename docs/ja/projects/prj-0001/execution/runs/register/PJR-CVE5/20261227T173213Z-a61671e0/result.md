---
specdojo:
  id: prj-0001:xer-pjr-cve5-20261227t173213z-a61671e0
  type: exec-result
  task_id: PJR-CVE5
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CVE5/20261227T173213Z-a61671e0/plan.md
  started_at: "2026-12-27T17:34:48.193Z"
  completed_at: "2026-12-27T18:00:28.583Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-unit"
---

# Edit Result

## 1. 実施内容

- lefthook が自分で読む 30 個の設定名を保護の一覧に加え、agent が作る・変える・消すと統合の前に止まるようにした。起動の前からあって変わらない手元の設定は止めない。
- executor は lefthook 2.2.4 と 2.3.2 の実物で 168 通りの名前を試し、中のコマンドが動いたのは守った 30 個だけだったと報告した。例外は `lefthook.yml` が `extends` で指すファイルと、`scripts` に名前があるスクリプトである。
- claude と antigravity の権限の設定の雛形、テスト、実行の設定ガイドの日英を更新した。
- 親の検証では `test:integration`、`typecheck`、`lint:ts`（警告のみ）などが通った。一方、`cli` の `npm run test:unit`（関連テストのみ）は failed だった。executor が実行した関係する unit テスト 212 件は通っている。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 保護するパスの説明（英語版）を、lefthook が読む設定ファイルの保護に合わせて更新した。`extends` や `scripts` が指すファイルは対象に含まないことを書いた。
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 保護するパスの説明（日本語版）を、lefthook が読む設定ファイルの保護に合わせて更新した。`extends` や `scripts` が指すファイルは対象に含まないことを書いた。
- `cli:src/exec/agent-protected-config.ts`: 保護の一覧に lefthook が読む 30 個の設定名を使うようにした。`.config` をリンクに替えて別の場所の設定を読ませる変更も止める。起動の前からあって変わらない手元の設定は止めない。
- `cli:src/exec/pre-merge-commit-hook.ts`: pre-merge-commit の判定でも、保護の一覧と同じ lefthook の設定名を使うようにした。
- `cli:templates/antigravity/settings.edit.json`: 配布する antigravity の権限の設定に、lefthook の設定名 30 個への書き込みの拒否をそろえた。
- `cli:templates/claude/settings.edit.json`: 配布する claude の権限の設定に、lefthook の設定名 30 個の編集の拒否をそろえた。
- `cli:tests/src/exec/agent-protected-config.test.ts`: 保護する lefthook の設定名を広げた変更に合わせて unit テストを更新した。
- `cli:src/shared/lefthook-config-files.ts`: 新規。lefthook が読む 30 個の名前を 1 か所にまとめた。`lefthook`・`.lefthook`・`.config/lefthook` と、それぞれに `-local` を付けたもの、5 つの拡張子の組み合わせである。
- `cli:tests/src/exec/lefthook-config-files.integration.test.ts`: 新規。入っている lefthook に候補の名前を読ませ、一覧と突き合わせる integration テストを追加した。

## 3. 申し送り

- 親の検証の `test-unit`（`cli` の `npm run test:unit`）が failed である。提示された evidence には失敗したテスト名と原因がない。`docs/ja/projects/prj-0001/execution/runs/register/PJR-CVE5/20261227T173213Z-a61671e0/parent-validation-attempt-1-cli_test-unit.log` で確認する必要がある。
- 保護された設定の変更の案: project の `.specdojo/claude/settings.edit.json` の `deny` にある `Edit(./lefthook.yml)` と `Edit(./.lefthook.yml)` の 2 行を、個票の「保護された設定の変更の案」にある 30 行（`cli:templates/claude/settings.edit.json` と同じ並び）に替える。未反映でも runner の比較で止まる。
- 保護された設定の変更の案: project の `.specdojo/antigravity/settings.edit.json` の `write_file(lefthook.yml)` と `write_file(.lefthook.yml)` の 2 行を、`cli:templates/antigravity/settings.edit.json` と同じ 30 行に替える。名前は `lefthook`・`.lefthook`・`.config/lefthook` と、それぞれに `-local` を付けたもの、拡張子は `.yml`・`.yaml`・`.json`・`.jsonc`・`.toml`。
- CHANGELOG に書く事項は、区分「修正」の文案を個票の対応結果に書いた。`CHANGELOG.md` は変えていない。
- 実物の確かめ: lefthook 2.2.4 と 2.3.2 で 168 通りの名前を試し、中のコマンドが動いたのは守った 30 個だけだった。`strace` でも一覧の外の設定を探す動きは無かった。例外は `lefthook.yml` が `extends` で指すファイルと、`scripts` に名前があるスクリプトである。
- 残課題: `lefthook.yml` の `extends` や `scripts` が指すファイルは保護の対象外である。本リポジトリでは使っていない。守るかどうかは別に決める。
- 調査用の `tmp/cve5/probe.mjs` が project の作業ツリーに残っている。実行も削除も許可の外だった。`tmp/` は commit の対象外である。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links の script が無い）

## 4. 進め方

lefthook が読む設定名を 1 か所に定義して、保護の一覧と pre-merge-commit の判定の両方で使い、配布する権限の設定の雛形にも同じ名前の拒否を足した。一覧は、実物の lefthook に候補の名前を読ませる integration テストで突き合わせた。
