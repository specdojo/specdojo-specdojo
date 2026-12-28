---
specdojo:
  id: prj-0001:pjr-ajcv-operations-kata-recheck
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-28T12:50:02Z"
  due_on: "2026-12-29"
  completed_at: "2026-12-28T13:21:39Z"
  conclusion: 運用の型 8 種を見直した。6 種は確定してよい。cop は時刻の書式 1 語の直し、opd-index は見出し 1 つの決定が残る。
  derived_from:
    - PJR-FCGR
---

# PJR-AJCV 運用の型 8 種を、直した後にもう一度見直す

## 1. 概要

運用設計・運用手順・切替後の運用・切替手順の型 8 種を、直した後の内容で読み、確定してよいかを判定する。

## 2. 入力

- 対象は `opd-index`・`opd`・`opr-index`・`opr`・`otp-index`・`otp`・`cop-index`・`cop` の rulebook・recipe・sample・template（日本語版）
- 前の指摘と決めたことは、PJR-8X6J と PJR-PTCA。直した内容は PJR-FCGR の対応結果

## 3. 完了条件

- 8 種の全文を読み、型ごとに「確定してよい」「直してから確定」「利用者が決める」のどれかと、理由を表で書いてある
- 前の指摘 7 件と決定 3 件が、今のファイルのどの行で反映されているかを示してある
- 直しで生まれた食い違いが、8 種の間と、隣の型（`mip-index`・`mtp`・`dmd-index`・`dmd`）との間に無いかを確かめてある
- 初めて書く人が迷う箇所だけを指摘し、好みの言い換えは挙げない。指摘には、行・困ること・直し方の案がある
- 変えるのはこの個票だけ。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                             | 担当 | 状態 | メモ                                                      |
| --- | ---------------------------------------------------------------- | ---- | ---- | --------------------------------------------------------- |
| 1   | 前の指摘・決定・直した内容（PJR-8X6J・PJR-PTCA・PJR-FCGR）を読む | ARC  | done | 指摘 7 件と決定 3 件を、確かめる項目にした                |
| 2   | 8 種の rulebook・template・sample を全文読む                     | ARC  | done | rulebook 8 件、template 2 件、sample 16 件。recipe は無い |
| 3   | 指摘 7 件と決定 3 件の反映箇所を、今のファイルの行で確かめる     | ARC  | done | すべて反映済み                                            |
| 4   | 8 種の間と、隣の型 4 種との食い違いを確かめる                    | ARC  | done | 直しで生まれた食い違いは 2 件（U1・N1）                   |
| 5   | 型ごとの判定と指摘を対応結果に書く                               | ARC  | done | 変えたのはこの個票だけ                                    |

## 5. 対応結果

読んだのは specdojo-cli の `docs/ja/specdojo/` にある日本語版で、行番号はこの run の worktree の版による。ファイルは `rulebooks/`・`samples/`・`templates/` からの相対パスで示す。

### 5.1. 型ごとの判定

| 型          | 判定           | 理由                                                                                                                                                                                  |
| ----------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `opd-index` | 利用者が決める | F1 の直しは入っている。必須の章の見出し「問い合わせ運用方針（窓口・分類・SLA）」だけが、内部の応答目標を書く章に「SLA」を残す。見出しは確定の後に変えにくいため、今決める（U1）。     |
| `opd`       | 確定してよい   | `based_on` の例は実在する接頭辞だけになった。差分だけを書く決まりと sample 3 件は食い違わない。                                                                                       |
| `opr-index` | 確定してよい   | 初動の期限の語と、手順表の標準列の範囲が、rulebook・template・sample でそろった。                                                                                                     |
| `opr`       | 確定してよい   | 12 章を置く決まり（D1）、禁止事項の当たる分冊、template が作る ID が、rulebook・template・sample 7 件でそろった。                                                                     |
| `otp-index` | 確定してよい   | 見出し・列名・本文・sample が「応答目標」にそろい、残る「SLA」は区別を説明する 1 か所だけである。優先度分類を使う期間も sample に入った。                                             |
| `otp`       | 確定してよい   | `otp-index` と同じ見出しと列名になり、差分だけを書く決まりと sample は食い違わない。                                                                                                  |
| `cop-index` | 確定してよい   | 分冊があるときに書く内容と時刻の基準が rulebook に入り、sample はそのとおりに、対象をまたぐ出来事と判定点だけを持つ。                                                                 |
| `cop`       | 直してから確定 | 分担と時刻の基準は `cop-index` と同じように読める。良い例の時刻の書式 1 語だけが、書式は `cop-index` に従うという直しで足した決まりと、`cop-index` の rulebook の例に合わない（N1）。 |

### 5.2. 前の指摘と決定の反映箇所

| 項目 | 今のファイルの行                                                                                                                                                                                                                                                                                                                         | 結果                                                                                                             |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| F1   | `rulebooks/opd-index-rulebook.md` 79 行                                                                                                                                                                                                                                                                                                  | 分類ごとの応答目標を示し、外部と合意した目標だけを SLA と呼ぶと書いてある。見出し（67 行）は元のまま             |
| F2   | `rulebooks/opd-rulebook.md` 54 行、`rulebooks/opr-rulebook.md` 76 行、`rulebooks/dmd-rulebook.md` 57 行                                                                                                                                                                                                                                  | `issue-*` が無く、登録簿の個票 `pjr-*` になっている                                                              |
| F3   | `rulebooks/opr-index-rulebook.md` 60 行                                                                                                                                                                                                                                                                                                  | 「優先度別の初動の期限」。template（`templates/opr-index-template.md` 66 行）と同じ語                            |
| F4   | `rulebooks/opr-index-rulebook.md` 31 行・73 行、`rulebooks/opr-rulebook.md` 38 行                                                                                                                                                                                                                                                        | 共通規約から手順表の列が外れ、標準列は `opr-index` の手順表のものと書いてある                                    |
| F5   | `rulebooks/opr-rulebook.md` 160〜163 行                                                                                                                                                                                                                                                                                                  | 禁止事項 4 行が、その作業を扱う分冊に限られている。84 行と sample の「`opr-index` 参照」に合う                   |
| F6   | `templates/opr-template.md` 8 行                                                                                                                                                                                                                                                                                                         | `id: _PROJECT_ID_:_LOCAL_ID_`。`templates/opr-index-template.md` 9 行と同じ形                                    |
| F7   | `samples/otp-index-sample.md` 66 行・117 行                                                                                                                                                                                                                                                                                              | 分類を並行記録の開始からクローズまで使い、その後は `opd-index` の優先度に切り替えると書いてある                  |
| D1   | `rulebooks/opr-rulebook.md` 82〜84 行、`templates/opr-template.md` 22 行                                                                                                                                                                                                                                                                 | 12 章を置く決まりのまま                                                                                          |
| D2   | `rulebooks/otp-index-rulebook.md` 18 行・73 行・82 行・97 行、`rulebooks/otp-rulebook.md` 19 行・26 行・60 行・71〜73 行、`samples/otp-index-sample.md` 85 行・89 行、`samples/otp-sample.md` 96〜103 行、`rulebooks/mip-index-rulebook.md` 84 行、`templates/mip-index-template.md` 95 行、`samples/mip-index-sample.md` 130 行・137 行 | 見出し・列名・本文が「応答目標」。「SLA」は `otp-index-rulebook` 18 行の区別の説明だけに残る                     |
| D3   | `rulebooks/cop-index-rulebook.md` 19〜20 行・111 行、`rulebooks/cop-rulebook.md` 19〜20 行・54 行・73〜74 行、`samples/cop-index-sample.md` 13 行・17 行・21 行・37 行、`samples/cop-sample.md` 13 行・17 行・43 行・63 行・76 行・85 行・95 行・105 行・114 行                                                                          | 両方の rulebook に同じ分担がある。sample 2 件は時刻の基準が切替日の 9:00 で、判定の条件は `cop-index` だけにある |

古い語（「SLA目安」「窓口/SLA」「初動 SLA」「手順の記述書式」「（期間・当番・SLA）」「`issue-*`」）は、`docs/ja` と `src` を検索して、`trash/` のほかに残っていないことを確かめた。

### 5.3. 食い違いの確かめ

8 種の間では、次を突き合わせた。直しで生まれた食い違いは U1 と N1 の 2 件である。

- 語: 「応答目標」と「SLA」の使い分け、`opr-index` の「初動の期限」。
- 分担: `cop-index` と `cop` の rulebook と sample、`opr-index` と `opr` の手順表の列と禁止事項。
- 値: `cop-index`・`cop`・`otp-index`・`otp` の sample の時刻・判定点・担当・連絡先・権限の設定・優先度。

隣の型とは、次を突き合わせた。直しで生まれた食い違いは無い。

| 隣の型      | 確かめたこと                                                                                                                                        | 結果                          |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `mip-index` | ハイパーケア方針の「窓口/応答目標」（rulebook 84 行、template 95 行、sample 137 行）と `otp-index` の応答目標。判定点 GO1〜GO4 の条件と失敗時の扱い | 一致する                      |
| `mtp`       | `samples/mtp-sample.md` 75 行・84 行の「9:00 開始から T+2:30 までの 150 分」と `cop-index` の時刻。46 行の権限の設定と `cop` の手順 7               | 一致する。下の違いが 1 件残る |
| `dmd-index` | 取り込み直しを正午の開店前に限ること（sample 20 行）と `cop-index` の GO2                                                                           | 一致する                      |
| `dmd`       | `based_on` の例（rulebook 57 行）、`cop-index`・`cop-cutover-day` への参照（sample 123 行）                                                         | 一致する                      |

直しの前からある違いが 1 件残る。`samples/mtp-sample.md` 84 行と `samples/dmd-sample.md` 89 行は臨時休業の開始時刻を `_UNDECIDED_` とし、9:00 を仮置きとするが、`samples/cop-index-sample.md` 17 行・126 行は 9:00 を仮置きの印なしで書く。書き方の決まりには関わらないため、確定は妨げない。直すなら、`cop-index-sample` 17 行に「`_ASSUMPTION_`: 臨時休業の開始は 9:00 と仮置きする」を足す。

### 5.4. 利用者が決めること

| No  | 型          | 行                                                                            | 困ること                                                                                                                                                                                                                                                | 選択肢                                                                                                                                                                   | お勧め                                                                                                                          |
| --- | ----------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| U1  | `opd-index` | `rulebooks/opd-index-rulebook.md` 67 行、`samples/opd-index-sample.md` 154 行 | 見出しは「SLA」だが、79 行は応答目標を書かせ、sample のこの章は内部の「応答の目標」だけを持ち、54 行で SLA を対象外とする。書く人が、この章の目標を 3 章で SLA に区分するかを迷う。決定 D2 で `otp-index`・`otp` の同じ形の見出しは「応答目標」に変えた | A: 今のまま（F1 の案のとおり）。B: 見出しを「問い合わせ運用方針（窓口・分類・応答目標）」に変える。変えるのは日本語版の 2 行と英語版の同じ箇所で、章の数・順は変わらない | B。見出しは確定の後に変えると作成済みの文書に及ぶため、変えるなら今である。A でも 79 行の説明で読み取れるため、誤りにはならない |

### 5.5. 直すことの一覧

| No  | 型    | 行                                | 困ること                                                                                                                                                                                            | 直し方の案                                                |
| --- | ----- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| N1  | `cop` | `rulebooks/cop-rulebook.md` 74 行 | 良い例の時刻が「T-60m」で、`rulebooks/cop-index-rulebook.md` 76 行の「T+30分」と書式が違う。20 行は書式を `cop-index` に従うと決めたため、分冊を書く人が、単位を「m」と「分」のどちらで書くかを迷う | 「T-60m」を「T-60分」に変える。英語版も同じ書式にそろえる |

### 5.6. 実施内容と残課題

- 読んだ物: rulebook 8 件、template 2 件（`opr-index`・`opr`）、sample 16 件（`opd-index` 1・`opd` 3・`opr-index` 1・`opr` 7・`otp-index` 1・`otp` 1・`cop-index` 1・`cop` 1）。recipe はどの型にも無い。隣の型 4 種は、rulebook・template・sample のうち、直しで変わった語・時刻・判定点・参照に関わる行を検索して読んだ。
- 変更したファイルは、この個票だけである。型のファイルと `status` は変えていない。検査は流していない。
- 残課題: U1 の決定と N1 の直しは、この項目では行っていない。U1 が A なら、`opd-index` はそのまま確定できる。確定してよいとした 6 種は、U1・N1 を待たずに確定できる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-8x6j-kata-pre-confirm-operations]]: 前の指摘 F1〜F7 と選択肢 D1〜D3
- [[prj-0001:pjr-ptca-kata-confirm-batch-3]]: D1〜D3 の決定
- [[prj-0001:pjr-fcgr-operations-kata-fixes]]: 直した内容
- 読んだ型の rulebook: [[specdojo:opd-index-rulebook]]・[[specdojo:opd-rulebook]]・[[specdojo:opr-index-rulebook]]・[[specdojo:opr-rulebook]]・[[specdojo:otp-index-rulebook]]・[[specdojo:otp-rulebook]]・[[specdojo:cop-index-rulebook]]・[[specdojo:cop-rulebook]]
- 隣の型の rulebook: [[specdojo:mip-index-rulebook]]・[[specdojo:mtp-rulebook]]・[[specdojo:dmd-index-rulebook]]・[[specdojo:dmd-rulebook]]
