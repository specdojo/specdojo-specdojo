---
specdojo:
  id: prj-0003:xer-pjr-eez2-20261229t154246z-e67ba05e
  type: exec-result
  task_id: PJR-EEZ2
  mode: edit
  status: complete
  project_id: prj-0003
  origin: register
  plan_ref: runs/register/PJR-EEZ2/20261229T154246Z-e67ba05e/plan.md
  started_at: "2026-12-29T15:42:55.038Z"
  completed_at: "2026-12-29T15:45:52.614Z"
  agent: opus-executor
  approach: rulebook-authoring
  targets:
    - biz:psc-rulebook
---

# Edit Result

## 1. 実施内容

- `biz:psc-rulebook` を `draft` で新規作成し、個票の対応結果と関連ドキュメントを記入した。変更した 2 ファイルは Prettier と markdownlint の検査に通った。

## 2. 変更ファイル

- `docs/ja/specdojo/rulebooks/biz/psc-rulebook.md`: 追加、+212 / -0 行

## 3. 申し送り

- 要確認: `deliverable_type` は `flow` とした。schema の値に発表の台本に当たるものが無く、`project` はプロジェクトの管理文書に限られ、`ui` は画面の仕様で見せ方の側に当たるため、場面の順で聞き手の変化を定める文書として最も近い値を選んだ。template・sample・シナリオの `type` もこの値になるため、変えるなら PJR-78T7 の前がよい。
- `template`・`sample`・`recipe` は Frontmatter に項目を書かなかった。3 つとも作る個票があり、執筆標準では省略が「必要だが未整備」を表すためである。
- シナリオの ID は、製品の側の文書の決まりに合わせて namespace の無い `psc-&lt;term&gt;` とした。ファイル名は `scenario.md` に固定するため、ID とは一致しない。
- 質疑・切り替え・余裕は、場面の一覧に ID の無い行として書き、合計を持ち時間と合わせる決まりにした。場面だけの合計では、質疑のある発表で持ち時間と合わないためである。
- 時間とねらいは場面の一覧だけに、主張の ID は使う側（話す内容・質問の答え）だけに書く決まりにした。二重に書くと食い違うためである。
- 資料だけの場合も、想定される質問と答えは必須とした。読み手はその場で聞けないためである。
- 手本のファイルは無く、個票の入力に写された要点と執筆標準を根拠にした。一般化した内容は、ねらい・活動・見取りの対応、時間の合計の照合、削る順を先に決めること、例の値を規則にしないこと、未確認を事実として書かないこと。
- 成果物カタログが無いため、rulebook の参照の付け替えは行っていない。
- 次の作業: 実際のシナリオに当てはめて書けるかは PJR-EMTT で確かめる。
- 適用外の検証: `npm run validate:history-links`（package.json に `validate:history-links` script が無い）
- 適用外の検証: `npx specdojo catalog validate --project prj-0003`（prj-0003 の設定に `catalog_path` が無い）

## 4. 進め方と型の適用

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0003:PJR-EEZ2` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository               | integration branch | exec branch            | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ------------------------ | ------------------ | ---------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0003:PJR-EEZ2` | `specdojo-presentations` | `develop`          | `feature/psc-rulebook` | unchanged | not applicable | not applicable (no changes) | 2026-12-29T15:46:00.994Z |

<!-- markdownlint-enable MD013 -->
