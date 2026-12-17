---
specdojo:
  id: prj-0001:pjr-6a5c-docs-round2-lifecycle-schedule
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-17T14:54:16Z"
  completed_at: "2026-12-17T16:18:00Z"
  conclusion: 4 文書の 2 回目の手直しを cli の develop へ取り込んだ（1530afc）。判断が要る指摘は対応結果に残した。
  derived_from:
    - PJR-C5HG
  commit_type: docs
  commit_scope: guides
---

# PJR-6A5C ガイドの 2 回目の手直し（plan と result・schedule・ユースケース・成果物リファレンス）

## 1. 概要

再採点で残った指摘を、実装と正本に照らして直す

## 2. 入力

- 利用者の承認（indie、2026-12-16・2026-12-17）: 採点の指摘の手直しと、手元の develop への取り込み。0.19.0 に含める
- 1 回目の手直しは track doc-grade-1216 で済んだ。タスクの開き直しは人の操作が要るため、2 回目は todo で流す

## 3. 完了条件

対象: `cli:docs/ja/specdojo/guides/` の `plan-result-lifecycle-guide`・`schedule-operation-guide`・`use-case-guide` と、`cli:docs/ja/specdojo/references/deliverables-reference.md`。

- 指摘の正本は `docs/ja/projects/prj-0001/execution/grade/results/cli/` の対象文書の記録（`specdojo.<文書名>.yaml`）と、同じ記録が指す `criteria/` の完了条件の詳細である。blocker と major をすべて直し、minor は同じ箇所か、誤りが明らかなものを直す。
- 直す前に、実装・schema・ほかの正本に照らす。誤った指摘は直さず、理由を対応結果に書く。決まりの意味を変えないと解けない指摘、文書の分割や追加が要る指摘は直さず、「判断が要る指摘」として選択肢を対応結果に書く。
- 分量を増やして解かない。同じ説明は 1 か所にまとめ、ほかは章タイトルで参照する。外した説明は、参照先に同じ情報があることを確かめる。
- ID・ファイル名・status・見出しの名前と、対象以外の文書は変えない。`CHANGELOG.md`・`package.json`・保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に文案を書く。
- 文書の検査は親の検証で確かめる。採点はオーケストレーターが流すため、流せないことを理由に未完了としない。
- `deliverables-reference` の型の列が生成処理で作られている場合は、配列で宣言された sample も出るように生成処理とテストを直し、生成し直す。手で書いた表なら表を直す。
- `use-case-guide` の `vp-qe-config-validity`（未解決の目印）は、目印を説明として書いている箇所か、実際の未決かを見分ける。説明ならインラインコードで囲み、未決なら解消するか理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                                                  | 担当               | 状態 | メモ                                              |
| --- | --------------------------------------------------------------------- | ------------------ | ---- | ------------------------------------------------- |
| 1   | 4 文書の採点の指摘を、実装・schema・正本と照らす                      | DEV                | done | 誤った指摘はなかった                              |
| 2   | `plan-result-lifecycle-guide` を直す                                  | DEV                | done | major 2 件（`exec plan --task` の置き場）を含む   |
| 3   | `schedule-operation-guide` を直す                                     | DEV                | done | major 3 件（checkpoint 前の停止からの再開）を含む |
| 4   | `use-case-guide` を直す                                               | DEV                | done | major 1 件（未解決の目印）を含む                  |
| 5   | 型の列の生成処理とテストを直し、`deliverables-reference` を生成し直す | DEV                | done | major 2 件（配列の sample）を含む                 |
| 6   | 対象 4 文書を再採点する                                               | オーケストレーター | open | 採点はオーケストレーターが流す                    |

## 5. 対応結果

### 5.1. 実施内容と成果物

成果物は `cli:docs/ja/specdojo/` の 4 文書と、`cli:src/docs/deliverables-reference-kata.ts` およびそのテストである。ID・ファイル名・status・見出しの名前は変えていない。

- `plan-result-lifecycle-guide`: `exec plan --task` は新しい run を作らず `fixed` の `plan.md` を上書きすることを、run ID・生成ルール・再実行の各節で書き分けた。生成ルールの表に `exec run --deliverable`・`--worktree`・`--auto` を足した。配置の検査とパス長の例外を箇条書きに分け、検査から除く記録に `jobs/seeds/` を足した。`item-named-runs` 段と human のタスクの重複した説明を 1 か所にまとめた。
- `schedule-operation-guide`: checkpoint 前に止まった場合は、claim が取り消されて `todo` に戻るため `exec run` をやり直し、merge 前に止まった場合は `exec resume` する、と書き分けた。`exec scheduler` が `--by` のメンバー定義の `scheduler_strategy` を先に使うことを足した。採点の指摘に加えて、plan を確認してから実行する例のパスを、実装どおり `fixed/plan.md` に直した。
- `use-case-guide`: 未解決の目印 2 件を外した（「未解決の目印の扱い」を参照）。CVR・機能要件・権限範囲・Unity の設計とテストの書き場所を各 rulebook に合わせ、Unity の設計書の名前と件数を対話・一覧・コマンドでそろえた。decision の完了手順を共通の節へ移し、register の種別の表を登録簿運用ガイドへの参照に替えた。
- `deliverables-reference`: 型の列は生成処理で作られているため、配列で宣言された sample も `sa:<名前>` のリンクで出るように直し、生成し直した。`opd-<term>` の 3 件と `opr-<term>` の 7 件が出る。未整備の型は `te:—` のように種類を添える形に変えた。推奨ファイル名を各 rulebook にそろえ、レビュー観点の行、ドメイン別 template の説明、トレーサビリティへの参照を足し、テストの進め方の再掲を参照に替えた。

### 5.2. 未解決の目印の扱い

`use-case-guide` の目印は、記法の説明ではなく、用途別のひな型と Unity スターターが提供された後に手順を足すという作り手の覚え書きだった。ガイドはひな型を前提とせずに完結しており、読者が決める事項ではないため外した。「用途別ひな型は提供していない」という説明は残した。方針の決定は [[prj-0001:pjr-rtd5-starter-templates]]、提供後に足す手順は [[prj-0001:pjr-gq14-use-case-product-conversation-flow]] の対応結果に残っている。

### 5.3. 直さなかった指摘と理由

誤りとして退けた指摘はない。次の 2 件は「判断が要る指摘」とした。

### 5.4. 判断が要る指摘

どちらも文書の分割か移動が要るため直していない。選択肢 A は現状のまま置く案である。

| 文書と指摘                                  | 内容                                                                                                 | 選択肢 B                                                                                                           |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `plan-result-lifecycle-guide` F004（minor） | 「既存記録の移行」は、版を上げる時だけ使う手順で、日常の plan と result の説明とは読者と時機が異なる | 「記録の移行」のガイドへ分け、`record-event-versioning-guide`・`exec-operation-guide` などの章参照とカタログを直す |
| `plan-result-lifecycle-guide` F005（minor） | npm tarball からの導入確認は、SpecDojo 本体の開発者だけが行う                                        | 本体の開発者向け文書（`cli:CONTRIBUTING.md` など）へ移す                                                           |

### 5.5. CHANGELOG に書く事項

文案（「不具合修正」の節）:

- `specdojo build --only index` が更新する成果物リファレンスの「型」の列に、rulebook が配列で宣言した sample が出ず、未整備の `—` になっていた不具合を直しました。複数の sample は `sa:<名前>` のリンクで並びます。未整備の型は `te:—` のように種類を添えて示します（PJR-6A5C）。

文案（「変更」の節）:

- ガイドの説明を実装に合わせて直しました。`exec plan --task` は `runs/schedule/<タスク ID>/fixed/plan.md` を上書きすること、自動実行が checkpoint の前に止まったときは `exec resume` ではなく `exec run` をやり直すこと、`exec scheduler` はメンバー定義の `scheduler_strategy` を先に使うことを書いています（PJR-6A5C）。

### 5.6. 残課題

- 対象 4 文書の再採点（オーケストレーターが流す）。
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md` の「完了済みタスクをtodoに戻す」に、次の `exec plan` / `exec run` で新しい run を生成するという説明が残る。`exec plan --task` は `fixed` を上書きするため誤りだが、対象外の文書のため直していない。
- PJR-RTD5 と、リポジトリの構成を決めた後続の decision は、フォローアップの todo を未起票としている。ひな型の提供後に `use-case-guide` へ手順を足す作業も、起票するかを人が決める。

## 6. 関連ドキュメント

- [[prj-0001:pjr-c5hg-doc-grade-1216]]: 起票の元になった採点の項目
- [[specdojo:plan-result-lifecycle-guide]]・[[specdojo:schedule-operation-guide]]・[[specdojo:use-case-guide]]・[[specdojo:deliverables-reference]]: 直した文書
- [[specdojo:exec-operation-guide]]・[[specdojo:register-operation-guide]]・[[specdojo:cbt-policy-rulebook]]: 再掲をやめて参照した正本と、残課題の対象
- [[prj-0001:pjr-rtd5-starter-templates]]・[[prj-0001:pjr-gq14-use-case-product-conversation-flow]]: ひな型の方針と、提供後に足す手順の記録
