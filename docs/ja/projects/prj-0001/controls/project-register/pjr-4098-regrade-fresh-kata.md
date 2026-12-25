---
specdojo:
  id: prj-0001:pjr-4098-regrade-fresh-kata
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-25T03:14:40Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T04:03:44Z"
  conclusion: 型 3 件と完成例 10 件の、分冊・方針・schema と合わない記述を直した
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: kata
---

# PJR-4098 型と完成例の、分冊や正本と合わない記述を直す

## 1. 概要

前回の指摘を見せない採点で、13 文書に出た 30 件の指摘を照らし、当たるものを直す

## 2. 入力

- 利用者は不在の間も自律的に進めることを指示している。方針の判断が要らない直しは、オーケストレーターの判断で起票して進める。変更は `cli` の feature ブランチに入れる。
- 前回の指摘を見せない採点（run は `regrade-1225-nk`）で出た重い指摘。行の番号は採点した版のもの。

- `bds-sample.md`（92 点）
  - F001（105 行の近く）: 週単位の欠品回数は月をまたぐ週を暦月に分けられないため、本報告を月次報告の元にすると月間50%削減の判定を誤る。月次の集計は日付を持つ欠品の記録を元にすると改める必要がある。
- `cop-index-sample.md`（87 点）
  - F004（77 行の近く）: 判定結果とロールバック発動を「終了報告（T+9:00）まで」に転記するとしているが、GO4（T+7日）や並行記録期間中の発動は T+9:00 より後に起きるため期限を守れず、記録漏れを招く。
  - F007（102 行の近く）: ロールバック手順4は正本の販売ノート・常連客ノートに現金販売とつけ販売を試し書きさせるが、取り消し方も試しと分かる印の付け方もなく、売上額とつけ残高が誤る。
- `nfr-index-sample.md`（73 点）
  - F005（17 行の近く）: 信頼性の代表指標「販売記録の誤り件数」「誤入力の割合」は信頼性分冊にない指標で合否を判定できないため、分冊の指標（障害率・処理成功率・MTBF・不正値の受け付け件数）に合わせる。
  - F006（20 行の近く）: 完全性の代表指標「日次締めの現金と販売記録の差額」は完全性分冊にない指標なので、分冊の指標（販売記録欠落件数・整合性違反件数など）に合わせる。
  - F007（73 行の近く）: 完全性の検証先が `sac-integrity` だが、完全性分冊の受入条件は `sac-store-sales` で、存在しない導線を辿るため揃える。
  - F008（75 行の近く）: `sac-sample` には `nfr-perf-005`・`nfr-perf-006` の受入条件 `SAC-PERF-03`・`SAC-PERF-04` があるのに導線にないため、受入条件がないと誤読しないよう追記する。
  - F009（73 行の近く）: 完全性分冊は実在庫差の除外と保持期間の根拠を登録簿の `decision` に置くのに、判断記録が「（なし）」で矛盾するため揃える。
  - F010（76 行の近く）: 運用分冊は基準値の見直しと対象外の判断を登録簿の `decision` に置くのに、判断記録が「（なし）」で矛盾するため揃える。
  - F013（17 行の近く）: index の代表指標が信頼性・完全性の分冊 sample の指標と対応せず、Kata 相互で矛盾するため、分冊の指標から代表を選び直す。
  - F014（73 行の近く）: index の導線表の受入条件と判断記録が分冊 sample の「関連ドキュメント導線」と矛盾するため、分冊側を照合して一致させる。
- `nfr-operations-rulebook.md`（87 点）
  - F006（12 行の近く）: 本文は `recipe`・`template` の要否を未判断とするが、frontmatter は不要を表す `not-needed` を宣言して矛盾するため、判断済みなら本文の未決を理由つきの判断に改め、未判断なら `undecided` にする必要がある。
- `nfr-operations-sample.md`（86 点）
  - F014（31 行の近く）: 死活のメールだけで検知して `OPS` が反応しない場合に、誰がいつ段階 2 へ上げるかが定まらず、停止が `PO` に届かないおそれがある。
- `nfr-reliability-rulebook.md`（86 点）
  - F007（12 行の近く）: Frontmatter は `recipe`・`template` を not-needed と宣言しているのに、本文は要否を未判断としていて型の宣言が矛盾するため、判断を確定して本文と宣言を揃える。
- `opr-access-control-sample.md`（76 点）
  - F004（117 行の近く）: 延長の実施者が区分を操作できない `PO` だけで、`OPS` が画面の期限を変える操作と完了条件がないため、`PO` の承認と `OPS` の期限の再設定に分け、画面の期限の確認を完了条件に加える。
  - F007（42 行の近く）: 運用方針は緊急権限の間の `DEV` の操作を件数から除き、当日分の取り消しを訂正に数えないが、この行には除外がなく、正当な操作を違反として `PO` へ報告しうるため、除外条件を明記する。
  - F010（79 行の近く）: 運用方針と `opr-index` は `OPS` を兼ねる人に運用の区分を加えると定めるが、この行は店主代表以外の複数区分をすべて受け付けないため、`OPS` の兼務を例外として記載する。
  - F011（42 行の近く）: 監査ログの確認から、緊急権限の間の `DEV` の操作と当日分の取り消しを除くという運用方針の定めが抜けているため、同じ除外を記載する。
- `opr-incident-sample.md`（90 点）
  - F005（63 行の近く）: `OPS` が応答した P1 で、誰がいつ `PO` に障害の内容・切替の判断の依頼・再開の見込みを伝えるかがなく、30分後の切替判断が行われないおそれがあるため、運用方針の周知の表に合わせて `PO` への連絡の担当・期限・手段を手順に足す。
- `pjr-rulebook.md`（79 点）
  - F004（13 行の近く）: 生成物を直接編集しないという同じ判断を、全体方針・生成物の表の「編集可否」列・表の後の箇条書き・禁止事項で繰り返しているため、1か所にまとめて全行が同じ値の列を削る。
  - F008（119 行の近く）: 個票に置く項目を表の項目に限っているが、schema が定義する `autopilot`・`commit_type`・`commit_scope`・`sources` が表にないため、表へ追加する（`sources` は本文の記述ガイドでも使っている）。
  - F011（238 行の近く）: 禁止事項の理由が `-` で、rulebook 記述標準の「1 行に 1 つの禁止事項と、その理由を書く」を満たさないため、同期・書き戻し・分離基準を禁じる理由を書く。
- `pm-communication-plan-sample.md`（83 点）
  - F002（20 行の近く）: 登録簿が求める実装前の「優先機能ごとの完了定義と確認方法の合意」の機会がなく、Pull Request 作成時の実装結果の報告だけなので、合意前に実装が進みうる。相手・時期・手段・責任・証跡を持つ機会を追加する。
  - F010（13 行の近く）: 「登録簿の情報要求ごとの機会を示す」としながら、開発担当の完了定義の合意と設計方針の店主代表への報告に対応する機会が欠けている。
  - F012（56 行の近く）: rulebook と template が求める「反映の証跡」の記録先がなく、追従対象を表で示す template の骨組みとも一致しないため、sample に倣うと必要な記載が落ちる。
- `pm-quality-management-plan-sample.md`（89 点）
  - F009（3 行の近く）: template が品質方針に求める「人間と AI Agent の判断境界」が完成例になく、この sample に倣うと判断境界が欠落する。
- `prj-charter-sample.md`（84 点）
  - F001（20 行の近く）: 目的と期待効果に、概要の中心仮説である欠品と在庫の無駄の削減がなく、PO が何の成果のために認可するかを上位の目的と一致して判断できないため、この効果を目的の要約と期待効果の表に加える必要がある。
  - F007（22 行の近く）: 期待効果の表に欠品削減と在庫の無駄の削減という主要な業務価値も、放置した場合の影響もなく、PO が投じる費用と負担に見合う価値を判断できないため、追加する必要がある。
- `sysd-cross-cutting-policy-sample.md`（83 点）
  - F003（64 行の近く）: 本部が明示的に拒否した応答（400・401・403・429）の分類と次の手がありません。本部売上登録API と重要フローは未受付として扱いを定めていますが、本書では分類外となり、保留扱いと誤読されます。
  - F005（86 行の近く）: TIM-001 の Exception 欄に未確定の上限値と実機未確認（受入保留）を書いており、rulebook の「未確認を例外に読み替えない」に反します。承認済みの逸脱と誤読されるため、「なし」とし、保留は未決事項へ接続してください。

## 3. 完了条件

- 「入力」の指摘を 1 件ずつ、本文・実装・正本の文書と照らし、当たる・一部だけ当たる・外れるのどれかを対応結果の表に書く。当たるものだけを直す。前回までの直しと逆向きの変更はしない。
- 直した所の説明・例・コマンドが、今の実装（`cli` の `src/`・schema・配布の原本）と正本の文書に合う。例は、書いたとおりに使って検証に通るかを、手元でできる範囲で確かめる。
- 次のものは直さず、選択肢とお勧めの案を付けて対応結果の「判断が要るもの」に書く: 事実や方針を新しく決めないと直せないもの、型の決まりを変えるもの、文書を分ける・移す提案、保護された設定や実装の変更が要るもの、既存の decision と食い違うもの。
- 言い直しや長い段落の指摘は、同じ決まりが食い違う・読み手が操作を誤るおそれがあるものだけを直す。直すときに条件や既定値を落とさない。
- 確定済み（`status: ready`）の文書は、意味を変えない直しだけにする。文書の `status`・実装・テスト・保護された設定・`CHANGELOG.md` は変えない。
- `docs/en` に対応する文書があるものは同じ内容に直し、`index stale-translations` で古い翻訳が 0 件になる。
- 対応結果の「CHANGELOG に書く事項」の小節に、利用者に見える変更の区分と文案を書く。
- 変えた範囲の整形・lint が通る。全件のテストは親の検証で、`docs:build` と採点は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                        |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 30 件を本文・分冊・方針・schema と照らした  |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 13 文書を日英とも直した。テストの変更はない |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 結果は「検証」の小節                        |

## 5. 対応結果

30 件のうち 28 件が当たり、2 件が一部だけ当たった。外れたものはない。当たる所を `cli` の `docs/ja/specdojo` で直し、`docs/en/specdojo` の対応する 13 文書を同じ内容にした。`ready` の文書は、上位の正本ですでに決まっている内容へ合わせる範囲に限った。

### 5.1. 指摘の照合

| 文書                                | 指摘                   | 判定           | 根拠                                                                                  | 直し                                                                                                                |
| ----------------------------------- | ---------------------- | -------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `bds-sample`                        | F001                   | 当たる         | 成功基準の SC-04 と `opd-index-sample` は、日付を持つ欠品の記録を暦月で数える         | 月間の集計の元を欠品の記録に改め、概要の用途を「推移を確かめる」にした                                              |
| `cop-index-sample`                  | F004                   | 当たる         | GO4 と並行記録の期間は T+9:00 より後                                                  | 切替日の分は終了報告まで、その後の分は当日のうちと期限を分けた                                                      |
| `cop-index-sample`                  | F007                   | 当たる         | ノートが正本のため、試しの行が売上額とつけ残高に入る                                  | 「試し」と書き、確かめた後に線で消す手順と完了条件にした                                                            |
| `nfr-index-sample`                  | F005・F006・F013       | 当たる         | `nfr-reliability-sample`・`nfr-integrity-sample` の指標                               | 代表指標を分冊の指標から選び直した。同じずれがあった操作性も `nfr-usb-002` の誤操作率に合わせた                     |
| `nfr-index-sample`                  | F007・F009・F010・F014 | 当たる         | 分冊の「関連ドキュメント導線」                                                        | 完全性の受入条件を `sac-store-sales` にし、完全性・運用と、照合で見つけた保守性の判断記録を `decision` の項目にした |
| `nfr-index-sample`                  | F008                   | 当たる         | `sac-sample` の `SAC-PERF-01`〜`SAC-PERF-04`                                          | 4 件の受入条件と対応する要件 ID を書いた                                                                            |
| `nfr-operations-rulebook`           | F006                   | 当たる         | [[prj-0001:pjr-grww-kata-undecided-recipe-template]] の判断で `not-needed` に確定済み | 未判断の箇条を、不要とする理由に替えた                                                                              |
| `nfr-reliability-rulebook`          | F007                   | 当たる         | 同上                                                                                  | 同上                                                                                                                |
| `nfr-operations-sample`             | F014                   | 一部だけ当たる | `opd-index-sample` は `OPS` が応答しないとき店番担当が `PO` へ連絡すると定める        | 上げる担当と 15 分の起点を明記した。店番担当も気付かない停止は「判断が要るもの」に書いた                            |
| `opr-access-control-sample`         | F004                   | 当たる         | 区分と期限を操作できるのは `OPS` だけ                                                 | 延長を `PO` の承認と `OPS` の実施に分け、画面の期限の一致を完了条件にした                                           |
| `opr-access-control-sample`         | F007・F011             | 当たる         | `opd-access-control-sample` の監査ログの確認                                          | 当日分の取り消しと緊急権限の間の `DEV` の操作を除くと書いた                                                         |
| `opr-access-control-sample`         | F010                   | 当たる         | `opd-access-control-sample`・`opr-index-sample`                                       | `OPS` を兼ねる人に運用の区分を加える場合を例外にした                                                                |
| `opr-incident-sample`               | F005                   | 当たる         | `opd-incident-management-sample` の周知の表                                           | `OPS` から `PO` への電話の期限・内容・記録を足した                                                                  |
| `pjr-rulebook`                      | F004                   | 当たる         | 同じ決まりが 4 か所にある                                                             | 全体方針の 1 か所にまとめ、「編集可否」の列と重なる箇条・禁止事項を削った                                           |
| `pjr-rulebook`                      | F008                   | 当たる         | `register-item-frontmatter.schema.yaml`                                               | `sources`・`autopilot`・`commit_type`・`commit_scope` を表に足した                                                  |
| `pjr-rulebook`                      | F011                   | 当たる         | rulebook 記述標準                                                                     | 理由が `-` の 4 行に、本文の決まりから導ける理由を書いた                                                            |
| `pm-communication-plan-sample`      | F002・F010             | 当たる         | `prj-stakeholder-register-sample` の開発担当のコミュニケーション要件                  | 設計方針の報告と完了定義の合意の機会を足した                                                                        |
| `pm-communication-plan-sample`      | F012                   | 当たる         | rulebook と template の「反映の証跡」                                                 | 見直しの追従対象を template と同じ 3 列の表にした                                                                   |
| `pm-quality-management-plan-sample` | F009                   | 当たる         | template と `pm-organization-sample`・`pm-raci-sample`                                | 品質方針に、AI Agent の支援の範囲と人間の最終判断を書いた                                                           |
| `prj-charter-sample`                | F001                   | 当たる         | `prj-overview-sample` の中心仮説                                                      | 目的と期待効果の表に、欠品と在庫の無駄の削減を足した                                                                |
| `prj-charter-sample`                | F007                   | 一部だけ当たる | 期待効果の不足は当たる。放置した影響は、rulebook が背景の詳細を概要に置くと定める     | 期待効果を足し、放置した影響は再掲せずに概要を正とする参照へ加えた                                                  |
| `sysd-cross-cutting-policy-sample`  | F003                   | 当たる         | `ifx-api-sample`・`sysd-critical-flows-sample` は明示的な拒否を未受付とする           | scp-ERR-001 の規則・検証・参照と一覧の要約に未受付を足した                                                          |
| `sysd-cross-cutting-policy-sample`  | F005                   | 当たる         | rulebook の、未確認を例外に読み替えない決まり                                         | scp-TIM-001 の例外を「なし」とし、保留は「判断待ちと後続への影響」へつないだ                                        |

### 5.2. 判断が要るもの

- `nfr-operations-sample` F014 の残り: 死活のメールだけで検知し、`OPS` も店番担当も気付かない停止を、`PO` へ届ける手段がない。正本に定めがなく、通知先を新しく決める必要がある。
  - 案 A: 死活のメールを `PO` にも同時に送る。`opd-monitoring-sample`・`opd-index-sample`・`opr-monitoring-sample` の通知先も合わせて直す。
  - 案 B: `OPS` が 15 分以内に確認の返答をしないとき、監視が `PO` へ自動で送り直す。監視の製品にその機能が要る。
  - 案 C: 変えない。来客がなければ記録への影響も出ないとして受け入れ、その旨を書く。
  - お勧めは案 A。監視に新しい機能を求めず、変更は通知先の追加だけで済むため。

### 5.3. 検証

- `npx prettier --check`: `cli` の `docs/en/specdojo` と、`docs/ja/specdojo` の `samples`・`rulebooks` で合格。
- `cli` の `lint:md:changed`（26 ファイル、警告 0 件）と `lint:fm:changed`: 合格。
- `cli` の `index stale-translations --strict`: 467 件すべて最新で、古い翻訳は 0 件。
- `cli` の `tests/docs/specdojo/translations.test.ts`（日英の構造の対応）: 合格。
- 全件のテストは親の検証で、`docs:build` と採点は統合の後に確かめる。

### 5.4. CHANGELOG に書く事項

- 区分: Changed（日本語・英語の文書）
- 文案:
  - `pjr-rulebook` の推奨 Frontmatter に `sources`・`autopilot`・`commit_type`・`commit_scope` を加え、生成物を直接編集しない決まりを 1 か所にまとめた。
  - `nfr-operations-rulebook` と `nfr-reliability-rulebook` で、`recipe`・`template` を不要とする理由を明記した。
  - 完成例 10 件（`bds`・`cop-index`・`nfr-index`・`nfr-operations`・`opr-access-control`・`opr-incident`・`pm-communication-plan`・`pm-quality-management-plan`・`prj-charter`・`sysd-cross-cutting-policy`）の指標・手順・導線を、分冊や方針の文書に合わせた。

### 5.5. 申し送り

- `nfr-index`・`nfr-integrity`・`nfr-performance`・`nfr-security-safety`・`nfr-maintainability` の rulebook にも、宣言は `not-needed` で本文は未判断とする同じ矛盾が残る。今回の 13 文書の外のため直していない。今回と同じ文に替える別の項目の起票を勧める。
- `atc`・`dmd-index`・`etc`・`itc`・`stc`・`utc`・`utc-index` の rulebook も、宣言は `not-needed` で本文は未判断とする。本文は PJR-WYTX での判断を待つと書いており、その結果との照合はしていない。

## 6. 関連ドキュメント

- 元の採点の項目: [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
- `recipe`・`template` を不要とした判断: [[prj-0001:pjr-grww-kata-undecided-recipe-template]]
