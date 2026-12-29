---
specdojo:
  id: prj-0003:xer-pjr-emtt-20261229t160136z-e57bf03e
  type: exec-result
  task_id: PJR-EMTT
  mode: edit
  status: complete
  project_id: prj-0003
  origin: register
  plan_ref: runs/register/PJR-EMTT/20261229T160136Z-e57bf03e/plan.md
  started_at: "2026-12-29T16:01:36.884Z"
  completed_at: "2026-12-29T16:09:05.868Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- SpecDojo を紹介するシナリオ `psc-specdojo-intro` を specdojo-presentations:presentations/specdojo-intro/scenario.md に draft で新しく作った。6 場面、全体 20 分（話す 18 分、切り替えと余裕 2 分）。主張 23 件に根拠と確かめた日を付けた。個票 docs/ja/projects/prj-0003/controls/project-register/pjr-emtt-specdojo-intro-scenario.md の作業内容・対応結果・関連ドキュメントを更新した。indie の確認は人の作業として残る。

## 2. 変更ファイル

- `specdojo-presentations:presentations/specdojo-intro/scenario.md`: 追加

## 3. 申し送り

- indie が話の筋を読み、直すところを伝える（個票の作業 2）。executor では行えないため open のまま残した。
- PM が型への指摘をまとめる（個票の作業 3）。書いた側の指摘は個票の対応結果に挙げた。indie が読んだ後の指摘を足すため open のまま残した。
- 場面の時間と削って減る時間は見積もりで、声に出して測っていない。シナリオの未確認事項に `_ASSUMPTION_` で置いた。通しで測って直す。
- S-04 で見せる PJR-7H81 の記録は、2026-12-30 に公開のリポジトリで開くと、決定内容と採択理由がまだ `_TODO_` だった。発表の前に公開側へ反映するか、別の公開の記録に替える。
- 決めたこと: 持ち時間は 20 分（話す 18 分、切り替えと余裕 2 分）とし、質疑は含めない。決定が、質問の時間を含めない 15〜20 分のため。
- 決めたこと: 使う流れの実例は Quick Start ガイドの問い合わせフォームの判断と FAQ の作業とし、説明用の例だと断った。冒頭の「なぜ」への答えになり、根拠も示せるため。
- 決めたこと: 実演は入れず記録の抜粋を見せる。AI の実行の待ち時間が読めず、資料だけの読み手にも伝わらないため。
- 決めたこと: 向く場面と向かない場面は、導入済みの文書にまとまった記述が無いため、確かめた仕組みを添えて話し手の見方として書いた。
- 決めたこと: 効果の数字は無いと、S-04 と質問への答えで明言した。
- 型への指摘（書きにくかった点）: 質疑を別枠で取る発表の持ち時間の書き方が無い。声に出して測る前の見積もりの扱いが無い。「両方」で話す内容のどれを「見せるもの」に入れるかの目安が無い。
- 型への指摘（迷った点）: 話し手の見方と根拠の要る主張の境目。一番伝えたいことを呼びかけの形で書いてよいか。資料だけの読み手の問い合わせ先を章の頭に 1 回だけ書いてよいか。最後の場面の「次の場面へのつなぎ」は結びを書く欄で、項目名と中身が合わない。
- 型への指摘（余った項目）: 無い。同じ文書を根拠にする主張が多いと、「確かめた日」の列は全行が同じ値になる。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script が無い）
- 適用外の検証: `npx specdojo catalog validate --project prj-0003`（prj-0003 の設定に `catalog_path` が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0003:PJR-EMTT` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository               | integration branch | exec branch                       | state  | PR             | commit snapshot                            | recorded at              |
| ------------------- | ------------------------ | ------------------ | --------------------------------- | ------ | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0003:PJR-EMTT` | `specdojo-presentations` | `develop`          | `feature/specdojo-intro-scenario` | merged | not applicable | `70778801ce82031635fac88a7bfd36f65d7e55b3` | 2026-12-29T16:09:15.451Z |

<!-- markdownlint-enable MD013 -->
