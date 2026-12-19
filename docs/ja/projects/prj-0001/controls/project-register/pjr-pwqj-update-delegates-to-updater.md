---
specdojo:
  id: prj-0001:pjr-pwqj-update-delegates-to-updater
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
  registered_at: "2026-12-19T00:54:45Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-19T02:49:44Z"
  conclusion: 本体の specdojo update は --files-only を除いて npx --yes @specdojo/update@latest に引数を渡すだけにし、取れないときは手で流すコマンドを示して止まる。文書とお知らせの段の表示を道具を使う形に直した。
  derived_from:
    - PJR-14Z3
  depends_on:
    - PJR-370Y
---

# PJR-PWQJ specdojo update を、更新の道具 @specdojo/update を呼ぶだけにする

## 1. 概要

PJR-14Z3 の決定による。本体の update は道具を npx で呼び、配った写しの確かめ（--files-only）だけを本体に残す。文書とリリースノートの文案を道具を使う形に直す。

## 2. 入力

- 版の計画（indie、2026-12-19）: 0.19.0 に含める。期限は 12/24。PJR-370Y（道具の実装）が cli develop に入ってから流す。

## 3. 完了条件

- PJR-14Z3 の決定に従い、本体の `specdojo update` を、更新の道具 `@specdojo/update` を呼ぶだけにする（`npx --yes @specdojo/update@latest` に引数をそのまま渡す。`--to`・`--dry-run`・`--yes` など）。道具を取れないとき（ネットワークが無いなど）は、その旨と手で流すコマンドを示して終了コード 1 で止まる。
- `specdojo update --files-only`（配った写しの確かめ）は本体に残す（道具の最後の段がこれを呼ぶため）。そのほかの今の `update` の処理（入れる前の確かめ、CHANGELOG の表示、導入）のうち道具へ移ったものは本体から外し、残すものとの境目を対応結果に書く。
- `notice` の文の段（今の `steps` の文字列）と新しい形の段（`run`・`edit_config`・`manual`）を、`notice list`・`notice apply`・`doctor` が今までどおり示せることを確かめる（PJR-370Y で `noticeStepText` を足した）。
- コマンドリファレンスの `update` の章、クイックスタートの更新の節、スキーマ版管理標準の移行の書き方を、道具を使う形に直す。リリースノートと CHANGELOG の冒頭に置く「0.18.x から上げるときは `npx @specdojo/update` を流す」の文案を対応結果に書く。
- 単体テスト（引数を渡すこと、道具が取れないときの表示、`--files-only` が本体で動くこと）を足す。`CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。型検査・テスト・lint は親の検証で通す。

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ                                                                        |
| --- | ------------------------------ | ---- | ---- | --------------------------------------------------------------------------- |
| 1   | 本体から更新の道具へ委譲する   | DEV  | done | 引数を npx に渡し、取得・起動失敗の案内と終了コードを扱う。                 |
| 2   | 配った写しの処理を本体に残す   | DEV  | done | `--files-only` の比較・対話・適用・記録を維持し、版更新の処理を削除。       |
| 3   | 単体テストを整える             | DEV  | done | 委譲・失敗・ローカル処理・notice の混在形式を追加。実行は親 runner の検証。 |
| 4   | 文書とリリース用文案を更新する | DEV  | done | コマンドリファレンス・クイックスタート・スキーマ版管理標準を更新。          |

## 5. 対応結果

### 実施内容と責務の境界

- `cli:src/commands/update.ts` と `cli:src/update/command.ts`: 通常は `npx --yes @specdojo/update@latest` へ引数を渡す。取得・起動に失敗した場合は理由と手で流すコマンドを示し、終了コード 1 を返す。道具の停止を表す終了コード 2 も維持する。
- `cli:src/update/run.ts` と `cli:src/update/system.ts`: npm の問い合わせ、パッケージの展開、CHANGELOG の表示、入れる前の移行判定、companion を含む導入を本体から削除した。これらは `packages/update` が担当する。本体には `--files-only` の配布物の比較・対話・適用・記録と、残る移行のお知らせの表示を残した。道具は最後にこの処理を呼ぶ。
- `cli:tests/src/update/command.test.ts`・`run.test.ts` と `cli:tests/src/notice/notice.test.ts`: 引数の順序・表記、取得／起動失敗、終了コード、本体での配布物の扱い、文字列と `run`・`edit_config`・`manual` の混在を対象にした。notice の一覧・doctor の警告と、apply が使う個票描画にオブジェクトの文字列表現が漏れないことを検証する。実行は親 runner が担当する。
- コマンドリファレンスの update 章、クイックスタートの更新節、スキーマ版管理標準の移行節を、道具が計画を示して移行を流す形へ変更した。
- 再開時の修正: `cli:src/update/system.ts` の実行と `cli:src/update/package-manager.ts` の表示は、任意のコマンド名と引数を受け取る型に変更した。導入計画用の `InstallCommand` と `PackageManager` の制約は維持し、`npx` の委譲に導入専用の型を使わない。配布物の対話に必要な `askChoice` は本体に復元し、既定での省略、無効な入力の再質問、残りすべて適用と記録の回帰テストを追加した。

### 検証と申し送り

- 対象ファイルの Prettier 整形、文書の markdownlint、差分の空白検査を実施。型検査・単体テスト・統合テストなど指定済みの検査は親 runner が実行する。
- 再開後も型検査・単体テストは親 runner の再検証に委ねる。カタログ検査では、設定上の cli の参照先に文書が見つからないため `based_on` を確認できない旨の警告が出る。リポジトリ設定は本タスクでは変更しない。
- CHANGELOG は編集していない。リリース担当者は以下の文案を 0.19.0 のリリースノートと CHANGELOG の冒頭に掲載する。

### CHANGELOG に書く事項

- 区分: Changed。`specdojo update` は更新の道具 `@specdojo/update` の最新版へ引数を渡すようになりました。配った写しだけを確かめる `--files-only` は本体で動きます。
- 冒頭の移行の注意（リリースノートにも同文を掲載）: **0.18.x から上げるときは `npx @specdojo/update` を流してください。** 先に `npx @specdojo/update --dry-run` で計画を確かめられます。古い版の `specdojo update` は道具を呼ばないため、古い設定を読む移行を済ませてから新しい版を入れるには、この呼び方が必要です。0.19.0 以降は `npx specdojo update` で同じ道具を呼べます。

## 6. 関連ドキュメント

- [[prj-0001:pjr-14z3-updater-separate-package|更新の道具を別のパッケージにする決定]]
- [[specdojo:command-reference|CLIコマンドリファレンス]]
- [[specdojo:quick-start-guide|クイックスタートガイド]]
- [[specdojo:schema-versioning-standard|Schema 版管理標準]]
