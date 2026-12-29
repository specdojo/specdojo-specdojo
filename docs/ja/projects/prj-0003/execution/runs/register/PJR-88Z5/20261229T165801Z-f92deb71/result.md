---
specdojo:
  id: prj-0003:xer-pjr-88z5-20261229t165801z-f92deb71
  type: exec-result
  task_id: PJR-88Z5
  mode: edit
  status: complete
  project_id: prj-0003
  origin: register
  plan_ref: runs/register/PJR-88Z5/20261229T165801Z-f92deb71/plan.md
  started_at: "2026-12-29T16:58:32.018Z"
  completed_at: "2026-12-29T17:03:30.693Z"
  agent: opus-executor
  approach: rulebook-maintenance
  targets:
    - biz:psd-slidev-rulebook
---

# Edit Result

## 1. 実施内容

- `biz:psd-slidev-rulebook` に、外部への通信・余白・日本語の改行・HTML と CSS の図・`style.css` の最小の例・表紙の副題・削るときのノート・出典の文と違うときの扱いと、その確かめ方を足した。`biz:psc-rulebook` と `biz:psd-slidev-template` は本文を変えず、文案を個票の対応結果に書いた。描いた確かめは試していない。

## 2. 変更ファイル

- `docs/ja/specdojo/rulebooks/biz/psd-slidev-rulebook.md`: 変更、+122 / -29 行

## 3. 申し送り

- `biz:psc-rulebook` の文案 1: 「概要」の「持ち時間」の説明を「質疑や準備を含む全体の時間と、そのうち話す時間。質疑を会場が別に取るときは、持ち時間に含めず、別に取ることを書く」に替える。
- `biz:psc-rulebook` の文案 2: 「資料だけを読んでもらう場合の扱い」の「想定される質問と答え」の説明の後に「問い合わせ先が共通なら、章の頭に 1 回だけ書き、答えごとに繰り返さない」を足す。
- `biz:psd-slidev-template` の文案: `frontmatter_template` に `favicon: "data:,"` と `fonts:` の `provider: none` を足し、案内の範囲を「`specdojo:` から `fonts:` の中身まで」に替える。表紙の案内に副題の囲み方、場面のノートの最後に `（削るとき: _CUT_LINE_。_NEXT_PAGE_）` と残す条件、場面の案内に「図を HTML で作るときは、途中に空行を置かない」を足す。全文は個票の対応結果にある。
- 判断: 高さの 7 割の目安は場面と補足のページだけに当て、表紙・区切りと一言だけのページは除いた。空きに意味があるためである。
- 判断: 削るときの言い方は、削る対象の最初のページのノートの最後に置く。話し手がそのページを開いた時に読めるためである。`colorSchema` の固定は、`style.css` で色を決めるときだけの決まりにした。
- 残る確認: rulebook の `style.css` の例（とくに上下の中央に置く指定）の見え方、余白、改行、ブラウザでの通信の一覧は、描いて確かめていない。
- 片付け: 仮の資料 `tmp/ex/` と編集用の `tmp/edit.py` は、削除の実行が許可されず残っている。commit の対象外で、worktree の片付けと一緒に消してよい。
- 適用外の検証: `npm run validate:history-links`（`package.json` に `validate:history-links` の script が無い）
- 適用外の検証: `npm run validate:schema:file`（YAML のファイルを変更しておらず、`package.json` に `validate:schema:file` の script も無い）
- 人の確認が必要: `rulebook の style.css の例を使った資料をブラウザで描いて確かめる`（executor はブラウザを起動できない。余白・改行・上下の中央の配置と、通信の一覧に外部のサーバーへの要求が無いことを、描いて確かめる）

## 4. 進め方と型の適用

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0003:PJR-88Z5` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository               | integration branch | exec branch                         | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ------------------------ | ------------------ | ----------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0003:PJR-88Z5` | `specdojo-presentations` | `develop`          | `feature/tune-kata-from-first-deck` | unchanged | not applicable | not applicable (no changes) | 2026-12-29T17:04:22.873Z |

<!-- markdownlint-enable MD013 -->
