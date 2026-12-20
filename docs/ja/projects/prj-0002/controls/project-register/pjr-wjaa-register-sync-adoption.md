---
specdojo:
  id: prj-0002:pjr-wjaa-register-sync-adoption
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: question
  item_status: decided
  priority: low
  registered_at: "2026-12-20T07:01:44Z"
  completed_at: "2026-12-20T07:06:45Z"
  conclusion: "A: prj-0002 の登録簿で同期を有効にする。準備は prj-0002 の todo で進める"
  derived_from:
    - prj-0001:PJR-CYD9
---

# PJR-WJAA prj-0002 の登録簿で同期（専用ブランチ）を使うか

## 1. 確認事項

prj-0002 は 2026-12-09 に specdojo-specdojo へ移したとき登録簿の同期を使っておらず、使わないと決めた記録も無い。prj-0001 と同じく sync を有効にするかを決める

## 2. 入力

- 経緯: prj-0001 は 2026-11-25 から登録簿の同期を使う。prj-0002 は旧リポジトリの feature/prj-0002/register-sync が取り込まれないまま、2026-12-09（PJR-S3PZ）に project/prj-0002/develop へ移り、設定に sync が無い。
- 利点: run の統合とオーケストレーターの記帳が同時でも登録簿の commit がぶつからない。prj-0001 と attach の通知の道（専用ブランチをリモートから取り込んで気づく）がそろい、確かめが片方で済む。
- 考えどころ: prj-0002 の規模では今のままでも大きな問題は出ていない。入れるには prj-0002 の設定（保護された設定）を変える。prj-0002 の側で決め、prj-0002 のオーケストレーターが進める。
- きっかけ: prj-0001 の PJR-CYD9（attach の通知）の確かめで、prj-0002 は同期を使わないため通知の道が prj-0001 と違うと分かった（indie、2026-12-20）。
- 仕分け（2026-12-20、specdojo-orchestrator）: 理由: indie が A（同期を有効にする）と回答（2026-12-20）

## 3. 背景

- prj-0002 の設定には `sync` が無く、ほかの project からの起票は prj-0002 の作業ツリーの今のブランチへ直接 commit される（例: 2838e42d3・065d422dc・5ebfa119f は prj-0001 のセッションが prj-0002 の develop に書いた）。
- 作業中の feature ブランチや、run の統合の最中に届くと、混ざったり取り合ったりするおそれがある（2026-12-20 時点では起きていない）。
- 同期を有効にすると、`--commit` の記帳は `project/prj-0002/sync/register` などの専用ブランチへ書かれて origin へ push され、develop へは `register branch-merge` で取り込む（[[specdojo:register-operation-guide|登録簿運用ガイド]] の「同期を導入する」）。

## 4. 回答候補

| 候補 | 内容             | 利点                                                                                                | 懸念                                                                                             |
| ---- | ---------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| A    | 同期を有効にする | 外からの起票が作業中のブランチに入らない。run の統合と記帳がぶつからない。prj-0001 と通知の道が揃う | 保護された設定の変更と専用ブランチの準備が要る。記帳は承認なしに origin の専用ブランチへ送られる |
| B    | 今のまま使わない | 手間が無い。記帳の push もすべて承認を通る                                                          | 外からの起票が作業中のブランチへ直接入るおそれが残る。通知の道が prj-0001 と違う                 |

## 5. 回答・結論

A を採る。prj-0002 の登録簿で同期（`sync.enabled: true`）を有効にする。準備（設定の変更・専用ブランチの作成・取り込みの確かめ）は prj-0002 の todo として起票し、承認のもとで prj-0002 のオーケストレーターが進める。

## 6. 承認

| 項目     | 内容                                                    |
| -------- | ------------------------------------------------------- |
| 回答者   | indie                                                   |
| 回答日   | 2026-12-20                                              |
| 承認方式 | commit（`register close` で `decided` へ遷移）          |
| 証跡     | 対話での indie の回答「A でお願いします」（2026-12-20） |

- 承認方式は既定で `commit`（`register close` により `decided` へ遷移）を用いる。
- 回答が不可逆・高リスク・framework schema 破壊的変更を伴う場合は `PR` 方式で承認し、証跡に PR URL と merge SHA を記載する。

## 7. 関連ドキュメント

- 依頼元: prj-0001:PJR-CYD9
- [[specdojo:register-operation-guide|登録簿運用ガイド]]
- [[specdojo:specdojo-config-reference|設定リファレンス]]
