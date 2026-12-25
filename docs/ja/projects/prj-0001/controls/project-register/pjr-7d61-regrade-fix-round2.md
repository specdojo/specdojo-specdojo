---
specdojo:
  id: prj-0001:pjr-7d61-regrade-fix-round2
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-25T00:15:12Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: product
---

# PJR-7D61 流れ・設計・完成例の、採点と確かめで残った指摘を直す

## 1. 概要

直した文書の採点と確かめで残った 7 件の指摘（完了の参照先、並行実行の要件、検証のコマンド、判定の時刻など）を直す

## 2. 入力

- 方針の判断が要らない直しは、オーケストレーターの判断で起票して進める。変更は `cli` の feature ブランチに入れる
- `bac-task-completion` F005・F010（82 点）: BAC-06 の期待結果に PO の差し戻しの記録と `ready` にしないことが無い。verdict が条件に届かないときに完了を止める処理が確かめられない範囲まで「確認済み」としている
- `bps-register-response` F004・F010（87 点）: 登録項目の完了を、登録項目を対象外とする `bps-task-completion` に委ねている
- `cdfd-deprecation` F002（89 点）: 後継の無い廃止の完了条件に、廃止の理由・代わりの手段・時期が無い
- `sf-task-execution` F003・F013（87 点）: 並行実行の要件と受入の観点が無い
- `sysd-index` F004・F009・F011・F012・F013（80 点）: `cli` の `npm run validate:catalog`・`npm run validate:schema` はプロジェクトのリポジトリのカタログと `.specdojo/exec-defaults.yaml` を見ない。agent の定義の正本が一覧に無い。CDFD との照合が、対象に含めていない PJR-Y2X4 を追跡先にしている
- GO1（最終棚卸の終わり）の時刻が、`cop-sample` は閉店の 70 分後、`cop-index-sample` は T-13:00（閉店の 2 時間後）で食い違う

## 3. 完了条件

- 「入力」の 7 件を、`cli` の実装と参照先の文書で確かめてから直す。確かめて指摘が当たらないものは直さず、理由を対応結果に書く。
- `bac-task-completion` の BAC-06 の期待結果に、PO の差し戻しの記録（対象タスク・判断者・理由）が残ることと、成果物の `status` を `ready` にしないことがある。
- `bac-task-completion` の BAC-05・BAC-06 の「確認状況」は、`src/exec/` の実装と既存のテストで確かめられた範囲だけを確認済みとする。完了の条件に届かない verdict で完了を止める処理が確かめられなければ、確認待ちとし、追跡先を [[prj-0001:pjr-9t1p-task-completion-acceptance-check]] にする。
- `bps-register-response` の登録項目の完了の参照先が、登録項目を対象外とする `bps-task-completion` ではなく、[[cdfd-exec-cycle]] の「対象別の適用」と [[stsd-register-entry]] を指す。Schedule のタスクの説明は変えない。
- `cdfd-deprecation` の `P-13-01` の完了条件に、後継の無い廃止で残す情報（廃止の理由・代わりの手段・廃止した時期）がある。書く場所は、[[specdojo:document-metadata-standard]] と廃止のガイドの決まりに合わせ、新しい frontmatter の項目を作らない。
- `sf-task-execution` に、[[bps-parallel-required]] の `S-01`〜`S-06` に当たる要件（合流の受け付け・変更範囲の推定と予約・重なる対象の待ち・枠の上限と繰り延べ）と、その受入の観点がある。実装に無い動きは書かない。
- `sysd-index` の SSOT 一覧に、agent の定義の正本（利用リポジトリの `.specdojo/agent-members.yaml`）がある。
- `sysd-index` の「変更の入口」で、プロジェクトのカタログと `.specdojo/exec-defaults.yaml` を検証するコマンドが、実際にそのファイルを見るもの（プロジェクトのリポジトリで流すもの）になっている。書いたコマンドは手元で流して確かめる。
- `sysd-index` の CDFD との境界・用語の照合は、この項目で実際に照合する。小さな食い違いは `sysd-index` を直し、方針の判断が要るものは `_UNDECIDED_` とし、対応結果に案を書く。照合の対象に含めていない PJR-Y2X4 を追跡先にしない。
- `cop-sample` と `cop-index-sample` の GO1 の時刻が合う。きぬやの閉店・棚卸の所要時間を書いた文書に合わせ、選んだ理由を対応結果に書く。`mip-index-sample`・`mtp-sample` など、同じ時刻を書く完成例とも合う。
- `docs/en` に対応する文書があるものは同じ内容に直し、`index stale-translations` で古い翻訳が 0 件になる。
- 文書の `status` は変えない。`CHANGELOG.md` は変えず、利用者に見える変更があれば対応結果の「CHANGELOG に書く事項」に区分と文案を書く。保護された設定と実装は変えない。
- 変えた範囲の整形・lint が通る。全件のテストは親の検証で、`docs:build` と採点は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                                                                                     | 担当               | 状態 | メモ                                                                                                                       |
| --- | -------------------------------------------------------------------------------------------------------- | ------------------ | ---- | -------------------------------------------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める                                                             | DEV                | done | 7 件とも実装と参照先で確かめ、指摘は当たっていた                                                                           |
| 2   | 直して、テストと文書（日英）をそろえる                                                                   | DEV                | done | `cli` の文書 7 ファイルを直した。英訳があるのは `cop-index-sample` だけ。実装とテストは変えていない                        |
| 3   | 検証し、対応結果にまとめる                                                                               | DEV                | done | 変えた範囲の整形・lint、古い翻訳 0 件、プロジェクトの定義の検証を確かめた                                                  |
| 4   | `sysd-index` に書いた `npx specdojo-docs-lint yaml-schema` の 2 行を、プロジェクトのルートでそのまま流す | オーケストレーター | open | executor の権限では許可されず流せない。同じ schema と対象ファイルの検査は `cli` の `npm run validate:schema:file` で通った |

## 5. 対応結果

### 5.1. 実施内容

7 件とも直した。見送りはない。パスは `cli` のリポジトリのもの。

| 指摘                           | 確かめたこと                                                                                                                                                                         | 直した内容                                                                                                                                                                                                                             |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bac-task-completion`          | `canCompleteTask`（`src/exec/events.ts`）は、状態と着手者だけを見る。Schedule のタスクの review が `incomplete` でも完了は止まらない（`src/exec/review-completion.ts` とそのテスト） | BAC-06 の期待結果に、差し戻しの記録（対象タスク・判断者・理由）と `ready` にしないことを加えた。BAC-05・BAC-06 は確かめた範囲だけを確認済みとし、残りを確認待ちにした。追跡先は [[prj-0001:pjr-9t1p-task-completion-acceptance-check]] |
| `bps-register-response`        | `bps-task-completion` は登録項目を対象外としている                                                                                                                                   | 完了の参照先を [[cdfd-exec-cycle]] の「対象別の適用」と [[stsd-register-entry]] にした。古くなっていた `U-01` は、残る論点（自動の完了の承認の根拠）に絞った                                                                           |
| `cdfd-deprecation`             | [[specdojo:document-metadata-standard]] は、後継のない廃止の情報を文書の冒頭に書くと決めている                                                                                       | `P-13-01` の完了条件・データストア・図・入出力に、廃止の理由・代わりの手段・時期を加えた。新しい frontmatter の項目はない                                                                                                              |
| `sf-task-execution`            | `src/exec/run/` の変更範囲・lock・枠の実装とテスト                                                                                                                                   | 「並行実行の受入」の節と、受入の観点 V-16〜V-20 を加えた                                                                                                                                                                               |
| `sysd-index`（正本とコマンド） | `cli` の `validate:schema`・`validate:catalog` はプロジェクトのファイルを見ない                                                                                                      | SSOT 一覧に `.specdojo/agent-members.yaml` を加えた。「変更の入口」の検証を、プロジェクトのルートで流すコマンドに替えた                                                                                                                |
| `sysd-index`（CDFD との照合）  | 現行の CDFD と境界・用語を照合した                                                                                                                                                   | 下の「CDFD との照合」のとおり。PJR-Y2X4 を追跡先から外した                                                                                                                                                                             |
| GO1 の時刻                     | 下の「GO1 の時刻を選んだ理由」のとおり                                                                                                                                               | `cop-index-sample`（日英）の `T-13:00` を `T-13:50` にした。`cop-sample` は変えていない                                                                                                                                                |

### 5.2. GO1 の時刻を選んだ理由

- きぬやの閉店は 18:00 で、`cop-index-sample` の T-15:00 に当たる。
- `cop-sample` は棚卸を閉店の 10 分後から 70 分後までと見積もる。終わりは 19:10 で、T-13:50 に当たる。
- 元の T-13:00（20:00）は、`cop-sample` では前日の作業がすべて終わる時刻に当たる。GO1 の後に続く書き写しと読み合わせの時間がなくなるため、作業ごとに見積もった `cop-sample` に合わせた。
- `mip-index-sample` と `mtp-sample` は GO1 の時刻を書いておらず、食い違わない。

### 5.3. CDFD との照合

`sysd-index` を次のとおり直した。

- STSD の呼び名を、各文書の題と同じ「ステータス定義」にした。
- Schedule の人が直す正本を戦略と既定値にし、track とマイルストーンを自動生成物の表へ加えた。
- 登録簿の遷移のイベント、ロール、レビュー観点を正本の一覧に加えた。
- 7 つのプロセスグループの文書を、[[cdfd-overview]] の「詳細 CDFD 一覧」からたどるようにした。

方針の判断が要る点が 1 つ残る（`sysd-index` に `_UNDECIDED_` と記載）。`cdfd-overview` は「Schedule（track）」の保管先に `timeline/` を含めるが、`sysd-index` は互換用の読み取りだけで正本ではないとする。実装は `timeline/` に非推奨の警告を出す。

- 案 A（推奨）: `cdfd-overview` の保管先から `timeline/` を外す。
- 案 B: 残したまま、互換用で正本ではないと注記する。

### 5.4. 検証結果

- 変えた 7 ファイルの prettier と markdownlint: 通過。
- `index stale-translations`（`cli`）: 466 件のうち古い翻訳 0 件。
- プロジェクトのルートでの `npx specdojo` の `catalog validate`・`exec validate`・`job validate`・`routine validate`: エラー 0 件。`catalog validate` と `exec validate` には、未作成の文書や過去の記録についての警告がある。
- `.specdojo/exec-defaults.yaml` と `.specdojo/agent-members.yaml` の schema の検査: `cli` の `npm run validate:schema:file` で両方とも通過。わざと壊した写しは終了コード 1 になった。
- 全件のテスト（親の検証）、`docs:build` と採点（統合の後）はここでは流していない。

### 5.5. CHANGELOG に書く事項

- 変更（Changed）: 完成例（カットオーバー計画の全体）の GO1 の時刻を T-13:50 に改め、カットオーバー計画の完成例の棚卸の終わりとそろえた。

ほかは SpecDojo 自身の product 文書の直しで、利用者に配る型・ガイドは変えていない。

### 5.6. 残課題

- 作業内容の No 4 を流す。
- `timeline/` の扱い（上の案 A・案 B）を PO・ARC が決める。
- `bps-register-response` の `U-01`（自動の完了の承認の根拠）は PO の判断を待つ。
- `sysd-critical-flows` の `CF-U01` も、CDFD との照合の追跡先を PJR-Y2X4 にしている。この項目の対象外のため変えていない。
- `sf-task-execution` の証跡の版の互換性などに、追跡先が `_TODO_` の未決が元から残る。

## 6. 関連ドキュメント

- 元の直し: [[prj-0001:pjr-mfs4-regrade-fix-flows]]
- GO1 の時刻の食い違いの記録: [[prj-0001:pjr-fx4b-regrade-fix-samples-cutover]]
