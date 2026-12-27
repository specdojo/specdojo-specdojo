---
specdojo:
  id: prj-0001:pjr-xapv-global-config-compare-vscode-reconnect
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
  registered_at: "2026-12-26T15:25:56Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-27T00:23:36Z"
  conclusion: VS Code のつなぎ直しによる認証の設定の変化だけを、走行中の run の検査から外した
  derived_from:
    - PJR-CMAN
---

# PJR-XAPV VS Code のつなぎ直しで、走行中の run を止めない

## 1. 概要

agent の起動前後の Git の全体設定の比較が、VS Code の認証の設定の書き直しで run を止める見込み。比べない範囲の判断を待つ。

## 2. 入力

- indie の承認（2026-12-27）: VS Code のつなぎ直しで変わる認証の設定（credential.helper の、VS Code の決まった形から決まった形への変化）だけを見逃す。ほかの項目と、ほかの形への変化は今までどおり見つける。実測した形: !f() { `<home>`/.vscode-server/bin/`<40 桁の commit>`/node /tmp/`vscode-remote-containers-<UUID>.js` git-credential-helper `$*;` }; f

## 3. 完了条件

- 始める前に、利用者（indie）が比べない範囲を決めてある。
- VS Code のつなぎ直しで `credential.helper` の値（接続ごとの UUID を含む）が変わっても、走行中の run が `global-config` で止まらない。ほかの項目の書き換えは今までどおり見つける。
- 見逃す範囲を広げすぎないよう、VS Code の決まった形から決まった形への変化だけを除く案と、項目ごと除く案を比べ、選んだ理由を書いてある。
- 変更履歴のファイル（この項目で明示した場合を除く）・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                                                       |
| --- | ------------------------------------ | ---- | ---- | ---------------------------------------------------------------------------------------------------------- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | done | `cli:src/exec/agent-git-state.ts` の `globalConfigDigest` は出力全体のハッシュの完全一致で、除外が無かった |
| 2   | 直してテストを足す                   | DEV  | done | VS Code の形の値だけ commit と UUID を伏せてからハッシュを取る。テストを 4 件（11 ケース）足した           |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 変えたテストファイル・整形・markdownlint を流した。全件は親の検証で確かめる                                |

## 5. 対応結果

### 5.1. 実施内容

- `cli:src/exec/agent-git-state.ts`: `globalConfigDigest` がハッシュを取る前に、キーが `credential.helper` で値が VS Code の形に全体一致する項目だけ、VS Code server の commit（40 桁）と接続の UUID を固定の文字列に置き換える。`<home>` とコマンドの残りはハッシュに残る。値は今までどおり保持も出力もしない。
- `cli:tests/src/exec/agent-git-state.integration.test.ts`: UUID だけ・commit と UUID の変化では止まらないこと、別の helper・別の `<home>`・別のコマンド・VS Code の名前でないスクリプト・後ろに足したコマンド・値の追加・削除・重複・`credential.<url>.helper`・ほかのキーの変化では `global-config` で止まることを確かめるテストを足した。
- `cli:docs/ja/specdojo/guides/exec-config-guide.md` と英語版: `global-config` の「止めない変化」、伏せる形、検知できない変更の範囲を足し、英語版の `source_hash` と `date` を更新した。`exec-operation-guide` は基準の正本をこのガイドとしているため直していない。

### 5.2. 案の比較と選んだ理由

| 案                                                         | 見逃す範囲                                                                    | 判断                                                                                                                                         |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| VS Code の形どうしの変化だけを除く                         | `credential.helper` の値が実測の形に全体一致し、commit と UUID だけが違う場合 | 採用。indie の承認（2026-12-27）の範囲と同じ                                                                                                 |
| `credential.helper`（または `credential.*`）を項目ごと除く | helper の任意のコマンドへの書き換え・追加・削除                               | 不採用。helper は Git が認証のたびに実行するコマンドで、agent が書き換えると資格情報を取り出せる。つなぎ直しを通すのに要る範囲を大きく超える |

- 迷った点 1: 値を丸ごと固定の文字列に置き換えると `<home>` の違いも見逃す。つなぎ直しで変わるのは commit（VS Code の更新時）と UUID だけなので、この 2 か所だけを伏せた。
- 迷った点 2: `credential.<url>.helper` は実測に無いため除外に含めていない。
- 残る範囲: VS Code の形のまま、`/tmp` の別の UUID のスクリプトへ向け直す書き換えは見分けられない。ガイドの「検知できない変更」に書いた。

### 5.3. 検証

- 変えたテストファイルを vitest（`vitest.integration.config.ts`）で流し、38 件すべて通った。
- 変えた TypeScript 2 件の `prettier --check`、ガイド 2 件の `prettier --write` と `markdownlint-cli2` は問題なし。
- 型検査・eslint・全件のテストは親の検証で確かめる。

### 5.4. CHANGELOG に書く事項

- 区分: Fixed
- 文案: Dev Container で VS Code がつなぎ直して global の `credential.helper` を書き直しても、走行中の run が `agent-git-state-write`（`global-config`）で止まらないようにした。VS Code の決まった形どうしで、VS Code server の commit と接続の UUID だけが違う変化に限る。ほかの global の設定の変化は今までどおり止める。

### 5.5. 残課題

- 実機での確かめ（Dev Container で run の間にウィンドウを再読み込みし、`global-config` で止まらないこと）は executor からは行えない。実測の形は入力の記載をもとにしており、executor の環境の実際の値との突き合わせもしていない。空白などが違えば止まるままなので、統合の後に利用者かオーケストレーターが確かめる。
- [[prj-0001:pjr-cman-unreleased-code-review]] が挙げた `gh auth setup-git` などでの helper の設定は、承認の範囲の外のため今までどおり止まる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-cman-unreleased-code-review]]: 指摘の元（No.1）。
- [[prj-0001:pjr-jtfm-agent-git-state-refs-hooks]]: global の設定の比較を入れた項目。
- [[specdojo:exec-config-guide]]: 止める基準の正本。
