---
specdojo:
  id: prj-0001:pjr-21c5-build-skip-absent-project
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-19T01:38:51Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-19T02:49:28Z"
  conclusion: --project なしの build は、作業ツリーに登録簿のフォルダが無い project の register の段を 1 行示して飛ばす。--project 付きは今までどおり止まる。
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

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                   |
| --- | -------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------- |
| 1   | build の登録簿対象選択を修正           | DEV  | done | 明示指定なしでは存在しない登録簿を理由付きで省略。明示指定時のエラーは維持。           |
| 2   | 回帰テストとコマンドリファレンスを更新 | DEV  | done | 単体テストと実 CLI の統合テストを追加。型検査・テスト・lint の実行は親 runner が担当。 |

## 5. 対応結果

`cli:src/build/build.ts` で、`--project` 省略時に登録簿の配置先を `base_path` と `project_register_path` から解決し、存在しなければ register 段を省略して 1 行表示する。`--only register` で全対象が不在でも正常終了し、明示指定時は既存の子コマンドによる scaffold 案内・終了コード 1 を維持する。

`cli:tests/src/commands/build.test.ts` に、不在と存在の混在、全対象不在、明示指定時の失敗伝播、dry-run の単体テストを追加。`cli:tests/src/build/build.integration.test.ts` には文書のない先頭 project と既存 project が混在する全体 build、および明示指定時の scaffold 案内を確認する実 CLI テストを追加した。exec・catalog・dashboard の既存処理は変更せず、schedule は全体 build に含めない既存仕様を維持する。テスト・型検査・lint の判定は親 runner の検証結果で確定する。

PJR-T9N4 で置いた prj-0000 の空フォルダは、この修正の反映後に不要となるため撤去を推奨する。撤去はオーケストレーターが行う。本タスクでは削除しない。

再開時に、単体テストのモジュール型を先頭の `import type` で読み込む形に修正し、親検証で指摘された `@typescript-eslint/consistent-type-imports` 違反 2 件に対応した。親 runner で lint を再検証する。

### CHANGELOG に書く事項

0.19.0 向け文案: 全体の `specdojo build` で、今の作業ツリーに登録簿フォルダがない project は理由を表示して省略し、他の生成を続けるように修正。`--project` 明示時は従来どおり scaffold を案内して停止する。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLI コマンドリファレンス]] の「watch / build」。
- [[bps-derived-project-scoped|project 構成依存の派生生成]]。
