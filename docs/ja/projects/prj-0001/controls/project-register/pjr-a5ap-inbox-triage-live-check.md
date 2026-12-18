---
specdojo:
  id: prj-0001:pjr-a5ap-inbox-triage-live-check
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: specdojo-orchestrator
  registered_at: "2026-12-13T00:16:32Z"
  completed_at: "2026-12-18T22:15:55Z"
  conclusion: inbox-triage は agent で 1 件の仕分けが許された記録だけで終わることを確かめた。prj-0001 では使わず、オーケストレーターがセッションの始めと作業の区切りに仕分ける（常時起動の運用）。
  derived_from:
    - PJR-H9JD
---

# PJR-A5AP 受信箱の仕分けを実際の agent で確かめ、prj-0001 で使うかを決める

## 1. 概要

0.17.0 の公開後、仕分けに使う読み取り専用の agent を名簿で決め、受信箱に項目がある状態で orchestrator inbox-triage の dry-run と 1 件の実行を行い、question・handoff の起票と仕分けの記録、受信箱から外れることを確かめる。prj-0001 で routine を有効にするかを決める

## 2. 入力

- PJR-H9JD は 0.17.0 に含める（indie の判断、2026-12-13）。H9JD の close の時点では実際の agent を起こしての確かめをしていない（名簿の agent が未定のため）
- H9JD の残課題: 英語の文書（pjr-rulebook・pjr-index-template・登録簿運用ガイド・コマンドリファレンス）は未翻訳。古い CLI は event の action triage と `origin_project` を読めないため、全台の版をそろえてから使う

- 版の計画（indie、2026-12-17）: 0.19.0 に含める

## 3. 完了条件

- 仕分けの agent は、名簿の読み取り専用（`mode: review`）の `sonnet-review-executor` とする。別の agent にした場合は、その理由を対応結果に書く。
- 受信箱に別の project から届いた open の項目が 1 件以上ある状態で、`orchestrator inbox-triage --project prj-0001 --dry-run` が、その項目を仕分けの対象として示す。材料には、attach の通知の確認（PJR-B9YG・PJR-DAD0）で prj-0002 から起票する項目を使ってよい。
- `--max-items 1` で 1 件を実行し、書かれたのが許された記録（question・handoff の起票、優先度の提案、仕分けの記録）だけで、登録簿以外のファイルが変わっていないこと、仕分けた項目が `generated/pjr-inbox.md` から外れることを確かめる。
- 確かめたことを、agent・CLI の版・かかった時間とともに個票の対応結果に書く。
- 相手側の prj-0002 の CLI が仕分けの記録（triage の event と `origin_project`）を読めるかを確かめる。読めない版なら、版をそろえる必要があることを書く。
- prj-0001 で受信箱の仕分けを使うか（使う場合はいつ流すか: セッションの始め、または routine）を indie が決め、決定を対応結果に書く。

## 4. 作業内容

| No  | 作業                                                 | 担当 | 状態 | メモ                                               |
| --- | ---------------------------------------------------- | ---- | ---- | -------------------------------------------------- |
| 1   | inbox-triage を実際の agent で確かめ、使い方を決める | DEV  | done | 確かめは 2026-12-18、決定は 2026-12-19（対応結果） |

## 5. 対応結果

2026-12-18 の確かめ（オーケストレーターが実施）:

- 材料: prj-0002 のセッションで indie が起票した PJR-1Y83（0.19.0 のリリース前の LP の照合の依頼）。attach の通知（「依頼 1 件（受信箱 1）」）で届いた。
- 仕分けの agent: `sonnet-review-executor`（名簿の `mode: review`）。CLI は開発版（cli の develop、0.19.0 の前）。
- `register branch-merge` の前は、受信箱が develop の作業ツリーに無く、`--dry-run` は 0 件を示した。同期の専用ブランチを develop へ取り込んだ後は、`--dry-run` が PJR-1Y83（prj-0002）を 1 件示した。受信箱は統合ブランチの作業ツリーから読むため、仕分けの前に `branch-merge` が要る。
- `--max-items 1` の実行は 68 秒で終わった。結果: 優先度の案 medium（今は high）、question を 2 件起票（PJR-9BPA: 照合の担当と期限、PJR-EXZS: リンク確認の時期）、PJR-1Y83 の入力に仕分けの記録を 1 行足した。
- 変わったファイルは、登録簿の個票 3 件とイベント 3 件と生成物だけだった。登録簿の外のファイルは変わっていない。PJR-1Y83 は `generated/pjr-inbox.md` から外れた。
- 相手側の prj-0002 は npm の 0.18.0 を使い、仕分けの記録（triage の event・`origin_project`）を読むコードを持つ（0.17.0 で入った）。版をそろえる必要はない。
- 質問の扱い: PJR-9BPA は indie の決定（担当 DEV・期限 12/24）で decided。PJR-EXZS は indie の判断待ち。優先度の案（medium）は採らず、high のままにした（リリースの前提の確認のため）。

残り: prj-0001 で受信箱の仕分けを使うか（使う場合はいつ流すか）を indie が決める。

indie の決定（2026-12-19）: prj-0001 では、受信箱の仕分けはセッションの始めと作業の区切りにオーケストレーターが行う（本文の「始めるとき（受信箱）」の手順）。`orchestrator inbox-triage` の agent は routine として流さない。オーケストレーターは prj-0001・prj-0002 とも常時起動して運用する。数日起こさない運用になったら改めて決める。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
