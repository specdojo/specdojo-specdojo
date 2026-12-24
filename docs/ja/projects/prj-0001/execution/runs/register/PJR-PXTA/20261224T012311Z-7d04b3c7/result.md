---
specdojo:
  id: prj-0001:xer-pjr-pxta-20261224t012311z-7d04b3c7
  type: exec-result
  task_id: PJR-PXTA
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-PXTA/20261224T012311Z-7d04b3c7/plan.md
  started_at: "2026-12-24T01:23:24.707Z"
  completed_at: "2026-12-24T01:45:49.362Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- SpecDojo の登録簿の業務を題材に、ガイドの流れで事実の台帳と 9 件を作り、突き合わせで見つけた 21 件を直し、1 回目と比べた。1 回目の台帳の漏れ 5 件は 4 件を防ぎ、1 件（A-04 完了日時）は半分残った。食い違い 3 件は 2 件が起きず、I-02（handoff の着手・待ち・確認を断ることが業務フローの例外に無い）はまた起き、突き合わせでも拾えなかった。比べた後に台帳の漏れが 5 件見つかり（1 件は A-04 の残り）、決まりのとおり直していない。変更は cli:docs/ja/trials/specdojo-itself-2/ の 11 ファイル（新規）と個票 PJR-PXTA の作業内容・対応結果・関連ドキュメント。採点と通し読みは行っていない。限界は、台帳の型が 1 回目の漏れを見て直されていること、作成・突き合わせ・比較を同じ agent が行ったこと、1 回目の trial-comparison.md の原文を読めず個票と実行の記録で比べたこと。

## 2. 変更ファイル

- `cli:docs/ja/trials/specdojo-itself-2/bac-register-operation.md`: 追加
- `cli:docs/ja/trials/specdojo-itself-2/bes-item-completed.md`: 追加
- `cli:docs/ja/trials/specdojo-itself-2/bps-inbox-triage.md`: 追加
- `cli:docs/ja/trials/specdojo-itself-2/bps-item-completion.md`: 追加
- `cli:docs/ja/trials/specdojo-itself-2/br-register-completion.md`: 追加
- `cli:docs/ja/trials/specdojo-itself-2/br-register-start.md`: 追加
- `cli:docs/ja/trials/specdojo-itself-2/cdfd-overview.md`: 追加
- `cli:docs/ja/trials/specdojo-itself-2/cdfd-register.md`: 追加
- `cli:docs/ja/trials/specdojo-itself-2/prj-fact-ledger.md`: 追加
- `cli:docs/ja/trials/specdojo-itself-2/stsd-register-item.md`: 追加
- `cli:docs/ja/trials/specdojo-itself-2/trial-comparison.md`: 追加

## 3. 申し送り

- オーケストレーターへ: 9 件を採点し、trial-comparison.md の「同じ数え方の表」の採点の欄と、個票の作業 2（open のまま）を埋める。
- オーケストレーターへ: 一式は cli の専用ブランチ feature/prj-0001/doc-trial-specdojo-itself-2 に置き、develop に入れない。executor は cli の git を読めず、統合先のブランチ名を確かめていない。
- indie へ: 一式の通し読みと、一式を cli の develop に取り込むかの判断。
- indie への問い 8 件（選択肢・お勧め・既存の草案は trial-comparison.md の「indie への問い」。かっこ内はお勧め）: 1 先行が残るとき手での着手を止めるか（警告だけ出す）/ 2 担当・期限・完了条件が無い項目に着手してよいか（agent への依頼だけ完了条件を求める）/ 3 先行や epic の子が残るとき完了を止めるか（警告だけ出す）/ 4 再開で結論・成熟度・夜間実行の承認の印を残すか（承認の印だけ消す）/ 5 仕分けまでの日数と延期の見直し時期を決めるか（決めない）/ 6 todo の完了を決める責任者はだれか（オーケストレーターを使う人）/ 7 理由が空白の仕分けや、無い項目を示した仕分けを断るか（両方断る）/ 8 途中や終わりの状態での起票を認めるか（移し替えのときだけ認める）
- 起票の候補: 直す案 K-01〜K-09（trial-comparison.md の「直す案」）。先に行うなら、K-01（突き合わせの雛形で台帳の条件を 1 行ずつ下流と照らす表を作らせる）と K-02（台帳の recipe で値を触らない処理も数える）。内容を indie が見てから進める。
- 起票の候補: 既存の cdfd-register の E-02-07 は、確定に失敗しても記録を保持すると書くが、今の実装（cli:src/register/register.ts の rollBackFailedCommit）は始める前へ戻す。
- 比べた後に見つかり、直していないもの: 食い違い I-02 と、台帳の漏れ L-01（延期で前の完了日時が残る）・L-02（epic の領域の重複を断る）・L-03（状態の欄が無い個票は未着手として読む）・L-04（共有の送信に失敗したときの扱い）・L-05（別の project への起票で相手の登録簿に未確定の変更があると断る）。
- 突き合わせの範囲: 台帳と 9 件の 10 文書を読んだ。台帳はある。「置き場」は 0 件。直した後は変えた語の検索だけを行い、10 文書の通し読みはやり直していない。
- C-01: 状態 / cdfd-register P-03-04・P-04-01 と図 5.2・5.3 / 実行後の確認の判定を読むプロセスが、完了の規則・業務プロセスと違う / 規則が正しい。P-04-01 へ移す / br-register-completion R-08〜R-12、bps-item-completion T-03 / 直した
- C-02: 状態 / stsd-register-item 共通条件 / 記録者の条件が起票の遷移にかかっていない / 台帳が正しい。T-01〜T-20 にする / 台帳 F-46 / 直した
- C-03: 種類 / stsd-register-item 状態一覧の注記 / note の終わり方の書き方が起票の遷移と合わない / 台帳が正しい。「起票のあとは」にする / 台帳 F-25 / 直した
- C-04: 状態 / stsd-register-item T-10 / 自動の完了で作業内容の表に問題がある場合が無い / 規則が正しい。補足に足す / 完了の規則 R-10 / 直した
- C-05: 条件 / 台帳 F-51、br-register-completion R-05、bps-item-completion 入力 / note の結論は、この操作で書いたものだけを数える / 実装が正しい。4 文書を直す / cli:src/register/transition-commands.ts / 直した
- C-06: 条件 / bps-inbox-triage、cdfd-register の例外 / 相手の版が古いと起票元が残らず受信箱に出ないことが無い / 台帳が正しい。両方に足す / 台帳 F-18 / 直した
- C-07: 条件 / cdfd-register E-01-01 / 別の project からの起票は確定まで行わないと断ることが無い / 台帳が正しい。検出条件に足す / 台帳 F-17 / 直した
- C-08: 条件 / br-register-start の例外 / 夜間の実行が続けて失敗した数の上限で止まることが無い / 台帳が正しい。X-06 を足す / 台帳 F-42 / 直した
- C-09: 条件 / cdfd-register P-01-02 / 終わった項目の内容も直せることが無い / 台帳が正しい。完了条件に足す / 台帳 F-61 / 直した
- C-10: 条件 / bac-register-operation BAC-03 / 着手の規則 R-08・R-09 のケースが無い / 規則が正しい。C-03-5・C-03-6 を足す / br-register-start / 直した
- C-11: 条件 / bac-register-operation BAC-02 / 仕分けの起票が途中で失敗するケースが無い / 業務プロセスが正しい。C-02-7 を足す / bps-inbox-triage E-04 / 直した
- C-12: 条件 / cdfd-register の例外 / 仕分け済み・未着手でない項目の仕分けを断ることが無い / 業務プロセスと台帳が正しい。E-02-02 を足す / 台帳 F-57 / 直した
- C-13: 業務の範囲 / cdfd-register 図 5.1 / 夜間の実行が起票する課題が図に無く、省いた注記も無い / 全体概要と台帳が正しい。注記を足す / 台帳 F-20 / 直した
- C-14: 業務の範囲 / bac-register-operation のメモ / M-05・M-09 の影響が無い / 台帳が正しい。2 行足す / 台帳 M-05・M-09 / 直した
- C-15: 台帳 / 台帳 F-43、bes-item-completed / 自動の完了の記録者が台帳に無い / 実装で確かめ、台帳に足す / cli:src/exec/run/register-post-review.ts / 直した
- C-16: 台帳 / 台帳 F-41、br-register-completion X-01 / 確定しない記帳で先の項目が残ることが台帳に無い / 実装で確かめ、台帳に足す / cli:src/register/register.ts / 直した
- C-17: 台帳 / 台帳 F-48、br-register-start X-05 / 続けて頼んだ途中の失敗のあと残りを始めない既定が台帳に無い / 実装で確かめ、台帳に足す / 台帳 S-06 の実装 / 直した
- C-18: 台帳 / 台帳 F-32・F-39・F-43 / 前の記録とのつながり、同じ仕分けが同時に動かないこと、SpecDojo 自身の変更か確かめられないときの扱いが台帳に無い / 実装で確かめ、台帳に足す / 台帳 S-04・S-14・S-07 の実装 / 直した
- C-19: 台帳 / 台帳 F-28、cdfd-register P-03-01 / 承認の印を外せることと、完了条件を変えたら承認し直すことが無い / 運用ガイドが正しい。両方に足す / register-operation-guide の autopilot の記述 / 直した
- C-20: 用語 / br-register-start、bac-register-operation / 「朝の報告」と「夜間の報告」の 2 通り / 「朝の報告」にそろえる / 台帳 F-49 / 直した
- C-21: 業務の範囲 / cdfd-overview の図、cdfd-register P-03-03 / 夜間の実行が実行の仕組みへ直接頼む線がある / 詳細が正しい。登録簿への「選んだ項目」に直す / 着手の規則 R-12 / 直した
- 適用外の検証: `npm run validate:history-links`（project の package.json にこの script が無い。個票には Markdown リンクを書いていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-PXTA` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                             | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-PXTA` | `cli`      | `feature/prj-0001/doc-trial-specdojo-itself-2` | `exec/prj-0001-PJR-PXTA` | merged    | not applicable | `d669917a846b16b3fa2f6b66491d01b8284c403f` | 2026-12-24T01:46:34.647Z |
| `prj-0001:PJR-PXTA` | `vscode`   | `develop`                                      | `exec/prj-0001-PJR-PXTA` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T01:46:34.647Z |

<!-- markdownlint-enable MD013 -->
