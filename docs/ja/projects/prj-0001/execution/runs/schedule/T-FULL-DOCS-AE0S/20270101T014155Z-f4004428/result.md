---
specdojo:
  id: prj-0001:xer-t-full-docs-ae0s-20270101t014155z-f4004428
  type: exec-result
  task_id: T-FULL-DOCS-AE0S
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-AE0S/20270101T014155Z-f4004428/plan.md
  started_at: "2027-01-01T01:42:08.334Z"
  completed_at: "2027-01-01T01:54:50.289Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/060-non-functional-requirements/nfr-usability.md
---

# Edit Result

## 1. 実施内容

- `nfr-usability.md` の採点指摘のうち F001〜F006 と F008 を直した。
- F007 と F009 は、PO などの承認や決定が要る部分を判断が要る指摘として申し送る。`nfr-usb-003` の上限値は置かず、上限を選ぶ考え方と集める記録を足した。`nfr-usb-004` は SC-03 の作業時間の上限が決まるまで承認できない。
- F009（major）は一部が残る。PO が未承認の仮の基準の `_ASSUMPTION_` を残したため、再採点でも指摘が残る見込みである。
- 本文の分量は executor の手元の数え方で 5,828 字（sample の約 1.50 倍）で上限の付近にあり、F006 が解消したかは再採点で確かめる。
- runner の検査は、適用されたものがすべて passed だった。

## 2. 変更ファイル

- `cli:docs/ja/product/060-non-functional-requirements/nfr-usability.md`: `nfr-usb-003` の上限を選ぶ考え方と記録の収集を追加し、端末や Git の未経験者への基準の要否は `_UNDECIDED_` に書き直した。`sac-usability` と `clis-index` を wikilink に替え、受入条件の行の対象から `nfr-usb-003` を外した。`nfr-usb-006` の分母の決め方と `--force` 系の操作の扱いを明記した。重複する説明や導線の行を削除・統合した。

## 3. 申し送り

- 判断が要る指摘（F009・major、一部残り）: 指摘された行の `_ASSUMPTION_` は、`sac-usability` の未決の扱いに合わせて `_UNDECIDED_`（端末や Git の未経験者への基準の要否）に書き直した。`nfr-usb-001`（100%）と `nfr-usb-002`（10 分以内）の `_ASSUMPTION_` は PO が未承認の仮の基準なので残した。機械の検査は `_ASSUMPTION_` があると major を出すため、再採点でも残る見込み。次の行動: PO が最初の測定の前に、2 つの基準と `nfr-usb-002` の起点を承認し、承認後に目印を外す。
- 判断が要る指摘（F001・F007）: `nfr-usb-003` の上限は、宣言された資料に根拠がないため候補値を置かなかった。代わりに、上限を選ぶ考え方（実測の率、やり直しの時間、失った記録や成果から、利用を続ける妨げにならない率を選ぶ）と、その記録を集めることを足した。次の行動: PO が考え方を確かめ、最初の被験者の 2 週間の記録がそろったときに上限を決める。`nfr-usb-004` は、PO と PM が SC-03 の作業時間の上限を決めるまで承認できない。
- F002・F003: `sac-usability` と `clis-index` が実在することを確かめ、wikilink に替えた。受入条件の行は、`sac-usability` に合わせて `nfr-usb-003` を対象から外した。
- F004〜F006（削除・統合の記録）: `nfr-usb-004` の備考の決定者と正本の説明は、未決の表と導線に任せた。「1 人でも…fail」の言い直しは `nfr-usb-001`・`nfr-usb-002`・`nfr-usb-004` の測定方法から削り、要件一覧の「全員」「全被験者」に任せた。`nfr-usb-002` の「終点に達しない場合も fail」は残した。ほかに、表の前置き文、`nfr-usb-002` の起点の重複、測り直しの重複文、「失敗した」だけの表示の補足、導線の PJR-YKQN と `sysd-cross-cutting-policy` の行（本文にリンクがある）を削り、PJR-PZVF の段落は測定・検証方法の冒頭へまとめた。本文は手元の数え方で 5,828 字（sample の約 1.50 倍）で、上限の付近のため再採点で確かめる。
- F008: `nfr-usb-006` の分母は備考の定義で決めると明記し、`--force-restart` と `exec worktree remove --force` は worktree の破棄の例とした。`schedule strategy generate` などほかの `--force` は、作り直せない未 commit の内容を上書きしうるなら含める。`sac-usability` の「定義に当たるものは一覧に入れる」と同じ扱い。QE による一覧の洗い出しは同書の `_TODO_` のまま。
- 参照の判断: 指摘を正本に照らすため、`sac-usability`、`clis-index`、成功基準と受入条件の SC-03、Quick Start ガイド、exec worktree 運用ガイド、`nfr-index` の該当箇所と、採点の目印の検査の実装を読んだ。sample は形式と分量の比較だけに使った。
- ほかの文書の食い違い（未修正）: `nfr-index` は `nfr-usability` を「未作成」としている。次の行動: 分冊の一覧の作成状態を更新する。
- 型の気づき: 文書の ID は `specdojo:nfr-recipe`、箇所は「決まっていない値」と「仕上げチェック」。暫定の基準に `_ASSUMPTION_` を付けるよう求めるが、成果物の採点の `vp-qe-config-validity` は `_ASSUMPTION_` が残ると major にする。そのため recipe に従った未承認の仮の基準は、承認まで必ず major になる。直し方の案: 決める時機と決める役割が書かれた `_ASSUMPTION_` は note か minor に下げるか、仮の基準の目印の使い方を recipe と採点でそろえる。
- 作業用の `tmp/fix.py`（project の worktree の `tmp/` 配下）は、`python3` の実行も削除も許可されず、未実行のまま残っている。commit の対象外。

## 4. 進め方と型の適用

指摘は正本に照らして直した。照合のため、`sac-usability`、`clis-index`、成功基準と受入条件の SC-03、Quick Start ガイド、exec worktree 運用ガイド、`nfr-index` の該当箇所と、採点の目印の検査の実装を読んだ。これらには plan の宣言された参照範囲に明示のない資料が含まれる。sample は形式と分量の比較だけに使った。rulebook と recipe の使い分けの詳細は executor の報告に記載がないが、型の気づきとして `specdojo:nfr-recipe` の指摘がある。 未解消の指摘と次の行動は次のとおり。 - F009: `nfr-usb-001`（100%）と `nfr-usb-002`（10 分以内）の `_ASSUMPTION_` は PO が未承認のため残した。PO が最初の測定の前に 2 つの基準と `nfr-usb-002` の起点を承認し、承認後に目印を外す。 - F001・F007: `nfr-usb-003` の上限は宣言された資料に根拠がないため候補値を置かなかった。PO が追加した考え方を確かめ、最初の被験者の 2 週間の記録がそろったときに上限を決める。`nfr-usb-004` は PO と PM が SC-03 の作業時間の上限を決めた後に承認する。 削除・統合の根拠は次のとおり。`nfr-usb-004` の備考にあった決定者と正本の説明は、未決の表と導線に任せた。「1 人でも介助が要れば fail」の言い直しは、要件一覧の「全員」「全被験者」に任せて測定方法から削った。`nfr-usb-002` の「終点に達しない場合も fail」は残した。ほかに表の前置き文、重複する起点と測り直しの文、補足、導線の行を削り、PJR-PZVF の段落は測定・検証方法の冒頭へまとめた。 F008 では、`--force-restart` と `exec worktree remove --force` を worktree の破棄の例とした。ほかの `--force` は、作り直せない未 commit の内容を上書きしうるなら分母に含める扱いとした。QE による一覧の洗い出しは `sac-usability` の `_TODO_` のままである。
