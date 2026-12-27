---
specdojo:
  id: prj-0001:pjr-cve5-guard-lefthook-local-config
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T16:53:53Z"
  due_on: null
  completed_at: "2026-12-27T18:25:45Z"
  conclusion: lefthook が読む 30 個の設定の名前を保護に加え、agent が作る・変えると統合の前に止まるようにした。配布する許可の設定への追加は案まで
  derived_from:
    - PJR-W3MW
  commit_type: fix
  commit_scope: exec
---

# PJR-CVE5 lefthook が読むほかの設定ファイルも、agent が変えたら止める

## 1. 概要

lefthook-local.yml などを agent が作ると、runner の commit が中のコマンドを制限の外で実行する。守る名前に加える。

## 2. 入力

- 由来: Fable の監査（PJR-W3MW、2026-12-28）の S-01（重さ 高）
- 根拠と再現の手順は、PJR-W3MW の対応結果にある
- オーケストレーターが、一時のリポジトリで再現した

## 3. 完了条件

- lefthook が読む名前（`lefthook-local`・`.lefthook-local`・`lefthook`・`.lefthook`・`.config/lefthook` の各拡張子）を agent が作る・変えると、統合の前に止まる。
- 実物の lefthook で、守った名前のほかに読まれる設定が無いことを確かめ、結果を対応結果に書く。
- 人が置いた手元の設定が起動前からあるだけなら止めない。
- 配布する agent の許可の設定に同じ名前を足す差分の案を書く。
- テストで、作る・変える・起動前からある場合を確かめてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。保護された設定の変更が要るときは、差分の案を対応結果と報告の `handoff` に書く。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- agent に許す範囲を広げない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                         |
| --- | -------------------------------------- | ---- | ---- | -------------------------------------------- |
| 1   | PJR-W3MW の対応結果を読み、再現を試す  | DEV  | done | 一時のリポジトリの `git commit` で再現した   |
| 2   | 直してテストを足す                     | DEV  | done | 起動前後の比較と統合前の再検査の両方で止まる |
| 3   | 文書を日英で合わせ、対応結果にまとめる | DEV  | done | 実行の設定ガイドの日英を直した               |

## 5. 対応結果

### 5.1. 実施内容

- lefthook が自分で読む 30 個の名前を `cli:src/shared/lefthook-config-files.ts` に置き、保護の一覧に加えた。名前は `lefthook`・`.lefthook`・`.config/lefthook` と、それぞれに `-local` を付けたもの、拡張子は `.yml`・`.yaml`・`.json`・`.jsonc`・`.toml` である。
- `cli:src/exec/pre-merge-commit-hook.ts` が別に持っていた同じ一覧を、この正本に替えた。
- `.config` をリンクに替えて、別の場所の設定を読ませる変更も止める。
- 起動の前からあって変わらない手元の設定は止めない。ignore 済みでも、作る・変える・消すと止まる。
- 配布する雛形は変えず、差分の案を「配布する雛形と保護された設定の変更の案」に書いた。claude の雛形の拒否を保護の一覧と突き合わせる `cli:tests/src/shared/provider-scaffold.test.ts` は、まだ雛形に無い 28 個の名前を除いて比べる形にし、実行の設定ガイドの日英にもその差を書いた。
- antigravity は、雛形に無くても、起動のたびに保護の一覧から拒否の規則を作るため、新しい名前も起動時に拒まれる。
- opencode の executor は、書ける場所が `docs/`・`src/`・`tests/` だけのため、雛形の変更は要らない。codex と copilot の雛形にはファイルごとの拒否が無く、runner の比較で止まる。
- 1 回目の親の検証で落ちた git の起動の検査は、`cli:tests/src/exec/lefthook-config-files.integration.test.ts` の git の起動に `gitEnvironment()` の環境を直接渡す形に直した。

### 5.2. 実物の lefthook での確かめ

lefthook 2.2.4（cli）と 2.3.2（project）で確かめた。

- 置き場・名前・拡張子の組み合わせ 168 通りを置いて `lefthook run pre-commit` を流すと、中のコマンドが動いたのは、保護した 30 個だけだった。
- `lefthook.yml` がある状態で開こうとしたファイルを `strace` で見ると、設定として探すのは `lefthook.yml` と `-local` の名前だけだった。
- `lefthook.yml` に `extends` を書いた場合だけ、その先のファイルも読む。`.lefthook/<hook>/` のスクリプトは、`scripts` に名前があるときだけ動く。どちらも保護の対象外で、本リポジトリの `lefthook.yml` は使っていない。
- 1 つ目の突き合わせは integration テストに残した。lefthook の更新で、試した組み合わせの中に読む名前が増えると落ちる。

### 5.3. 配布する雛形と保護された設定の変更の案

配布する雛形と project の手元の設定に、同じ名前を足す。未反映でも、runner の比較で止まる。

- `cli:templates/claude/settings.edit.json` と `.specdojo/claude/settings.edit.json`: `deny` の `Edit(./lefthook.yml)` と `Edit(./.lefthook.yml)` の 2 行を、次の 30 行に替える。

```json
"Edit(./lefthook.yml)",
"Edit(./lefthook.yaml)",
"Edit(./lefthook.json)",
"Edit(./lefthook.jsonc)",
"Edit(./lefthook.toml)",
"Edit(./lefthook-local.yml)",
"Edit(./lefthook-local.yaml)",
"Edit(./lefthook-local.json)",
"Edit(./lefthook-local.jsonc)",
"Edit(./lefthook-local.toml)",
"Edit(./.lefthook.yml)",
"Edit(./.lefthook.yaml)",
"Edit(./.lefthook.json)",
"Edit(./.lefthook.jsonc)",
"Edit(./.lefthook.toml)",
"Edit(./.lefthook-local.yml)",
"Edit(./.lefthook-local.yaml)",
"Edit(./.lefthook-local.json)",
"Edit(./.lefthook-local.jsonc)",
"Edit(./.lefthook-local.toml)",
"Edit(./.config/lefthook.yml)",
"Edit(./.config/lefthook.yaml)",
"Edit(./.config/lefthook.json)",
"Edit(./.config/lefthook.jsonc)",
"Edit(./.config/lefthook.toml)",
"Edit(./.config/lefthook-local.yml)",
"Edit(./.config/lefthook-local.yaml)",
"Edit(./.config/lefthook-local.json)",
"Edit(./.config/lefthook-local.jsonc)",
"Edit(./.config/lefthook-local.toml)",
```

- `cli:templates/antigravity/settings.edit.json` と `.specdojo/antigravity/settings.edit.json`: `deny` の `write_file(lefthook.yml)` と `write_file(.lefthook.yml)` の 2 行を、次の 30 行に替える。

```json
"write_file(lefthook.yml)",
"write_file(lefthook.yaml)",
"write_file(lefthook.json)",
"write_file(lefthook.jsonc)",
"write_file(lefthook.toml)",
"write_file(lefthook-local.yml)",
"write_file(lefthook-local.yaml)",
"write_file(lefthook-local.json)",
"write_file(lefthook-local.jsonc)",
"write_file(lefthook-local.toml)",
"write_file(.lefthook.yml)",
"write_file(.lefthook.yaml)",
"write_file(.lefthook.json)",
"write_file(.lefthook.jsonc)",
"write_file(.lefthook.toml)",
"write_file(.lefthook-local.yml)",
"write_file(.lefthook-local.yaml)",
"write_file(.lefthook-local.json)",
"write_file(.lefthook-local.jsonc)",
"write_file(.lefthook-local.toml)",
"write_file(.config/lefthook.yml)",
"write_file(.config/lefthook.yaml)",
"write_file(.config/lefthook.json)",
"write_file(.config/lefthook.jsonc)",
"write_file(.config/lefthook.toml)",
"write_file(.config/lefthook-local.yml)",
"write_file(.config/lefthook-local.yaml)",
"write_file(.config/lefthook-local.json)",
"write_file(.config/lefthook-local.jsonc)",
"write_file(.config/lefthook-local.toml)",
```

雛形に反映するときは、次も合わせて直す。

- `cli:tests/src/shared/provider-scaffold.test.ts` の `runnerOnly` の除外を消す。
- 実行の設定ガイドの日英から、「`lefthook-local.yml` などほかの名前は、runner の事後検査で止めます」とその前の文を消し、英語版の `source_hash` を更新する。

### 5.4. CHANGELOG に書く事項

- 区分: 修正
- 文案: agent が `lefthook-local.yml` など、lefthook が読むほかの設定ファイルを作る・変えると、統合の前に止まるようにしました。今までは `lefthook.yml` と `.lefthook.yml` だけを見ていたため、runner の commit の hook が、agent の書いたコマンドを制限の外で実行するおそれがありました。人が置いた手元の設定は、起動の前からあって変わらなければ止めません（PJR-CVE5）。
- 雛形の案を同じ版で反映する場合に足す文: claude と antigravity の権限の設定にも同じ名前を足したため、`npx specdojo update --files-only` で差分を確かめて取り込んでください。

### 5.5. 残課題

- 配布する雛形と project の手元の設定に案を反映するかは、人が決める。
- `lefthook.yml` で `extends` や `scripts` を使うリポジトリでは、その先のファイルを agent が変えても止まらない。守るかどうかは別に決める。
- 調査用の `tmp/cve5/probe.mjs` が project の作業ツリーに残っている（実行も削除も許可の外だった）。`tmp/` は commit の対象外である。

## 6. 関連ドキュメント

- [[prj-0001:pjr-w3mw-agent-guard-audit-fable|PJR-W3MW]]: 由来の監査（S-01）
- [[prj-0001:pjr-94x6-agent-protected-paths-gap|PJR-94X6]]: 前に保護の一覧を広げた項目
- [[specdojo:exec-config-guide|実行の設定ガイド]]: 保護するパスの説明
