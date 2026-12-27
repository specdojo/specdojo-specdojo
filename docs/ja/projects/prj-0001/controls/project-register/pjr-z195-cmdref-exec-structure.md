---
specdojo:
  id: prj-0001:pjr-z195-cmdref-exec-structure
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-20T12:15:17Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-27T11:26:07Z"
  conclusion: exec のコマンドリファレンスを目的別に分け、各コマンドの小見出しの順をそろえた
  derived_from:
    - PJR-GQHB
---

# PJR-Z195 コマンドリファレンス: exec の章立てを目的とサブコマンドの小見出しで整える

## 1. 概要

command-reference-exec の章立てを、目的ごとの ## とサブコマンドごとの同じ #### の並びに整え、残りの群のファイルの見本にする。

## 2. 入力

- - indie の指摘（2026-12-20）: コマンドリファレンスは分割して良くなったが、まだ読みにくい。`###` のレベルまで使って章立てを工夫すれば読みやすくなるのでは。
  - オーケストレーターの調べ: exec の章では、サブコマンドの中に見出しが無く、`exec run` は細かい場合分け（変更範囲の予約・rate limit・agent の決め方）が先に並び、基本の使い方と例が最後にある。サブコマンドの並びも、保守用の `exec shorten-run-dirs` が先頭で、よく使う `exec run` は 8 番目。
  - 進め方（indie の承認）: exec で形を決めて確かめ、残りの 5 つの群のファイルは別の項目でそれに合わせる。

## 3. 完了条件

- 対象は cli の `docs/ja/specdojo/references/command-reference-exec.md` だけとする。ほかの群のファイルは、この項目で決めた形を見てから別の項目で直す。
- `##` を目的で分ける。例: 「実行する」（`exec plan`・`exec run`・`exec queue`・`job`・`routine`・`agent`）、「止める・見張る・再開する」（`exec stop`・`exec watch`・`exec resume`・`exec release`・`exec handoff`）、「確かめる」（`exec validate`・`exec trial`・`exec smoke`）、「記録と作業場所の保守」（`exec worktree`・`exec archive`・`exec shorten-run-dirs`・`exec move-events`）、「非推奨・内部」（`exec scaffold` など）。分け方は中身に合わせて決めてよいが、よく使うものを前に、保守・内部・非推奨を後ろに置く。
- 各サブコマンドの `###` の中を、同じ `####` の並びにそろえる。並びは「何をするか」「書式と主なオプション」「例」「詳しい動き」「終了コードと安定度」とし、当てはまらない小見出しは省いてよい。最初の段落を読めば、何をするコマンドかが分かるようにする。`exec run` のように場合分けが多いものは、「詳しい動き」の中を段落や表で分ける。
- 説明の文と例は変えずに移す。足すのは、`####` の見出しと、「何をするか」の 1〜2 文と、「書式」の行（`--help` の Usage と同じ）だけとする。移す前と後で、本文の行が欠けていないことを確かめる（見出しの行を除いた比べ方でよい）。
- 入口（`command-reference.md`）の「コマンドの一覧」と、ほかの文書からこのファイルの章への参照（章のタイトルで書いたもの・アンカー）を、変えた見出しに合わせて付け替える。
- 確かめは `npm run lint:md` と、文書のリンクの検査（`npm run docs:build` は親の検証で通す）。`CHANGELOG.md`・`package.json` と保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。

## 4. 作業内容

| No  | 作業                                                    | 担当 | 状態 | メモ                                                                      |
| --- | ------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------- |
| 1   | exec の章を目的で分け、サブコマンドの小見出しをそろえる | DEV  | done | 目的別の5群・27節に再構成し、本文・例・リンクを照合。入口と参照元を更新。 |

## 5. 対応結果

- cli の `command-reference-exec.md` を「実行する」「止める・見張る・再開する」「確かめる」「記録と作業場所の保守」「非推奨・内部」に再構成。各コマンド節を「何をするか」「書式と主なオプション」「例」「詳しい動き」「終了コードと安定度」の順にそろえ、該当しない小見出しを省略した。内部用と明記されている `agent` は末尾に置いた。
- `exec run` の基本例を詳細条件より前へ移動。説明文と例は保持し、追加は用途の要約と `--help` に一致する書式行、小見出しに限定した。
- 入口 `command-reference.md` の一覧を目的別の5行へ変更。`clis-exec-commands.md`・`clis-rulebook.md` のアンカーと章名、`exec-worktree-guide.md` の参照先の節名を更新した。他の群のリファレンス、CHANGELOG、package、保護設定は変更していない。
- 検証: 整形後も元の本文398行（見出し・空行を除外、表の空白を正規化）が同じ出現回数以上残り、11個のコード例は完全一致。27節の小見出し順、22件の参照アンカー、36件の出力リンクを検証した。アンカーは VitePress の実際の描画結果で照合し、追加した27書式行はローカル CLI の `--help` と照合した。
- 検査: Prettier と `catalog validate --project prj-0001` は成功。カタログ検査には設定先のプロダクト文書を見つけられない警告があるが終了コードは0。lint と文書ビルドは pipeline の指示に従い親 runner に委ねる。`npm run docs:build`（cli）は個票の完了条件として親での実行結果を確認する必要がある。
- CHANGELOG に書く事項: 区分 Changed。文案「コマンドリファレンスの exec を目的別に再構成し、各コマンドの用途・書式・例・詳細を共通の小見出しで整理しました。」
- 残課題: 成果物編集の残件なし。親 runner の lint・文書ビルドの結果確認と result への反映を申し送る。

オーケストレーターの確かめ（2026-12-20）: 2 回目（sol）で、## を「実行する」「止める・見張る・再開する」「確かめる」「記録と作業場所の保守」などに分け、各サブコマンドの中を「何をするか」「書式と主なオプション」「例」「詳しい動き」「終了コードと安定度」の小見出しにそろえた。見出しを除いた本文の行を前後で比べ、欠けは 0 行（足したのは各サブコマンドの「何をするか」の文と Usage の行の 44 行）。### と #### に章番号が無かったため、オーケストレーターが番号を振り、サブコマンドへのアンカーの参照 5 件を番号付きの形（例: #_1-2-exec-run）に付け替えた。cli の develop に --no-ff で取り込んだ。残りの 5 つの群のファイルはこの形に合わせる。形は indie に見てもらってから close する。

## 6. 関連ドキュメント

- [[specdojo:command-reference-exec|CLIコマンドリファレンス（exec）]]
- [[specdojo:command-reference|CLIコマンドリファレンス]]
- [[clis-exec-commands|exec コマンド体系]]
- [[specdojo:clis-rulebook|CLI コマンド体系ルールブック]]
- [[specdojo:exec-worktree-guide|exec worktree運用ガイド]]
