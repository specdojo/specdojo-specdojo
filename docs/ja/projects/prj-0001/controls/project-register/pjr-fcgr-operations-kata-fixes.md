---
specdojo:
  id: prj-0001:pjr-fcgr-operations-kata-fixes
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-28T12:02:19Z"
  due_on: "2026-12-29"
  completed_at: "2026-12-28T12:49:34Z"
  conclusion: 運用の型の指摘 7 件を直し、応答目標の語と、切替手順の全体と分冊の分担を反映した。0.23.0 に入る。
  derived_from:
    - PJR-8X6J
---

# PJR-FCGR 運用の型の指摘を直し、応答目標の語と、切替手順の分担の決定を反映する

## 1. 概要

運用の型 8 種の指摘 7 件を直す。切替直後の運用の「SLA」を「応答目標」に変え、cop-index と cop の書く内容を分ける。

## 2. 入力

- 直すことの一覧と選択肢の全文は、PJR-8X6J の対応結果の F1〜F7 と D1〜D3。決定は同時に起票した decision（題「直しの済んだ型 12 種を確定し、運用の型の決まり 3 件を決める」）で、D1 は A、D2 は B、D3 は B
- D2 の範囲は、内部の応答や復旧の目安を指す「SLA」だけ。対象は `otp-index`・`otp`（rulebook・sample）と、`mip-index` のハイパーケア方針（rulebook・template・sample 2 件）。外部との約束を指す SLA（`opd-index`・`nfr-*`・`etc-index` など）は変えない
- `issue-*` は `opd`・`opr` のほか `dmd-rulebook` の `based_on` の例にもある。同じ直し方を当てる
- 入れる版は 0.23.0

## 3. 完了条件

- 指摘 F1〜F7 が案に沿って直っている。案と違う直し方にしたものは、理由を対応結果に書いてある
- 内部の目安を指す「SLA」が、見出し・列名・本文・sample とも「応答目標」にそろい、残した「SLA」は外部との約束だけを指す。残した箇所と理由を対応結果に書いてある
- 分冊があるときに `cop-index` と `cop` のそれぞれに書く内容が、両方の rulebook から同じように読み取れる。sample 2 件は時刻の基準・担当・連絡先がそろい、同じ手順を二重に書いていない
- 必須の章の数・順と表の列の数を変えていない（D2 の名前の変更を除く）
- 直しで、rulebook・recipe・sample・template の間に新しい食い違いが出ていない。変えた見出しを指す参照も直してある
- 確定済み（`ready`）の型は、参照の整合に要る行だけを直す
- 英語版を同じ内容に直し、翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を、作成済みの文書で直す見出しと列名を含めて書く。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                               | 担当 | 状態 | メモ                                                                     |
| --- | ------------------------------------------------------------------ | ---- | ---- | ------------------------------------------------------------------------ |
| 1   | 指摘 F1〜F7 を直す                                                 | ARC  | done | F7 だけ案と違う範囲にした。理由は対応結果に書いた                        |
| 2   | 内部の目安を指す「SLA」を「応答目標」に変える（D2）                | ARC  | done | `otp-index`・`otp`・`mip-index` と、これを紹介する成果物リファレンスの行 |
| 3   | `cop-index` と `cop` に書く内容を分け、sample 2 件をそろえる（D3） | ARC  | done | 時刻の基準は切替日の 9:00 を T+0:00 とした                               |
| 4   | 変えた見出しと分担を指す参照を直す                                 | ARC  | done | `mip-index-sample`・`dmd-sample`・`otp-index-sample`                     |
| 5   | 英語版を同じ内容に直し、翻訳元のハッシュを更新する                 | ARC  | done | 20 件                                                                    |

## 5. 対応結果

型の日本語版 20 件と英語版 20 件を直した。必須の章の数・順と、表の列の数は変えていない。確定済み（`ready`）の型は変えていない。検査は親の検証で確かめる。

### 5.1. 指摘 F1〜F7

| 指摘 | 直したこと                                                                                                        |
| ---- | ----------------------------------------------------------------------------------------------------------------- |
| F1   | `opd-index-rulebook`: 分類ごとの応答目標を示すこととし、外部と合意した目標だけを SLA と呼ぶと書いた               |
| F2   | `opd-rulebook`・`opr-rulebook`・`dmd-rulebook`: `based_on` の例の `issue-*` を、登録簿の個票 `pjr-*` に変えた     |
| F3   | `opr-index-rulebook`: 「優先度別の初動 SLA」を「優先度別の初動の期限」に変えた                                    |
| F4   | `opr-index-rulebook`・`opr-rulebook`: 手順表の列を共通規約から外し、標準列は `opr-index` の手順表のものだと書いた |
| F5   | `opr-rulebook`: 禁止事項 4 行に、どの対象を扱う分冊に当たるかを書いた                                             |
| F6   | `opr-template`: 作られる文書の ID を `_PROJECT_ID_:_LOCAL_ID_` の形にした                                         |
| F7   | `otp-index-sample`: 優先度分類を使う期間と、`opd-index` の優先度へ切り替える時点を書いた                          |

F7 は、案の「ハイパーケアの期間だけ」ではなく「並行記録の開始からクローズまで」とした。この sample は、ハイパーケアの前の並行記録の期間も同じ分類で扱っており、案のとおりに書くと、その期間の分類が無くなるためである。

### 5.2. 決定 D1〜D3

- D1（A）: `opr` の 12 章は変えていない。
- D2（B）: 内部の目安を指す「SLA」を「応答目標」に変えた。`otp-index-rulebook` に、応答目標は応答と復旧の内部の目安で、外部との約束を指す SLA とは区別すると書いた。
- D3（B）: 両方の rulebook に同じ分担を書いた。`cop-index` は対象をまたぐ出来事と判定点、共通の判定条件・担当・連絡先・実施条件・障害時の判断・周知を持つ。`cop` は対象固有の作業と追加だけを持つ。時刻の基準と書式は `cop-index` で決める。分冊が無い場合は、すべてを `cop-index` に書く。
- D3 の sample: `cop-sample` で正午と前日の閉店の 2 つだった時刻の基準を、`cop-index-sample` の「切替日の 9:00」にそろえた。確定済みの `mtp-sample` が `cop-index` の T+2:30 を参照しているためである。連絡先は店の連絡用グループチャットにそろえ、判定の条件と正本切替は `cop-index-sample` だけに置いた。

### 5.3. 残した「SLA」

| 箇所                                                                                                     | 残した理由                                                                                                         |
| -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `opd-index`（rulebook・sample）、`opd-incident-management-sample`                                        | 外部と合意した目標としての定義と、その対象かどうかの説明のため。問い合わせ運用方針の見出しは F1 の案どおり変えない |
| `otp-index-rulebook` の 1 か所                                                                           | 応答目標と区別するための説明のため                                                                                 |
| `opr-index-rulebook` の `opd-*` の説明、`dct-operations-template`、成果物リファレンスの `opd-index` の行 | `opd` が扱う SLO・SLA を指すため                                                                                   |
| `nfr-*`、`etc-index`                                                                                     | 入力で変えないと決めた範囲のため                                                                                   |
| `imp-operations-rulebook`                                                                                | 確定済みで、影響を調べる対象の名前として SLA を挙げているため                                                      |

### 5.4. CHANGELOG に書く事項

- `otp-index`・`otp`: 見出し「初期増員体制（期間・当番・SLA）」を「初期増員体制（期間・当番・応答目標）」に、表の列「SLA目安」を「応答目標」に変えた。作成済みの文書は、この見出しと列名を直す。英語版の見出しは `Initial reinforced staffing (period, duty roster, response targets)`、列は `Response target`。
- `mip-index`: 移行後ハイパーケア方針の表の行「窓口/SLA目安」を「窓口/応答目標」に変えた。作成済みの文書は、この行の名前を直す。英語版は `Contact point/response target`。template の記入欄は `_CONTACT_AND_RESPONSE_TARGET_` になった。
- `cop-index`・`cop`: 分冊がある場合に書く内容を分けた。作成済みの文書で両方に同じ作業を書いている場合は、対象固有の作業を `cop` だけに残し、時刻の基準を `cop-index` にそろえる。
- `opr-template`: 作られる文書の ID が `<project-id>:<local-id>` の形になる。
- `opr-index`・`opr`: 手順表の標準列は `opr-index` の手順表だけに当たる。`opr` の禁止事項は、その対象を扱う分冊だけに当たる。
- `opd`・`opr`・`dmd`: `based_on` の例の `issue-*` を、登録簿の個票 `pjr-*` に変えた。

### 5.5. 残課題

残課題は無い。

## 6. 関連ドキュメント

- [[prj-0001:pjr-8x6j-kata-pre-confirm-operations]]: 指摘 F1〜F7 と選択肢 D1〜D3 の全文
- [[prj-0001:pjr-ptca-kata-confirm-batch-3]]: D1〜D3 の決定
- [[specdojo:cop-index-rulebook]]、[[specdojo:cop-rulebook]]: 切替手順の分担
- [[specdojo:otp-index-rulebook]]、[[specdojo:otp-rulebook]]、[[specdojo:mip-index-rulebook]]: 応答目標の語
- [[specdojo:opd-index-rulebook]]、[[specdojo:opd-rulebook]]、[[specdojo:opr-index-rulebook]]、[[specdojo:opr-rulebook]]、[[specdojo:dmd-rulebook]]: 指摘の直し
