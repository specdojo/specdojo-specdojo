---
specdojo:
  id: prj-0001:pjr-nef5-command-reference-headings-exec
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T01:48:45Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T03:08:54Z"
  conclusion: exec の群の章にサブコマンドごとの見出しを立てた（見出し 11 → 28）。表だけで説明されるサブコマンドは見出しにしていない。
  derived_from:
    - PJR-GQHB
  depends_on:
    - PJR-GQHB
---

# PJR-NEF5 コマンドリファレンス: exec の群の章にサブコマンドごとの見出しを立てる

## 1. 概要

分けた後のコマンドリファレンスで、「`<コマンド>` は、…」の段落とオプション・例をサブコマンドごとの見出しの下にまとめる（exec）。本文の文は変えない。

## 2. 入力

- indie の提案（2026-12-20）: コマンドリファレンスが約 445KB・2,943 行の 1 ファイルで、「`catalog validate` は、…」の形の段落が 98 か所あり見出しが無い。分けて、サブコマンドごとに見出しを立てて読みやすくする。

## 3. 完了条件

- 対象は、分けた後のコマンドリファレンスのうち exec（exec・exec worktree・job・routine・agent） のファイルとする。
- サブコマンドごとに見出しを立てる。見出しは `### 2.3. register add` のように、章番号とコマンドの名前だけにする（`specdojo` は付けない）。サブコマンドが少ないコマンドは、コマンドごとの見出しでもよい。
- 「`<コマンド>` は、…」の形の段落と、そのコマンドのオプションの表・例・注意を、そのコマンドの見出しの下に移す。複数のコマンドに共通する説明は、章の冒頭に残す。
- 本文の文は変えない。移すことと見出しを立てることだけにする。見出しの重複や順番の入れ替えで読みにくくなる箇所は、変えずに対応結果に書く。
- ほかの文書から、このファイルの章の名前で指している参照（「の「…」」）が、見出しの変更で迷子にならないように付け替える。付け替えた件数を対応結果に書く。
- 検査: cli で `npm run lint:md`、`npm run lint:fm` を通し、`npm run docs:build` は親の検証とオーケストレーターの確かめで通す。直す前と後で、本文の行（見出しを除く）が欠けていないことを確かめ、結果を対応結果に書く。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                             | 担当     | 状態 | メモ                                                            |
| --- | -------------------------------------------------------------------------------- | -------- | ---- | --------------------------------------------------------------- |
| 1   | exec のファイルの章の構成を確認し、見出しと移す段落を決める                      | DEV      | done | 章 1〜5 の共通部分と、サブコマンドごとの段落を分けた            |
| 2   | `command-reference-exec.md` にサブコマンドごとの見出しを立て、段落・表・例を移す | DEV      | done | 22 の見出しを立てた。本文の文は変えていない                     |
| 3   | 他の文書の章名参照を付け替える                                                   | DEV      | done | 13 か所（下記）                                                 |
| 4   | 本文の行が欠けていないことを確かめる                                             | DEV      | done | 行数で確認（下記）                                              |
| 5   | `npm run lint:md`・`npm run lint:fm`・`npm run docs:build`                       | 親の検証 | open | executor は流さない。親の検証とオーケストレーターの確かめで通す |

## 5. 対応結果

### 5.1. 実施内容

対象は `cli:docs/ja/specdojo/references/command-reference-exec.md`。見出しは `### 1.5. exec validate` の形（章番号とコマンド名だけ）で立てた。

- 章 1（exec）: 冒頭に、コマンド一覧、`--by` の説明、内部用コマンドの表、`--msg` の表、主要オプションの表を残した。サブコマンドごとに `1.1. exec shorten-run-dirs と exec move-events`、`1.2. exec plan`、`1.3. exec archive`、`1.4. exec release`、`1.5. exec validate`、`1.6. exec resume`、`1.7. exec scaffold`、`1.8. exec run`、`1.9. exec handoff`、`1.10. exec trial`、`1.11. exec smoke`、`1.12. exec queue`、`1.13. exec stop`、`1.14. exec watch` を立てた。旧 `1.1`〜`1.5` の見出し（`agent比較trial` ほか）はコマンド名の見出しへ置き換えた。
- 章 2（exec worktree）: 冒頭に表と例を残し、`2.1. exec worktree prepare`、`2.2. exec worktree prune` を立てた。
- 章 3（job）: `3.1. job checkpoint seed`、`3.2. exec run --job` を立てた。
- 章 4（routine）: `4.1. routine run`、`4.2. routine publish` を立てた。
- 章 5（agent）: `5.1. agent run`、`5.2. agent launch` を立てた。
- 見出しの重複はない。`exec shorten-run-dirs` と `exec move-events` は 1 つの段落が両方を説明するため、1 つの見出しにまとめた。

### 5.2. 順番を入れ替えた箇所

本文の文は変えず、段落の位置だけを動かした。

- 章 1: 共通の表（内部用コマンド・`--msg`・主要オプション）と `--by` の段落を冒頭に残すため、`exec plan`・`exec archive`・`exec release`・`exec validate`・`exec resume`・`exec scaffold` の段落を、主要オプションの表の後ろへ移した。`exec handoff` の段落は、`exec run` の段落の途中から `exec run` の節の後ろへ移した。
- 章 3: 順次実行（`task.steps`）の段落を、章の冒頭から `3.2. exec run --job` へ移した。
- 章 4: `schedule / register / job / routine` の使い分けの段落を、章の末尾から冒頭（主要オプションの表の後）へ移した。
- 章 5: 内部用コマンドの説明と表を、`agent run` の段落の前（章の冒頭）へ移した。
- 章 2: 詳細な安全条件への参照を、`prepare`・`prune` の段落の前（冒頭）へ移した。

### 5.3. 参照の付け替え

節の名前を変えたため、次の参照を付け替えた。合計 13 か所（文書 6 件。うち `command-reference-exec.md` 自身が 4 か所）。

- `command-reference-exec.md` 内: 「実行の予約（exec queue）」「走っている run を区切りで止める（exec stop）」「見張りのイベントを待つ（exec watch）」への参照 4 か所を「exec queue」「exec stop」「exec watch」へ。
- `exec-operation-guide.md`: 「exec queue」へ 2 か所、「exec stop」へ 1 か所。
- `use-case-guide.md`、`sysd-job-execution.md`: 「exec queue」へ各 1 か所。
- `clis-exec-commands.md`: アンカー `#11-agent比較trial` を `#110-exec-trial` へ 2 か所（表示名も `exec trial` にした）。
- `pm-orchestrator-playbook.md`: 「exec queue」へ 1 か所、「統合後の runner 動作確認」を「exec smoke」へ 1 か所。

履歴の個票・evidence・grade result にある旧い節名は、当時の記録のため変えていない。

### 5.4. 検査

- 本文の行の確認: スクリプトを流せなかったため、行数で確かめた。直す前は 570 行（末尾の改行を除く）で、見出し 22 を足し、旧い見出し 5 を除いた後は 604 行になり、増減は見出しとその前後の空行（+44 −10）に一致した。段落の移し替えは、元の文をそのまま貼り直した。
- `npx prettier --write` を `command-reference-exec.md` と `clis-exec-commands.md` に流した。
- `npm run lint:md`、`npm run lint:fm`、`npm run docs:build` は親の検証とオーケストレーターの確かめで通す。

### 5.5. CHANGELOG に書く事項

- 区分: Documentation（変更）。
- 案: `docs: CLI コマンドリファレンス（exec）にサブコマンドごとの見出しを立てた。節の名前は、実行の予約・区切りで止める・見張りのイベントを待つを exec queue・exec stop・exec watch へ変え、文書内の参照を付け替えた。`

### 5.6. 残課題

- 上の検査（`npm run lint:md`・`npm run lint:fm`・`npm run docs:build`）を親の検証で確かめる。

オーケストレーターの確かめ（2026-12-20）: 直す前と後で本文の行を比べ、違いは見出しの名前の変更に合わせた参照の付け替え 4 行だけだった。見出しは 11 から 28。exec の claim・block・complete・status など、job・routine の list・validate は章の冒頭の一覧の表の 1 行だけで説明の段落が無いため、見出しを立てていない（中身の無い節になるため）。develop に取り込んだ後、文書サイトのビルドが成功した（dead link 0 件）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-index]]
- [[specdojo:command-reference-exec]]
- [[specdojo:command-reference]]
