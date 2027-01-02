---
specdojo:
  id: prj-0001:pjr-1tgz-align-integrity-acceptance
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-02T02:27:33Z"
  completed_at: "2027-01-02T04:41:55Z"
  conclusion: 完全性の 3 条件を、作った検査のコマンドで判定する形に直した
  derived_from:
    - PJR-R1YT
  depends_on:
    - PJR-N7JH
    - PJR-BT1W
---

# PJR-1TGZ 完全性の要件と受入条件を、作った検査に合わせて直す

## 1. 概要

nfr-integrity・sac-integrity・契約一覧などの「手段が無い」「未決」の記述を、決定と作った検査に合わせる

## 2. 入力

- 決定: PJR-R1YT の「回答・結論」
- 作った検査: PJR-N7JH と PJR-BT1W の対応結果

## 3. 完了条件

- `nfr-integrity` の `nfr-int-005`・`007`・`008` と `sac-integrity` の `SAC-INT-05`・`07`・`08` が、作ったコマンドと照合の方法で判定できる形になっている。見つけられない限界（run を伴わない変更の記録し忘れ）が要件に書いてある。
- 解けた `_TODO_`・`_UNDECIDED_` が消え、関わる文書（契約一覧・リリースの手順など）に食い違いが無い。読んで変えなかった文書も対応結果に書いてある。
- 受入の結果を合格とは書いていない。判定はリリースの前に行う。
- 型と文書の `status` は変えていない。検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                 | 担当 | 状態 | メモ                                                                                      |
| --- | -------------------- | ---- | ---- | ----------------------------------------------------------------------------------------- |
| 1   | 要件と受入条件を直す | DEV  | done | `nfr-integrity` と `sac-integrity` を直した                                               |
| 2   | 関わる文書をそろえる | DEV  | done | `opr-index` を直した。リリースの skill は保護された設定のため、変更の案を対応結果に書いた |

## 5. 対応結果

完全性の 3 条件を、PJR-R1YT の決定と、PJR-N7JH・PJR-BT1W で作ったコマンドで判定する形に直した。受入の判定は行っていない。判定はリリースの前に `QE` が行う。

### 5.1. 変えた文書

- `cli:docs/ja/product/060-non-functional-requirements/nfr-integrity.md`
  - `nfr-int-005` は `index broken-refs`、`nfr-int-007`・`nfr-int-008` は `exec records audit` で測ると書いた。
  - 未決・未整備の 3 件を並べた「検知の不足」を消し、見つけられない限界（run を伴わない変更の記録し忘れ、commit の前の書き換えと削除、表記だけの違い）に置き換えた。
  - プロダクト文書の ID に project の修飾を付けた参照は、PJR-69MN の決定どおり、参照切れに数えると書いた。
- `cli:docs/ja/product/070-system-acceptance-criteria/sac-integrity.md`
  - `SAC-INT-05`・`SAC-INT-07`・`SAC-INT-08` の操作と判定方法を、コマンドと出力の項目で書いた。
  - 解けた論点 3 件を「メモ / 将来課題」から外した。契約一覧の行の追加だけが残る。
- `cli:docs/ja/product/090-operations/opr-index.md`: 公開の「事前確認」に、安全性と完全性の受入条件の判定を足した。

### 5.2. コマンドの出力だけでは決まらない点

- 参照切れ: 要件は、`exec records prune` で外した記録を指す参照を数えない。コマンドは区別せずに数えるため、Git の履歴で確かめたものを件数から引くと書いた。PJR-44M8 で参照を文字に直せば、引く対象はなくなる。
- 監査証跡の欠落: `Tasks` の分子には、削除された実行 event が入らない。削除があれば event のない変更になるため、`event-deleted` が 1 件でもあれば不合格とした。

### 5.3. 読んで変えなかった文書

| 文書                                                                                           | 変えなかった理由                                                                                             |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| [[cbt-contracts\|契約一覧]]・[[cbt-policy\|テスト方針]]                                        | 完全性は取り込み待ちと書いてあり、「手段が無い」という記述はない。行は、段と関門の対応付けの後に `QE` が足す |
| [[nfr-index\|非機能要件インデックス]]                                                          | 完全性の合格を初期公開の必須とする記述は、決定と合う                                                         |
| [[nfr-security-safety\|機密性・安全性要件]]・[[sac-security-safety\|機密性・安全性の受入条件]] | `SAC-SEC-04` の期限付きの例外は反映済み。`nfr-sec-015` は書き換えの防止で、検知とは分かれている              |
| [[opd-index\|運用方針]]                                                                        | 検査の周期と保管期間は今も未決で、今回の決定の範囲の外                                                       |
| コマンドリファレンス（成果物・exec）、`CHANGELOG.md`                                           | 2 つのコマンドの説明は、作ったときに書いてある                                                               |
| `CONTRIBUTING.md`                                                                              | npm への公開の操作だけを扱い、受入条件に触れていない                                                         |
| [[prj-0001:pm-orchestrator-playbook\|運用メモ]]                                                | リリースの手順は skill `prj-0001-release` に任せている                                                       |

### 5.4. 申し送り

- skill `prj-0001-release`（`.agents/skills/prj-0001-release/SKILL.md`）に、受入条件を判定する段がない。保護された設定のため変えていない。案: 手順 7 の後に「`sac-security-safety` と `sac-integrity` を判定する。完全性では `index broken-refs --project prj-0001` と `exec records audit --project prj-0001 --base <前回の判定に使った commit>` を流し、合否と、判定した `specdojo-specdojo` の commit をリリースの個票に残す」を足す。
- _ASSUMPTION_: 最初の判定では、前回の判定に使った commit の記録がない。前回のリリースを公開した時点の統合先の commit を `QE` が選ぶと `sac-integrity` に書いた。次のアクション: 次のリリースの判定の前に、`QE` が commit を決める。
- 今の文書の参照切れは、PJR-N7JH の計測で 189 件ある。PJR-44M8 で直すまで `SAC-INT-05` は満たせない。
- 契約一覧に `nfr-int-001`〜`nfr-int-008` の行を足す作業は `QE` に残る。

### 5.5. CHANGELOG に書く事項

なし（プロダクト文書だけの変更で、CLI の動きは変わらない）。

### 確かめ（specdojo-orchestrator、2027-01-02）

- 3 文書の差分を読んだ。測り方が `index broken-refs` と `exec records audit` になり、見つけられない限界が要件に書いてある。余分な project 名の付いた参照を数えること（PJR-69MN の 9）も反映されている。合格とは書いていない。
- 残ること: リリースの手順（保護された設定）に受入条件の判定の段を足す案は、indie の承認を得てから反映する。最初の判定の基準の commit は、0.24.0 の判定の前に決める。

## 6. 関連ドキュメント

- 決定の元: [[prj-0001:pjr-r1yt-mandatory-acceptance-gaps]]、[[prj-0001:pjr-69mn-data-model-and-follow-up-decisions]]
- 作った検査: [[prj-0001:pjr-n7jh-count-broken-references]]、[[prj-0001:pjr-bt1w-audit-record-integrity]]
- 要件と受入条件: [[nfr-integrity]]、[[sac-integrity]]
- 公開の手順: [[opr-index]]
- 参照切れの直し: [[prj-0001:pjr-44m8-fix-broken-references]]
