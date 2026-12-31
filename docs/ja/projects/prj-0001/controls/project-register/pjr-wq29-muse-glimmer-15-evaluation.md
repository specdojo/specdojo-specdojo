---
specdojo:
  id: prj-0001:pjr-wq29-muse-glimmer-15-evaluation
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-29T01:17:03Z"
  completed_at: "2026-12-30T08:53:20Z"
  conclusion: 報告は Muse を既定にし、編集は急がない小さな作業、採点は欠陥を探す下読みに使う（indie が決定）。切り替えて、実際の報告も確かめた
  derived_from:
    - PJR-HTAP
---

# PJR-WQ29 Muse Glimmer 1.5 の性能を、gemma・qwen と比べて評価する

## 1. 概要

報告のまとめ・編集・採点の 3 つの役で比べ、どの役に使うかを決める材料を作る。実行は indie の指示を待つ

## 2. 入力

- indie の依頼（2026-12-29）。「準備だけしてもらって実行は今晩指示します。」のため、指示があるまで評価は流さない
- モデル: `ollama-local/muse-glimmer-1.5:30b-mlx-work-64k`。`opencode.json` に登録済み。短い試し（各 1 回）では、生成 52.1 tok/s（gemma 31B は 24.6）、道具の呼び出しと JSON の返答は成功、考える過程は抑える指定でも少し残る
- 前の評価の方法と結果: PJR-HTAP・PJR-VQB5・PJR-WJPX・PJR-0ZAS
- 道具: `tmp/orchestrator/muse15/`（Git の外）。編集と採点は使い捨てのリポジトリ `worktrees/muse15-bench` で流し、本体のリポジトリを変えない

## 3. 完了条件

- 報告: 過去の実行の記録 10 件を同じ入力で 2 回ずつ要約させ、JSON の成功率・事実の誤り・時間を `gemma26-reporter` と比べてある
- 編集: 決まった直し・template の作成・小さなコードの直しの 3 課題を 2 回ずつ流し、`gemma-executor`・`qwen-executor`・`sonnet-executor`（目安）と、完走・完了条件・範囲外の変更・時間を比べてある。考える過程を抑える設定と深くする設定の両方を試してある
- 採点: 良い文書 3 件と、欠陥を 3 つずつ入れた同じ 3 件を採点させ、欠陥を見つけた数と、良い文書への誤った指摘を比べてある
- 編集の結果の質は、モデルの名前を隠して別の agent が採点してある
- 採用の目安に照らした結論の案がある。報告は JSON の失敗と事実の誤りが `gemma26-reporter` 以下、編集は 3 課題を完走し gemma 31B より直しが少ないか同じ質で速い、採点は欠陥のある文書をはっきり低く採点すること。役の決定は indie が行う
- 打ち切り: 報告と、編集の最初の課題のどちらも 2 回とも完走できなければ、残りを流さずに結論を書く

## 4. 作業内容

| No  | 作業                                                       | 担当 | 状態 | メモ                                                           |
| --- | ---------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------- |
| 1   | 名簿へ登録し、課題と道具を用意する                         | DEV  | done | 評価用の使い捨てのリポジトリで流した                           |
| 2   | 指示を受けて、報告・編集・採点の順に流す                   | DEV  | done | 2026-12-29 の夜から 12-30 の朝に流した                         |
| 3   | 結果をまとめ、役の案を出す                                 | DEV  | done | 2026-12-30 に indie が役の案で決定                             |
| 4   | 既定の報告役を切り替え、実際の実行で Muse の報告を確かめる | PM   | done | PJR-N2Q8 の止まった実行（20261230T082545Z-00eab9c2）で確かめた |

## 5. 対応結果

2026-12-29 の夜から 12-30 の朝に評価し、indie が 2026-12-30 に役を決めた。課題・測り方・結果の全体は `specdojo-bench:results/2026-12-29-muse-glimmer-1.5/README.md` にある（非公開のリポジトリ）。移す前の全文は <https://github.com/specdojo/specdojo-specdojo/blob/a2f102164/docs/ja/projects/prj-0001/controls/project-register/pjr-wq29-muse-glimmer-15-evaluation.md> で読める。

| 役   | 決定                                                                 | 主な根拠                                                                               |
| ---- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 報告 | gemma 26B から Muse へ置き換える                                     | 形式の成功は Muse が 20 本中 20 本、gemma が 18 本。曖昧な文と漏れが少なく、時間は同じ |
| 編集 | 急がない、範囲の決まった小さな作業に使う。gemma 4 31B の代わりとする | gemma より直しが少ない。sonnet・opus の 6〜17 倍の時間がかかる                         |
| 採点 | 欠陥を探す下読みだけに使う                                           | 欠陥 9 つを 2 回とも全部見つけたが、重さの付け方が安定しない                           |
| 設定 | 考える量は通常のまま使う                                             | 深く考える設定の得が見えなかった                                                       |

- 限界: 課題は 3 つ、繰り返しは 2 回と少ない。qwen との比較は 1 回で打ち切った。
- 報告役の既定は `main` の `90ac02342` と develop の `6fa90a03f` で切り替え、PJR-N2Q8 の実行で、実際の報告が形式を満たすことを確かめた。

## 6. 関連ドキュメント

- 評価の元の項目: `PJR-HTAP`、前の評価: `PJR-VQB5`・`PJR-WJPX`・`PJR-0ZAS`
- 切り替えた設定: `.specdojo/exec-defaults.yaml` の `routing`、`.specdojo/agent-members.yaml` の `muse-reporter`
