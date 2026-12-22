---
specdojo:
  id: prj-0001:pjr-6q8z-product-docs-grade-r6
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
  registered_at: "2026-12-22T02:03:02Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-VC91
---

# PJR-6Q8Z 製品の文書の採点の指摘を直す（2 回目、実装との食い違い）

## 1. 概要

採点し直し（deliv-r6-1222）で残った重い指摘のうち、実装や設定と食い違うもの（保管場所・routine の再判定・OpenCode の設定例・承認の範囲・役割）を直し、大きくなりすぎた検証の章を縮める

## 2. 入力

- 採点 run-id deliv-r6-1222・deliv-r6c-1222（2026-12-22、opus の採点者）
- 前回の採点者の求めで足した検証の章が、今回は大きさの指標で重い指摘になった。検証の手順は共通の正本への参照にする

## 3. 完了条件

- 採点 run-id `deliv-r6-1222`・`deliv-r6c-1222`（2026-12-22）の重い指摘のうち、実装や設定と食い違うものを直す。対象と指摘は次のとおり。どれも、直す前に実装・設定・関係する文書を読んで当たっているかを確かめ、根拠の場所を対応結果に書く。
  - `sld-specdojo`（F001・F008・F010・F012）: 実在しない `archive/` を旧文書の置き場として載せている。実在する `trash/` の行が無い。`.locks/` を消す条件が、`exec-lifecycle` のロックを取るほかのコマンドを挙げていない。
  - `stsd-routine-run`（F002・F011）: busy で飛ばした回を次の定時で再判定するという規則が、lease が有効な定義の実装と合わない。
  - `tsd-ollama-opencode`（F004・F009・F011〜F013）: モデル名・`small_model`・agent の名前が、今の `opencode.json` と `.opencode/agents/` と合わない。設定例と接続確認のコマンドを今の設定に合わせる。
  - `sysd-orchestrator-agent-settings`（F001）: 状態を変える操作を毎回承認するとしているが、オーケストレーターの指示本文は、任された範囲と記帳を承認なしに行ってよいとしている。指示本文に合わせる。
  - `cdsd-planning`（F004）: 構成の更新の責務を持つ役割が、`cdfd-overview` と食い違う。
  - `cdsd-planning`・`cdsd-sharing`（大きさの指標）: 前回の直しで足した「運用・検証」の章が本文の 4 割を超えた。検証の手順は共通の正本（ガイド・schema）への参照に置き換え、この文書に固有の照合の条件だけを残して縮める。
- 業務の価値・ライセンス・承認者・CI の参照を求める指摘は、前回の判断（PJR-VC91・PJR-Y7DE の対応結果）のとおり直さない。
- 決まっていないこと（`opr-docs-site-publishing` の `gh workflow run` の担い手、`opr-agent-cli-update` の障害の優先度）は、人の判断を待つため変えない。
- 範囲の外の文書と、保護された設定は変えない。`status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- 整形・lint を流す。全件のテストは報告の validations に載せない（`not_run` も、決まった理由のない `not_applicable` も、runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
