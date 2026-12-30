---
specdojo:
  id: prj-0002:pjr-qfvw-asset-rights-gate
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-30T08:49:55Z"
  completed_at: "2026-12-30T09:39:50Z"
  conclusion: specdojo-assets に公開前の権利の確かめの手順と記録の欄を作り、確かめが済んでいない画像では書き出しが止まるようにして、動きを確かめた
  derived_from:
    - PJR-ZMW0
  commit_type: feat
---

# PJR-QFVW 画像を書き出す前の権利の確かめを、手順・記録の欄・書き出しの停止として作る

## 1. 概要

specdojo-assets の BRAND.md に公開前の確かめの手順、asset.yaml に記録の欄を足し、確かめていない画像では scripts/export.ts が止まるようにする

## 2. 入力

- PJR-ZMW0 の作業 1 を分けた項目である。暫定の画像の確かめと、扱い・利用の条件の決定は PJR-ZMW0 で行う
- indie の判断（2026-12-30）: specdojo-assets の変更は prj-0002 の範囲の外だが、PJR-ZMW0 に限って例外とする。本項目はその一部である
- specdojo-assets は非公開で、この登録簿と specdojo-lp は公開である

## 3. 完了条件

変えてよいのは、`specdojo-assets` の `BRAND.md`・`README.md`・`templates/asset.yaml`・`assets/characters/dojo-otter/asset.yaml`・`scripts/export.ts` と、本個票の対応結果だけとする。画像の原本、`exports.yaml`、依存と設定のファイル、`specdojo-lp` は変えない。

- `BRAND.md` に、画像を公開リポジトリへ書き出す前に確かめる手順がある。次の 5 つを、確かめ方と記録する場所が分かるように書いている。
  - 既存の作品との類似の画像検索
  - 名前の商標の検索
  - 生成に使ったサービスの規約
  - 他人の作品名・作家名・画像を、指示文や参照画像に使っていないこと
  - 画像の利用の条件
- `BRAND.md` に、没案・参考にした作品の名前・類似の検討の中身を、公開の登録簿や書き出し先に書かず `specdojo-assets` の中に残すことを書いている。
- `BRAND.md` の利用の条件には、今の `specdojo-lp` の README にある扱い（暫定のマスコットの画像は MIT の対象外で、転用・改変を許可しない）と同じことを、現状として書いている。まだ決まっていない方針は `_TODO_` のまま残し、推測で埋めない。
- `templates/asset.yaml` の `sources` の各項目に、使ったツール、指示文（または `prompts/` のファイルの場所）、人が手を入れた部分、作った日、上の 5 つそれぞれの確かめの結果、確かめた人、確かめた日を書く欄がある。欄の名前と形は executor が決め、理由を個票の対応結果に書く。
- `assets/characters/dojo-otter/asset.yaml` を新しい欄に合わせている。値は `_TODO_` のまま残し、確かめ済みと扱わせない。値は PJR-ZMW0 でオーケストレーターと利用者が埋める。
- `scripts/export.ts` が、`exports.yaml` の各項目の原本について、同じアセットの `asset.yaml` の記録を読み、次のどれかに当たれば、対象の項目と理由を示して失敗し、何も書き出さない。
  - `asset.yaml` がない、読めない、または `sources` にその原本の項目がない
  - 5 つの確かめのどれかが無い、`_TODO_`、または問題なしの結果になっていない
  - 確かめた人か確かめた日が無い、または `_TODO_`
- 5 つの確かめがすべて済んだ記録では、これまでどおり原本をそのまま書き出す。今ある誤りの検査と、`exports` の項目が持てるキーは変えない。検査を飛ばすオプションは作らない。
- 確かめが済むまで、今の `exports.yaml` での書き出しは止まる。これは意図した動きである。
- `README.md` の体系の表・書き出しの節・アセットを足す手順が、新しい欄と止まる条件に合っている。
- 個票と実行記録に、没案と類似の検討の中身を書いていない。
- `specdojo-assets` の `format:check`・`lint:md`・`lint:ts`・`typecheck` と、書き出しが止まる場合・通る場合の動きは、統合の後にオーケストレーターが sandbox の外で確かめる。executor は流せた検査だけを報告の `validations` に載せ、流していない検査は載せない。
- 確かめのために `specdojo-lp` のファイルを書き換えない。
- `git push` は行わない。

## 4. 作業内容

| No  | 作業                                                   | 担当         | 状態 | メモ                                                                       |
| --- | ------------------------------------------------------ | ------------ | ---- | -------------------------------------------------------------------------- |
| 1   | `BRAND.md` の手順と、`asset.yaml` の記録の欄を作る     | DEV          | done | 手順と原本ごとの記録欄を追加                                               |
| 2   | 確かめていない画像で書き出しを止める                   | DEV          | done | 全項目の事前検査に追加                                                     |
| 3   | `README.md` を合わせる                                 | DEV          | done | 記録と停止条件を反映                                                       |
| 4   | 検査と、書き出しが止まる場合・通る場合の動きを確かめる | orchestrator | done | 検査 4 種が通り、写しで止まる場合 8 通りと通る場合を確かめた（2026-12-30） |

## 5. 対応結果

`BRAND.md` に確認手順と現状の利用条件を追加し、雛形と暫定画像のメタ情報に制作情報と権利確認欄を追加した。各原本の `rights` に 5 つの結果と確認者・確認日をまとめ、明示的な `ok` だけを許可することで未確認を通さない。暫定画像の新しい値は未記入のままであり、確認と記入は派生元で行う。`scripts/export.ts` はコピー前に各原本の記録を検査し、`README.md` に手順と停止条件を反映した。統合後の検査と動作確認は orchestrator が行う。

## 6. 関連ドキュメント

- [[prj-0002:pjr-zmw0-asset-rights-check]]: 派生元。暫定の画像の確かめと、扱いの決定を担う。
- [[prj-0002:pjr-f34r-assets-repository-setup]]: 書き出しの仕組みを作った項目。
- [[prj-0002:pjr-xej4-lp-interim-mascot]]: 暫定の画像を置いた項目。
