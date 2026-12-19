---
specdojo:
  id: prj-0001:pjr-21c5-build-skip-absent-project
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-19T01:38:51Z"
  due_on: "2026-12-24"
  block_reason: "integrate failed: cli: cli: commit failed: test: FAIL  /unit/ tests/src/shared/provider-scaffold.test.ts > buildProviderScaffoldPlan > maps OpenCode agents to .opencode/agents and opencode.json to rep…"
  derived_from:
    - PJR-T9N4
---

# PJR-21C5 全体の build で、作業ツリーに文書の無い project を飛ばす

## 1. 概要

prj-0000 の文書は専用のブランチにあり、prj-0001 の develop の上の全体の build が登録簿のフォルダの無さで止まり run が始まらなかった。--project なしの build では無い project を飛ばす。

## 2. 入力

- indie の承認（2026-12-19）: 一時しのぎに prj-0001 の develop へ空のフォルダを置き、本当の直しをこの todo で行う。0.19.0 に含める。

## 3. 完了条件

- `--project` を付けない `specdojo build`（全 project を作る。作業ツリーの準備でも使う）で、今の作業ツリーに登録簿のフォルダ（`project_register_path`）が無い project は、失敗にせず、その project の register の段を飛ばしたことを 1 行で示して続ける。schedule・exec・dashboard など他の段も、その project の文書が無いことで止まらないことを確かめる（今は警告だけで続くものはそのまま）。
- `--project <id>` を付けたときは今までどおり、フォルダが無ければ `register scaffold` を案内して終了コード 1 で止まる。
- 背景: 統括の project prj-0000 は専用の統合ブランチ（`project/prj-0000/develop`）に文書を置くため、prj-0001 の develop の上には prj-0000 の登録簿が無い。prj-0001 の develop に空のフォルダを一時しのぎで置いた（PJR-T9N4）。この直しの後に外すかは対応結果に書く（外すのはオーケストレーターが行う）。
- 単体テスト（全体の build で無い project を飛ばすこと、`--project` では止まること）を足す。コマンドリファレンスの `build` の章に、無い project を飛ばすことを書く。`CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。型検査・テスト・lint は親の検証で通す。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
