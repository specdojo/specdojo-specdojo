---
specdojo:
  id: prj-0001:pjr-6ck8-test-scope-standard-cbt
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: BA
  registered_at: "2026-12-13T23:06:56Z"
  derived_from:
    - PJR-KV9V
---

# PJR-6CK8 test-document-scope-standard を非推奨にするか、Contract-Based Testing の型の書き分けに書き直すかを決めて直す

## 1. 概要

参照元は deprecated の tsp-index-rulebook と docs-site のメニューだけになった。非推奨にするか書き直すかを決めて直す

## 2. 入力

- PJR-KV9V の残課題（2026-12-14）

## 3. 完了条件

- `test-document-scope-standard`（cli の `docs/ja/specdojo/standards/test-document-scope-standard.md`）の扱いの案を、少なくとも次の 2 つで比べ、個票の対応結果に書いている。
  - 案 A: deprecated にし、冒頭に Contract-Based Testing の型（cbt-policy など）への案内を入れる。
  - 案 B: Contract-Based Testing の型の書き分け（どの型に何を書くか）の標準に書き直す。
- 比べる観点は、今の参照元（deprecated の `tsp-index-rulebook` と文書サイトのメニュー）、cbt-policy の rulebook が既に書き分けを担っているか（重なり）、保守の手間、利用者の読みやすさ。案ごとの利点と欠点の表と、推奨とその理由を添える。
- 案を決める判断は利用者が行う。この run ではファイルを変えない。決まったら、直す完了条件を足す。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。

2 回目（2026-12-15、indie が案 A を承認）:

- `test-document-scope-standard`（cli の `docs/ja/specdojo/standards/test-document-scope-standard.md`）の `status` を `deprecated` にし、冒頭に Contract-Based Testing の型（[[specdojo:cbt-policy-rulebook]] と各型の「位置づけ」）への案内を置いている。旧本文は残す（deprecated の旧試験の型が参照する責務の境界を保つため）。
- 文書サイトの「標準」のメニュー（`packages/docs-site/.vitepress/sidebar-config.ts`）で、この標準を通常の項目から外し、「標準」の末尾の deprecated の小分類（表示名は「旧（deprecated）」）に置いている。PJR-1FYB の型のメニューと同じく、deprecated だと分かる置き方にする。
- ほかの標準の並びと表示は変えない。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業                                       | 担当 | 状態 | メモ                                                                       |
| --- | ------------------------------------------ | ---- | ---- | -------------------------------------------------------------------------- |
| 1   | 現行標準・参照元・CBT の責務分担を確認する | BA   | done | 標準、旧 TSP、固定メニュー、CBT の 5 種類の rulebook を確認した            |
| 2   | 案 A・案 B の利点と欠点を比較する          | BA   | done | 参照元・重なり・保守・読みやすさの 4 観点で比較した                        |
| 3   | 推奨と判断後の対応範囲を記録する           | BA   | done | 案 A を推奨。利用者の判断に委ね、本 run では標準・メニューを変更していない |

## 5. 対応結果

### 5.1. 確認した現状

- [[specdojo:test-document-scope-standard|テストドキュメントスコープ定義標準]] は `status: draft`。本文は工程別の旧試験の型の責務分担で、冒頭には既に CBT の書き分けを `cbt-policy-rulebook` と各型の「位置づけ」に委ねる案内がある。旧体系の方針・索引・対象別ケースの表を、そのまま CBT の規則には使えない。
- cli 内の参照を検索し、標準自身を除く参照元は [[specdojo:tsp-index-rulebook|テスト戦略・方針 作成ルール]] の「1. 全体方針」と、`cli:packages/docs-site/.vitepress/sidebar-config.ts` の「標準」メニューだった。前者は `status: deprecated` で旧体系の責務境界を本標準に委ねる。後者は固定の項目なので、標準の `status` を変えるだけではメニューから外れない。
- [[specdojo:cbt-policy-rulebook|テスト方針（Contract-Based Testing）作成ルール]] は「1. 全体方針」「2.1. 位置づけ」「5. 本文要件」で、用語・段・関門と、ケースはコード、結果はレポートという正本の分担を定める。5 種類の記述先の細部は各 rulebook の「1. 全体方針」「2. 位置づけ」にある。契約一覧は契約とテストの置き場、整合性の確認は突き合わせと判定手段、導通テストは配置先の道筋と関門、テストの実装はコードの共通規則を担う。書き分けの規則は既にあり、横断する一覧の不足と規則そのものの不足は分けて考えられる。

### 5.2. 案の比較

| 案                          | 観点                    | 利点                                                                             | 欠点                                                                                                           |
| --------------------------- | ----------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| A: 非推奨化して CBT へ案内  | 現在の参照元            | 旧体系の本文を残せば、非推奨の TSP が委ねる責務境界を維持できる                  | 固定メニューの削除または非推奨表示を別途扱わないと、現行の標準として見えてしまう                               |
| A                           | CBT rulebook との重なり | 既存の案内を使い、規則の正本を CBT の rulebook 群に保てる                        | 5 種類を横断する記述先の一覧は増えない                                                                         |
| A                           | 保守の手間              | 非推奨表示と移行先の案内に変更を絞れ、CBT の改訂のたびに同じ規則を更新せずに済む | 移行先リンクと旧文書の保存は必要になる                                                                         |
| A                           | 利用者の読みやすさ      | 旧文書向けと新規作成向けを区別でき、CBT の入口を示せる                           | 書き分けの細部を知るには複数の rulebook を読む必要がある                                                       |
| B: CBT の書き分け標準に改稿 | 現在の参照元            | 標準メニューの入口を、現行の 5 種類を案内する文書として使える                    | 旧 TSP が参照する先の意味が変わるため、旧体系の責務境界の保存と参照の付け替えが必要になる                      |
| B                           | CBT rulebook との重なり | 何をどの型に書くかを一か所で引ける                                               | 規則まで書き直すと既存の全体方針・位置づけと重なる。参照中心の案内に絞るなら、独立した標準としての役割は小さい |
| B                           | 保守の手間              | 利用者が文書を選ぶ入口を一か所にまとめられる                                     | 全面改稿と旧参照の整理に加え、5 種類の変更時に一覧との整合も確認し続ける必要がある                             |
| B                           | 利用者の読みやすさ      | 初めて使う人が、5 種類の分担を比較しやすい                                       | 同じ規則が標準と rulebook の両方にあると、どちらを正本として読めばよいか迷いやすい                             |

### 5.3. 推奨と申し送り

**案 A を推奨する。** 現在の規範的な参照元は旧体系の TSP であり、CBT の書き分けは既存の rulebook 群が担っている。旧本文を保存して非推奨と明示する方が、既存参照の意味を保ちながら重複する規則と保守を増やさずに済む。案 B の横断一覧による読みやすさは利点だが、独立した標準を維持する必要性は現在の参照元からは確認できない。

利用者による案の選択は未決。本 run は比較検討までとする完了条件に従い、この個票の作業内容・対応結果・関連ドキュメントだけを更新した。標準、rulebook、文書サイトのメニュー、登録簿の一覧とステータス、result は変更していない。

次のアクションは、利用者の判断後に本個票へ修正の完了条件を追加すること。案 A なら、標準の非推奨化・既存の CBT 案内の明確化・旧本文の保存と、固定メニューから外すか非推奨と表示するかを条件に含める。案 B なら、既存 rulebook を正本とする記述先の案内に範囲を絞るかを決め、旧体系の参照先を保存する方法と併せて条件に含める。いずれも、この比較の記録は採用の承認を意味しない。

## 6. 関連ドキュメント

- 経緯: [[prj-0001:pjr-kv9v-cbt-switchover|PJR-KV9V 試験の型の CBT 切り替え]]
- 対象と参照元: [[specdojo:test-document-scope-standard|テストドキュメントスコープ定義標準]]、[[specdojo:tsp-index-rulebook|テスト戦略・方針 作成ルール]]
- CBT の責務分担の根拠: [[specdojo:cbt-policy-rulebook|テスト方針 作成ルール]]、[[specdojo:cbt-contracts-rulebook|契約一覧 作成ルール]]、[[specdojo:cbt-consistency-rulebook|契約の整合性の確認 作成ルール]]、[[specdojo:cbt-smoke-rulebook|導通テスト 作成ルール]]、[[specdojo:cbt-test-code-rulebook|テストの実装 作成ルール]]
