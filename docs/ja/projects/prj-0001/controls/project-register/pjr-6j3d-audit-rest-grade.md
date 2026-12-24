---
specdojo:
  id: prj-0001:pjr-6j3d-audit-rest-grade
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  owner: DEV
  registered_at: "2026-12-23T22:21:20Z"
  due_on: "2026-12-31"
  block_reason: "integrate failed: cli: pre-integration check failed (no repository was integrated in this attempt): cli: merge conflicts with feature/v0.20.0-i18n: docs/en/specdojo/references/command-reference-delive…"
  derived_from:
    - PJR-FJVR
---

# PJR-6J3D 監査の残りの指摘を直す（採点・追跡・dashboard）

## 1. 概要

3 つの監査の指摘のうち、0.20.0 の前に直さないものを、年末年始のうちに仕分けて直す

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

- 指摘の元は [[prj-0001:pjr-fjvr-audit-0200-docs-quality|PJR-FJVR]] の表の No 4・5・7・12・14・15・18・20・21・22。
- 直す対象は cli の `feature/v0.20.0-i18n` の版。

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする（0.20.0 に入れる）。直す範囲が大きい、または既存の利用者の動きを変えるおそれがあるものは、直さずに理由を書き、0.20.0 の後に回す候補とする。指摘の詳しい内容は、登録簿の監査の個票の表にある。

- 次の指摘を 1 件ずつ、直す・直さない（理由）に分け、直すものを直してある。仕分けと結果を対応結果の表に書く。方針が要ると分かったものは直さず、選択肢とお勧めを書く。
  - PJR-FJVR の No 5・7・12・14・15・18・20・21・22。No 4 は PJR-V6AS で直っているかを確かめ、残りがあれば直す。
- 直したものごとに、起きることを再現するテストを先に足し（小さな一時リポジトリでよい）、直した後に通る。再現できない指摘は直さず、理由を対応結果に書く。
- 画面の文は、`output_locale` の日本語と英語の両方を言語ごとの表に足す。動きや設定が変わる所は、日本語と英語のリファレンスとガイドの両方を合わせ、英語版の `translated_from` を更新する。
- 監査の個票にない問題を見つけたら、直さずに申し送りに書く。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・型検査・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                                     | 担当               | 状態 | メモ                                                 |
| --- | -------------------------------------------------------- | ------------------ | ---- | ---------------------------------------------------- |
| 1   | 指摘を直す・直さないに仕分ける                           | DEV                | done | 仕分けは対応結果の表                                 |
| 2   | 再現テストを先に足し、直す前の失敗を確かめる             | DEV                | done | 壊れた個票の表示だけは、実装の途中で足した           |
| 3   | No 4・5・7・12・14・15・20・21・22 を直す                | DEV                | done | No 12・20・21 は一部だけ                             |
| 4   | 日英のリファレンスとガイドを合わせる                     | DEV                | done | 3 組。英語版の `translated_from` も更新した          |
| 5   | 整形・型検査・関係するテスト・文書の lint を確かめる     | DEV                | done | -                                                    |
| 6   | TypeScript の lint と全件のテストを確かめる              | オーケストレーター | open | 親の検証で流す                                       |
| 7   | prj-0001 の実物で dashboard を作り、表示と時間を確かめる | オーケストレーター | open | executor の権限では、cli の版を project で動かせない |
| 8   | No 12・18・20・21 の残りの扱いを決める                   | オーケストレーター | open | 選択肢とお勧めは対応結果                             |

## 5. 対応結果

### 5.1. 仕分けと結果

| No  | 仕分け     | 結果                                                                                                                                                                                                                   |
| --- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4   | 直した     | PJR-V6AS の後も、一部の指摘だけが外れた場合が残っていた。残った指摘より重い指摘が外れた観点は、level を保って要再確認（`recheck`）に残す                                                                               |
| 5   | 直した     | 採点の時点の rulebook の hash を `source_hashes` の `rulebook` に記録し、`--rulebook-changed` は内容で比べる。記録のない以前の結果は、一斉の採点し直しを避けるため、従来の日時で比べる。利用者の rulebook も対象にした |
| 7   | 直した     | dashboard は、採点の後に本文が変わった結果を verdict 別件数から分けて数え、表に印を付ける。読めない採点結果・登録簿・個票は、件数・ファイル名・理由などを出す                                                          |
| 12  | 一部直した | review plan の鮮度の行に、ルーブリック・rulebook・突き合わせ先の変更は確かめていないと書く。判定は変えていない                                                                                                         |
| 14  | 直した     | 要約と詳細の両方で、文書に当てはまる完了条件だけを数える                                                                                                                                                               |
| 15  | 直した     | `finding_counts` の値と `findings` の要素を読み取りで確かめ、違えばファイル名と場所を示して拒否する                                                                                                                    |
| 18  | 直さない   | project の文書の置き場所を切り替えないことは、設定リファレンスに書かれた今の仕様である。広げるかは方針が要る                                                                                                           |
| 20  | 一部直した | `trace touched` は、根拠にかかるファイルだけを `git show` で読む。`dist` などの生成物は除いていない                                                                                                                    |
| 21  | 一部直した | H1 の検査はコードを除いた本文で行う。行頭の `Finding major line=3:` のように書式の違う指摘は拒否する。`FINDING` の語がない行は、根拠の説明と区別できないためエラーにしない                                             |
| 22  | 直した     | `--unreviewed` は `schedule_path` から読む。schedule がなければ割り当てなしとし、読めなければファイル名と理由を出して止まる                                                                                            |

No 4 で、PJR-V6AS が変えなかった「一部だけ外れたとき」の動きを変えた。完了条件が残りを直すよう求めるためである。

### 5.2. 直していない分の選択肢

| No  | 選択肢                                                                                                                | お勧めと理由                                                                                       |
| --- | --------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 12  | A: 表示だけにする（今回の形）。B: ルーブリックの ID と `source_hashes` も比べ、違えば採点し直す                       | A。B は review の前の採点が増え、費用と既存の利用者の動きが変わる。B にするなら 0.20.0 の後        |
| 18  | A: 今の仕様のままにする。B: `history-links` と文書サイトを `docs/*/projects` に広げる。C: 設定の `base_path` から引く | C を 0.20.0 の後に行う。置き場を 1 か所で決められる。英語の project をどこまで支えるかを先に決める |
| 20  | A: 今のままにする。B: 生成物の置き場を除く設定を足す。C: `dist` などを常に除く                                        | B を 0.20.0 の後に行う。C は記録済みの baseline の hash が一斉に変わる                             |
| 21  | A: 今回の形にする。B: 読めない行が一定数以上なら採点し直す                                                            | A。B は説明の行を誤って数え、正しい採点を捨てるおそれがある                                        |

### 5.3. 再現の確かめ

- 直した指摘の再現テストは、直す前に失敗し、直した後に通った。再現できない指摘はなかった。
- No 7 のうち壊れた個票の表示は、実装の途中で気づいて足した。その時点の版で表示が出ないことを確かめてから直した。
- No 18 は直さないため、テストを足していない。

### 5.4. 変更したもの

- 実装: `cli:src/grade/`、`cli:src/dashboard/`、`cli:src/shared/`、`cli:src/register/item.ts`、`cli:src/trace/touched.ts`、`cli:docs/specdojo/schemas/v1/grade-result.schema.yaml`
- テスト: `cli:tests/src/` の `grade`・`review`・`dashboard`・`trace` と、`cli:tests/helpers/dashboard-locale-fixture.ts`
- 文書（日英）: `command-reference-grade.md`、`command-reference-deliverables.md`、`review-guide.md`

### 5.5. CHANGELOG に書く事項

- 変更: `--rulebook-changed` は、rulebook の採点の日時ではなく内容で選ぶ。以前の結果は、次に採点するまで日時で選ぶ。
- 変更: 重い指摘だけが外れた観点も要再確認になり、verdict は良くならない。
- 変更: `--unreviewed` は `schedule_path` を読み、壊れた schedule があると止まる。
- 変更: `finding_counts`・`findings` の形が崩れた採点結果と、書式の違う `FINDING` を拒否する。
- 修正: dashboard が、採点の後の変更と、読めない採点結果・登録簿・個票を示す。
- 修正: 文書に当てはまらない完了条件を数えない。コードの中の `#` を H1 とみなさない。
- 修正: review plan が、鮮度で確かめていないものを示す。
- 改善: `trace touched` は、根拠にかからないファイルを読まない。

### 5.6. 残課題

- dashboard は採点結果ごとに本文の hash を計算する。prj-0001 の実物での時間は測っていない。
- 監査にない問題（直していない）: `cli:docs/en/specdojo/guides/quick-start-guide.md` の `translated_from` が、日本語の正本より古い。
- 空ファイル `cli:tmp-edit-none` が残っている。[[prj-0001:pjr-zsh6-fix-silent-pass|PJR-ZSH6]] の残りで、この作業では作っていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-fjvr-audit-0200-docs-quality|PJR-FJVR]]: 指摘の元の監査
- [[prj-0001:pjr-v6as-grade-dropped-findings-recheck|PJR-V6AS]]: No 4 の先行の修正
- [[prj-0001:pjr-zsh6-fix-silent-pass|PJR-ZSH6]]: No 4 の残りを見つけた作業
- [[specdojo:command-reference-grade]]
- [[specdojo:command-reference-deliverables]]
- [[specdojo:review-guide]]
