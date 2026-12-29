---
specdojo:
  id: prj-0003:xer-pjr-264a-20261229t163819z-cadea8fd
  type: exec-result
  task_id: PJR-264A
  mode: edit
  status: complete
  project_id: prj-0003
  origin: register
  plan_ref: runs/register/PJR-264A/20261229T163819Z-cadea8fd/plan.md
  started_at: "2026-12-29T16:38:46.203Z"
  completed_at: "2026-12-29T16:42:52.160Z"
  agent: opus-executor
  approach: sample-maintenance
  targets:
    - biz:psc-sample
---

# Edit Result

## 1. 実施内容

- `biz:psc-sample` を差し戻しの 4 点（断りの集約、夕方の具体的な場面と話し言葉、使う場と翌日の行動 1 つ、斜体の目印）に沿って書き直し、個票の対応結果を更新した。時間の合計は持ち時間 12 分と一致し、`status` は `draft` のまま。rulebook の `sample` の宣言は最初の版で追加済みのため変更なし。

## 2. 変更ファイル

- `docs/ja/specdojo/samples/biz/psc-sample.md`: 変更、+89 / -82 行

## 3. 申し送り

- 判断: 使う場面が変わったため、聞き手、題、話さないこと、質問、削る順、未確認事項も合わせて直した。タブレットの操作の提案は外し、聞き手が翌日にできるよう、今あるノートでできる行動に絞った。
- 判断: recipe は `両方` の見せるものに架空の例だという断りも入れるとするが、個票の「直す 1」を優先し、断りは冒頭と根拠の条件の列だけにした。計算の前提（この間に減ったのは売れた 3 個だけ）は、表を読む条件として見せるものに残した。
- 判断: 時間は S-03 に最も多く（3 分）配った。「忙しくて書けない」が聞き手の一番強い抵抗だと考えたためである。
- 判断: 話し手は「店番を手伝う家族」とし、sample 記述標準に従って人物名は書かなかった。
- 判断: 数の主張は S-02 の表で再計算できるものだけにした。1 行書くのにかかる時間は未確認事項に置き、質問には「分からない」と答える例にした。
- PJR-EMTT の指摘のうち、質疑を別枠で取る場合の書き方は、この例が質疑を持ち時間に含むため示していない。recipe に書き方がある。
- 声に出した計測と、初めて聞く人に筋を説明してもらう確認は行っていない。場面の時間は見積もりとして、完成例の未確認事項に示した。
- 作業用の `tmp/response.md` と `tmp/apply.py` は、削除のコマンドに許可が無く残っている。`tmp/` 配下のため commit の対象外で、不要なら削除してよい。
- 次の作業: PM が実物を読んで確かめる（個票の作業 2）。
- 適用外の検証: `npm run validate:history-links`（`package.json` に `validate:history-links` script が無い）
- 適用外の検証: `specdojo catalog validate`（対象 project の prj-0003 に `catalog_path` が設定されていない）

## 4. 進め方と型の適用

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0003:PJR-264A` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository               | integration branch | exec branch          | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ------------------------ | ------------------ | -------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0003:PJR-264A` | `specdojo-presentations` | `develop`          | `feature/psc-sample` | unchanged | not applicable | not applicable (no changes) | 2026-12-29T16:43:07.324Z |

<!-- markdownlint-enable MD013 -->
