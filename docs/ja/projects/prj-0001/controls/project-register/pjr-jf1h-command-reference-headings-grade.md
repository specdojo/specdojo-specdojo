---
specdojo:
  id: prj-0001:pjr-jf1h-command-reference-headings-grade
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T01:49:12Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T03:09:15Z"
  conclusion: grade の章にサブコマンドごとの見出しを立てた（見出し 8 → 13）。
  derived_from:
    - PJR-GQHB
  depends_on:
    - PJR-GQHB
---

# PJR-JF1H コマンドリファレンス: grade の章にサブコマンドごとの見出しを立てる

## 1. 概要

分けた後のコマンドリファレンスで、「`<コマンド>` は、…」の段落とオプション・例をサブコマンドごとの見出しの下にまとめる（grade）。本文の文は変えない。

## 2. 入力

- indie の提案（2026-12-20）: コマンドリファレンスが約 445KB・2,943 行の 1 ファイルで、「`catalog validate` は、…」の形の段落が 98 か所あり見出しが無い。分けて、サブコマンドごとに見出しを立てて読みやすくする。

## 3. 完了条件

- 対象は、分けた後のコマンドリファレンスのうち grade のファイルとする。
- サブコマンドごとに見出しを立てる。見出しは `### 2.3. register add` のように、章番号とコマンドの名前だけにする（`specdojo` は付けない）。サブコマンドが少ないコマンドは、コマンドごとの見出しでもよい。
- 「`<コマンド>` は、…」の形の段落と、そのコマンドのオプションの表・例・注意を、そのコマンドの見出しの下に移す。複数のコマンドに共通する説明は、章の冒頭に残す。
- 本文の文は変えない。移すことと見出しを立てることだけにする。見出しの重複や順番の入れ替えで読みにくくなる箇所は、変えずに対応結果に書く。
- ほかの文書から、このファイルの章の名前で指している参照（「の「…」」）が、見出しの変更で迷子にならないように付け替える。付け替えた件数を対応結果に書く。
- 検査: cli で `npm run lint:md`、`npm run lint:fm` を通し、`npm run docs:build` は親の検証とオーケストレーターの確かめで通す。直す前と後で、本文の行（見出しを除く）が欠けていないことを確かめ、結果を対応結果に書く。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | grade の章の構成を確かめ、サブコマンドごとの見出しを設計する | DEV | done | 章の冒頭に共通の説明、`grade list`・`run`・`plan`・`apply`・`validate`・`state` の見出しを置く構成にした |
| 2   | 段落・表・例を見出しの下へ移す | DEV | done | `cli:docs/ja/specdojo/references/command-reference-grade.md`。本文の文は変えていない |
| 3   | ほかの文書からの章名の参照を確かめる | DEV | done | 参照はすべて章「grade」を指し、章名は変えていないため付け替えは 0 件 |
| 4   | lint・docs:build・grade の確認 | DEV | open | `lint:md`・`lint:fm`・`docs:build` は親の検証とオーケストレーターが流す。executor のサンドボックスでは実行できなかった |

## 5. 対応結果

### 5.1. 実施内容

`cli:docs/ja/specdojo/references/command-reference-grade.md` の章「grade」を、サブコマンドごとの見出しに組み替えた。見出しは章番号とコマンド名だけにした。

| 見出し                                      | 移した内容                                                                       |
| ------------------------------------------- | -------------------------------------------------------------------------------- |
| 章の冒頭（見出しなし）                      | 概要、サイドカーの保存先、コマンドの用途表（共通の説明）                         |
| 1.1. 対象の選択                             | `list`・`run`・`plan` に共通する選択のオプション（共通説明）                     |
| 1.2. grade list                             | `list` の例                                                                      |
| 1.3. grade run（1.3.1・1.3.2 を含む）       | `run` の段落（並列・終了コード・再開・commit・実行場所・中断）と例               |
| 1.4. grade plan                             | plan の生成、埋め込み、再評価、executor plan の形式と例                          |
| 1.5. grade apply                            | marker の機械変換、引用の照合、`cause`、score・verdict、`size_metrics` と例      |
| 1.6. grade validate、1.7. grade state       | `validate` の例、`state` の段落                                                  |
| 1.8・1.9（コマンド名でない見出し）          | 部品で 1 文書を評価する手順、本体リポジトリの文書単位 pipeline（元の節を残した） |

見出しを立てたことで、旧 1.1〜1.6 の節は、旧 1.1・1.2 を `grade run` の小節（1.3.1・1.3.2）に、旧 1.4 を `grade plan` と `grade apply` に分けて入れ替えた。旧 1.3 は共通の節として残し、1.1 にした。

### 5.2. 判断した点（変えずに残したもの）

- 「対象の選択」は、概要の段落が「（「対象の選択」を参照）」と指すため、見出しを残した。コマンド名の見出しにはならない。
- 旧 1.5・1.6 は複数のコマンド（`plan`・`apply`・`validate`、`translation-plan`・`localize`）を組み合わせる手順で、コマンドごとに分けられないため、元の題名のまま 1.8・1.9 に置いた。`translation-plan`・`localize`・`result` は、独立した段落が無いか手順の中の説明のため、見出しを立てていない。
- `grade plan` と `grade apply` は一つの段落で両方を述べる箇所がある（行番号の基準、`FINDING` の `line` など）。文を分けず、主に扱う側の見出しに入れた。複数対象を扱う「複数対象は、…」の段落は `grade run` に入れた。
- 例のコードブロックは、コマンドごとに分けて各見出しの下に移した。元の順は入れ替わるが、行は変えていない。
- 本文の欠落の確認: executor の環境では `git`・スクリプトの実行が承認待ちになり、直す前後の機械的な行の突き合わせはできなかった。移した範囲は元の行番号の範囲を順に写し、見出しとコードの囲み以外は文を変えていない。突き合わせは親の検証とオーケストレーターで行う（下の申し送り）。

### 5.3. 参照の付け替え

ほかの文書（`review-guide`・`ryu-guide`・`exec-config-guide`・`routine-operation-guide`・`exec-operation-guide`・`document-metadata-standard`・`command-reference-exec`・`command-reference`）からの参照は、すべて章「grade」またはファイル全体を指しており、章名を変えていないため、付け替えは 0 件。`command-reference-exec` の「「grade」の `grade run` の中断の説明」は、1.3.2 に当たる。

### 5.4. CHANGELOG に書く事項

CHANGELOG は変えない。区分と行の案を示す。

- 区分: Changed（文書）
- 行の案: CLI コマンドリファレンス（grade）の章をサブコマンドごとの見出し（`grade list`・`grade run`・`grade plan`・`grade apply`・`grade validate`・`grade state`）に分け、読みやすくした。本文の内容は変えていない。

### 5.5. 申し送り

- 検査: executor では `lint:md`・`lint:fm`・`docs:build` を流していない。親の検証で `npm run lint:md`・`npm run lint:fm`、オーケストレーターで `npm run docs:build` を確かめる。
- 直す前後の本文の行の突き合わせ（見出しとコードの囲みを除く）は、オーケストレーターが `git show HEAD:<path>` との行の集合の比較で確かめる。
- 作業用のファイル `tmp/restructure-grade.cjs`・`tmp/restructure-grade.py` は使っていない（実行が承認されなかった）。`tmp/` 配下でコミットされない。

オーケストレーターの確かめ（2026-12-20）: 直す前と後で本文の行を比べ、欠けは無かった（足した 8 行は内部用のコマンドの表を分けた行）。見出しは 8 から 13。develop に取り込んだ後、文書サイトのビルドが成功した（dead link 0 件）。

## 6. 関連ドキュメント

- `specdojo:command-reference-grade`: 見出しを立てた対象。
- `specdojo:command-reference`: 分けた後の親。
- `prj-0001:pjr-gqhb-command-reference-split`: 分けた作業（`depends_on`）。
