---
specdojo:
  id: prj-0005:pjr-jdt1-move-split-record
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0005:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: PM
  registered_at: "2026-12-31T04:02:18Z"
  due_on: null
  completed_at: "2026-12-31T07:36:03Z"
  conclusion: 分割の移行の詳しい記録の全文を research の文書にし、main で公開した
  derived_from:
    - prj-0001:PJR-2BMJ
  commit_type: docs
---

# PJR-JDT1 リポジトリの分割の詳しい移行の記録を research へ移す

## 1. 概要

長い調査と分析は research に、登録簿には要点と参照先を置く形にそろえるため、prj-0001:PJR-2BMJ の全文を history の文書にする

## 2. 入力

- indie の判断（2026-12-31）。research は specdojo-specdojo の中身を軽くする意味もあって作ったため、案内を足すのでなく本文を移す
- PJR-6E75 の「移行の履歴の元の記録は動かさない。分析だけを置く」という前提を、この記録については変える
- 分析（repository-split-2026-12.md）とは統合せず、2 つの文書にする
- 実装はオーケストレーターが行う

## 3. 完了条件

- `specdojo-research:docs/ja/history/repository-split-record-2026-12.md` に、prj-0001:PJR-2BMJ の「メモ」と「背景・文脈」の全文がある。段落・表の行・箇条書きに抜けが無いことを、元の文書と機械で突き合わせて確かめてある
- 元の文から変えたのは、章の番号と見出し、文書の中の参照、登録簿の項目へのリンク、個人の呼び名、記録の置き場についての言い方だけで、数値と判断は変わっていない
- 分析の `repository-split-2026-12.md` にある PJR-2BMJ の引用が、移した文書を指す。2 つの文書の役割（詳しい記録と、教訓の分析）の違いが、それぞれの先頭で分かる
- 本文に出る登録簿の項目は、公開の URL へのリンクになっている。登録簿に無い試しの項目は、リンクにせず残してある
- `specdojo-research:README.md` の一覧に載っている
- 公開していないリポジトリの名前・場所・中身と、個人の名前が入っていない
- リポジトリの中の相対リンクが実在するファイルを指し、Prettier の検査を通る
- PJR-2BMJ を要点と参照先だけに縮めることは、この項目では行わない。`main` に入った後に、prj-0001 の側で行う

## 4. 作業内容

| No  | 作業                                                   | 担当 | 状態 | メモ                                                                |
| --- | ------------------------------------------------------ | ---- | ---- | ------------------------------------------------------------------- |
| 1   | 全文を research の文書にし、分析の引用と README を直す | PM   | done | `specdojo-research` の feature ブランチで、オーケストレーターが行う |
| 2   | `develop` へ取り込み、push する                        | PM   | done | 2026-12-31 に取り込み、承認を得て push した（5f4eb47）              |
| 3   | `main` へ取り込む                                      | PO   | done | indie が行う。PJR-S42F の移動と一緒に入れられる                     |

## 5. 対応結果

2026-12-31 に、`specdojo-research` の `feature/split-record` で行った。

- PJR-2BMJ の「メモ」と「背景・文脈」の全文を `docs/ja/history/repository-split-record-2026-12.md` に移した。空行を除く 140 行を元と突き合わせ、違いは章の番号と見出し、文書の中の参照、呼び名（「決定者」）の 24 行だけだった。
- 分析の PJR-2BMJ の引用を、移した文書に向けた。両方の先頭に、互いの役割とリンクを書いた。`README.md` の一覧と、移した元の説明にも足した。
- 登録簿の項目 61 件へのリンクは、GitHub に送信済みの `project/prj-0001/develop` にファイルがあることを確かめた。下書きの中だけの項目 7 件と、prj-0001 の登録簿に無い PJR-7QR8・PJR-QN3P はリンクにしていない。
- 本文に名前が出る `specdojo-lp` は公開のリポジトリである。公開していないリポジトリの名前と個人の名前は、検索して見つからなかった。
- 相対リンク 47 件と、Prettier の検査を通った。
- 「フォローアップ」と「関連ドキュメント」は移していない。PJR-2BMJ を縮めるときに、登録簿の側に残す。

2026-12-31 に indie が `main` へ取り込んだ（`9f08857`）。`main` の文書 14 件（後から足した移行の詳しい記録を含む）が、ログインなしで開けることを確かめた。

## 6. 関連ドキュメント

- [[prj-0005:pjr-s42f-research-docs-ja|PJR-S42F]]: 文書を `docs/ja` へ移した項目。
- [[prj-0005:pjr-01x5-repository-split-history|PJR-01X5]]: この記録をもとにした分析。
- [[prj-0001:pjr-2bmj-repository-split-record|PJR-2BMJ]]: 移す前の置き場。要点と参照先だけを残した（prj-0001:PJR-CS2F）。
