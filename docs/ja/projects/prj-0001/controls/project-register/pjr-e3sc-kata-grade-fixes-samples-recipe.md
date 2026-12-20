---
specdojo:
  id: prj-0001:pjr-e3sc-kata-grade-fixes-samples-recipe
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: BA
  registered_at: "2026-12-20T00:44:17Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T03:09:57Z"
  conclusion: sample 2 件と recipe 1 件を手直しし、3 件とも grade で pass になった。
  derived_from:
    - PJR-AW56
  depends_on:
    - PJR-D1AV
---

# PJR-E3SC grade で needs-work の sample 2 件と recipe 1 件を手直しする

## 1. 概要

PJR-AW56 の sample・recipe の組。pm-risk-register・pm-communication-plan の sample と exec-human-finalize-recipe を、最新の grade の指摘で手直しして grade し直す。

## 2. 入力

- PJR-AW56 を 3 つの組に分けた（indie の判断、2026-12-20）。rulebook の組（PJR-D1AV）の後に流す。

## 3. 完了条件

- 直す範囲: 次の型について、最新の grade の指摘のうち major と明らかな誤りを直す。minor は言い換え・統合を優先する。範囲外の指摘は、直さずに指摘 ID と観点と理由を個票の対応結果に記録する。
- 対象は specdojo-cli の `docs/ja/specdojo/` の sample 2 件（pm-risk-register・pm-communication-plan）と recipe 1 件（exec-human-finalize）とする。
- 対応する rulebook の今の規則に合わせる。rulebook の組の項目が対応結果に書いた食い違いのうち、この組の sample・recipe に当たるものも直す。
- 大きさ: 文書ごとに `wc -c` のファイル全体のバイト数を修正の前後で測り、個票の対応結果に表で残す。上限は修正前の 110%（修正前が 1,000 バイト未満の文書は 130%）とする。上限を超えそうなら追記をやめ、既存の記述の置き換えで直す。
- 静的検査: specdojo-cli で `npm run lint:md`、`npm run lint:fm`、`npm run validate:schema`、`npm run check:kata-column` を通す。YAML の template を変えたときは `npm run validate:schema:yaml` も通す。
- 修正後に対象を grade し直し、verdict が `pass` になることを確かめる。grade はオーケストレーターが統合の後に流し、結果を対応結果に書く。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

- 2 回目（2026-12-20 の grade し直しの結果）: exec-human-finalize-recipe（100）と pm-risk-register-sample（99）は pass。pm-communication-plan-sample（97）の F002（major、`vp-arc-conciseness`）は、文書の運用・検証の章が本文の 31% を占めるという指摘なので、共通の正本（ドキュメントメタ情報標準など）にある運用の記述の再掲を正本への参照に置き換えて 30% 未満にする。あわせて、template の組（PJR-VJ1Z）の grade で見つかった食い違いとして、`dct-sample.yaml` の状態別一覧の `local_id`・`path` の `pjr-by-status` を、テンプレート・rulebook・実装に合わせて `pjr-views-by-status` に直し、yaml-pages の生成物（`samples/generated/dct-sample.md`・`templates/generated/dct-project-management-template.md`）を作り直す。cli の docs と templates に `pjr-by-status` が残っていないことを確かめる。

## 4. 作業内容

| No  | 作業                                                                 | 担当 | 状態 | メモ                                                |
| --- | -------------------------------------------------------------------- | ---- | ---- | --------------------------------------------------- |
| 1   | 最新の grade の指摘を読み、直す範囲を決める                          | BA   | done | 範囲外の指摘は無し                                  |
| 2   | sample 2 件と recipe 1 件を手直しする                                | BA   | done | 3 件とも直した                                      |
| 3   | 修正の前後のバイト数を測り、上限内であることを確かめる               | BA   | done | 全件が上限内                                        |
| 4   | `npm run check:kata-column` を通す                                   | BA   | done | 通った                                              |
| 5   | `lint:md`・`lint:fm`・`validate:schema` を通す                       | BA   | open | 親 runner の検証で確かめる（executor では流さない） |
| 6   | 修正後に 3 件を grade し直し、verdict が `pass` になることを確かめる | BA   | open | grade はオーケストレーターが統合の後に流す          |

## 5. 対応結果

### 5.1. 実施内容

対象は specdojo-cli の `docs/ja/specdojo/` の 3 件。

| 文書                           | 直した指摘                   | 内容                                                                                                                                     |
| ------------------------------ | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `pm-risk-register-sample`      | F001・F002・F004             | RK-001 の完了条件の `_UNDECIDED_` を具体値（20 件、30 秒）に確定した                                                                     |
| `pm-risk-register-sample`      | F003                         | RK-004 の対応方針を「低減（課題へ移管）」とし、完了条件の移管と合わせた                                                                  |
| `pm-communication-plan-sample` | F001・F002                   | 対面結果の転記の重複文を削除。「見直し条件と未決事項」の表と未決事項の文を短くした                                                       |
| `exec-human-finalize-recipe`   | F001〜F005・F008・F009・F010 | 手順 8 を承認（`exec complete` と `exec refresh`）、手順 9 を差し戻し（`exec block`、再 claim）に分け、「build」を `exec refresh` に統一 |
| `exec-human-finalize-recipe`   | F006・F007                   | 各確認の進め方に問いを置き、レビュー観点を表にした                                                                                       |

### 5.2. 大きさ（`wc -c`、バイト）

| 文書                           | 修正前 | 修正後 | 上限  | 判定 |
| ------------------------------ | ------ | ------ | ----- | ---- |
| `pm-risk-register-sample`      | 11837  | 11796  | 13020 | OK   |
| `pm-communication-plan-sample` | 13171  | 12768  | 14488 | OK   |
| `exec-human-finalize-recipe`   | 7003   | 7617   | 7703  | OK   |

### 5.3. 範囲外の指摘

- なし。
- `pm-communication-plan-sample` の F002 は運用・検証の章の割合（32%）の指摘で、章の短縮で対応した。割合が基準（30%）を下回るかは grade で確かめる。
- `pm-risk-register-sample` は非推奨（`deprecated`）のため、直しは指摘の範囲に限った。

### 5.4. 食い違いの確認

- `exec-human-finalize-standard` は「差し戻しでも `exec complete` するとタスクは完了になる」と定めている。recipe は標準に合わせ、後続を止めるときだけ `exec block` を使う手順にした。標準側の差し戻しの扱いの見直しは別項目の判断に任せる。
- rulebook の組（PJR-D1AV）の食い違いのうち、この組の sample・recipe に当たるものはなかった。

### 5.5. 静的検査と grade

- `npm run check:kata-column`: 通った。
- `lint:md`・`lint:fm`・`validate:schema` は親 runner が流す。
- grade の再実行は統合の後にオーケストレーターが流す。結果は後で追記する。

### 5.6. 2 回目の対応

- `pm-communication-plan-sample` F002: 「見直し条件と未決事項」の表を箇条書きに置き換え、情報管理の表の語句を短くした。運用・検証の章（4・5 章）は 3,543 バイトで全体 12,127 バイトの約 29% になった（修正前の 13,171 バイトから 8% 減）。
- `pjr-by-status` は `dct-sample.yaml` にはなく、`dct-project-management-template.yaml` の `local_id` と `path` にあった。`pjr-views-by-status` に直した。生成物 `templates/generated/dct-project-management-template.md` の該当行も同じ名前に直した。`samples/generated/dct-sample.md` には該当がなく変更なし。cli の docs と templates に `pjr-by-status` は残っていない。
- YAML の template を変えたため `npm run validate:schema:yaml` が要る。親 runner の検証に任せる。grade の再実行は統合の後にオーケストレーターが流す。

### 5.7. CHANGELOG に書く事項

- 区分: Changed（文書）
- 文案: リスク登録簿・コミュニケーション計画の sample と human finalize の recipe を、grade の指摘に合わせて直した（承認と差し戻しの手順の分離など）。

オーケストレーターの確かめ（2026-12-20）: 2 回の直しを develop に取り込み、grade し直した。exec-human-finalize-recipe（100）・pm-risk-register-sample（99）・pm-communication-plan-sample（93）が pass。dct-sample.yaml などの cli の型から pjr-by-status は無くなった（prj-0001 の成果物カタログに残る分は別の todo で扱う）。

## 6. 関連ドキュメント

- [[specdojo:pjr-rulebook]]
