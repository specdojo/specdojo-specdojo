---
specdojo:
  id: prj-0001:xer-t-full-docs-gae8-20261231t222515z-3715916d
  type: exec-result
  task_id: T-FULL-DOCS-GAE8
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-GAE8/20261231T222515Z-3715916d/plan.md
  started_at: "2026-12-31T22:25:28.246Z"
  completed_at: "2026-12-31T22:30:47.857Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/bes-routine-due.md
---

# Edit Result

## 1. 実施内容

- `bes-routine-due.md` の採点の指摘を直した。対応したのは F001、F003、F004、F005、F006、F007、F008、F009 である。F005 は重複を削ったが、大きさの上限内に収まったかは確かめていない。
- F010（発生時点の境界についての `_ASSUMPTION_`）は、PO の承認が要る判断のため残した。F002（カタログの概要の改訂）は、カタログが本タスクの対象外のため申し送った。
- 対象文書の整形（prettier）は成功した。親の runner が実行した検査のうち、適用されたもの（Markdown・frontmatter の lint、Mermaid、D2、schema の検証）はすべて成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/bes-routine-due.md`: lease の取り合いに負けた回の記録の扱いを `stsd-routine-run` に合わせて直した（F001）。interval の busy の流し直し待ちを追記した（F007・F008）。主体の表の interval と cron を 1 行にまとめた（F003）。busy の流し直しの再掲を参照に置き換えた（F004）。事実データの表に業務データ辞書との対応列を加えた（F006）。`latest` の説明の文を完結させた（F009）。重複する場面の行と相関の確認表を削った（F005）。

## 3. 申し送り

- 判断が要る指摘 F010: 「いつ」の章の `_ASSUMPTION_`（予定時刻ではなく判定の時点を発生時点とする）は PO の承認が要るため、残した。次のアクション: PO が境界を承認するか判断し、承認されたら `_ASSUMPTION_` を外す。
- F002: `dct-business-model-bes.yaml` の `bes-routine-due` の overview は「期限または条件が到来」のままである。変更案: 「定期実行の期限が到来したイベント（interval / cron。条件の成立による起動は対象外）を定義する」に改める。カタログは本タスクの対象外のため変えていない。
- F005: 重複は削ったが、F001 と F006 の直しで追記もあるため、大きさの指標は sample の 1.5 倍を超えたままの可能性が高い（字数は再測定していない）。残りは発生境界の判断に要る条件と例外のため、これ以上は削っていない。
- 型の気づき: `specdojo:bes-sample` の大きさの指標。sample は人が操作するイベントだけの例で、時期で起きるイベント（interval / cron、取りこぼし、流し直し）は場面と条件が多く、上限に収まりにくい。直し方の案: `specdojo:bes-rulebook` に時期起点のイベントで書く範囲の目安を足すか、時期起点の sample を追加して大きさの基準を分ける。
- 適用外の検証: `specdojo catalog validate`（変更は cli リポジトリの product 文書だけで、docs/ja/projects/ 配下に変更が無い）

## 4. 進め方と型の適用

採点の指摘を対象に、既存の文書を fully-guided で磨き込んだ。 - 正本に合わせた修正: F001 は `stsd-routine-run` の記述に合わせた。F006 は業務データ辞書との対応を表の列として示した。 - 削除・統合の根拠: F005 の指摘（大きさの超過）を受け、重複する場面の行と相関の確認表を削った。F003 は主体と責務がほぼ同じ 2 行をまとめた。F004 は正本の再掲を参照に置き換えた。 - 残した指摘: F010 は発生時点の境界の承認が要る判断である。次のアクションは、PO が承認するかを判断し、承認されたら `_ASSUMPTION_` を外すことである。 - 対象外の指摘: F002 はカタログ `dct-business-model-bes.yaml` の改訂が要るため、本タスクでは変えていない。 - 参照の記録: 渡された executor の記録には、rulebook・recipe・sample の読み込み状況や使い分けの記載がない。
