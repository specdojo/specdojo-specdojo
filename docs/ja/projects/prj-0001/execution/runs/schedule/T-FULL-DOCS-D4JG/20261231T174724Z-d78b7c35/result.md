---
specdojo:
  id: prj-0001:xer-t-full-docs-d4jg-20261231t174724z-d78b7c35
  type: exec-result
  task_id: T-FULL-DOCS-D4JG
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-D4JG/20261231T174724Z-d78b7c35/plan.md
  started_at: "2026-12-31T17:47:39.706Z"
  completed_at: "2026-12-31T23:35:03.834Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/060-non-functional-requirements/nfr-usability.md
---

# Edit Result

## 1. 実施内容

- `nfr-usability.md` を型に沿って新規に下書きした。6 要件（`nfr-usb-001`〜`nfr-usb-006`）に指標・基準・測定方法・判定者を置いた。根拠の無い基準は `_ASSUMPTION_` か `_UNDECIDED_` とし、決める時機と役割を示した。`status` は `draft` のままである。
- 対象ファイルは整形して `markdownlint` の指摘が 0 件だった。runner の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` は通った。

## 2. 変更ファイル

- `cli:docs/ja/product/060-non-functional-requirements/nfr-usability.md`: 操作性要件を新規に下書きした。初めて使うシビックテックの参加者と途中から引き継ぐ参加者を対象に、手順での迷い・誤操作による記録や成果の喪失・教え直しの手間を防ぐ基準を定めた。要件は `nfr-usb-001`〜`nfr-usb-006` の 6 件である。

## 3. 申し送り

- 任された範囲と根拠: 人が書いた文脈（`_CONTEXT_`）は無く、外部調査は行っていない。根拠は、代替案比較の D-01「適応性」（カタログの note の指定）、成功基準の SC-03、PJR-YKQN の v1.0.0 の条件、Quick Start ガイドの「最初の 10 分の目標」、横断ルールの `scp-ERR-001`、exec worktree運用ガイドの「破棄前の退避」から取った。
- `PO` の判断待ち（最初の測定の前）: `nfr-usb-001` の完了率 100% と、`nfr-usb-002` の 10 分以内は仮の値である。100% は PJR-YKQN の「1 人以上が独力で導入」を全員と読んだもの、10 分は Quick Start ガイドの目標で、起点を `init` の起動としたのは本書の仮置きである。
- `PO`・`PM` の判断待ち: `nfr-usb-003` の誤操作率の上限は最初の被験者の 2 週間の記録がそろったときに `PO` が、`nfr-usb-004` は SC-03 の作業時間の上限として代表試行の開始前に `PO` と `PM` が決める。決まるまで値の記録だけとし、判定しない。
- `PO`・`BA` の判断待ち: 初めての利用者は端末と Git の commit の意味を知っていると仮定した。端末や Git を使ったことがない人の基準を分けるかは、代表試行の参加者が決まったときに決める。
- 隣の文書の更新（今回の対象外）: `nfr-index` は操作性の分冊を「未作成」としているため、分冊一覧の備考、カテゴリ一覧の代表指標、導線の表を直す。同書は `cbt-contracts` と `cbt-policy` も未作成としているが、どちらも `draft` で存在する。
- 隣の文書の更新（今回の対象外）: `cbt-contracts` の母集団と「サービスの品質」に `nfr-usb-001`〜`nfr-usb-006` の行を足し、「正本の 7 分冊が未作成」の記述を直す。`cbt-policy` の「契約の分け方」と「人が確かめるもの」にも操作性の行を足す。
- 未確認: 実際のエラー表示の全種類と、破壊的操作の全件の洗い出しは行っていない。`nfr-usb-005`・`nfr-usb-006` の測定として `QE`・`UX` が行う。`exec worktree remove` が失うものと `--force` を示して止まるかも、実際の表示では確かめていない。
- 型の気づき 1: `specdojo:nfr-usability-rulebook` の「本文要件」と「関連ドキュメント導線」、`specdojo:nfr-usability-template` の導線の表は、画面を `uis-*` だけで示している。CLI が主な題材では操作とエラー表示の正本が `clis-*` になり、置き場所が無い。直し方の案: 「画面仕様（`uis-*`）または CLI 仕様（`clis-*`）」とし、template に CLI 仕様の行を足す。
- 型の気づき 2: `specdojo:nfr-usability-rulebook` の「操作性要件一覧」は、`基準` を数値と単位か網羅条件で書くとしており、未決の値の書き方が無い。`specdojo:nfr-recipe` の「決まっていない値」は `_UNDECIDED_` を置いて備考に書くとしている。直し方の案: rulebook に、未決なら `_UNDECIDED_` と決まるまでの判定のしかたを備考に書く例外を足す。
- 適用外の検証: `specdojo catalog validate`（成果物の変更は cli リポジトリの docs/ja/product/ だけで、docs/ja/projects/ に及ばない）
- 適用外の検証: `npm run validate:history-links`（個票・plan・result などの履歴蓄積ファイルを変更していない）

## 4. 進め方と型の適用

`draft` の進め方で下書きした。人が書いた文脈（`_CONTEXT_`）は無く、外部調査は行っていない。型は `specdojo:nfr-usability-rulebook`、`specdojo:nfr-usability-template`、`specdojo:nfr-recipe` を参照した。内容の根拠は、代替案比較の D-01「適応性」（カタログの note の指定）、成功基準の SC-03、PJR-YKQN の v1.0.0 の条件、Quick Start ガイドの「最初の 10 分の目標」、横断ルールの `scp-ERR-001`、exec worktree運用ガイドの「破棄前の退避」である。仮の値は次のとおりで、判定前に確認が要る。`nfr-usb-001` の完了率 100% は PJR-YKQN の「1 人以上が独力で導入」を全員と読んだものである。`nfr-usb-002` の 10 分以内は Quick Start ガイドの目標で、起点を `init` の起動としたのは本書の仮置きである。初めての利用者が端末と Git の commit の意味を知っていることも仮定である。`nfr-usb-003` と `nfr-usb-004` の上限は未決で、`PO`（`nfr-usb-004` は `PO` と `PM`）が決めるまで値の記録だけとする。
