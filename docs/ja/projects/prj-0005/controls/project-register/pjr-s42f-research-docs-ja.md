---
specdojo:
  id: prj-0005:pjr-s42f-research-docs-ja
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0005:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: PM
  registered_at: "2026-12-31T02:14:27Z"
  due_on: null
  completed_at: "2026-12-31T07:35:59Z"
  conclusion: research の文書 13 件を docs/ja の下へ移し、main で公開した
  commit_type: docs
---

# PJR-S42F specdojo-research の文書を docs/ja の下へ移す

## 1. 概要

今後の国際化で docs/en などを並べられるように、specdojo-research の文書を docs/ から docs/ja/ へ移す

## 2. 入力

- indie の依頼（2026-12-31）。国際化を考えて docs/ja の下に移す
- specdojo-cli は docs/ja と docs/en に分けている。同じ構成にそろえる
- 実装はオーケストレーターが行う。長い移行の記録（prj-0001:PJR-2BMJ）と research の参照の向きは、この項目では扱わない

## 3. 完了条件

- `specdojo-research` の文書 13 件（`writing-rules.md` を含む）が、`docs/` の直下から `docs/ja/` の下へ、フォルダの分け方（`competitors`・`adoption`・`history`）とファイル名を変えずに移っている
- 文書の `specdojo.id` は変わっていない。本文は、置き場所を示すパスのほかは変わっていない
- `README.md` の一覧のリンクと、`docs/ja/writing-rules.md` の「置き場所」の表が、新しいパスを指している
- リポジトリの中の相対リンクがすべて実在するファイルを指すことを、スクリプトで確かめてある
- `README.md` は日本語のまま、根に置く。英語の文書（`docs/en/`）は、この項目では作らない
- `specdojo-research` の `main` に移動が入っている。PJR-36QG・PJR-6FV5 の URL の直しは、prj-0001:PJR-CS2F で行う

## 4. 作業内容

| No  | 作業                                                    | 担当 | 状態 | メモ                                                                |
| --- | ------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------- |
| 1   | 文書を `docs/ja/` へ移し、README と書き方の決まりを直す | PM   | done | `specdojo-research` の feature ブランチで、オーケストレーターが行う |
| 2   | `develop` へ取り込み、push する                         | PM   | done | 差分を見せ、承認を得てから行う                                      |
| 3   | `main` へ取り込む                                       | PO   | done | indie が行う                                                        |

## 5. 対応結果

2026-12-31 に、`specdojo-research` の `feature/docs-ja` で文書 13 件を `docs/ja/` へ移した。

- 12 件は中身を変えずに移した。`writing-rules.md` は「置き場所」の表のパスだけを、`README.md` はリンク先のパス（と表の桁そろえ）だけを変えた。
- リポジトリの中の相対リンク 45 件が、すべて実在するファイルを指すことをスクリプトで確かめた。書式は Prettier の検査を通った。

2026-12-31 に indie が `main` へ取り込んだ（`9f08857`）。`main` の文書 14 件（後から足した移行の詳しい記録を含む）が、ログインなしで開けることを確かめた。

## 6. 関連ドキュメント

- [[prj-0005:pjr-jdt1-move-split-record|PJR-JDT1]]: 同じ取り込みで `main` に入った、移行の詳しい記録。
- prj-0001:PJR-CS2F: 本家の個票の URL の直し。
