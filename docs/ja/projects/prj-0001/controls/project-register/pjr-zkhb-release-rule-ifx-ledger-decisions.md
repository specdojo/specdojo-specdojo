---
specdojo:
  id: prj-0001:pjr-zkhb-release-rule-ifx-ledger-decisions
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T11:24:44Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-XRD5
  depends_on:
    - PJR-028X
  commit_type: docs
  commit_scope: docs
---

# PJR-ZKHB 版の決まり・連携仕様の公開・きぬやの台帳を、決まった内容に合わせる

## 1. 概要

indie が決めた、変更をどの版で出すかの 3 点、連携仕様の一覧の公開の記述、きぬやの台帳の M-10・M-11 の扱いを文書に書く

## 2. 入力

- indie が 2026-12-25 の対話で、選択肢の表のお勧めの案を採ると決めた（「全ておすすめで進めてください。」）
- PJR-XRD5 の対応結果 5.3 の 3 点、ifx-index の公開の記述、台帳の M-10・M-11 を 1 つにまとめた。どれも文書だけの直しである
- PJR-028X の採点の指摘（ifx-index F002・F007、台帳 F006）に当たる。同じファイルを触るため、PJR-028X の取り込みの後に流す
- PJR-GVMG Q-15 は案 (a) と決まり、indie が答えた選定理由を PJR-7QX9 に記録した。tsd-index からの参照をここで足す

## 3. 完了条件

- コマンドリファレンスの「安定度の区分（stable / experimental）」に、次の 3 つを足し、既にある 3 行と食い違わない形にまとめる。stable の不具合の直しは、互換を壊さなければパッチ、壊すならマイナー。experimental への機能の追加と、experimental の設定・文書のキーの変更は、パッチで出してよいが、変更履歴に書く。
- `ifx-index.yaml` の「社外へは当面公開しない」を、公開のリポジトリと認証の無い文書サイトで公開している、という実態に直す。未整備・未確認の契約を解消済みとして公開しない、という注意は残す。閲覧の認証は PJR-PST5 で扱うことと食い違わせない。同じファイルの「公開は PO が連携ごとに判断する」は、何の公開かが読み取れる文にする。判断の主体は変えない。
- きぬやの台帳の M-10 と M-11 は、店主が今の仮の値のとおりに答えた、という筋にして事実の章へ移す。書き方は、型の「答えが出たら」の決まりと、答えが出た M-02・M-04 の例に合わせる。M-10 は、画面では直さず、打ち消しと正しい仕訳をファイルで渡して直す。M-11 は、締めの一覧から締め日・版・金額の区分ごとの合計を読み取りだけで取り出せる。M-12 は変えない。
- 台帳の説明文・出どころの表と、M-10・M-11 を使うほかのきぬやの完成例が、直した台帳と食い違わない。直したのは要る所だけにする。
- `docs/en` に対応する文書を同じ内容に直し、`index stale-translations` で古い翻訳が 0 件になる。訳を直さずにハッシュだけを合わせない。
- 文書の `status` は変えない。変えた範囲の整形・lint・schema の検査が通る。
- 全件のテストと `docs:build` は executor が流さない。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に区分と文案を書く（無ければ「なし」）。保護された設定は変えず、要るときは案を対応結果と報告の `handoff` に書く。
- 決めた内容に無い事実や方針を新しく足さない。足さないと書けない所は、選択肢とお勧めを対応結果の「判断が要るもの」に書く。

- `tsd-index` の「補足」の選定理由の説明から [[prj-0001:pjr-7qx9-main-technology-selection-reasons]] を参照し、TypeScript と Node.js・AJV・VitePress・GitHub・複数の agent CLI への対応の理由がそこにあると分かる。理由の文は写さない。記録が無いのは残りの技術だけだと読める文にし、一覧の表は変えない。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-xrd5-experimental-patch-policy]]、[[prj-0001:pjr-h46y-regrade-fix-samples-others]]
