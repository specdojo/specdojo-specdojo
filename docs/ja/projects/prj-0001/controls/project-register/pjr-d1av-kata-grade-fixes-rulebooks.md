---
specdojo:
  id: prj-0001:pjr-d1av-kata-grade-fixes-rulebooks
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: BA
  registered_at: "2026-12-20T00:43:24Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T01:34:02Z"
  conclusion: rulebook 8 件を手直しし、dct を除く 7 件が grade で pass になった。dct の残りは template の組（PJR-VJ1Z）で直す。
  derived_from:
    - PJR-AW56
---

# PJR-D1AV grade で needs-work の rulebook 8 件を手直しする

## 1. 概要

PJR-AW56 の rulebook の組。utc・tml・cstd・bdd・dct・trc-requirements-to-tests・tsp-index・sf-index の 8 件を、最新の grade の指摘で手直しして grade し直す。

## 2. 入力

- PJR-AW56 を 3 つの組に分けた（indie の判断、2026-12-20）。この組を先に流し、template と sample・recipe の組はこの組の後に流す。

## 3. 完了条件

- 直す範囲: 次の型について、最新の grade の指摘のうち major と明らかな誤りを直す。minor は言い換え・統合を優先する。範囲外の指摘は、直さずに指摘 ID と観点と理由を個票の対応結果に記録する。
- 対象は specdojo-cli の `docs/ja/specdojo/rulebooks/` の rulebook 8 件（utc・tml・cstd・bdd・dct・trc-requirements-to-tests・tsp-index・sf-index）とする。
- rulebook を変えたときは、対応する sample・template との食い違いが出ていないかを確かめる。食い違う箇所は直さずに対応結果へ書き、後の組（template、sample・recipe）や別の項目で揃える。
- 大きさ: 文書ごとに `wc -c` のファイル全体のバイト数を修正の前後で測り、個票の対応結果に表で残す。上限は修正前の 110%（修正前が 1,000 バイト未満の文書は 130%）とする。上限を超えそうなら追記をやめ、既存の記述の置き換えで直す。
- 静的検査: specdojo-cli で `npm run lint:md`、`npm run lint:fm`、`npm run validate:schema`、`npm run check:kata-column` を通す。YAML の template を変えたときは `npm run validate:schema:yaml` も通す。
- 修正後に対象を grade し直し、verdict が `pass` になることを確かめる。grade はオーケストレーターが統合の後に流し、結果を対応結果に書く。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

- 2 回目（2026-12-20 の grade し直しの結果）: 8 件のうち 6 件が pass。tsp-index-rulebook（96 点）の F001（major）は、責務の境界を「テストドキュメントスコープ定義標準」に従うと宣言しながら、ケースの正本を本文はテストコード、参照先は対象別カタログとしていて食い違う。ケースを変えるときに編集する正本がどちらかを、参照の適用範囲と優先関係として明示して解く。deprecated の rulebook なので直しは最小にする。dct-rulebook の F003・F004 は template 側の食い違いのため、template の組（PJR-VJ1Z）で直し、この項目では触らない。この項目の close は、dct-rulebook を除く 7 件の pass で判断する。

## 4. 作業内容

| No  | 作業                                                                 | 担当 | 状態 | メモ                                                |
| --- | -------------------------------------------------------------------- | ---- | ---- | --------------------------------------------------- |
| 1   | 最新の grade の指摘を読み、直す範囲を決める                          | BA   | done | 範囲外の指摘は対応結果に記録した                    |
| 2   | 8 件の rulebook を手直しする                                         | BA   | done | `dct-rulebook` は範囲内の指摘がなく変更なし         |
| 3   | 修正の前後のバイト数を測り、上限内であることを確かめる               | BA   | done | 全件が上限内                                        |
| 4   | `npm run check:kata-column` を通す                                   | BA   | done | 通った                                              |
| 5   | `lint:md`・`lint:fm`・`validate:schema` を通す                       | BA   | open | 親 runner の検証で確かめる（executor では流さない） |
| 6   | 修正後に 8 件を grade し直し、verdict が `pass` になることを確かめる | BA   | open | grade はオーケストレーターが統合の後に流す          |

## 5. 対応結果

### 5.1. 実施内容

対象は specdojo-cli の `docs/ja/specdojo/rulebooks/` の 8 件。

| 文書                                 | 直した指摘                         | 内容                                                                                                                                                                                                |
| ------------------------------------ | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `utc-rulebook`                       | F004・F005・F006・F007・F009・F012 | 「未実行」はレポートに結果のないテストに限り、漏れは手順 4 でテストランナーの列挙数と照合する旨を追記。サマリの 3 列を定義。悪い例を差し替え、レポート形式の再掲を参照へ置換                        |
| `tml-rulebook`                       | F001〜F008                         | キー一覧を複製しない方針に合わせ `notes`・`planned_start_date` の用途を追記。複数ドメインは最も進んでいない状態を採用。重複 `track` を禁止事項へ追加。命名パターンの対象と検証コマンドを明記        |
| `cstd-rulebook`                      | F001〜F010                         | 移行後の旧 CSTD は削除すること、成果物カタログを再生成して `cstd-` の参照が残らないことの確認を追記                                                                                                 |
| `bdd-rulebook`                       | F001〜F007                         | 技術的属性の禁止を「含めない」に修正。見出しの「推奨」を削除。`type` の重複説明を 1 か所へ。二重管理の禁止事項を参照に置換                                                                          |
| `dct-rulebook`                       | なし                               | 範囲内の指摘なし（5.3 参照）                                                                                                                                                                        |
| `trc-requirements-to-tests-rulebook` | F001                               | 「段の割り当てのない要求」の扱いを「充足状況の判定」へ集約し、位置づけと列定義は参照にした                                                                                                          |
| `tsp-index-rulebook`                 | F001〜F005                         | ケースの正本はテストコードで本書が優先する旨を明記。テストレベル名の統一規則を本文要件へ移動。「登録簿」「pass / fail」に表記を統一。良い例を sample の仮置き基準に合わせた。再生成のコマンドを追記 |
| `sf-index-rulebook`                  | F001                               | 全体方針と重複する禁止事項の 2 行を削除                                                                                                                                                             |

### 5.2. 大きさ（`wc -c`、バイト）

| 文書                                 | 修正前 | 修正後 | 上限  | 判定 |
| ------------------------------------ | ------ | ------ | ----- | ---- |
| `utc-rulebook`                       | 12981  | 14226  | 14279 | OK   |
| `tml-rulebook`                       | 12121  | 13016  | 13333 | OK   |
| `cstd-rulebook`                      | 956    | 1129   | 1242  | OK   |
| `bdd-rulebook`                       | 26475  | 26336  | 29122 | OK   |
| `dct-rulebook`                       | 26467  | 26467  | 29113 | OK   |
| `trc-requirements-to-tests-rulebook` | 19478  | 19375  | 21425 | OK   |
| `tsp-index-rulebook`                 | 21345  | 21852  | 23479 | OK   |
| `sf-index-rulebook`                  | 15452  | 15072  | 16997 | OK   |

### 5.3. 範囲外の指摘（直さなかったもの）

| 文書           | 指摘 ID・観点                                          | 理由                                                                                                                |
| -------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| `dct-rulebook` | F003・F004 `vp-qe-kata-conformance`（major）           | rulebook の規則（`depends_on` の宣言）は正しく、`dct-project-management-template` 側の食い違い。template の組で直す |
| `dct-rulebook` | F002・F005 `vp-qe-omissions-consistency` ほか（minor） | 同上。`generated` の `done_criteria` も template 側を揃える                                                         |
| `dct-rulebook` | F001 `vp-arc-single-responsibility`（minor）           | 判定計画の規則を別 rulebook に分ける再編で、大きさの上限内では行えない。別項目で扱う                                |
| `utc-rulebook` | F001・F002・F003・F015（minor）                        | `recipe`・`template` の要否判断は template の組で行う                                                               |
| `utc-rulebook` | F008・F014・F016（minor）`part_of`                     | 生成処理 `src/test-docs/render.ts` が `part_of` を再出力しない実装側の課題。別項目で扱う                            |
| `utc-rulebook` | F010・F013（minor）                                    | 対象外・除外理由の記載先は `utc-index-rulebook` との整合の判断が要る。別項目で扱う                                  |
| `utc-rulebook` | F011（minor）                                          | sample 側の「生成のコマンドは未実装」を直す。sample・recipe の組で扱う                                              |

### 5.4. 食い違いの確認

- `dct-project-management-template` の `sch-milestones`・`sch-track-launch`（`depends_on`・`done_criteria`）と `utc-sample` の「生成の前提」は、rulebook と食い違う。後の組（template、sample・recipe）で揃える。
- 成果物カタログの生成ページ（`templates/generated/`）の `cstd-_TERM_` 掲載は、cli のリポジトリに実体がなく確認できなかった。カタログの再生成で除く。

### 5.5. 静的検査と grade

- 2 回目の対応: `tsp-index-rulebook` の F001（major）を、標準の適用範囲を責務の境界に限り、ケースの正本はテストコードで食い違うときは本書を優先する、と全体方針に明示して直した（修正前 21661 → 21852 バイト、上限内）。`dct-rulebook` の F003・F004 は template の組（PJR-VJ1Z）で扱い、触っていない。
- `npm run check:kata-column`: 1 回目の修正後に通った。2 回目は tsp-index の本文 1 文の変更のみで、親 runner の検証に任せる。
- `lint:md`・`lint:fm`・`validate:schema` は親 runner が流す。
- grade の再実行は統合の後にオーケストレーターが流す。結果は後で追記する。

### 5.6. CHANGELOG に書く事項

- 区分: Changed（文書）
- 文案: 非推奨の rulebook（utc・cstd・trc-requirements-to-tests・tsp-index）と tml・bdd・sf-index の記述を、grade の指摘に合わせて直した（utc の未実行判定の検出範囲、tml の `planned_start_date`、bdd の技術的属性の禁止の向きなど）。

オーケストレーターの確かめ（2026-12-20）: 2 回の直しを cli の develop に取り込み、grade し直した。utc（91）・tml（99）・cstd（95）・bdd（97）・trc-requirements-to-tests（92）・tsp-index（98）・sf-index（99）の 7 件が pass。dct-rulebook（89、needs-work）の major F003・F004 は template 側の食い違いで、完了条件の 2 回目のとおり PJR-VJ1Z に引き継いだ。大きさは 8 件とも上限の内。静的検査は親の検証と executor の報告で通っている。

## 6. 関連ドキュメント

- [[specdojo:pjr-rulebook]]
