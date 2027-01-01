---
specdojo:
  id: prj-0001:pjr-sr6q-reflect-business-flow-decisions-1
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-01T13:12:33Z"
  completed_at: "2027-01-01T13:28:04Z"
  conclusion: 7 つの決定を文書へ反映し、PJR-41G1 の残課題 4 件も直した。見直しは Fable で行う
  derived_from:
    - PJR-AE64
---

# PJR-SR6Q 7 つの判断を業務の流れの文書へ反映する

## 1. 概要

PJR-AE64 の決定を文書へ反映し、PJR-41G1 で見つかった参照のずれも直す

## 2. 入力

- PJR-AE64 の「回答・結論」の表
- PJR-41G1 の対応結果の「残課題」4 件（bac-register-lifecycle の参照先、bps-task-selection-preparation の未決、cdfd-exec-cycle の状態遷移の参照、カタログの bps-config-change-apply-verify の概要）
- No.2 の画面の表示は別の todo で実装する。文書には、表示まで実装された後の動きを書く

## 3. 完了条件

- PJR-AE64 の 7 点が、関係する文書（`cdfd-overview`・`cdfd-register`・`cdfd-project-config`・`bps-register-response`・`bps-register-resume-audit`・`bps-init-required`・`bps-init-optional`・`bps-config-change-*`・`stsd-register-entry` など）に反映され、決まった点の `_UNDECIDED_` が消えている。
- 未決で残す 3 点（検証の既定、ID が重複したときに移す側、「プロジェクトの追加」のプロセス ID）に、当面の扱いが書いてある。
- PJR-41G1 の残課題 4 件が直っている。
- 同じ決定について、文書どうしが食い違わない。図を変えたときは、番号と説明が一致している。
- 残った印の一覧と、`ready` にした後に困るかが、対応結果に書いてある。
- 対象の文書の `status` は変えていない。
- `catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業              | 担当 | 状態 | メモ                                                                                 |
| --- | ----------------- | ---- | ---- | ------------------------------------------------------------------------------------ |
| 1   | 7 点を反映する    | DEV  | done | 7 点を反映し、同じ論点を書いている受入条件・ルール・業務イベント・機能一覧も合わせた |
| 2   | 残課題 4 件を直す | DEV  | done | 4 件とも直した                                                                       |

## 5. 対応結果

### 5.1. 7 つの決定の反映

| No（論点）       | 直した文書                                                                                                                                          | 直した内容                                                                                                                                                                                                   |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1（J-01）        | `cdfd-register`・`cdfd-exec-cycle`・`bps-register-response`・`bps-register-resume-audit`                                                            | 対応結果の記録と、履歴の監査・ID の復旧を登録簿の文書に残し、実行サイクル側の流れの一部だと書いた。対応結果の記録は `P-07-02`〜`P-07-04`・`P-11-01` に対応付けた。監査と ID の復旧には個別プロセスを置かない |
| 2（J-02）        | `cdfd-project-config`（`E-01-05` を新設）・`bps-init-optional`（`E-01`）・`bac-init`（C-17・C-21）                                                  | 止めずに続け、足りない provider と割り当てから外したことを画面に出す動きにした                                                                                                                               |
| 3（J-03）        | `cdfd-overview`・`cdfd-project-config`・`bps-config-change-*` の 3 件・`br-agent-config-safety-boundary`・`bac-agent-config-operation`・`bes-index` | 承認者をすべて `PO`、記録先を登録簿の個票、要求の成立を起票の時点にした。図の承認者の名前も変えた（番号は変えていない）                                                                                      |
| 4（J-04）        | `cdfd-project-config`（`E-01-01`）・`bps-init-required`（`S-02`・`E-01`）・`bps-init-optional`・`bac-init`（C-23 を追加）・`sf-index`               | Git hook と main 保護、Dev Container の指定を、書き込む前に止まる条件としてだけ書いた。条件は `src/init/init.ts` で確かめた                                                                                  |
| 5（J-05）        | `cdfd-overview` の適用範囲                                                                                                                          | 自動レビューに通った `todo`・`issue` を runner が完了にする例外を足した                                                                                                                                      |
| 6（J-06）        | `cdfd-register`・`stsd-register-entry`                                                                                                              | type 別の終了先を CLI で制限せず、承認者が確かめると書いた。STSD の `M-01` から、この論点だけを外した                                                                                                        |
| 7（J-07 の一部） | `cdfd-project-config`（`E-12-05`）・`bps-config-change-apply-verify`（`E-02`）・`bac-agent-config-operation`（BAC-09）                              | 自動で戻さず、戻すかは人が判断すると書いた                                                                                                                                                                   |

### 5.2. PJR-41G1 の残課題

- `bac-register-lifecycle`: BAC-08 の根拠を `S-06`・`E-02` に直した。
- `bps-task-selection-preparation`: 登録項目の実行計画は着手時に runner が個票から作ると書き、未決から外した。
- `cdfd-exec-cycle`: 「状態遷移の参照」で、`stsd-task-execution` の対象を Schedule task だけにした。
- 成果物カタログ: `bps-config-change-apply-verify` の概要の反映先から、成果物カタログを外した。

### 5.3. 残った印

変更した文書に残る印をすべて示す。「困る」は、`ready` にした後に受入の判定や設計が止まるものを指す。

| 文書                                                  | 残った印                                                         | `ready` にした後に困るか                                                  |
| ----------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `bps-config-change-apply-verify`                      | 層ごとの検証の既定、agent を起動する検証の要否（2 件）           | 困らない。当面は構成案に書いた検証と、依存の変更の検査を行う              |
| `bps-register-resume-audit`・`bac-register-lifecycle` | ID が重複したときに移す側（各 1 件）                             | 困らない。対象を一意に選べるまで変えない                                  |
| `cdfd-project-config`                                 | 「プロジェクトの追加」のプロセス ID（1 件）                      | 困らない。当面は ID を付けず、`bps-init-required` の流れで扱う            |
| `bps-config-change-proposal-approval`                 | 境界の確かめを独立の段にするか（1 件）                           | 困らない。当面は ARC の確かめとして記録する                               |
| `bps-task-selection-preparation`                      | register 系の範囲選択を扱う業務イベント（1 件）                  | 困らない。当面は `T-02` で受ける                                          |
| `cdfd-exec-cycle`                                     | 人間の完了判断を実行記録にも残すか（1 件）                       | 困らない。現行の記録のしかたが書いてある                                  |
| `stsd-register-entry`                                 | `M-01`: type 別の終了先を除く、業務図にない操作の採否（1 件）    | 困る。その操作を前提とする設計とテストを確定できない                      |
| `bes-index`                                           | 派生生成の要求が重なったときの発生回数（1 件）                   | 重なる場合だけ困る。期待結果を確定できない                                |
| `bac-agent-config-operation`                          | 確認者の割り当て、まとめて反映する指定の扱い、検証の既定（3 件） | 困らない。割り当ては `PO` の合意時に確定し、ほかの 2 件は当面の扱いがある |
| `bac-init`                                            | 確認者の割り当て、C-17 の表示の実装待ち、受入の試行（3 件）      | C-17 だけ困る。PJR-9KDZ の実装まで判定できない                            |

`cdfd-overview`・`cdfd-register`・`bps-register-response`・`bps-init-required`・`bps-init-optional`・`bps-config-change-evaluation`・`br-agent-config-safety-boundary`・`sf-index` に印はない。

### 5.4. 申し送り

- 文書は No.2 の表示が実装された後の動きを書いている。PJR-9KDZ が終わるまで、今の CLI は表示を出さない。
- No.3 の「起票した時点で要求の成立」は、agent の申し送りにも当てはめ、実行記録に残っただけでは成立しないと書いた。違う意図なら `bps-config-change-evaluation` と `bes-index` を直す。
- 対象の文書の `status` は変えていない。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-ae64-business-flow-decisions-1]]、[[prj-0001:pjr-41g1-fix-fable-findings-business-flow-1]]、[[prj-0001:pjr-5mj5-fable-review-business-flow-1]]
- 追跡先: [[prj-0001:pjr-9kdz-init-warn-missing-agent-pair]]
- 影響先: [[cdfd-overview]]、[[cdfd-register]]、[[cdfd-project-config]]、[[cdfd-exec-cycle]]、[[stsd-register-entry]]、[[prj-0001:dct-business-model-bps]]
