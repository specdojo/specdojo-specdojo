---
specdojo:
  id: prj-0001:pjr-hk1p-regrade-1224-fix-c
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-23T22:51:16Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T00:22:35Z"
  conclusion: 12 文書の major を仕分け、当たっているものを 11 文書で直した。採点し直しで 8 件が合格し、残る 3 件は indie の判断待ち（J-02・J-04・J-05）である
  derived_from:
    - PJR-TZA8
---

# PJR-HK1P 再採点で見つかった当たっている指摘を直す（プロジェクトの文書）

## 1. 概要

2026-12-24 の再採点で要修正になった文書の重い指摘を本文と照らし、当たっているものだけを直す

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

プロジェクトリポジトリの文書を対象にする。親の項目は PJR-TZA8 で、2026-12-24 の採点の結果を使う。採点はオーケストレーターが流すので、executor は流さない。

- 対象の文書は次のとおりである。
  - `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-data-model-ccd.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/prj-0001.dct-data-model-ccd.yaml`）
  - `docs/ja/projects/prj-0001/020-project-definition/prj-charter.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/prj-0001.prj-charter.yaml`）
  - `docs/ja/projects/prj-0001/020-project-definition/prj-comparison-of-alternatives.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/prj-0001.prj-comparison-of-alternatives.yaml`）
  - `docs/ja/projects/prj-0001/020-project-definition/prj-issues-and-approach.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/prj-0001.prj-issues-and-approach.yaml`）
  - `docs/ja/projects/prj-0001/020-project-definition/prj-scope.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/prj-0001.prj-scope.yaml`）
  - `docs/ja/projects/prj-0001/020-project-definition/prj-stakeholder-register.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/prj-0001.prj-stakeholder-register.yaml`）
  - `docs/ja/projects/prj-0001/020-project-definition/prj-success-criteria-and-acceptance-criteria.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/prj-0001.prj-success-criteria-and-acceptance-criteria.yaml`）
  - `docs/ja/projects/prj-0001/030-project-management/pm-communication-plan.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/prj-0001.pm-communication-plan.yaml`）
  - `docs/ja/projects/prj-0001/030-project-management/pm-organization.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/prj-0001.pm-organization.yaml`）
  - `docs/ja/projects/prj-0001/030-project-management/pm-plan.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/prj-0001.pm-plan.yaml`）
  - `docs/ja/projects/prj-0001/schedule/sch-strategy-launch.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/prj-0001.sch-strategy-launch.yaml`）
  - `docs/ja/projects/prj-0001/schedule/sch-strategy-planning.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/prj-0001.sch-strategy-planning.yaml`）
- 各文書の採点結果にある major の指摘を 1 件ずつ、本文と関係する文書・コードに照らし、「当たっている」「当たっていない」「事実を新しく決めないと直せない」に分けてある。minor は、当たっていて同じ箇所の直しで済むものだけを扱う。
- 当たっている指摘だけを直してある。コードと文書が食い違うときは、今のコードの動きに文書を合わせ、コードは変えない。コードの側が誤っていると思われるものは、直さずに一覧にする。
- 確定済み（`status: ready`）の文書の決まりの意味を変える直しと、事実を新しく決める直しは、変えずに一覧にし、選択肢とお勧めを書く。
- 点数を上げるためだけの言い回しの追加や、文書の量を増やすだけの直しはしない。
- 指摘ごとの仕分け・直した箇所・直さない理由が、対応結果の表にある。
- ID・`depends_on`・リンク・用語集の訳語を変えない。`docs/en/` に対になる英語版がある文書は、英語版も同じ意味に直し、`translated_from` を更新する。
- 整形・lint が通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- `CHANGELOG.md` と保護された設定は変えない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                                     | 担当               | 状態 | メモ                                                               |
| --- | -------------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------ |
| 1   | 12 文書の major の指摘を本文・関係文書と照らして仕分ける | executor           | done | 結果は対応結果の表                                                 |
| 2   | 当たっている指摘を直す                                   | executor           | done | 11 文書を直した。`dct-data-model-ccd.yaml` は直さず一覧にした      |
| 3   | planning の track と milestone を作り直す                | executor           | done | `schedule build --track planning --force`                          |
| 4   | 整形・`exec validate`・`catalog validate`                | executor           | done | lint は親の検証が流す                                              |
| 5   | 直した文書を採点し直す                                   | オーケストレーター | done | 11 件中 8 件が合格。残る 3 件は判断待ちの論点だけ（regrade-1224c） |

## 5. 対応結果

### 5.1. major の指摘の仕分け

「判断待ち」は、当たっているが、事実を新しく決めるか、確定済みの決まりの意味を変えないと直せないものである。案は「判断が要る事項」に書いた。

| 文書                                           | 指摘                   | 仕分け                             | 直した箇所・直さない理由                                                                                                                                                        |
| ---------------------------------------------- | ---------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dct-data-model-ccd`                           | F002・F003・F007・F009 | 判断待ち                           | `ccd-task-execution` の依存に `bdd-routine-definition`・`bdd-job-run` が無く、対象外の理由も無い。`depends_on` は変えない決まりで、対象外とする根拠の記録も見つからない（J-01） |
| `prj-charter`                                  | F004                   | 当たっている                       | ライセンスを「未確定」と「未決事項」から外し、PJR-0120 で MIT に決定済みと書いた                                                                                                |
| `prj-charter`                                  | F005                   | 判断待ち                           | 決裁者が RACI の `A` と違う。どちらに合わせるかは責任の決定である（J-02）                                                                                                       |
| `prj-charter`                                  | F011・F015             | 当たっている                       | 未記入だった「レビュー担当」を、RACI で相談先と品質確認を担う `QE` にした。体制の行の「レビュー担当」も同じにした（minor の F003・F012・F014）                                  |
| `prj-comparison-of-alternatives`               | F003・F004             | 当たっている                       | 追跡先とした PJR-CPZH は完了済みで、未決事項の記録も無い。追跡する項目は未起票で `PM` が起票すると書き直した。起票は残る（J-03）                                                |
| `prj-issues-and-approach`                      | F005・F009             | 当たっている                       | ToDo を未決の初期公開範囲だけにし、ライセンスと受付方法は ACD-D02・ACD-D03 を正とした（minor の F001・F011）                                                                    |
| `prj-scope`                                    | F001・F004・F008・F009 | 当たっている                       | 公開後の期間を「実利用3件を目安」から、確定済みの SC-04〜SC-06 の判定時期（公開後6・9・24か月）への参照にした                                                                   |
| `prj-scope`                                    | F010                   | 当たっている                       | 変更の起案（`PM`）と記録先（登録簿の変更要求・決定記録）を、管理計画の「重大変更」ゲートと RACI に合わせて書いた（minor の F002・F005）                                         |
| `prj-scope`                                    | F014                   | 当たっている                       | 成功基準、課題とアプローチ、憲章へのリンクを足し、文書の無い「初期公開計画」を外した（minor の F013）                                                                           |
| `prj-scope`                                    | F016・F017             | 当たっている                       | 公開日の目印を _UNDECIDED_ にし、決める人（`PO`）と根拠を書いた。日付は決めていない（minor の F011・F015）                                                                      |
| `prj-stakeholder-register`                     | F009・F010             | 当たっている                       | 協働組織の期限を、対応方針と同じ「協働開始時」にした。定期確認の未記入の周期は、要否を各試行の開始前に決めるとするコミュニケーション計画に合わせた（minor の F001・F002・F005） |
| `prj-success-criteria-and-acceptance-criteria` | F001・F015             | 当たっている                       | 未解決の 4 論点に _UNDECIDED_ と、影響する条件・当面の扱いを足した。扱いは管理計画のゲートと品質管理計画の保留の決まりによる（minor の F004・F008）                             |
| `prj-success-criteria-and-acceptance-criteria` | F013・F014             | 一部は当たっている、残りは判断待ち | 「代表試行に合格」「検証に合格」は品質管理計画に定義があるため、参照を足した（minor の F009・F012）。「重大な不一致」「判断と作業が共有」「有効回答」は定義が無い（J-04）       |
| `pm-communication-plan`                        | F002                   | 当たっている                       | 転記先（Schedule、プロジェクト登録簿）と担当 `PM` を書いた（minor の F013・F016）                                                                                               |
| `pm-communication-plan`                        | F003・F004・F010・F012 | 当たっている                       | 代表利用者と協働組織、将来の利用者と貢献者を別の行にし、ステークホルダー ID と登録簿の情報要求を書いた（minor の F006）                                                         |
| `pm-communication-plan`                        | F005                   | 当たっている                       | 協働開始時の確認は登録簿どおり `PM`、試行は従来どおり `BA` と分けた。`PO` の判断材料は `PM` が整理すると、管理計画に合わせて書いた                                              |
| `pm-communication-plan`                        | F009・F019             | 当たっている                       | 進捗の対象者と、課題・リスクを `PO` へ報告する行を足した（minor の F020）                                                                                                       |
| `pm-organization`                              | F006・F007             | 判断待ち                           | 「実行・確認」に、RACI で `R` の `PM` が無く、`I` または `C` の `OPS` がある。どちらに合わせるかは責任の決定である（J-05）                                                      |
| `pm-organization`                              | F014                   | 当たっている                       | 8 つの標準ロールをすべて採用し未採用が無いこと、理由、`owner` に使える集合を書いた。採否はロール定義と RACI の列、理由は「組織モデル」による（minor の F001・F010）             |
| `pm-plan`                                      | F006・F013             | 当たっている                       | 憲章にある本格実行開始の判断を、ゲートの行に足した                                                                                                                              |
| `pm-plan`                                      | F010                   | 当たっていない                     | 割合の指標による指摘である。「正本・報告・見直し」は正本の所在と更新の契機というこのプロジェクト固有の決まりで、共通の標準の再掲ではない                                        |
| `pm-plan`                                      | F016                   | 当たっている                       | 統合管理の表に「根拠」と「証跡・正本」の列を足した（minor の F002）                                                                                                             |
| `sch-strategy-launch`                          | F004                   | 当たっている                       | フローのコメントを実際の 3 段階に直した。隣の「以降は凍結」も `refine-pass` に限った（minor の F005）                                                                           |
| `sch-strategy-planning`                        | F003・F005・F007・F012 | 当たっている                       | PJR-PZZJ で廃棄した `sch-strategy-data-flow` を対象から外し、track と milestone を作り直した。外したタスク ID は `retired_task_ids` に残る                                      |

コードの側が誤っていると思われるものは無かった。対象の文書に英語版（`docs/en/`）は無い。

### 5.2. 判断が要る事項

| No   | 決めること                                                     | 選択肢                                                                                                                       | お勧め                                                                          |
| ---- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| J-01 | 実行の概念クラス図に、定期処理の定義と job run を含めるか      | A: `ccd-task-execution` の `depends_on` と根拠に足す。B: 対象外とし、理由を `note` に書く                                    | A。同じ区分の `cdsd-execution` が両方を含むため                                 |
| J-02 | 詳細計画と成果物体系の決裁者                                   | A: 憲章を RACI に合わせる（管理計画は `PM`、カタログは `BA`）。B: RACI を憲章に合わせて `PO` にする                          | A。成果物ごとの責任の正本は RACI のため。憲章は承認済みなので `PO` の承認が要る |
| J-03 | 代替案比較の未決事項の追跡                                     | A: 未決事項をまとめて `PO` の question を 1 件起票する。B: 論点ごとに起票する                                                | A。どれも比較試行と適用の開始前に決めるため。起票後に項目 ID を本文に書く       |
| J-04 | 「重大な不一致」「判断と作業が共有」「有効回答」の判定の決まり | A: 代表試行の開始ゲートの前に、`BA` と `QE` が案を作り `PO` が決める。B: 今すぐ決める                                        | A。代表課題と試行成果が未決で、今は具体的な基準を作れないため                   |
| J-05 | 組織定義の「実行・確認」の担当                                 | A: 組織定義の「社会課題・価値」「品質・公開」に `PM` を足し、`OPS` は公開の相談先と書く。B: RACI の `R` を組織定義に合わせる | A。RACI のほうが判断ごとに細かく決めているため                                  |

### 5.3. 申し送り

- [[prj-0001:prj-assumptions-constraints-dependencies|前提・制約・依存関係]] の ACD-D02 に、憲章にライセンスの未決の記載が残るという説明がある。憲章を直したので不要になったが、対象外の文書なので変えていない。
- 確定済みの文書を直したので、`PO` に差分の確認をお願いしたい。とくに `prj-scope` の公開後の期間は、確定済みの成功基準に合わせた結果、終わりが SC-06 の公開後24か月とはっきりした。
- `exec validate` に、`sch-strategy-launch.yaml` が track より新しいという警告が出る。コメントだけの変更なので、launch の track は作り直していない。
- 直した 11 文書の採点のし直しは、オーケストレーターが流す。

### 採点し直しの結果（2026-12-24）

直した 11 文書を採点し直し、8 件が合格、3 件が要修正だった。残る major 6 件は、どれも「判断が要る事項」に当たる。

| 文書                                           | 残る指摘         | 対応する判断                                                                                             |
| ---------------------------------------------- | ---------------- | -------------------------------------------------------------------------------------------------------- |
| `prj-charter`                                  | F003             | J-02                                                                                                     |
| `prj-success-criteria-and-acceptance-criteria` | F010・F011       | J-04。「代表試行に合格」は、品質管理計画の側の定義が SC-01〜SC-03・AC-01 に戻るため、合わせて決める      |
| `pm-organization`                              | F006・F007・F008 | J-05。「計画・調整」の費用と時間の上限も、最終判断が `PM`（組織定義）と `PO`（RACI）で違うため、合わせる |

## 6. 関連ドキュメント

- [[prj-0001:pjr-0120-item]]・[[prj-0001:pjr-0121-item]]: ライセンスと受付方法の決定
- [[prj-0001:pjr-pzzj-retire-old-tracks-and-timeline]]: data-flow の strategy の廃棄
- [[prj-0001:pjr-cpzh-prj-comparison-of-alternatives-rework-grade-findings]]: 代替案比較の以前の追跡先
- [[prj-0001:pm-raci]]・[[prj-0001:pm-quality-management-plan]]: 責任と合格条件の照合先
